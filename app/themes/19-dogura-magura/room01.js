// 〈도구라 마구라〉 방 1: 7호실(새벽~아침) — 침대에 누워 센 종소리(반 시각 한 번·정각 시각 수)로 깬 때를 셈하고, 날이 밝은 때와 이름이 어디에도 없음을 若林에게 답한다(선택 3칸).
// 근거: design/puzzles/19-dogura-magura.md 「방 1」, design/themes/19-dogura-magura.md 「방 1」·0절 수위, 원작 구간 1(각성·벽 너머 목소리·배식·若林·이발), 구간 10(새벽 1시 한가운데 대자). 검사: tools/puzzles/19-dogura-magura/room01.py
// 되돌아가기 자리(2장 ← 방 5): 오려 낸 신문(shinbun)을 들고 오면 서벽의 긁힌 자리가 보이고 hitai 를 준다 → 방 6 결론.
// 수위: 화자의 얼굴·몸은 만들지 않는다(젖빛유리엔 그림자만). 若林는 인물 모형 없이 문 앞 등의자와 목소리로만.
G.registerRoom('19-dogura-magura', 1, {
  title: '7호실',
  place: '7호실',
  intro: '부우우웅…… 소리에 눈을 떴다. 차가운 바닥에 대자로 누워 있다. 내 이름이 생각나지 않는다.',
  view: 'fp', stand: [2.4, 1.9], face: 'w',
  size: [3.64, 3.64], height: 3.6, cut: 's',
  floor: '#8d8a82', floorStyle: 'tile', floorTile: 1.82, wall: '#56605f', skirting: 0x3f4847,
  mood: 'lamp',
  ambience: ['clock', 'hum'],
  lights: [
    { at: [1.82, 2.9, 1.82], color: '#ffb35c', power: 1.1, range: 4.5, if: '!dawn' },
    { at: [1.82, 2.6, 1.82], color: '#c8d6e6', power: 0.9, range: 5, if: 'dawn' },
  ],
  start: [2.4, 1.9],
  items: {
    meishi: {
      name: '와카바야시의 명함', model: 'wakabayashi-meishi',
      look: '<div class="paper">규슈 제국대학 법의학 교수<br>의학부장<br><b>와카바야시 교타로</b></div>',
    },
    hitai: {
      name: '시멘트 가루를 싼 종이', model: 'hanshi-tissues',
      look: '7호실 서벽, 바닥에서 다섯 자 남짓 높이의 긁힌 자리에서 털어 낸 시멘트 가루와 짧은 머리카락 한 올. 그 높이가 내 앞이마의 혹에 꼭 맞는다.',
    },
  },
  props: [
    ...[[0.91, 0.91], [2.73, 0.91], [0.91, 2.73], [2.73, 2.73]].map((at) => ({ model: 'jinzoseki-floor', at, rot: 0, deco: true })),
    { model: 'ward7-wall', at: [0.91, 0], rot: 0, opts: { window: false }, deco: true },
    { model: 'ward7-wall', at: [2.73, 0], rot: 0, opts: { glass: 'dawn' }, deco: true },
    { id: 'grille', model: 'ward7-wall', at: [3.64, 0.91], rot: -90, opts: { bent: true, glass: 'dawn' }, name: '젖빛유리 창',
      look: '세로로 긴 젖빛유리. 얼굴은 흐린 그림자로만 비친다. 바깥은 철격자와 철망 두 겹이다.',
      actions: [{ label: '철격자를 흔든다', say: '아래 한 구석만 조금 휜다. 빠져나갈 틈은 없다. 틈에 마른 오동잎 한 장이 끼어 있었다.' }] },
    { model: 'ward7-wall', at: [3.64, 2.73], rot: -90, opts: { window: false }, deco: true },
    { model: 'ward7-wall', at: [2.73, 3.64], rot: 180, opts: { glass: 'dawn' }, deco: true },
    { model: 'ward7-wall', at: [0, 0.91], rot: 90, opts: { window: false, knock: true, cast: 'dawn', half: 1 }, deco: true },
    { id: 'westwall', model: 'ward7-wall', at: [0, 2.73], rot: 90, opts: { window: false, knock: true, cast: 'dawn', half: 0 }, name: '창 없는 서쪽 벽',
      look: '창 없는 서쪽 벽, 침대가 붙은 쪽. 두꺼운 콘크리트 한 겹 너머에서 맨손으로 두드리는 소리와 쉰 목소리가 난다. “오라버니……”',
      looks: [{ if: 'has:shinbun', text: '신문 기사가 떠오른다. 서벽 이마 높이에 하얗게 긁힌 자리가 있고, 짧은 머리카락 한 올이 끼어 있다.' }],
      actions: [
        { label: '두드림에 대답한다', say: '손을 들었다가 내린다. 누가 누구를 부르는지 모르는 채로는 대답할 수 없다.' },
        { label: '긁힌 자리에 이마를 대 본다', if: 'has:shinbun&!got_hitai', give: 'hitai', say: '앞이마의 혹이 긁힌 자리에 꼭 닿는다. 묻어난 시멘트 가루를 한지에 털어 담았다.' },
      ] },
    { id: 'door', model: 'ward7-door', at: [0.91, 3.64], rot: 180, state: { hatch: 'hatch' }, name: '청색 판문',
      look: '안쪽엔 손잡이도 열쇠구멍도 없는 청색 칠 판문. 문 옆 바닥에 배식구가 있다.',
      actions: [{ label: '배식구를 두드린다', if: 'dawn&!hatch', set: 'hatch',
        say: '배식구로 맨나무 상이 들어온다. 붉은 팔을 붙잡자 “7호 환자가……!” 하는 비명. 얼마 뒤 자동차 경적이 ‘빵’, 그리고 문이 열린다.' }] },
    { id: 'bulb', model: 'bare-bulb', at: [1.82, 1.82], y: 2.94, rot: 0, state: { lit: '!dawn' }, name: '맨 전구와 방 한가운데',
      look: '천장 한가운데 먼지 앉은 맨 전구. 유리구 옆에 죽은 파리. 그 바로 밑 바닥이 내가 대자로 누워 깨어난 자리다. 일어나 앞이마를 짚으니 머리털 경계에 혹이 있다.' },
    { id: 'bed', model: 'iron-bed', at: [0.62, 1.75], rot: 180, name: '철제 침대',
      look: '창 없는 벽 밑의 철제 침대. 시트가 팽팽하게 개켜져 누운 흔적이 없다. 생각이 막히자 나도 모르게 주먹으로 머리를 콩콩 두드렸다.',
      actions: [
        { label: '침구와 옷을 뒤진다', say: '베개, 담요, 시트 귀퉁이, 무명 옷의 깃과 안쪽까지. 이름도 머리글자도 없다.' },
        { label: '누워서 종소리를 센다', if: '!dawn', set: 'dawn',
          say: '복도 끝 시계가 울린다. 나를 깨운 그 소리 뒤로 한 번, 두 번, 한 번, 세 번, 한 번, 네 번, 한 번, 다섯 번. 다섯 번 뒤 젖빛유리가 푸르스름해지고, 다음 한 번에 전구가 꺼졌다.' },
      ] },
    { id: 'tray', model: 'haizen-tray', at: [0.45, 3.3], rot: 0, if: 'hatch', name: '배식 상',
      look: '토스트, 샐러드, 우유병. 상 귀퉁이에 쪽지가 꽂혀 있다.',
      actions: [{ label: '쪽지를 본다', say: '‘정신과 동1 7호 보통식’. 방 번호뿐, 이름은 없다.' }] },
    { id: 'barber', model: 'barber-stool-bag', at: [2.75, 2.75], rot: 0, opts: { open: true }, if: 'hatch', name: '이발사의 가방',
      look: '접이의자와 검은 가방. 이발사가 머리를 다듬으며 중얼거린다. “딱 한 달 전”에도 꼭 이렇게 깎아 드렸다고.' },
    { id: 'chair', model: 'rattan-chair', at: [1.3, 2.95], rot: 180, if: 'hatch', name: '와카바야시의 등의자',
      look: '키가 여섯 자는 됨 직한 신사가 문 앞에 등의자를 놓고 앉아 깍듯이 말한다. “당신의 이름은 제가 가르쳐 드려서는 아무 소용이 없습니다.”',
      actions: [{ label: '명함을 받는다', if: '!got_meishi', give: 'meishi', say: '법의학 교수가 왜 정신병과 병실에 왔을까.' }],
      lock: {
        id: 'wake', log: '1시 종소리에 눈을 떴고, 유리가 푸르스름해진 것은 5시에서 5시 반 사이였다. 이 방 어디에도 내 이름은 없었다.', type: 'choice', labels: ['깬 때', '날이 밝기 시작한 때', '이름이 적힌 것'],
        slotOptions: [['12시 반', '1시', '1시 반', '2시'], ['4시 전', '4시~5시', '5시~5시 반', '5시 반 뒤'], ['명함', '없다', '침구', '배식 쪽지']],
        answer: ['1시', '5시~5시 반', '없다'], maxTries: 3, button: '와카바야시에게 답한다',
        prompt: '와카바야시: "눈을 뜨신 때를 기억하십니까? 날이 언제 밝기 시작했는지, 그리고 이 방 어디에 당신의 이름이 있던지요."<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  hints: [
    '침대에 누워 볼 수 있습니다. 젖빛유리와 문 옆 바닥, 방 안의 글자가 적힌 것을 모두 보세요.',
    '종이 몇 번씩 울렸는지를 순서대로 보세요. 한 번만 울리는 때와 여러 번 울리는 때가 섞여 있습니다. 글자가 적힌 것마다 누구의 이름인지 보세요.',
    '이 시계는 반 시각엔 한 번, 정각엔 시각 수만큼 웁니다. 나를 깨운 소리 뒤로 "한 번(반 시각), 두 번(2시)"이 이어졌으니, 그 한 번은 몇 시 반이고 나를 깨운 소리는 몇 시였을까요(깨운 소리가 반 시각이었다면 다음은 "한 번, 한 번"이 됩니다). 다섯 번 뒤에 유리가 밝아지고 다음 한 번에 전구가 꺼졌습니다. 이름은 침구·쪽지·명함 어디에 있었나요.',
  ],
  solution: '1시 · 5시~5시 반 · 없다. 깬 뒤 소리는 한 번, 두 번, 한 번, 세 번 … 다섯 번. 반 시각마다 한 번, 정각마다 시각 수만큼 울리므로 깨운 소리 다음의 한 번은 1시 반, 두 번은 2시다. 그러니 깨운 소리는 1시의 한 번이다(12시 반이었다면 "한 번, 한 번, 두 번"이 된다). 다섯 번(5시) 뒤 유리가 푸르스름해지고 다음 한 번(5시 반)에 전구가 꺼졌으니 날이 밝기 시작한 것은 5시~5시 반. 침구와 옷엔 아무것도 없고, 배식 쪽지는 방 번호뿐, 명함은 와카바야시 자신의 이름이다.',
  fragment: {
    title: '이름 없는 표찰',
    text: '와카바야시가 문을 활짝 연다. 넓은 인조석 복도가 서쪽으로 뻗었고, 바로 옆 움푹한 자리에서 ‘째깍, 째깍’ 진자 소리가 난다. 그는 문 옆 표찰을 가리킨다. ‘정신과 동 제1병동　제7호실’. 이름 칸은 비어 있다.',
  },
});
