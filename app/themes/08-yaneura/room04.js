// 〈천장 위의 산책자〉 방 4: 엔도의 방 — 遠藤이 변소에 간 사이 창밖을 살피고 押入 위 行李의 밑바닥에서 병을 꺼낸 뒤, 무너진 옷가지를 결벽한 주인의 규칙(큰 것을 아래)대로 되쌓는다(순서형 4칸).
// 근거: design/puzzles/08-yaneura.md 「방 4」, design/themes/08-yaneura.md 「방 4」 배치표, 원작 三·四·五.
// 번역(12-03): 尺 → 자, 寸 → 치, 押入 → 벽장, 襖 → 맹장지, 行李 → 고리짝.
// 검사: tools/puzzles/08-yaneura/room04.py
(() => {
  const OSHI = { nailed: true, kouri: 2 };
  const ONAME = '엔도의 벽장';
  const KOURI = [4.13, 1.3];
  const KNAME = '위 칸의 고리짝(아래 칸 위에 얹힌 것)';
  const CLOTHES = '<div class="paper">흩어진 옷가지의 가로와 세로<br>한 자는 열 치다.<br>· 양복 저고리 — 1자 6치 × 1자 1치<br>· 손수건 묶음 — 8치 × 8치<br>· 겨울 외투 — 2자 × 1자 3치<br>· 와이셔츠 — 1자 2치 × 9치</div>어떤 차례로 쌓여 있었는지는 보지 못했다. 이대로 두면 그는 금세 눈치챈다.';

  G.registerRoom('08-yaneura', 4, {
    title: '엔도의 방',
    intro: '4월 23일 밤 9시 반, 엔도의 방. 한참 수다를 떨던 그가 변소에 갔다. 병을 꺼낸 흔적이라도 남으면 그 결벽한 녀석은 금방 알아챌 터다.',
    place: '엔도의 방',
    stand: [0.7, 1.9], face: 'e',   // 문 쪽에서 押入과 床の間, 遠藤이 앉은 동쪽을 본다
    size: [4.55, 2.73], height: 2.42, cut: 'w',
    floor: '#b3ad76', floorTile: 0.91, floorStyle: 'tile', wall: '#cbb48a', skirting: 0x3a2a1c,
    mood: 'lamp',
    ambience: ['hum', 'clock'],
    lights: [
      { at: [1.82, 1.6, 1.365], color: '#ffe8b0', power: 1.2, range: 4.5 },
      { at: [4.0, 1.2, 1.3], color: '#ffe8b0', power: 0.35, range: 1.4, if: 'oshi.open' },
    ],
    start: [1.1, 1.9],
    items: {
      bin: {
        name: '갈색 작은 병', model: 'morphine-bin',
        look: '새끼손가락 끝만 한 갈색 유리병. 작은 코르크 마개. 바닥에 아주 조금, 반짝이는 흰 가루. 작은 라벨에 엔도의 글씨로 ‘MORPHINUM HYDROCHLORICUM<wbr>(o.g.)’. 학생 때 한 여자와 죽으려고 마련했다던 그 병이다. 가슴이 두근거리고 겨드랑이에 식은땀이 흐른다.',
      },
    },
    props: [
      { model: 'tatami-6', at: [1.82, 1.365], y: -0.055, deco: true },
      { id: 'ceil', model: 'tenjo-saobuchi', at: [1.82, 1.365], y: 2.385, opts: { w: 3.64, d: 2.73, knot: true, kx: 1.1, kz: 0.25 }, name: '천장',
        look: '삼나무 반자틀 천장. 천장판이 모두 못으로 박혀 있다. 벽장 쪽 구석의 판 하나에 구름 모양 옹이가 하나. 아래에서 보면 그냥 옹이다. 위에서 보면 그것은 마개다.' },
      { model: 'denki-kasa', at: [1.82, 1.365], y: 1.66, opts: { lit: true }, deco: true },

      // ── 북벽: 커튼 없는 창 ──
      { model: 'shinkabe', at: [0.455, 0], rot: 0, opts: { w: 0.91 }, deco: true },
      { id: 'win', model: 'garasu-mado', at: [1.82, 0], rot: 0, opts: { night: true }, name: '유리 장지 창',
        look: '투명한 유리 장지. 이 방엔 커튼이 없다. 밖에서 들여다보면 방 안이 훤히 보인다. 선틀에 놋쇠 나사 자물쇠.',
        looks: [{ if: 'win', text: '수첩: 맞은편 집 2층 창은 어둡다. 길에도 사람이 없다.' }],
        actions: [{ label: '창밖을 살핀다', if: 'out&!win', set: 'win', say: '창가에 다가가 유리 너머를 살폈다. 맞은편 집 2층 창은 불이 꺼졌다. 이웃집 지붕에도, 아래 골목에도 사람이 없다.' }] },
      { model: 'shinkabe', at: [3.185, 0], rot: 0, opts: { w: 0.91 }, deco: true },

      // ── 동벽: 押入(닫힘 → 열림 → 닫힘)과 床の間 ──
      { id: 'oshiA', model: 'oshiire', at: [4.55, 0.91], rot: -90, if: '!oshi.open', opts: OSHI, name: ONAME,
        look: '엔도의 한 간 벽장. 맹장지 두 짝이 꼭 닫혀 있다. 맹장지의 놋쇠 손잡이까지 반짝인다.',
        actions: [
          { label: '맹장지를 소리 없이 연다', if: '!out', say: '엔도가 눈앞에 있다. 지금은 안 된다.' },
          { label: '맹장지를 소리 없이 연다', if: 'out&!win', say: '아니, 먼저 창밖부터. 이 방엔 커튼이 없다.' },
          { label: '맹장지를 소리 없이 연다', if: 'out&win', set: 'oshi.open', say: '손가락을 손잡이에 걸고 숨을 죽이며 오른쪽 짝을 밀었다. 그날 밤 엔도처럼 덜컹덜컹 소리를 내서는 안 된다. 맹장지가 소리 없이 미끄러진다.' },
        ] },
      { id: 'oshiB', model: 'oshiire', at: [4.55, 0.91], rot: -90, if: 'oshi.open&!oshi.shut', opts: Object.assign({ open: 'right' }, OSHI), name: ONAME,
        look: '열린 벽장. 위 칸엔 개어 둔 이불. 아래 칸에 고리짝 둘이 나란히 놓이고, 그 남쪽 것 위에 고리짝 하나가 더 얹혀 있다. 벽장 천장판에도 못대가리가 가지런하다. 이 방엔 빠지는 판이 없다.',
        actions: [
          { label: '아래 칸 고리짝을 열어 본다', say: '아래 칸 고리짝의 덮개를 조금 들어 보았다. 개어 둔 여름옷. 병은 없다. 그날 밤 그는 위에 얹힌 것을 내리지 않았다. 얼른 도로 덮었다.' },
          { label: '맹장지를 닫는다', if: 'pack_open', set: 'oshi.shut', say: '맹장지를 소리 없이 닫았다. 손잡이의 자리도 처음 그대로. 복도 저편에서 변소 문 소리, 이어 이쪽으로 오는 발소리.' },
          { label: '맹장지를 닫는다', if: '!pack_open', say: '아직이다. 고리짝이 그대로다.' },
        ] },
      { id: 'oshiC', model: 'oshiire', at: [4.55, 0.91], rot: -90, if: 'oshi.shut', opts: OSHI, name: ONAME,
        look: '꼭 닫힌 벽장. 처음 그대로다.' },
      { id: 'kouA', model: 'kouri', at: KOURI, y: 0.317, rot: 90, if: '!kouri.open', name: KNAME,
        look: '버들고리짝. 남색 납작끈을 열십자로 묶고 매듭은 앞쪽 오른편에 나비 모양. 아래 칸 고리짝 위에 모서리를 맞춰 얹혀 있다.',
        actions: [
          { label: '끈을 풀고 덮개를 연다', if: 'oshi.open', set: 'kouri.open', say: '나비 매듭을 풀고 덮개를 들었다. 그 순간 안에 비스듬히 기대 쌓였던 옷가지가 와르르 무너졌다. 숨이 멎는다. 밑바닥 구석에 갈색 작은 것이 보인다.' },
          { label: '끈을 풀고 덮개를 연다', if: '!oshi.open', say: '맹장지 안이다. 먼저 맹장지를 열어야 한다.' },
        ] },
      { id: 'kouB', model: 'kouri', at: KOURI, y: 0.317, rot: 90, if: 'kouri.open&!got_bin', opts: { open: true, contents: 'endo' }, name: KNAME,
        look: '덮개를 벗긴 고리짝. ' + CLOTHES + '<br><br>밑바닥 구석에 갈색 작은 병.',
        actions: [{ label: '밑바닥의 갈색 병을 꺼낸다', give: 'bin', say: '손을 넣어 밑바닥 구석의 병을 집어냈다. 작다. 새끼손가락 끝만 하다. 품에 넣었다.' }] },
      { id: 'kouC', model: 'kouri', at: KOURI, y: 0.317, rot: 90, if: 'kouri.open&got_bin&!pack_open', opts: { open: true, contents: 'endo' }, name: KNAME,
        look: '병을 꺼낸 고리짝. ' + CLOTHES,
        actions: [{ label: '맹장지를 닫는다', if: 'pack_open&!oshi.shut', set: 'oshi.shut', say: '맹장지를 닫자 복도에서 발소리가 들려온다. 돌아온 엔도에게 인사하고 나가자.' }],
        lock: {
          id: 'pack', need: { seen: ['desk'], say: '엔도가 책상 위에 책을 포갠 모양부터 살피자.' }, log: '엔도는 아래 물건보다 위의 것이 튀어나오게 두지 않는다. 접은 두 변을 견줘 외투, 저고리, 셔츠, 손수건 차례로 놓았다.', type: 'choice', distinct: true, button: '옷가지를 되넣는다',
          labels: ['맨 아래', '둘째', '셋째', '맨 위'],
          options: ['와이셔츠', '손수건', '겨울 외투', '양복 저고리'],
          answer: ['겨울 외투', '양복 저고리', '와이셔츠', '손수건'], maxTries: 3,
          prompt: '책을 포갠 모양을 떠올리자. 접힌 두 변을 견주며 고리짝 맨 아래부터 옷가지를 놓자.',
          then: { set: 'packed', say: '맨 위 손수건까지 어느 모서리도 아래 옷 밖으로 삐져나오지 않는다. 납작끈을 열십자로 둘러 앞쪽 오른편에 나비 매듭을 지었다. 이제 엔도가 돌아오기 전에 열린 맹장지만 닫으면 된다.' },
        } },
      { id: 'kouD', model: 'kouri', at: KOURI, y: 0.317, rot: 90, if: 'pack_open', name: KNAME,
        look: '다시 묶은 고리짝. 매듭도 모서리도 처음 그대로다.',
        actions: [{ label: '맹장지를 닫는다', if: '!oshi.shut', set: 'oshi.shut', say: '맹장지를 닫자 복도에서 발소리가 들려온다. 돌아온 엔도에게 인사하고 나가자.' }] },
      { id: 'toko', model: 'tokonoma', at: [4.55, 2.275], rot: -90, opts: { vase: true }, name: '벽감',
        look: '한 송이 꽃병에 동백 한 가지. 꽃잎 하나 떨어진 데가 없다.' },

      // ── 남벽 ──
      { id: 'door', model: 'iriguchi-to', at: [0.91, 2.73], rot: 180, name: '입구 미닫이',
        look: '복도로 나가는 미닫이. 선틀에 놋쇠 나사 자물쇠. 안에서 나사를 끝까지 돌리면 밖에서는 열 수 없다.' },
      { model: 'shinkabe', at: [2.73, 2.73], rot: 180, opts: { w: 1.82 }, deco: true },

      // ── 방 안 ──
      { id: 'desk', model: 'zakue-endo', at: [0.9, 0.45], rot: 0, opts: { clock: true, time: '21:50' }, name: '엔도의 책상',
        look: '느티나무 앉은뱅이책상. 압지 받침, 각진 잉크병, 펜 접시와 펜 둘이 모두 책상 가장자리와 직각이다. 치과 교과서 두 권은 <b>큰 것이 아래</b>, 작은 것이 위로 모서리를 맞춰 포개 놓았다. 그 곁에 오늘 밤은 외제 자명종. 낯선 모양의 진기한 장식, 문자판에 ‘MADE IN GERMANY’.' },
      { id: 'books', model: 'honbako-endo', at: [2.73, 2.555], rot: 180, name: '엔도의 책장',
        look: '검은 칠 테의 유리 미닫이 책장. 치과 교과서와 독일어 원서가 칸마다 <b>키 순서</b>로, 큰 것부터 반듯하게 꽂혔다. 책등의 높이가 계단처럼 고르게 내려간다.' },
      { id: 'tray', model: 'ocha-bon', at: [2.25, 1.3], rot: 0, name: '차 쟁반',
        look: '하녀가 내온 차. 검은 칠 쟁반에 붉은 흙 찻주전자와 찻잔 셋. 다 마신 찻잔을 엔도는 <b>큰 것을 아래로</b> 포개 쟁반 한가운데에 모아 두었다. 손님이 있어도 이렇다.' },
      { model: 'zabuton', at: [0.9, 0.95], rot: 0, opts: { endo: true }, deco: true },
      { model: 'zabuton', at: [1.75, 1.15], rot: -90, opts: { endo: true }, deco: true },
      { model: 'zabuton', at: [2.75, 1.7], rot: 180, opts: { endo: true }, deco: true },
      { id: 'case', model: 'makitabako-ire', at: [2.05, 1.65], rot: 0, name: '옻칠 궐련 상자',
        look: '검은 옻칠에 금 칠그림으로 가을 풀과 국화. 안은 붉은 옻칠. 물부리 없는 궐련이 두 단으로 가지런하다. 엔도가 머리맡에 두는 상자다.',
        looks: [{ if: 't4', text: '수첩: 자기 전 마지막 한 대를 피우고 뚜껑을 벗긴 채 머리맡, 베개 바로 곁에 둔다. 뚜껑을 여닫을 때 달각, 가볍고 속 빈 나무 소리.' }] },
      { model: 'haizara-iro', at: [2.3, 1.75], rot: 0, deco: true },
      { model: 'hibachi', at: [0.45, 2.2], rot: 0, deco: true },

      // ── 遠藤 ──
      { id: 'endo', model: 'common:person', at: [2.75, 1.25], rot: -90, if: '!out', opts: { top: 'jacket', topColor: '#3a3a44', bottomColor: '#2e2e34', hair: 'short', hairColor: '#141210', skin: '#e6d4c2', height: 1.68 }, name: '엔도',
        look: '치과 조수 엔도. 조금만 취해도 들떠서 떠드는 사내다. 코가 늘 막혀 입을 벌리고 숨을 쉰다. 오늘 밤도 신이 나서 존댓말로 떠든다.',
        looks: [
          { if: 't2', text: '수첩: 자명종은 독일제, <b>서른 시간</b> 간다. 매일 밤 자기 전에 <b>아침 6시</b>로 감는다.' },
          { if: 't3', text: '수첩: 자기 전엔 문과 창을 <b>안에서 나사로</b> 잠근다.' },
        ],
        actions: [
          { label: '그의 자랑을 듣는다', if: '!t1', set: 't1', say: '"제가요, 여자들한테 꽤 인기가 있거든요. 학생 때는 어떤 여자와 한 번 죽을 뻔한 적도 있어요. 하하. 요새요? 실연했죠." 그에게 ‘실연했다’는 입버릇일 뿐이다.' },
          { label: '책상 위 자명종을 칭찬한다', if: '!t2', set: 't2', say: '"알아보시네요. 독일제예요. 한 번 감으면 서른 시간을 가요. 그러니 하루라도 거르면 서 버리죠. 그래서 매일 밤 자기 전에 빠짐없이 감아요. 아침 6시에 울리게. 전 꼼꼼하거든요."' },
          { label: '문단속을 묻는다', if: '!t3', set: 't3', say: '"그럼요. 자기 전엔 문도 창도 이 나사로 끝까지 돌려 잠가요. 그러면 밖에선 아무도 못 들어오죠."' },
          { label: '궐련 상자를 칭찬한다', if: '!t4', set: 't4', say: '엔도가 상자 뚜껑을 달각 열어 보인다. 가볍고 속 빈 나무 소리. "자기 전에 이불 속에서 마지막 한 대를 피우는 게 낙이에요. 뚜껑은 열어 둔 채 베개 바로 곁에 두고 자요. 아침에 닫으면 되니까."' },
          { label: '맞장구를 치며 차를 마신다', if: 't1&t2&t3&t4', set: 'out', say: '엔도가 하품을 하며 일어선다. "잠깐 실례, 변소 좀." 복도로 나가는 발소리가 멀어진다. 변소는 정원 건너 남서 모서리다. 그리 오래 걸리지 않는다. 지금이다.' },
        ] },
      { id: 'endo2', model: 'common:person', at: [2.75, 1.25], rot: -90, if: 'oshi.shut', opts: { top: 'jacket', topColor: '#3a3a44', bottomColor: '#2e2e34', hair: 'short', hairColor: '#141210', skin: '#e6d4c2', height: 1.68 }, name: '돌아온 엔도',
        look: '손을 닦으며 돌아온 엔도. 아무것도 모르는 얼굴로 다시 떠들기 시작한다.',
        actions: [{ label: '이야기를 끝내고 내 방으로 돌아간다', solve: true, say: '"벌써 가세요?" 나는 웃으며 일어섰다.' }] },
    ],
    solution: '겨울 외투 → 양복 저고리 → 와이셔츠 → 손수건(아래에서 위로). 엔도는 무엇이든 큰 것을 아래에 둔다. 외투 2자×1자 3치가 가장 크고, 저고리 1자 6치×1자 1치, 셔츠 1자 2치×9치, 손수건 8치×8치 차례다.',
    hints: [
      '엔도에게 넷을 물어 이야기를 다 들으면 그가 변소에 갑니다. 창밖을 살피고, 맹장지를 열고, 위에 얹힌 고리짝을 여세요. 병을 꺼낸 뒤 무너진 옷가지를 되넣을 차례는 이 방의 책상, 책장, 차 쟁반에서 읽으세요.',
      '책상의 교과서는 큰 것이 아래, 책장은 키 순서, 쟁반의 찻잔도 큰 것을 아래로 포갰습니다. 옷가지 넷의 접은 크기를 견주어 보세요.',
      '옷가지 넷의 접은 가로세로 치수를 견주어 큰 것부터 아래에서 위로 놓으세요. 고리짝을 묶은 뒤에는 맹장지를 닫고 돌아온 엔도와 이야기를 끝내세요.',
    ],
    fragment: {
      brief: '엔도가 돌아와 아까 하던 수다를 이었다. 품속의 물건을 그에게 보여 주고 싶은 충동이 일었다.',
      title: '고리짝의 밑바닥',
      text: '돌아온 엔도는 아무것도 모른 채 다시 떠들었다. 나는 맞장구를 치며, 내가 무엇을 품에 넣었는지 슬쩍 내비쳐 그를 놀래 주고 싶은 위험한 욕망을 겨우 눌렀다. 들키면 그만두면 된다. 독약을 훔친 것만으로는 큰 죄가 아니다.<br><br>그는 고리짝 밑바닥을 늘 들여다보지는 않는다. 알아챈다 해도 독약을 가진 것 자체가 떳떳하지 못하니 떠들지 못할 것이다. 게다가 누가 가져갔는지 그가 알 리 없다.<br><br>나는 내 방으로 돌아왔다. 품속의 병이 작고 차가웠다.',
    },
  });
})();
