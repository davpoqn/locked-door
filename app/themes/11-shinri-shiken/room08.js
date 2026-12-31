// 〈심리시험〉 방 8: 심리시험실 — 시험이 끝난 뒤 크로노스코프로 내 반응 시간을 재 보고, 연상 진단 기록표에서 斎藤의 "번진 지연"과 蕗屋의 "너무 빠른 답"을 찾아 판사에게 올릴 메모를 적는다(선택형 4칸).
// 근거: design/puzzles/11-shinri-shiken.md 「방 8」, design/themes/11-shinri-shiken.md 「방 8」 배치표, 원작 4절(기구 열거, 「ある装置」, 지연은 다음 무의미 단어에 나타나기도 한다), 5절(기록표 30행 — 정독 노트 3-1의 옮김 그대로, 판사의 해석), 6절(明智: 植木鉢→松 0.6초 < 緑→青 0.7초).
// 번역: 기록표 낱말은 design/translate/11-shinri-shiken.md 의 연상 낱말 표와 같게(방 9·검사 스크립트와 한 벌).
// 검사: tools/puzzles/11-shinri-shiken/room08.py
(() => {
  // 원작 5절의 연상 진단 기록표 (번호, ○, 자극어, 후키야 반응어, 초, 사이토 반응어, 초)
  const ROWS = [
    [1, '', '머리', '털', 0.9, '꼬리', 1.2], [2, '', '초록', '파랑', 0.7, '파랑', 1.1], [3, '', '물', '더운물', 0.9, '물고기', 1.3], [4, '', '노래하다', '창가', 1.1, '여자', 1.5],
    [5, '', '길다', '짧다', 1.0, '끈', 1.2], [6, '○', '죽이다', '나이프', 0.8, '범죄', 3.1], [7, '', '배', '강', 0.9, '물', 2.2], [8, '', '창', '문', 0.8, '유리', 1.5],
    [9, '', '요리', '양식', 1.0, '회', 1.3], [10, '○', '돈', '지폐', 0.7, '쇠', 3.5], [11, '', '차갑다', '물', 1.1, '겨울', 2.3], [12, '', '병', '감기', 1.6, '폐병', 1.6],
    [13, '', '바늘', '실', 1.0, '실', 1.2], [14, '○', '소나무', '정원수', 0.8, '나무', 2.3], [15, '', '산', '높다', 0.9, '강', 1.4], [16, '○', '피', '흐르다', 1.0, '붉다', 3.9],
    [17, '', '새롭다', '낡다', 0.8, '옷', 2.1], [18, '', '싫다', '거미', 1.2, '병', 1.1], [19, '○', '화분', '소나무', 0.6, '꽃', 6.2], [20, '', '새', '날다', 0.9, '카나리아', 3.6],
    [21, '', '책', '마루젠', 1.0, '마루젠', 1.3], [22, '○', '기름종이', '숨기다', 0.8, '소포', 4.0], [23, '', '친구', '사이토', 1.1, '이야기하다', 1.8], [24, '', '순수', '이성', 1.2, '낱말', 1.7],
    [25, '', '상자', '책장', 1.0, '인형', 1.2], [26, '○', '범죄', '살인', 0.7, '경찰', 3.7], [27, '', '만족', '완성', 0.8, '가정', 2.0], [28, '', '여자', '정치', 1.0, '누이', 1.3],
    [29, '', '그림', '병풍', 0.9, '경치', 1.3], [30, '○', '훔치다', '돈', 0.7, '말', 4.1],
  ];
  // 응답과 초를 한 열로 묶어 좁은 화면에서도 두 피험자를 나란히 읽는다.
  function record(rows) {
    const column = (word,seconds) => '<td style="padding:5px 2px;vertical-align:top"><span>'+word+'</span><br><b>'+seconds.toFixed(1)+'초</b></td>';
    return '<table class="reaction-grid" style="width:100%;font-size:1rem;line-height:1.4;border-collapse:collapse;text-align:center;font-variant-numeric:tabular-nums"><thead><tr><th scope="col" style="width:2.3em">번호</th><th scope="col">자극어</th><th scope="col">후키야</th><th scope="col">사이토</th></tr></thead><tbody>'+
      rows.map(([n,mark,word,f,ft,s,st])=>'<tr style="border-top:1px solid #8a755b66;background:'+(mark?'#9474391c':'transparent')+'"><th scope="row" style="padding:5px 0">'+n+'</th><td style="padding:5px 1px">'+mark+word+'</td>'+column(f,ft)+column(s,st)+'</tr>').join('')+'</tbody></table>';
  }
  const fold = (title,contents,open=false) => '<details'+(open?' open':'')+'><summary style="padding:11px 2px;cursor:pointer;font-weight:700;border-top:1px solid #91734b66">'+title+'</summary>'+contents+'</details>';
  function groups() {
    return [true,false].map(mark=>{
      const rows=ROWS.filter(r=>!!r[1]===mark);
      const total=rows.reduce((n,r)=>n+Math.round(r[4]*10),0)/10;
      return fold((mark?'○ 사건 관련':'기타 단어')+' · '+rows.length+'개','<div style="padding:6px 0">후키야 합계 <b>'+total.toFixed(1)+'초</b> ÷ '+rows.length+'개</div>'+record(rows));
    }).join('');
  }
  function sheet(desk) {
    const instruction=text=>'<span style="display:inline-block;max-width:100%;vertical-align:top">'+text+'</span>';
    return '<div class="paper" style="font-size:1rem;padding:10px 5px;white-space:normal;text-align:left"><b>연상 진단표 · 12월 18일</b><br>'+
      ['○는 사건에 얽힌 말이다.','숫자는 반응 시간이다.','묶음별 평균을 견주자.','다음 단어도 함께 보자.'].map(instruction).join(' ')+
      groups()+fold('시험 순서 · 전체 '+ROWS.length+'개',record(ROWS),!desk)+'</div>';
  }
  const PAPER=sheet(false);
  const P = (id, at, rot, opts, extra) => Object.assign({ id, model: 'common:person', at, rot, solid: false, opts }, extra);

  G.registerRoom('11-shinri-shiken', 8, {
    title: '심리시험실',
    intro: '12월 18일 목요일 오후 세 시 반. 지방재판소 예심 판사실 옆 작은 방. 사이토와 후키야가 차례로 맥박 시험과 연상 진단을 받았고, 나는 크로노스코프로 반응 시간을 0.1초까지 받아 적었다.',
    place: '심리시험실',
    stand: [0.8, 1.2], face: 'e',   // 서쪽 구석에서 시험 탁자와 기계들이 놓인 동쪽을 본다
    size: [5.4, 4.5], height: 3.6, cut: 's',
    floor: '#7b5634', floorStyle: 'boards', floorTile: 0.25, wall: '#e3dccb', skirting: 0x4e3420,
    mood: 'day',
    ambience: ['clock'],
    lights: [
      { at: [2.7, 2.8, 2.0], color: '#fff0d0', power: 1.2, range: 6 },
      { at: [1.6, 2.0, 4.3], color: '#f4f0ea', power: 0.6, range: 4 },
    ],
    start: [2.7, 3.7],
    startItems: ['nikki'],
    items: {
      nikki: {
        name: '사이토의 일기', icon: '📓',
        look: '<div class="paper">사이토 이사무의 일기(몇 대목)<br>5월 12일 — 나폴레옹 군에게만 이야기했다.<br>9월 — 미열, 기침. 폐가 아닐까.<br>10월 — 시즈코에게서 편지. 작은 새에 제 이름을 붙였다니 좋아한다.<br>11월 3일 — 나폴레옹 군 옴.<br>11월 4일 — 저녁, 할멈의 방에 금병풍.</div><p>창가의 대나무 새장에는 누이의 이름을 받은 카나리아가 있었다.</p>',
        desc: '사이토 이사무의 일기. 9월 미열·기침(폐가 아닐까), 10월 누이 시즈코의 편지(카나리아에 누이 이름), 11월 3일 나폴레옹 군 옴, 11월 4일 저녁 금병풍. 그의 방 창가에는 누이 이름을 받은 카나리아가 있었다.',
      },
      rensou: {
        name: '연상 진단 기록표', model: 'rensou-hyou',
        look: PAPER,
      },
    },
    props: [
      // ── 시험 탁자 ──
      { id: 'table', model: 'yotaku', at: [2.7, 2.0], rot: 0, name: '시험 탁자',
        look: '판사와 피험자가 마주 앉았던 떡갈나무 탁자. 자극어 카드, 1/10초 스톱워치, 음성 키, 맥박계와 호흡 벨트가 그대로 놓여 있다.' },
      { model: 'mage-isu', at: [2.7, 1.2], rot: 0, deco: true },
      { model: 'mage-isu', at: [2.7, 2.85], rot: 180, deco: true },
      { id: 'cards', model: 'tango-card', at: [2.35, 1.85], y: 0.74, rot: 0, name: '자극어 카드',
        look: '판사가 한 장씩 넘기며 읽은 자극어 카드. 맨 위가 ‘화분’. 곁에 판사의 손글씨 메모.<div class="paper">· 피험자는 떠오른 첫 말을 곧장 답한다.<br>· 위험한 말에서 첫 연상을 누르고 다른 말로 바꾸면 그만큼 늦는다.<br>· <b>지연은 그 단어에만 나타나지 않고, 다음 무의미 단어에 나타나기도 한다.</b><br>· 반응이 느린 것만 보지 말 것(?) — 이 줄엔 물음표가 하나.</div>' },
      { id: 'watch', model: 'stopwatch', at: [3.0, 1.8], y: 0.74, rot: 0, opts: { sec: 0.7 }, name: '1/10초 스톱워치',
        look: '니켈 회중 스톱워치. 크로노스코프가 멎을 때를 대비한 보조. 바늘이 0.7초에 서 있다. 마지막 단어 ‘훔치다’의 후키야 기록이다.' },
      { id: 'key', model: 'onken', at: [2.7, 2.3], y: 0.74, rot: 180, name: '음성 키와 전신 키',
        look: '판사가 단어를 말하며 누르는 전신 키와, 피험자가 대답하면 목소리로 접점이 떨어지는 깔때기 음성 키. 전선은 북쪽 벽의 크로노스코프로 간다.' },
      { id: 'hyou', model: 'rensou-hyou', at: [2.25, 2.1], y: 0.74, rot: -8, take: 'rensou', name: '연상 진단 기록표', look: PAPER },
      { id: 'myaku', model: 'myakuhaku-kiroku', at: [3.2, 2.15], y: 0.74, rot: 6, name: '질문 사항과 맥박 기록',
        look: '왼쪽 양지에 ‘질문 사항’ 열 줄(번호만 또렷하다), 오른쪽에 셸락으로 굳힌 그을음 종이 띠 둘. 위 ‘사이토 이사무’는 질문 표지마다 크게 출렁인다. 아래 ‘후키야 세이이치로’는 거의 곧은 선, 제7문 언저리에서만 아주 조금 오르내린다. 판사의 연필: ‘후키야 — 조금 의심스러운 데가 있으나 사이토에 비하면 문제 되지 않음’.' },
      { model: 'sphygmograph', at: [3.3, 2.4], y: 0.74, rot: 0, deco: true },
      { model: 'pneumograph', at: [2.1, 2.42], y: 0.74, rot: 0, deco: true },

      // ── 기구 탁자 ──
      { model: 'yotaku', at: [4.85, 2.25], rot: -90, deco: true },
      { id: 'kymo', model: 'kymograph', at: [4.9, 1.8], y: 0.74, rot: -90, state: { running: 'kymo_run' }, name: '그을음 종이 드럼 기록계',
        look: '검은 칠 받침의 시계태엽, 그을음 종이를 감은 놋쇠 드럼, 마레 탐부르 둘과 긴 기록 바늘. Sphygmograph(맥박)와 Pneumograph(호흡)의 고무관이 여기로 온다. 맥박이 뛸 때마다 바늘이 그을음 종이 위에 흰 선을 긁는다.',
        actions: [{ label: '태엽을 감아 드럼을 돌려 본다', if: '!kymo_run', set: 'kymo_run', say: '태엽을 감자 드럼이 째깍째깍 돌기 시작했다. 바늘이 그을음 종이 위에 가느다란 흰 줄을 긋는다. 손목에 맥박계를 대 보니 줄이 톡톡 솟는다. 놀라거나 겁이 나면 이 줄이 출렁인다.' }] },
      { id: 'galv', model: 'galvanometer', at: [4.9, 2.75], y: 0.74, rot: -90, opts: { lit: true }, state: { deflect: 'galv_grip' }, name: '반사경 갈바노미터',
        look: '유리통 속의 작은 거울이 램프 빛을 젖빛 눈금자 위에 밝은 점 하나로 던진다. 손바닥의 미세한 땀을 잰다는 Galvanometer.',
        actions: [{ label: '놋쇠 전극을 쥐어 본다', if: '!galv_grip', set: 'galv_grip', say: '두 놋쇠 원통을 쥐자 눈금자 위의 밝은 점이 슬금슬금 오른쪽으로 간다. 서기가 "자, 노파를 죽였소?" 하고 농담을 던지자 점이 훌쩍 뛰었다. 아무 죄 없는 나도 이렇다.' }] },

      // ── 북쪽 벽 ──
      { id: 'chrono', model: 'chronoscope', at: [4.3, 0], rot: 0, state: { running: 'self_test' }, name: '히프 크로노스코프',
        look: '‘어떤 장치’. 유리 상자 속 태엽과 문자판 둘(위 1/1000초, 아래 1/10초), 꼭대기에 전자석 코일. 판사가 전신 키를 누르면 바늘이 돌고, 피험자의 목소리가 음성 키를 떨어뜨리면 멎는다. 오늘 나는 이 문자판을 육십 번 읽었다.',
        looks: [{ if: 'self_test', text: '수첩: 나를 재 본 결과 — 하양→검정 0.8, 산→강 0.9, 빨강→하양 0.8, 오른쪽→왼쪽 <b>0.7</b>, 남자→여자 0.8. 내가 짝말을 댄 다섯 번 중 가장 짧은 기록에도 한계가 있었다. 다른 두 사람의 기록은 각자 평범한 말에 답한 때와 견줘야겠다.' }] },
      { id: 'kake', model: 'kakedokei', at: [2.4, 0], rot: 0, opts: { time: '15:30' }, name: '팔각 괘종시계',
        look: '세 시 반. 회반죽 벽에 걸린 것은 이 시계 하나다. 그림도 족자도 병풍도 없는 관청 방. 피험자는 이 방에서 기구와 판사의 얼굴밖에 볼 것이 없다.' },
      { id: 'todana', model: 'kiki-todana', at: [0.75, 0.25], rot: 0, state: { open: 'todana_open' }, name: '기구 찬장',
        look: '유리문 기구 찬장. 칸마다 원문 로마자 이름표: Automatograph(손의 미세한 움직임), Plethysmograph(팔다리의 피의 양), 소리굽쇠, 예비 탐부르, 셸락 병, 그을음 종이 그을리는 등잔. 오늘은 쓰지 않은 기구들이다. 판사는 맥박과 연상, 두 가지만 했다.',
        looks: [{ if: 'todana_open', text: '가운데 칸에 무릎 반사를 보는 붉은 고무 망치도 있다. 이런 기구를 다 알고 대비하는 피험자가 있다면, 그는 이 방의 기구보다 한 발 앞서 있을 것이다.' }],
        actions: [{ label: '유리문을 열어 본다', if: '!todana_open', set: 'todana_open', say: '유리문을 열었다. 셸락 냄새. 이름표를 하나하나 읽었다.' }] },
      { model: 'dakenki', at: [0.6, 0.3], y: 1.16, rot: 0, if: 'todana_open', deco: true },

      // ── 서기 책상(자물쇠) ──
      { model: 'mage-isu', at: [1.1, 3.05], rot: 0, deco: true },
      { id: 'clerkdesk', model: 'yotaku', at: [1.1, 3.75], rot: 0, name: '서기 책상',
        look: '내가 오늘 앉아 크로노스코프의 숫자를 받아 적은 책상. 깨끗이 정리한 기록표의 사본과 메모 용지.',
        lock: {
          need: { seen: ['hyou'], say: '시험 탁자에 놓인 연상 진단 기록표에서 두 사람의 반응을 살펴보자.' },
          todo: '서기 책상에서 두 사람의 기록을 견줘 볼 수 있다.',
          id: 'memo8', log: '사이토는 화분 뒤에도 머뭇댔다. 후키야의 평균은 사건 관련 말 0.76초, 그 밖의 말 0.99초였다. 초록에 0.7초, 화분에는 겨우 0.6초였다.', type: 'choice', button: '선생께 올릴 메모를 쓴다',
          labels: ['사이토의 ‘새→카나리아’가 3.6초 걸린 까닭', '후키야의 ○ 단어는 무의미 단어보다', '후키야가 무의미 단어에 가장 빨리 답한 시간', '그보다도 빨랐던 ○ 단어'],
          slotOptions: [
            ['새가 위험한 말', '화분의 지연이 번짐', '답을 꾸밈'],
            ['느리다', '같다', '조금씩 빠르다'],
            ['0.6초', '0.7초', '0.8초', '0.9초'],
            ['돈', '화분', '범죄', '훔치다'],
          ],
          answer: ['화분의 지연이 번짐', '조금씩 빠르다', '0.7초', '화분'], maxTries: 3,
          reference(c) {
            if(!c?.st)return '';
            return c.st.inv?.includes('rensou') || c.st.seen?.hyou ? sheet(true) : '<p>탁자 위 연상 진단 기록표를 조사하면 여기서도 묶음별로 펼쳐 볼 수 있다.</p>';
          },
          prompt: '“빠르면 마음에 걸릴 게 없다는 뜻일까?” 사이토는 ‘새’ 앞뒤를, 후키야는 사건 관련 말(○)과 나머지 말의 평균과 최단 시간을 견주자.',
        } },

      // ── 사람 ──
      P('shoki', [3.9, 1.1], 180, { top: 'jacket', topColor: '#3a3d44', bottomColor: '#2c2e33', hair: 'short', hairColor: '#2a2420', glasses: true, height: 1.64 }, {
        name: '서기',
        look: '판사실의 늙은 서기. 오늘 시험의 질문을 받아 적었다. 펜을 귀에 꽂고 기구를 정리한다.',
        actions: [
          { label: '크로노스코프로 나를 재 달라고 한다', if: '!self_test', set: 'self_test', say: '서기가 전신 키를 눌렀다. “하양.” “검정.” 0.8초. “산.” “강.” 0.9초. “오른쪽.” “왼쪽.” 0.7초.<br><br>다섯 번 해도 더 빨라지지 않았다. “듣고 입을 여는 데도 시간이 들지요.”' },
          { label: '사이토의 시험이 어땠는지 묻는다', if: '!q_saito', set: 'q_saito', say: '“사이토 군은 한 번은 여섯 초를 넘도록 입을 못 열었어요. 앞뒤 두세 장을 이어 읽어 보시죠. 판사님은 ‘돈’과 ‘소나무’를 입 밖에 안 내려고 그랬다고 보셨지요.”' },
          { label: '후키야의 시험이 어땠는지 묻는다', if: '!q_fukiya', set: 'q_fukiya', say: '“후키야 군은 화분에 ‘소나무’, 기름종이에 ‘숨기다’, 범죄에 ‘살인’이라 했지요. 판사님은 범인이라면 그리 태연할 리 없다고 하셨고요.”' },
        ],
      }),
      { model: 'denki-kasa', at: [2.7, 2.0], y: 2.85, opts: { style: 'globe', lit: true }, deco: true },
    ],
    solution: '화분의 지연이 번짐 / 조금씩 빠르다 / 0.7초 / 화분. ‘새’는 ○가 아니고 바로 앞이 사이토가 6.2초 걸린 ‘화분’이다. 카나리아는 누이 이름을 받은 제 새라 꾸민 답이 아니다. 후키야의 ○ 8개 평균은 6.1 ÷ 8 ≈ 0.76초, 무의미 22개는 21.8 ÷ 22 ≈ 0.99초. 무의미 가운데 가장 빠른 것은 2번 초록→파랑 0.7초(가장 쉬운 짝말, 두 사람 다 ‘파랑’). ○ 가운데 그보다 빠른 것은 19번 화분→소나무 0.6초 하나 — 돈·범죄·훔치다는 0.7로 같다.',
    hints: [
      '서기에게 크로노스코프로 나를 재 달라고 하고, 두 사람의 시험을 물으세요. 자극어 카드 곁 판사의 메모를 읽고, 기록표를 가져가 들여다보세요. 가방의 사이토 일기도 다시 보세요.',
      '20번 ‘새’는 ○ 단어인가요, 바로 앞 19번은 무엇이었나요. ‘카나리아’는 사이토에게 꾸민 답일까요(그의 방 창가). 후키야의 ○ 8개와 무의미 22개의 평균을 내 보세요. 무의미 단어 가운데 가장 빠른 것과, 그보다 빠른 ○ 단어.',
      '20번 ‘새’가 ○ 단어인지, 바로 앞 19번은 무엇이었는지로 사이토가 3.6초 걸린 까닭을 정하세요. 후키야의 ○ 8개의 평균과 무의미 22개의 평균을 구해 어느 쪽이 빠른지, 무의미 단어 가운데 가장 빠른 시간과 그보다 빠른 ○ 단어를 기록표에서 찾으면 나머지 칸이 나옵니다.',
    ],
    fragment: {
      brief: '“머리가 좋으니 대답도 빠르겠지.” 선생은 웃었다. 나는 초시계를 다시 들여다보았다.',
      title: '초시계가 멈춘 자리',
      text: '메모를 읽은 선생은 웃었다. "자네도 개운치 않은 모양이군. 그러나 빠르다는 건 결백하다는 뜻이지. 머리 좋은 학생이니 말도 빠르겠지."<br><br>나는 그 말에 대꾸하지 못했다. 다만 내 혀는 ‘오른쪽’에 ‘왼쪽’을 대는 데도 0.7초가 걸렸다. ‘화분’이라는 말을 듣고 소나무를 떠올려 입 밖에 내는 데, 그 학생은 0.6초. 내 혀가 가장 쉬운 짝말에 쓴 시간보다 짧았다.<br><br>선생은 기록표를 내일 서재로 가져오라 했다. 마침 한 사람이 찾아오기로 되어 있다고. ‘D언덕’ 사건 때 이름이 난 그 사람이.',
    },
  });
})();
