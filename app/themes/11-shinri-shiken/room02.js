// 〈심리시험〉 방 2: 안방과 다실 — 검증 약도의 ×印, 茶の間의 차 도구, 女中의 진술로 본 3일·4일의 방, 찢어진 小町의 얼굴, 방석의 구멍으로 그날 이 방의 일을 적는다(선택형 4칸).
// 근거: design/puzzles/11-shinri-shiken.md 「방 2」, design/themes/11-shinri-shiken.md 「방 2」 배치표, 원작 1절(床の間 화분), 2절(襖·屏風·座蒲団·「あいにく女中が居りませんので」), 6절(屏風은 抵当, 4일 저녁 반입).
// 시각 셋: 지금(11월 7일) / 3일 오후 / 4일 저녁 — 가방의 검증 약도 綴り에 묶인 女中 진술을 읽어 바꾼다.
// 검사: tools/puzzles/11-shinri-shiken/room02.py
(() => {
  const GHOST = (id, at, rot, opts, name, look, cond) => ({ id, model: 'common:person', at, rot, solid: false, if: cond, opts: Object.assign({ ghost: true, ghostColor: '#cfd8ff' }, opts), name, look });
  const OLD = { top: 'coat', topColor: '#5a4a44', bottom: 'skirt', bottomColor: '#3e3430', hair: 'bob', hairColor: '#b8b2a8', skin: '#e8cdb0', height: 1.42 };
  const JOCHU = { top: 'coat', topColor: '#4a5a6a', bottom: 'skirt', bottomColor: '#2e3440', hair: 'bob', hairColor: '#1e1814', skin: '#f0d0b0', height: 1.48 };
  const NOW = '@now';

  G.registerRoom('11-shinri-shiken', 2, {
    title: '안방과 다실',
    intro: '中廊下를 지나 奥座敷에 들었다. 다다미 여덟 장, 그날 저녁 검증이 끝난 뒤 봉인된 채라 숯도 찻잎도 그날 오후의 것이다.',
    place: '노파의 안방',
    view: 'top',   // 奥座敷와 茶の間이 칸막이·襖로 이어져 조감이 낫다
    size: [7.28, 4.55], height: 2.6, cut: 's',
    floor: '#8a6a48', floorStyle: 'boards', floorTile: 0.91, wall: '#b9a17a', skirting: 0x5a4630,
    mood: 'day', moodBy: { d4: 'lamp' },
    ambience: ['clock'],
    phases: [
      { id: 'now', label: '11월 7일', note: '— 지금, 봉인을 뗀 방' },
      { id: 'd3', label: '11월 3일 오후', note: '— 女中의 진술' },
      { id: 'd4', label: '11월 4일 저녁', note: '— 女中의 진술' },
    ],
    phase0: 'now',
    lights: [
      { at: [4.6, 1.6, 4.1], color: '#fff3dc', power: 0.6, range: 4 },
      { at: [4.55, 1.9, 2.73], color: '#ffd9a0', power: 1.2, range: 4.5, if: '@d4' },
    ],
    start: [4.6, 2.4],
    startItems: ['kenshozu'],
    partitions: [
      { from: [0, 0.89], to: [4.55, 0.89], h: 2.6, t: 0.04, color: '#b9a17a' },
      { from: [2.71, 0.91], to: [2.71, 2.73], h: 2.6, t: 0.04, color: '#b9a17a' },
    ],
    items: {
      kenshozu: {
        name: '검증 약도 綴り', model: 'kensho-zu',
        look: '<div class="paper">檢證見取圖 — 大正十三年十一月五日<br>(북을 위로) 위: 押入·中廊下 / 오른쪽: 床ノ間·床脇, 床ノ間에 植木鉢(○) / 아래: 障子 / 왼쪽: 茶の間 쪽 襖, 그 위쪽 곁에 屏風(V).<br>방 가운데 火鉢, 座蒲團 셋.<br>점선 동그라미와 「×印 被害者倒臥ノ位置」 — <b>왼쪽 襖 바로 앞</b>, 屏風 아래 끝에서 한 자 남짓.</div><p>뒤에 女中(お竹, 열아홉, 田舎者라 말이 서툴지만 정직하다)의 진술 발췌가 묶여 있다. 11월 3일 오후와 4일 저녁 대목에 선생의 붉은 줄이 있다.</p>',
        actions: [
          { label: '女中 진술: 11월 3일 오후 대목을 읽는다', if: '!@d3', phase: 'd3', say: '진술: 3일 오후 세 시쯤, 斎藤 씨의 친구 蕗屋 씨가 와서 奥様께 인사드리겠다며 奥座敷에 드셨다. 반 시간쯤 이야기하셨다. 차는 제가 냈다.' },
          { label: '女中 진술: 11월 4일 저녁 대목을 읽는다', if: '!@d4', phase: 'd4', say: '진술: 4일 저녁 다섯 시 반쯤, 돈을 빌리러 온 분이 金屏風을 짊어지고 와서 抵當으로 두고 갔다. 奥様은 전등 아래서 구석구석 살피시고 「疵ひとつない」 하셨다. 제가 거들어 茶の間 襖 곁에 세웠다.' },
          { label: '지금(11월 7일)으로 돌아온다', if: '!@now', phase: 'now', say: '綴り를 덮었다. 봉인을 뗀 방의 냄새가 돌아온다. 꺼진 숯과 화분 흙.' },
        ],
      },
      kashikin: {
        name: '노파의 貸金帳', model: 'kashikin-cho',
        look: '<div class="paper">大正十三年 貸金帳<br>…<br>十月廿八日　一 金五拾圓也　證文　――<br>十一月四日夕　一 金參百圓也　<b>抵當 金屏風二曲一隻（六歌仙）</b>　――　第十七號　<i>（곁에 작은 글씨로）無疵</i></div><p>노파가 확실한 지인에게 小金을 빌려주고 적어 둔 장부. 마지막 기입이 4일 저녁의 병풍이다. 빌린 사람 이름은 「――」. 선생이 증거로 가져오라 했다.</p>',
      },
      aburagami: {
        name: '빈 油紙', model: 'aburagami', opts: { state: 'empty' },
        look: '기름 먹인 누런 종이 한 장과 麻紐. 펼쳐 보면 네모난 접힌 자국이 깊게 배어 있다. 지폐 묶음을 오래 싸 두었던 자국이다. 속은 비었다. 斎藤는 이 꾸러미에서 지폐를 꺼내 腹巻에 넣었다고 했다.',
      },
    },
    props: [
      { model: 'tatami-6', at: [1.365, 2.73], rot: 90, deco: true },
      { model: 'tatami-8', at: [4.55, 2.73], rot: 0, deco: true },

      // ── 북쪽: 押入와 中廊下 쪽 襖 ──
      { id: 'oshi', model: 'oshiire', at: [5.46, 0], rot: 0, name: '押入',
        look: '奥座敷 북쪽 押入. 이부자리와 고리짝이 가지런하다. 경찰 기록에도 「物色ノ跡ナシ」 — 뒤진 흔적이 없다. 손님용 座蒲団 몇 장이 위 칸에 쌓여 있다.' },
      { model: 'fusuma', at: [3.64, 0.91], rot: 0, deco: true },
      { model: 'fusuma', at: [0.91, 0.91], rot: 0, deco: true },
      { model: 'kabe', at: [2.275, 0.91], rot: 0, opts: { w: 0.91 }, deco: true },
      { model: 'kabe', at: [6.825, 0], rot: 0, opts: { w: 0.91 }, deco: true },

      // ── 奥座敷 서쪽: 병풍과 茶の間 쪽 襖 ──
      { model: 'kabe', at: [2.73, 1.82], rot: 90, deco: true },
      { id: 'byobu', model: 'byobu-rokkasen', at: [3.05, 1.82], y: 0.055, rot: 90, if: '!@d3', state: { torn: '!@d4' }, name: '六歌仙 金屏風',
        look: '二枚折의 금병풍. 금박이 오래되어 칙칙하다. 오른쪽(북쪽) 짝에 僧正遍昭·在原業平·文屋康秀, 왼쪽(남쪽) 짝에 喜撰法師·大友黒主·小野小町. 가인마다 이름을 적은 色紙形이 있다.',
        looks: [
          { if: NOW, text: '왼쪽 짝 바깥 끝, <b>小野小町의 얼굴</b>이 한 치쯤 찢어져 종이가 들떴다. 칼로 그은 곧은 금이 아니라 손톱에 걸려 뜯긴 듯 들쭉날쭉하다. 높이는 허리께. 왼쪽 짝 남쪽 끝은 茶の間 쪽 襖에서 팔 하나 거리다.' },
          { if: '@d4', text: '女中의 진술: 등불 아래 노파가 구석구석 살피고 「疵ひとつない」. 小町의 얼굴도 말끔하다.' },
          { if: 'byoback', text: '뒷면 縁에 붙은 종이 쪽지: 「十一月四日 預」.' },
        ],
        actions: [{ label: '병풍 뒤를 들여다본다', if: '!byoback', set: 'byoback', say: '병풍을 조금 당겨 뒤를 보았다. 縁에 종이 쪽지가 붙어 있다. 「十一月四日 預」. 노파의 물건이 아니라 맡아 둔 물건이다.' }] },
      { id: 'chafusuma', model: 'fusuma', at: [2.73, 3.64], rot: 90, opts: { ranma: true }, state: { open: 'chaopen' }, name: '茶の間 쪽 襖',
        look: '奥座敷 서쪽, 茶の間으로 가는 襖. 위에 筬欄間. 바로 북쪽 곁에 병풍이 서 있다.',
        looks: [{ if: 'mapped', text: '수첩: 약도의 ×印이 바로 이 襖 앞이다. 노파는 茶の間으로 가려고 이 襖를 열려던 참이었다.' }],
        actions: [{ label: '襖를 연다', if: '!chaopen', set: 'chaopen', say: '襖를 옆으로 밀었다. 「スーッ」. 茶の間의 長火鉢이 보인다.' }],
        use: { kenshozu: { set: 'mapped', say: '약도를 펴 들고 방을 맞춰 보았다. 위가 북, 오른쪽이 床の間. 그렇다면 왼쪽 襖는 이 茶の間 쪽 襖다. 점선 동그라미와 ×印은 <b>바로 이 襖 앞</b>, 병풍 남쪽 끝에서 한 자 남짓. 다다미에는 아무 흔적도 없다.' } } },

      // ── 동쪽: 床脇와 床の間 ──
      { id: 'tokowaki', model: 'tokowaki', at: [7.28, 1.82], rot: -90, state: { open: 'jibukuro' }, name: '床脇',
        look: '床の間 옆 칸. 위에 天袋, 가운데 違い棚, 아래 地袋.',
        actions: [{ label: '地袋를 열어 본다', if: '!jibukuro', set: 'jibukuro', say: '地袋의 작은 襖를 열었다. 渋紙 표지의 縦帳 한 권.' }] },
      { id: 'kashiprop', model: 'kashikin-cho', at: [6.55, 2.05], y: 0.08, rot: -90, if: 'jibukuro', take: 'kashikin', name: '地袋 속 장부',
        look: '渋紙 표지에 「大正十三年 貸金帳」. 노파의 장부다.' },
      { model: 'tokonoma', at: [7.28, 3.64], rot: -90, deco: true },
      { id: 'pot', model: 'uekibachi', at: [6.85, 3.64], y: 0.205, rot: -90, opts: { cash: false }, state: { pulled: 'pulled' }, name: '床の間의 큰 화분',
        look: '흰 바탕에 남빛 染付의 큰 瀬戸 화분, 盆栽 黒松. 斎藤가 말한 은닉처다. 이끼가 엉성하게 덮였다. 한 번 뽑혔다 서둘러 다시 심긴 흙이다.',
        looks: [{ if: 'pulled', text: '흙째 뽑힌 소나무가 옆에 눕고 화분 밑바닥이 드러났다. 밑바닥에 빈 油紙 한 장.' }],
        actions: [
          { label: '소나무를 흙째 뽑아 본다', if: '!pulled', set: 'pulled', say: '소나무 밑동을 잡고 들었다. 뿌리흙이 통째로 쑥 빠진다. 화분 밑바닥에 누런 油紙 한 장이 깔려 있다. 그 위에 아무것도 없다.' },
          { label: '소나무를 도로 심는다', if: 'pulled', unset: 'pulled', say: '뿌리흙을 화분에 도로 앉히고 이끼를 덮었다. 누가 그랬든, 이렇게 하면 겉으로는 아무도 모른다.' },
        ] },
      { id: 'abura', model: 'aburagami', at: [6.85, 3.25], y: 0.205, rot: -90, opts: { state: 'empty' }, if: 'pulled', take: 'aburagami', name: '빈 油紙',
        look: '화분 밑바닥에서 나온 빈 油紙와 麻紐.' },

      // ── 남쪽: 縁側 쪽 障子 ──
      { id: 'shojiS', model: 'shoji', at: [3.64, 4.55], rot: 180, opts: { lit: true }, name: '縁側 쪽 障子',
        look: '縁側으로 나가는 障子. 바깥 해가 종이를 희게 밝힌다.',
        lock: {
          id: 'okuzashiki', log: '검증 약도의 ×印과 茶の間의 차 도구로 안방을 읽었다. 노파는 茶の間 쪽 襖 앞에서 쓰러졌고, 손님에게 차를 끓이러 가던 참이었다. 병풍의 상처는 노파의 손끝에서 났고 방석의 구멍은 칼이 냈다.', type: 'choice', button: '수첩에 적고 縁側으로',
          labels: ['노파가 쓰러진 곳', '그때 하려던 일', '병풍의 상처', '방석의 구멍을 낸 것'],
          slotOptions: [
            ['床の間 앞', '茶の間 쪽 襖 앞', '縁側 障子 앞', '中廊下 襖 앞'],
            ['차를 끓이러', '손님을 배웅하러'],
            ['들여올 때부터', '노파의 손끝', '범인의 칼'],
            ['칼', '부젓가락', '송곳'],
          ],
          answer: ['茶の間 쪽 襖 앞', '차를 끓이러', '노파의 손끝', '칼'], maxTries: 3,
          prompt: '선생에게 보낼 현장 메모.<br>① 노파가 쓰러진 곳 ② 그때 노파가 하려던 일 ③ 병풍의 상처는 어떻게 생겼나 ④ 방석의 구멍을 낸 것.',
        } },
      { model: 'shoji', at: [5.46, 4.55], rot: 180, opts: { lit: true }, deco: true },

      // ── 奥座敷 가운데 ──
      { id: 'zabu1', model: 'zabuton', at: [3.45, 3.95], y: 0.055, rot: 20, opts: { pierced: true }, if: NOW, name: '襖 앞의 座蒲団',
        look: '茶の間 쪽 襖 앞에 비뚜름히 놓인 손님용 紫 銘仙 座蒲団. 가운데에 <b>한 치 남짓 납작하게 갈라진 구멍</b> 하나, 둘레에 마른 흑갈색 얼룩. 둥근 구멍이 아니다. 얇고 넓적한 날이 지나간 자리다.' },
      { id: 'zabu2', model: 'zabuton', at: [5.75, 3.55], y: 0.055, rot: -90, name: '床の間 앞 上座의 座蒲団',
        look: '床の間을 등진 上座의 손님용 座蒲団. 누군가 이 자리에 앉았다.' },
      { model: 'zabuton', at: [4.6, 3.3], y: 0.055, rot: 90, opts: { color: 'b' }, deco: true },
      { id: 'hibachi', model: 'hibachi', at: [5.15, 3.05], y: 0.055, rot: 0, opts: { lit: false }, name: '桐 火鉢',
        look: '오동나무 火鉢. 재 위에 火箸 한 쌍이 나란히 꽂혀 있다. 둥근 쇠막대에 끝이 뭉툭하다. 경찰 기록에도 「火箸 二本 異狀ナシ」.' },
      { model: 'denki-kasa', at: [4.55, 2.73], y: 1.98, state: { lit: '@d4' }, deco: true },

      // ── 茶の間 ──
      { id: 'naga', model: 'nagahibachi', at: [1.4, 2.6], y: 0.055, rot: 0, opts: { lit: false }, name: '長火鉢',
        look: '茶の間의 느티 長火鉢. 鉄瓶에 물이 그득하다. 재 속의 숯은 그날 오후에 묻어 둔 채 다 사위었다. 경찰 말로는 그날 저녁 鉄瓶이 아직 미지근했다고 한다.' },
      { id: 'chaki', model: 'chaki-bon', at: [1.21, 2.6], y: 0.425, rot: 0, opts: { used: false }, name: '猫板 위의 찻그릇',
        look: '丸盆에 朱泥 急須와 흰 湯呑 둘. 急須 뚜껑을 열어 보니 <b>마른 찻잎</b>이 들어 있을 뿐 물을 부은 적이 없다. 湯呑도 둘 다 말라 있다. 손님에게 낼 차를 막 끓이려던 참이다. 그날 女中은 심부름으로 집에 없었다.' },
      { id: 'tansu', model: 'chadansu', at: [0.24, 3.75], y: 0.055, rot: 90, state: { open: 'tansuopen' }, name: '茶箪笥',
        look: '桑 茶箪笥. 찻잎 통과 과자 그릇.',
        looks: [{ if: 'tansuopen', text: '아래 칸에 바느질 상자와 目打ち(송곳) 하나. 끝이 둥글고 가늘다. 송곳이라면 동그란 구멍이 났을 것이다.' }],
        actions: [{ label: '아래 문을 열어 본다', if: '!tansuopen', set: 'tansuopen', say: '아래 여닫이를 열었다. 바느질 상자와 目打ち가 보인다.' }] },
      { id: 'butsu', model: 'butsudan', at: [0.3, 1.55], y: 0.055, rot: 90, name: '仏壇',
        look: '黒檀 仏壇. 금빛 잔글씨의 位牌 하나. 官吏였던 남편의 것이다. 자식이 없다는 노파는 이 앞에서 「ただもうお金がたよりだ」 하고 말하곤 했다고 한다.' },
      { model: 'shoji', at: [1.365, 4.55], rot: 180, opts: { sill: 0.75, lit: true }, deco: true },
      { model: 'denki-kasa', at: [1.365, 2.73], y: 1.88, opts: { lit: false }, deco: true },

      // ── 女中의 진술 속 사람들 ──
      GHOST('g3old', [4.6, 3.1], 90, OLD, '노파(3일, 진술)', '女中의 진술 속 노파. 늘 앉는 자리에서 손님을 맞는다. 「斎藤がお世話に…」', '@d3'),
      GHOST('g3guest', [5.75, 3.35], -90, { top: 'coat', topColor: '#1d1d20', bottomColor: '#1d1d20', hat: 'cap', hatColor: '#18181b', hair: 'short', hairColor: '#1a1816', height: 1.66 }, '斎藤의 친구 학생(3일, 진술)',
        '女中의 진술 속 손님. 「斎藤さんのお友達の蕗屋さん」. 제복에 学生マント, 角帽. 床の間 앞 上座에 앉아 반 시간쯤 세상 이야기를 했다. 이 날 이 방에 <b>병풍은 없었다</b>. 茶の間 쪽 襖 곁은 맨 모래벽이다.', '@d3'),
      GHOST('g3jochu', [3.3, 3.6], 90, JOCHU, '女中 お竹(3일, 진술)', '茶の間 쪽 襖를 열고 찻쟁반을 들여왔다. 그날은 女中이 집에 있었다.', '@d3'),
      GHOST('g4jochu', [3.4, 2.7], 0, JOCHU, '女中 お竹(4일, 진술)', '병풍을 茶の間 襖 곁에 세우는 것을 거들었다. 세운 자리는 지금과 같다.', '@d4'),
      GHOST('g4man', [3.6, 1.6], 90, { top: 'coat', topColor: '#4a4238', bottomColor: '#3a342c', hat: 'bowler', hatColor: '#2a2420', hair: 'short', hairColor: '#2a2420', height: 1.64 }, '병풍을 맡긴 사람(4일, 진술)',
        '돈을 빌리러 온 사람. 女中은 이름을 모른다. 金屏風을 짊어지고 와서 抵當으로 두고 300엔을 빌려 갔다. 노파가 등불 아래 구석구석 살피고 「疵ひとつない」.', '@d4'),
      GHOST('g4old', [4.4, 2.2], -90, OLD, '노파(4일, 진술)', '전등 아래 병풍을 한 치 한 치 살핀다. 「疵ひとつない」.', '@d4'),
    ],
    solution: '茶の間 쪽 襖 앞 / 차를 끓이러 / 노파의 손끝 / 칼. ×印은 茶の間 쪽 襖 바로 앞이다. 茶の間엔 물 담긴 鉄瓶, 마른 찻잎만 든 急須, 마른 湯呑 둘 — 손님에게 차를 내려던 참이고, 손님은 아직 차를 마시지도 않았다. 병풍은 4일 저녁 「疵ひとつない」 상태로 들어왔고(貸金帳에도 「無疵」), 지금의 상처는 들쭉날쭉 뜯긴 모양으로 쓰러진 자리에서 팔 하나 거리다. 방석 구멍은 납작하게 갈라졌고 火箸·송곳은 둥글다.',
    hints: [
      '가방의 검증 약도 綴り를 들고 방 안의 맞는 자리에 써 보세요. 綴り에 묶인 女中 진술(3일·4일)을 읽어 그날의 방을 보세요. 茶の間의 長火鉢과 찻그릇, 병풍(앞과 뒤), 襖 앞 방석, 火鉢의 火箸, 茶箪笥 안을 보세요.',
      '약도는 위가 북, 오른쪽이 床の間입니다. ×印이 있는 襖 너머에는 무엇이 준비되어 있었나요. 병풍은 4일 저녁 들여올 때 어땠고, 지금 상처는 어떤 모양이며 쓰러진 자리와 얼마나 떨어졌나요. 방석 구멍의 모양과 火箸·송곳의 끝을 견주세요.',
      '약도에서 ×印이 가리키는 자리의 襖 너머에는 무엇이 준비되어 있었는지, 그것이 노파가 하려던 일을 말합니다. 병풍은 4일 저녁에 들어올 때의 상태와 지금의 상처 모양, 쓰러진 자리와의 거리를 견주세요. 방석의 구멍은 그 모양과 火箸·송곳의 끝 모양을 대어 무엇이 낸 것인지 정하세요.',
    ],
    fragment: {
      title: '여섯 歌仙',
      text: '「あいにく女中が居りませんので」 — 노파는 그렇게 말하고 차를 끓이러 일어섰을 것이다. 茶の間 쪽 襖를 열려고 몸을 굽힌 그때.<br><br>나는 小町의 들뜬 종이를 손끝으로 눌러 보려다 그만두었다. 이 병풍은 그날 전날 저녁, 상처 하나 없이 이 방에 들어왔다. 그리고 다음 날 낮, 쓰러지는 손끝이 이 얼굴을 뜯었다.<br><br>화분 밑은 비어 있다. 斎藤가 가져간 것은 얼마였을까. 처음부터 얼마가 있었는지는 노파 말고 아무도 모른다.',
    },
  });
})();
