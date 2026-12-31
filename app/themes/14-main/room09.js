// 〈마인〉 방 9: 삼청동 정원 — 은행잎 사이로 떨어진 붉은 봉투가 어느 들창에서 왔는지, 뛰어 올라갔을 때 그 방이 어떠했는지, 떨어뜨린 자가 어디로 나갔는지 적는다(선택 3칸).
// 근거: design/puzzles/14-main.md 「방 계획 9」, design/themes/14-main.md 「공간 9」(22 × 18 m 가운데 집 남쪽 16 × 12 m만), 원작 6·14·23장. 검사: tools/puzzles/14-main/room09.py
(() => {
  const wall = [1.5, 4.5, 7.5, 13.5, 15.0].map((x) => ({ model: 'golmok-dam', at: [x, 11.8], rot: 180, opts: { h: 3.0 }, deco: true }));

  G.registerRoom('14-main', 9, {
    title: '삼청동 정원',
    place: '백씨 저택의 정원',
    intro: '남수가 죽은 이튿날 아침, 은행나무 밑 벤치. 정란과 문학수가 ×천 이야기를 하던 참에 은행잎 사이로 붉은 것이 팔락팔락 떨어졌다.',
    view: 'top', outdoor: true,
    size: [16, 12], height: 4.0,
    floor: '#5d7a3e', floorTile: 1.0, floorStyle: 'grass',
    buildings: [{ rect: [0, 0, 16, 2.0], h: 9.6, roof: 'hip', roofH: 2.4, axis: 'x', wall: '#d8d0bc', roofColor: '#4e5053', plinth: '#857f74' }],   // 삼청동 3층 양옥의 남쪽 면
    mood: 'day',
    ambience: ['wind'],
    start: [8.0, 7.3],
    startItems: ['sucheop', 'photo2'],
    items: {
      sucheop: { name: '남수의 수첩', model: 'namsu-sucheop', look: '어젯밤 남수의 피 묻은 포켓에서 내가 챙긴 수첩. 사진을 끼운 쪽에 남수의 글씨로 ‘부부암의 비밀’이 여기저기 너저분하게 가득하다. 어디를 다녀왔는지는 한 줄도 없다.' },
      photo2: { name: '명함판 처녀 사진', model: 'myeonghampan-sajin', look: '부옇게 바랜 시골 처녀의 상반신. 머리를 길게 땋아 늘였다. 근 삼십 년 전에 찍은 것이다. 수집실 불상 뒤 로켓 속 처녀와 같은 얼굴이다.' },
      ginkgo: {
        name: '은행잎 사이의 붉은 봉투', model: 'eunhaengip-hyeopbak',
        look: `<div class="paper">유불란과 오상억에게.
손을 떼라. 너와 은몽의 관계보다도 오상억과 은몽의 관계가 열 배나 스무 배나 더 깊어졌다. 나의 계획은 기계처럼 정확하게 한 걸음씩 나아간다. 나는 항상 너희들과 같이 있다!
─ 해 월</div>`,
      },
    },
    props: [
      ...wall,
      { id: 'tree', model: 'eunhaeng-namu', at: [9.4, 4.8], rot: 0, solid: false, name: '은행나무',
        look: '초여름 잎이 무성한 은행나무. 가지 하나가 2층 들창까지 뻗었다. 그 가지는 팔뚝 굵기이고, 끝의 잎 하나 상하지 않았다.',
        actions: [{ label: '봉투가 떨어진 자리에서 올려다본다', if: '!up', set: 'up', say: '은행 가지 사이로 2층 들창 하나가 활짝 열려 있다. 바로 그 밑이다. 다른 들창은 모두 닫혔다.' }] },
      { id: 'envp', model: 'eunhaengip-hyeopbak', at: [8.7, 6.0], rot: 15, take: 'ginkgo', name: '잔디 위의 붉은 봉투', look: '범나비처럼 팔락이며 잔디에 내려앉은 새빨간 봉투.' },
      { id: 'sujip', model: 'yang-deulchang', at: [9.4, 2.0], y: 3.6, rot: 0, opts: { open: true, view: 'day' }, name: '열린 2층 들창',
        look: '안쪽으로 불상의 금빛 어깨와 석고상의 흰 머리가 보인다. 두 물건이 나란히 서 있던 방은 어디였더라.' },
      { id: 'entry', model: 'yang-ssangmun', at: [12.5, 2.0], rot: 0, opts: { glass: true }, name: '현관',
        look: '현관에서 신을 벗고 올라가면 복도, 왼편으로 꺾어 층층대. 2층 복도에는 남수의 방, 응접실, 수집실이 차례로 있다.',
        actions: [{ label: '현관으로 뛰어 들어가 2층 수집실까지 올라간다', if: '!run', set: 'run', say: '현관, 복도 왼편, 층층대, 2층 복도. 남수의 방은 시신을 모신 채 문이 닫혔다. 응접실은 임경부와 형사들이 문을 닫고 회의 중이다. 복도 끝 수집실 문이 방싯 열렸다. 안에는 아무도 없다. 열린 들창으로 은행 가지가 들이밀 뿐이다.' }] },
      { id: 'bench', model: 'eunhaeng-bench', at: [9.4, 6.9], rot: 0, name: '은행나무 밑 벤치',
        look: '정란과 문학수, 그리고 내가 앉아 있던 벤치. 봉투는 우리 발치에 떨어졌다.',
        lock: {
          need: { proof: 'run', seen: ['sujip'], say: '열린 들창을 살피고 현관에서 위층까지 올라가 방의 순서를 확인하자.' },
          id: 'drop', log: '불상과 석고상이 보인 창은 복도 끝 수집실이다. 뛰어 올라갔을 땐 빈방에 문이 열려 있었다. 잎이 온전하니 사람은 복도로 빠졌다.', type: 'choice', labels: ['봉투가 떨어진 들창', '내가 닿았을 때 그 방', '떨어뜨린 자가 나간 길'],
          slotOptions: [['수집실', '응접실', '남수의 방'], ['비어 있었다', '누가 있었다'], ['문으로 복도', '은행나무 가지']],
          answer: ['수집실', '비어 있었다', '문으로 복도'], maxTries: 3, button: '들창을 찾는다',
          prompt: '은행잎 사이로 떨어진 봉투를 거슬러 가자. 어느 방 들창에서 왔으며 올라갔을 때 안은 어땠나? 나갈 길도 짚자.',
        } },
      { id: 'mun', model: 'common:person', at: [10.8, 7.2], rot: 180, opts: { top: 'coat', topColor: '#6a6a62', bottom: 'pants', bottomColor: '#4a4a44', hair: 'short', hairColor: '#1a1412', height: 1.72 }, name: '문학수',
        look: '정란의 약혼자, 유순한 얼굴의 의학박사. "봉투가 떨어지기 전까지 정원에는 우리 셋뿐이었습니다. 정문 순사도 아무도 들이지 않았고요."' },
      { id: 'wallp', model: 'golmok-dam', at: [10.5, 11.8], rot: 180, opts: { h: 3.0 }, name: '\'풀\' 쪽 담장',
        look: '담 너머가 이끼 낀 푸른 못, \'풀\'이다. 폭풍우 밤 임경부가 이 담장 밑에서 거무스름한 그림자를 보고 경찰을 풀었다. 그 그림자는 나였다. 은몽이 걱정되어 삼청공원 둘레를 서성이던 유불란.' },
      { model: 'pool-mot', at: [12.5, 12.2], rot: 180, deco: true },
      { model: 'yang-deulchang', at: [3.0, 2.0], rot: 0, opts: { curtain: 'closed', view: 'day' }, deco: true },
      { model: 'yang-deulchang', at: [6.4, 2.0], rot: 0, opts: { view: 'day' }, deco: true },
      { model: 'yang-deulchang', at: [4.2, 2.0], y: 3.6, rot: 0, opts: { view: 'day' }, deco: true },
      { model: 'yang-deulchang', at: [14.4, 2.0], y: 3.6, rot: 0, opts: { view: 'day' }, deco: true },
    ],
    solution: '수집실 / 비어 있었다 / 문으로 복도. 열린 들창 안쪽은 불상과 석고상, 수집실이다. 뛰어 올라갔을 때 수집실 문은 방싯 열렸고 아무도 없었다. 팔뚝만 한 가지는 잎 하나 상하지 않았으니, 떨어뜨린 자는 문으로 복도에 나가 집 안 어딘가로 스며들었다.',
    hints: [
      '잔디 위 봉투를 줍고, 봉투가 떨어진 자리에서 은행나무를 올려다보세요. 열린 들창을 살피고, 현관으로 뛰어 올라가 보세요.',
      '열린 들창 안쪽에 무엇이 보이나요? 올라갔을 때 그 방에 누가 있었나요? 은행나무 가지는 사람을 견딜 만한가요?',
      '열린 들창 안쪽에 무엇이 보이는지로 방을 가리고, 뛰어 올라갔을 때 문과 방의 상태로 그때 방 안을 정하세요. 은행나무 가지가 사람을 견디는지는 가지의 굵기와 잎의 상태를 보아 판단하고, 그렇지 않으면 남은 길이 어디인지 이으세요.',
    ],
    fragment: {
      brief: '봉투가 떨어지자마자 뛰어올라갔는데 방은 벌써 비었다. 들창에서 보인 것이 전부일까? 단도가 꽂힌 응접실도 다시 보기로 했다.',
      title: '공동전선',
      text: '봉투를 떨어뜨린 자는 바깥이 아니라 이 집 안 복도로 나갔다. 정원에는 우리 셋뿐이었다. 그는 정말 "우리와 같이" 있다.<br><br>그날 오후 이층 응접실에서 공동전선이 섰다. 임경부는 은몽과 정란을 지키고, 나는 금강산 쪽 해월의 행적을 맡았다. 남수가 다녀온 곳, 평안남도 ×천읍은 오상억이 자청했다. 저녁 차를 타러 관철동 사무소로 돌아가는 그를 나는 따라갔다. 열흘 전 밤안개 속, 그의 응접실 의자에 단도가 꽂혔던 일을 그 방에서 다시 보고 싶었다.',
    },
  });
})();
