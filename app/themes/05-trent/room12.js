// 〈화이트 게이블스〉 방 12: 햄스테드 응접실(1년 뒤) — 메이블의 고백과 유언장, 파리의 소식으로 1막 원고의 다섯 주장이 서는지 무너지는지 다시 가른다(선택형 5칸, 2막 시작).
// 근거: design/puzzles/05-trent.md ‘방 12’, design/themes/05-trent.md ‘방 12’ 배치표, 원작 12·13·14장. 검사: tools/puzzles/05-trent/room12.py
G.registerRoom('05-trent', 12, {
  title: '햄스테드 응접실',
  intro: '1년 남짓 뒤 늦여름 해 질 녘, 런던 햄스테드 메이블의 응접실. "당신이 생각한 것은 사실이 아니에요."',
  cards: [
    { id: 'r12-jealous', title: '질투라는 망상', text: '남편은 존 마로를 질투했어요. 당신의 짐작은 그 부분만 맞았어요. 터무니없는 망상이었죠.', item: 'mabel3' },
    { id: 'r12-silent', title: '내색하지 않은 맹세', text: '그런 의심을 눈치챘다는 걸 절대 내색하지 않기로 맹세했고, 끝까지 지켰어요. 마로 씨는 의심받는 줄 끝내 몰랐어요.', item: 'mabel3' },
    { id: 'r12-tears', title: '빗속 눈물의 까닭', text: '비 오던 그 아침 제가 운 건 고백이 아니었어요. 그 망상이 한꺼번에 떠올라서였어요.', item: 'mabel3' },
    { id: 'r12-proof', title: '연기했다는 것까지', text: '그게 증거가 아니라는 것도 알아요. 당신 원고가 증명하는 건, 그가 그 밤 남편을 연기했다는 것까지예요.', item: 'mabel3' },
    { id: 'r12-will', title: '재혼하면 잃는 유산', text: '아내가 재혼하면 남편의 유산을 모두 잃는다. 그녀에게 남는 것은 아버지가 남긴 얼마 안 되는 돈뿐. 메이블은 1년 넘게 재혼하지 않았다.', at: 'will' },
  ],
  place: '햄스테드 응접실',
  stand: [4, 2.8], face: 'w',   // 동쪽 트인 바닥에서 메이블과 escritoire·피아노가 있는 서쪽을 본다
  size: [6.5, 5.0], height: 3.0, cut: 's',
  floor: '#6e5434', floorTile: 0.6, floorStyle: 'boards', wall: '#e8dfc8', skirting: 0x5a3e28,
  mood: 'dusk',
  ambience: ['clock', 'insects'],
  lights: [{ at: [1.0, 1.5, 4.3], color: '#ffd08a', power: 1.3, range: 5 }, { at: [6.2, 0.6, 2.5], color: '#ff9a4a', power: 0.8, range: 3 }],
  start: [3.4, 3.2],
  startItems: ['notebook', 'paris', 'inquest', 'lettercase', 'loan', 'desknote', 'orchard', 'wrists', 'mabel1', 'cupples', 'martin', 'marlowe1', 'bunner', 'bullet', 'exchange'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>1막의 원고</b>(‘Marlstone, June 16th’, 발표하지 않음)
① 그 밤 서재에 앉고 맨더슨 방에 든 "맨더슨"은 마로였다 — 지문(그릇·서랍·창·디캔터 = 마로가 쥔 종잇장), 한 치수 큰 구두, O.U.D.S.
② 그는 잠든 부인의 방을 지나 발코니로 나갔다 — 계단과 1층, 0시 12분.
③ 마로가 10~11시에 먼 곳에서 "J. M." 총으로 맨더슨을 쐈다.
④ (원고에 쓰지 않은 짐작) 동기는 부인과의 연정.
⑤ (쓰지 않은 의심) 부인은 알고 있었다.
<b>맞지 않는 조각</b>(붉게): 부서진 서류 지갑, 29파운드 10실링, 책상의 1000파운드와 다이아몬드, 두 손목의 멍, 떠나기 전 맨더슨 자신이 한 "달빛 드라이브".</div>`,
    },
    paris: {
      name: '파리의 소식(버너)', model: 'diary-leaves',
      look: `<div class="paper">1년 뒤 6월, 파리에서 우연히 버너를 만났다. 그는 이제 맨더슨 회사의 대륙 총대리인이다.
· "잭은 아버지 사업을 이어받아 잘나가요."
· "잭이 <b>아일랜드 아가씨와 약혼</b>했어요. 올여름 휴가를 같이 보내기로 했죠."
· "부인은 이탈리아에 있다가 런던으로 왔어요. 메이페어 저택 대신 햄스테드에 작은 집을 얻었고, 사교계엔 거의 안 나가요."
24시간 만에 해협을 건넜다.</div>`,
    },
    inquest: { name: '검시 기록', model: 'will-copy', look: '메이블: 11시 반에 반쯤 깨어 남편과 몇 마디, 남편은 마로를 사우샘프턴에 보냈다고 설명. 스톡: 왼쪽 눈, 총구를 가까이 댄 흔적 없음, 손목과 팔 아래 최근의 긁힘과 멍. 평결: 신원 미상.' },
    lettercase: { name: '부서진 서류 지갑', model: 'broken-letter-case', look: '맞지 않는 조각: 자물쇠 끈의 고정쇠가 뜯긴 빈 가죽 서류 지갑. 맨더슨 방 서랍장 위에 있던 것을 1년째 지니고 있다.' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맞지 않는 조각: 맨더슨이 10시 직전 아내에게서 빌려 간 29파운드 10실링.' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 다이아몬드 두 주머니.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '맞지 않는 조각: 양쪽 손목에 같은 모양 — 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    mabel1: { name: '메이블의 말(응접실)', model: 'diary-leaves', look: '10시 직전 남편이 지폐와 금화를 빌려 갔다(늘 100파운드를 지니는 사람인데). "마로 씨가 달빛 드라이브를 가자고 조른다."' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '10시쯤 맨더슨과 마로가 함께 떠났다. 맨더슨이 "마로 군이 달빛 드라이브를 가자고 졸랐다". 11시 15분 서재의 등과 모자.' },
    marlowe1: { name: '마로의 말(차고)', model: 'diary-leaves', look: '조지 해리스 명의 갑판 선실. 밤새 달려 월요일 아침 6시 30분 베드퍼드 호텔.' },
    bunner: { name: '버너의 말(차고)', model: 'diary-leaves', look: '몇 달 전부터 침울, 단둘일 때만 분노("그놈을 여기 데려오면…"), 죽기 전 일주일 일을 놓음. 의심 많은 집안 내력.' },
    bullet: { name: '탄두와 두 자루의 리볼버', model: 'bullet-in-dish', look: '강선은 "J. M." 총과 같은 제조사·구경. 머치: 45 cm 안이면 그을음, 60 cm 남짓까지 화약 알갱이, 1야드를 넘어야 흔적 없음.' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    mabel3: {
      name: '메이블의 고백', model: 'diary-leaves',
      look: `<div class="paper">· "남편은 <b>존 마로를 질투</b>했어요. 당신의 짐작은 그 부분만 맞았어요. 터무니없는 망상이었죠."
· "레이크 조지 별장에서 남편이 마로 씨의 가장 좋은 점을 물어서 His manners라고 했죠. <i>'Yes, Marlowe is a gentleman; that's so.'</i>"
· "호수에서 마로 씨와 보트를 탔을 때도, 뉴욕에서 비참해 보이던 그의 팔에 손을 얹고 위로했을 때도 남편은 말없이 보고 있었어요. 일주일 뒤 '마로는 어디 있지?' — 그 어조로 다 알았어요."
· "그런 의심을 눈치챘다는 걸 <b>절대 내색하지 않기로</b> 맹세했고, 끝까지 지켰어요. 마로 씨는 의심받는 줄 끝내 몰랐어요. 남편은 오히려 그에게 더 친절했죠. 무언가 꾸미는 것 같은 막연한 느낌이 있었어요."
· "비 오던 그 아침 제가 운 건 고백이 아니었어요. 그 망상이 한꺼번에 떠올라서였어요."
· "마로 씨가 그 밤 무엇을 했는지는 몰라요. 하지만 계획해서 사람을 죽일 사람은 아니에요. 폭력을 혐오하는 사람이에요. 그게 <b>증거가 아니라는 것도</b> 알아요. 당신 원고가 증명하는 건, 그가 그 밤 남편을 연기했다는 것까지예요."</div>`,
    },
    manuscript: {
      name: '트렌트의 원고(봉인)', model: 'trent-manuscript',
      look: '1년 전 빗속에 두고 온 원고. 붉은 봉랍으로 봉인된 채 escritoire 서랍에 있었다. 그녀는 여러 번 읽었다고 했다. 이제 마로에게 보낸다.',
    },
  },
  props: [
    { id: 'mabel', model: 'common:person', at: [3.0, 2.2], rot: 250, opts: { top: 'coat', topColor: '#4a3a52', bottom: 'skirt', bottomColor: '#3a2e40', hair: 'long', hairColor: '#141210', skin: '#e8cdb0', height: 1.68 }, name: '메이블',
      look: '상복이 아닌 짙은 자줏빛 옷. 목소리가 오늘은 조금 빠르다.',
      looks: [{ if: 'got_mabel3', text: '그녀가 말을 멈추고 나를 보았다. "이제 아셨지요."' }],
      actions: [{ label: '그 밤과 그 전의 이야기를 듣는다', if: '!got_mabel3', give: 'mabel3', say: '메이블이 레이크 조지의 보트, 뉴욕의 아침, 1년을 지킨 침묵을 이야기했다.' }] },
    { id: 'esc', model: 'escritoire', at: [0.24, 3.6], rot: 90, state: { drawer: 'esc.drawer', open: 'esc.drawer' }, name: '메이블의 escritoire',
      look: '창가의 사무용 책상. 맨 윗서랍은 잠겨 있다. 경사판 위에 유언장 사본.',
      looks: [{ if: 'esc.drawer', text: '서랍 안에 붉은 봉랍으로 봉인한 긴 봉투 — 내 원고.' }],
      actions: [{ label: '메이블이 서랍을 연다', if: '!esc.drawer', set: 'esc.drawer', give: 'manuscript', say: '메이블이 작은 열쇠로 서랍을 열어 봉인된 봉투를 내게 돌려주었다.' }],
      lock: {
        id: 'reread', log: '메이블의 고백과 유언장, 파리의 소식으로 원고를 다시 읽었다. 위장자가 마로이고 발코니로 나간 것은 그대로 선다. 마로가 쐈다는 것은 증거가 없고, 부인과의 연정과 부인이 알았다는 주장은 무너진다.', type: 'choice', labels: ['위장자는 마로', '발코니로 나감', '마로가 쐈다', '부인과의 연정', '부인이 알았다'],
        options: ['선다', '무너진다', '증거 없음'], answer: ['선다', '선다', '증거 없음', '무너진다', '무너진다'], maxTries: 3, button: '원고를 다시 읽는다',
        cards: ['r11-match', 'r12-proof', 'r12-jealous', 'r12-will', 'r12-tears'],
        aha: '지문은 말로 지워지지 않으니 위장과 발코니는 선다. 쐈다는 건 정황뿐, 연정과 부인이 알았다는 건 남편의 질투 망상이었다.',
        prompt: '봉인을 뜯고 1년 만에 원고를 다시 읽는다. 원고의 주장 셋과, 쓰지 않았던 짐작 둘. 오늘 들은 것으로 각각이 <b>그대로 서는지</b>, <b>무너지는지</b>, <b>증거가 없는지</b> 가른다.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { id: 'will', model: 'will-copy', at: [0.32, 3.6], y: 0.8, rot: 90, name: '유언장 사본',
      look: '<i>Last Will and Testament</i> — 맨더슨의 유언장 사본. 연필로 괄호를 친 조항: 아내가 재혼하면 남편의 유산을 <b>모두 잃는다</b>. 그녀에게 남는 것은 아버지가 남긴 얼마 안 되는 돈뿐. 메이블은 1년 넘게 재혼하지 않았다.' },
    { id: 'lamp', model: 'standard-lamp', at: [1.0, 4.4], rot: 0, name: '독서등', look: '어스름 속에서 하나 켠 독서등. escritoire를 비춘다.' },
    { id: 'piano', model: 'boudoir-grand-piano', at: [1.8, 1.4], rot: 30, name: '소형 그랜드 피아노',
      look: '메이블의 피아노. 베토벤 9번 마지막 악장의 주제 — 그녀는 낙원의 문이 열리는 소리라고 한다.' },
    { id: 'curio', model: 'antique-curio-table', at: [5.0, 0.25], rot: 0, name: '골동품 탁자',
      look: '골동품 가게에서 하나씩 모은 작은 물건들. 메이페어의 저택 대신 고른 삶이다.' },
    { model: 'drawing-room-settee', at: [3.8, 4.6], rot: 180, deco: true },
    { model: 'flat-fireplace', at: [6.5, 2.5], rot: -90, opts: { lit: true }, deco: true },
    { model: 'mabel-sash-window', at: [0, 2.0], rot: 90, opts: { open: 0.2 }, deco: true },
  ],
  solution: '선다 / 선다 / 증거 없음 / 무너진다 / 무너진다. 연정은 맨더슨의 질투 망상이었고(마로는 아일랜드 아가씨와 약혼, 메이블은 재혼하지 않았다), 부인은 그 의심을 내색조차 하지 않았다. 마로가 맨더슨을 연기하고 발코니로 나간 것은 그대로지만, 그가 쐈다는 것은 처음부터 정황뿐이었다.',
  hints: [
    '메이블의 이야기를 끝까지 듣고, escritoire 서랍에서 원고를 돌려받으세요. 유언장 사본과 가방의 파리 소식(버너)도 다시 읽으세요.',
    '메이블의 말은 사람의 마음과 그 밤의 동기를 바꿉니다. 그러나 그릇과 창의 지문, 구두, 계단과 0시 12분 같은 물건과 셈은 사람의 말로 바뀌지 않습니다. 원고는 "연기했다"를 증명할 뿐 "쐈다"를 증명하지는 못합니다.',
    '메이블의 말이 바꾸는 것은 사람의 마음과 동기입니다. 그릇·창의 지문, 구두, 계단, 0시 12분처럼 물건과 셈이 세운 것은 말로 바뀌지 않습니다. 원고가 증명하는 것이 "연기했다"인지 "쐈다"인지를 가려, 다섯 항목 각각이 서는지 무너지는지 정하세요. 연정과 부인의 인지는 마로와 메이블이 그 뒤에 어떻게 살았는지로 판단합니다.',
  ],
  fragment: {
    title: '낙원의 문',
    text: '그날 밤 이 집의 맨더슨이 마로였다는 것은 그대로다. 손가락 자국은 사람의 말로 지워지지 않는다. 그러나 그 밖의 것 — 부인과 비서의 연정, 부인이 알았으리라는 의심 — 은 질투에 사로잡힌 한 남자의 망상을 내가 고스란히 물려받은 것이었다. 그리고 마로가 쐈다는 것은, 다시 읽으니, 처음부터 정황뿐이었다.<br><br>나는 고백했고, 그녀는 두 손을 내밀었다. 다음 날 나는 주소가 인쇄되지 않은 편지지에 마로에게 딱딱한 편지를 썼다. 원고를 동봉한다, 나 말고 두 사람만 안다, 사적인 진술을 청한다, 컵플스 씨의 동석을 바란다. "What a very stiff letter!" 메이블이 웃고 피아노 앞에 앉았다.<br><br>그렇다면 마로는 왜 그 밤 맨더슨을 연기했나.',
  },
});
