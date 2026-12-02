// 〈마인〉 방 5: 부민관 2층 중강당 — 붉은 봉투 넷의 소인을 맞춰 식 전날의 명령을 가리고(선택 2칸), 신부가 본 '흰 두루마기'를 본 사람·나간 길·벗어 던진 옷을 적는다(선택 3칸).
// 근거: design/puzzles/14-main.md 「방 계획 5」, design/themes/14-main.md 「공간 5」, 원작 3·4장. 검사: tools/puzzles/14-main/room05.py
// 뒤에서 쓰는 곳: 하객 서명 명부(4장, 황세민의 명함을 들고 와 주소를 찾는다 → $address). 방 11을 만들 때 looks·actions 를 더한다.
(() => {
  const rows = [];
  [5.0, 6.4, 7.8, 9.2].forEach((z) => { rows.push({ model: 'hagaek-uija', at: [4.8, z], rot: 180, deco: true }); rows.push({ model: 'hagaek-uija', at: [13.2, z], rot: 180, deco: true }); });

  G.registerRoom('14-main', 5, {
    title: '부민관 강당',
    place: '부민관 2층 중강당',
    intro: '퇴장하는 순간 웨딩마치가 멎고 쇼팽의 장송행진곡이 울렸다. 신부는 군중 한 모퉁이를 가리키며 "악마!"를 외쳤다.',
    view: 'top',   // 18 m 넓은 강당
    size: [18.0, 12.6], height: 6.0, cut: 's',
    floor: '#6b4a3a', floorTile: 0.6, floorStyle: 'tile', wall: '#d9d4c8', skirting: 0x5e4128,
    mood: 'day',
    ambience: ['crowd'],
    lights: [{ at: [9.0, 5.5, 6.3], color: '#fff4e0', power: 1.2, range: 12 }],
    start: [9.0, 10.9],
    startItems: ['redcopy'],
    items: {
      redcopy: { name: '붉은 명령서 사본', model: 'bulgeun-bongtu', look: '정란 앞으로 온 첫 명령서의 사본. 광화문국 소인 「13.5.3」. 퇴장 때 장송행진곡을 쳐라. 서명 「공작부인에게 칼을 던진 「도화역자」로부터」.' },
    },
    props: [
      ...rows,
      { model: 'judan', at: [9.0, 1.5], rot: 0, deco: true },
      { id: 'piano', model: 'grand-piano', at: [3.0, 3.4], rot: 0, opts: { open: true }, name: '그랜드 피아노',
        look: '피아니스트 김마리야가 울며 쓰러졌던 자리. 보면대에는 악보 두 가지, 뚜껑 위에는 그녀가 경찰에 내놓은 붉은 봉투 셋.' },
      { id: 'score', model: 'akbo-2', at: [2.35, 3.4], y: 1.0, rot: 90, opts: { open: 'funeral' }, name: '악보 두 가지',
        look: '멘델스존의 웨딩마치, 그 밑에 쇼팽의 장송행진곡 첫 장. 웨딩마치는 퇴장 첫머리 몇 마디에서 멎었고, 장송행진곡 쪽 모서리가 손때로 구겨졌다. 미리 겹쳐 둔 것이다.' },
      { id: 'letters', model: 'bulgeun-bongtu', at: [3.65, 3.4], y: 1.0, rot: -90, opts: { to: 'mariya' }, name: '마리야의 붉은 봉투 셋',
        look: `<div class="paper">김마리야 앞. 새빨간 봉투, 핏빛 편지지, 발신인 없음. 마리야는 임경부에게 "이상한 편지는 받은 일이 없다"고 했었다.
(가) 소인 「光化門 13.5.9」: 이번이 세 번째의 명령이다. 자연을 초월한 마술사의 재주를 너는 결혼식장에서 목격할 것이다.
(나) 소인 「光化門 13.5.4」: 백정란은 한 달 안에 피뭉치로 변해 버릴 운명이다.
(다) 소인 「光化門 13.5.6」: 정란의 사령(死靈)을 위하여 퇴장 때 너는 장송곡을 쳐라. 남에게 말하면 너도 같은 운명이다.
셋 모두 서명 「공작부인에게 칼을 던진 「도화역자」로부터」.</div>`,
        lock: {
          id: 'env', log: '붉은 봉투 넷의 소인을 맞췄다. 넷을 부친 곳은 광화문국이고, 식 전날의 명령은 마술사의 재주이다.', type: 'choice', labels: ['넷을 부친 우체국', '식 전날의 명령'],
          slotOptions: [['광화문국', '본정국', '서대문국'], ['장송곡', '정란의 죽음', '마술사의 재주']],
          answer: ['광화문국', '마술사의 재주'], maxTries: 3, button: '봉투를 맞대 본다',
          prompt: '정란의 사본과 마리야의 봉투 셋을 나란히 놓는다. <b>넷은 어느 우체국에서 부쳤고, 결혼식 전날 소인의 명령은 무엇을 예고했나.</b>',
          then: { set: 'env4', say: '넷 모두 광화문국 소인에 같은 핏빛 종이, 같은 서명. 5월 9일, 식 전날 소인의 셋째 명령은 장송곡이 아니라 "식장에서 마술사의 재주를 보게 되리라"였다. 편지를 쓴 자는 오늘 식장에서 무언가가 "보일" 것을 미리 알았다.' },
        } },
      { id: 'gyoui', model: 'gyoui', at: [7.6, 11.9], rot: 0, name: '출입구 옆 교의',
        look: '임경부가 신부를 여기 앉혀 두고, 하객을 한 사람씩 신부 앞으로 지나가게 했다. 신부는 고개를 저을 뿐이었다. "저기, 저기 이제 방금… 흰 두루마기를 입고……"',
        lock: {
          id: 'white', log: '신부가 본 흰 두루마기를 따졌다. 본 사람은 신부 혼자이고, 그가 나간 길은 없으며, 벗어 던진 두루마기도 없다.', type: 'choice', labels: ['흰 두루마기를 본 사람', '그가 나간 길', '벗어 던진 두루마기'],
          slotOptions: [['신부 혼자', '하객 몇', '경찰도'], ['앞문', '뒷문', '창', '없다'], ['찾았다', '없다']],
          answer: ['신부 혼자', '없다', '없다'], maxTries: 3, button: '수첩에 적는다',
          prompt: '봉쇄된 식장, 수백 명의 하객. <b>흰 두루마기를 본 사람은 누구였고, 그는 어디로 나갔으며, 벗어 던진 옷은 나왔나.</b><br><small>칸을 누르면 보기가 바뀐다.</small>',
        } },
      { id: 'book', model: 'bangmyeong-chaeksang', at: [10.4, 11.8], rot: 180, name: '하객 서명 명부',
        look: '하객마다 필적·주소·성명을 남기고 나갔다. 순사가 칸 끝에 연필로 적었다. "흰 두루마기를 보았나?" 수백 줄이 모두 「못 보았음」. 흰 두루마기 차림의 하객도 없다.',
        looks: [{ if: '$address', text: '「惠星專門學校長 黃世民 · 청운정 ××번지」. 한글 서명 옆에 영문으로 Sei-Min Hwang.' }],
        actions: [{ label: '황세민의 명함을 대고 명부를 넘긴다', if: 'has:hwcard&!$address', set: '$address', say: '명함의 「黃世民」과 같은 필적을 찾아 명부를 넘겼다. 신랑 쪽 하객 줄, 「惠星專門學校長 黃世民 · 청운정 ××번지」. 한글 서명 옆에 영문 Sei-Min Hwang을 덧붙였다. 소사도 모르던 집 주소가 여기 있었다.' }] },
      { id: 'det', model: 'common:person', at: [12.0, 11.7], rot: 0, opts: { top: 'coat', topColor: '#3a3a3c', bottom: 'pants', bottomColor: '#3a3a3c', hat: 'bowler', hatColor: '#2a2a2a', height: 1.72 }, name: '뒷문의 사복 형사',
        look: '임경부의 사복 형사. "앞문 하나, 뒷문 둘, 문마다 우리가 하나씩 식 시작 전부터 섰습니다. 비명 뒤로는 문을 닫았고요. 나간 사람은 하나도 없습니다."' },
      { id: 'win', model: 'yang-deulchang', at: [0, 6.3], rot: 90, opts: { sill: 1.5, view: 'day' }, name: '서벽의 높은 창',
        look: '창대가 어깨보다 높은 1.5 m. 걸쇠는 안에서 걸린 채 먼지가 앉았다. 밖은 2층 높이, 앞뜰에 자동차가 빽빽하고 운전수들이 담배를 피운다.' },
      { model: 'yang-deulchang', at: [0, 3.0], rot: 90, opts: { sill: 1.5, view: 'day' }, deco: true },
      { model: 'yang-deulchang', at: [0, 9.6], rot: 90, opts: { sill: 1.5, view: 'day' }, deco: true },
      { id: 'wreath', model: 'hwahwan', at: [17.5, 6.0], rot: -90, name: '축하 화환',
        look: '백합과 국화의 화환이 벽을 따라 늘어섰다. 리본마다 축 결혼.',
        actions: [{ label: '화환 뒤와 피아노 밑, 단상 뒤를 뒤진다', if: '!search', set: 'search', say: '화환 뒤에는 떨어진 리본뿐, 피아노 밑에는 악보 넘김 쪽지, 단상 뒤에는 주례의 지팡이. 흰 두루마기 한 자락 나오지 않는다. 형사들도 이미 다 뒤졌다.' }] },
      { model: 'hwahwan', at: [5.2, 0.5], rot: 0, deco: true },
      { model: 'hwahwan', at: [12.8, 0.5], rot: 0, deco: true },
      { model: 'hwahwan', at: [17.5, 9.0], rot: -90, deco: true },
      { model: 'yang-ssangmun', at: [6.0, 12.6], rot: 180, deco: true },
      { model: 'yang-ssangmun', at: [12.0, 12.6], rot: 180, deco: true },
      { model: 'yang-ssangmun', at: [18.0, 2.4], rot: -90, deco: true },
    ],
    solution: '봉투: 광화문국 / 마술사의 재주(13.5.9 소인의 셋째 명령). 결론: 신부 혼자 / 없다 / 없다. 명부의 수백 줄이 모두 못 보았다. 세 문엔 식 전부터 형사가 섰고, 창은 안에서 잠긴 채 먼지가 앉았다. 화환 뒤에도 피아노 밑에도 벗어 던진 옷은 없었다.',
    hints: [
      '피아노 위 붉은 봉투 셋과 가방의 사본을 견주세요. 교의, 명부, 뒷문의 형사, 서벽 창, 화환 뒤까지 하나씩 보세요.',
      '봉투 넷의 소인을 읽고 결혼식(5월 10일) 전날 것을 찾으세요. 흰 두루마기는 명부의 연필 칸, 세 문의 형사, 창의 걸쇠, 화환 뒤 수색이 말해 줍니다.',
      '봉투 소인에서 결혼식 전날 날짜의 것을 가려 우체국과 셋째 명령을 읽으세요. 흰 두루마기는 명부 연필 칸, 세 문의 형사, 창의 걸쇠와 먼지, 화환·피아노 밑 수색을 차례로 보고 누가 보았는지, 나간 길이 있는지, 벗은 옷이 있는지 정하세요.',
    ],
    fragment: {
      title: '흰 두루마기',
      text: '흰 두루마기를 본 사람은 신부 하나뿐이다. 그는 문으로도 창으로도 나가지 않았고, 벗어 던진 옷도 나오지 않았다. 그날 저녁 신문은 처음으로 그 이름을 실었다. 금강산 백도사의 소년승, 복수귀 해월.<br><br>보름 남짓 뒤 밤 여덟 시, 삼청동 백영호 저택 아뜨리에의 커튼에 두 그림자가 비쳤다. 서장의 주선으로 나는 이튿날 아침 처음 그 아뜨리에에 들어섰다.',
    },
  });
})();
