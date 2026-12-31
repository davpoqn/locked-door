// 〈그린 저택〉 방 7: 잠긴 서재 — 성냥·촛불·커튼으로 12년 잠긴 방을 비추며 밤 손님의 여섯 가지(열쇠·빛·몇 번·읽는 말·숨긴 것·책이 가리키는 이)를 적는다(선택형 6칸).
// 근거: design/puzzles/09-greene.md ‘방 7’, design/themes/09-greene.md ‘방 7’ 배치표(서벽은 잘라 냄, 책장은 창·문·흉상 서가를 비켜 일곱), 원작 III·XII·XVIII·XXVI·미주 20.
// 검사: tools/puzzles/09-greene/room07.py
G.registerRoom('09-greene', 7, {
  title: '잠긴 서재',
  intro: '12월 1일 수요일 오후 1시, 토바이어스 그린의 잠긴 서재. 12년 동안 아무도 넘지 않았다는 문턱을 열쇠로 넘자 칠흑이다.',
  place: '토바이어스의 서재',
  stand: [2, 4], face: 's',   // 문 안쪽 트인 바닥에서 서가와 의자가 있는 남쪽을 본다
  size: [7.0, 9.0], height: 4.0, cut: 'e',
  floor: '#4a3828', floorTile: 0.7, floorStyle: 'boards', wall: '#3e2c1a', skirting: 0x231c18,
  mood: 'night', moodBy: { dark: 'night', candle: 'lamp', day: 'dusk' },
  ambience: ['wind'],
  phases: [
    { id: 'dark', label: '어둠', note: '— 복도에서 새어 드는 빛뿐' },
    { id: 'candle', label: '촛불', note: '— 등나무 의자 팔걸이의 초 하나' },
    { id: 'day', label: '커튼', note: '— 동쪽 창의 회색 오후 빛' },
  ],
  phase0: 'dark',
  lights: [
    { at: [5.6, 2.2, 8.5], color: '#ffe0b0', power: 0.6, range: 4.5 },
    { at: [0.9, 1.0, 6.9], color: '#ffb35c', power: 1.2, range: 4.5, if: '@candle' },
    { at: [0.4, 2.6, 3.6], color: '#c8d0dc', power: 1.3, range: 8, if: '@day' },
  ],
  start: [5.6, 8.3],
  startItems: ['libkey', 'plan'],
  items: {
    libkey: {
      name: '서재 열쇠', model: 'library-key',
      look: '길고 구식인 흑철 열쇠. 양쪽으로 갈라진 이중 비트에 금속 세공 고리 손잡이. 그린 부인 방 칠기 하이보이 맨 윗서랍의 상아 보석함에서 나왔다. 부인은 아무에게도 빌려준 적이 없다고 했다.',
      actions: [{ label: '비트의 홈을 불빛에 비춰 본다', if: '@candle&!k.wax|@day&!k.wax', set: 'k.wax', say: '열쇠를 불빛에 기울였다. 비트의 가는 홈마다 누르스름한 부스러기가 끼어 있다. 손톱으로 긁어내니 밀랍이다. 누군가 이 열쇠를 밀랍에 눌러 본을 떴다. 그 본이면 열쇠장이가 15분 만에 하나를 더 깎는다.' }],
    },
    // matches(성냥갑)는 방 4 체스터의 방 책상에서 챙긴다(되돌아가기 단서). 정의도 방 4에 있다.
    plan: {
      name: '반 다인의 2층 약도', model: 'two-wills',
      look: '<table><tr><th></th><th>서쪽</th><th>동쪽</th></tr><tr><td>앞</td><td>렉스</td><td>줄리아</td></tr><tr><td>가운데</td><td>에이다</td><td>체스터</td></tr><tr><td>뒤</td><td>그린 부인</td><td>시벨라</td></tr></table><p>1층: 홀 뒤쪽, 중앙계단 너머 복도 안쪽이 이 서재. 계단 아래 참에서 난간 너머로 서재 문이 내려다보인다.</p>',
    },
    gross: {
      name: '그로스 『핸드북』의 접힌 쪽', model: 'two-wills',
      look: `<div class="paper"><b>Hans Gross, Handbuch für Untersuchungsrichter als System der Kriminalistik</b> — 반 다인이 적은 접힌 쪽과 그 쪽의 머리말
I권 32~34쪽 — <i>Selbstbeschädigungen</i> (밑줄이 짙다)
II권 667~668쪽 — <i>Fußspuren</i> … <i>Gummischuhe</i>
II권 834~836쪽 — <i>Schuß, Schnur und Stein — die Brücke</i>
II권 943쪽 — <i>Selbstschüsse</i> … <i>Stiefelknecht</i>
여백에 연필 자국 없음. 접힌 귀만 닳았다.</div><p>밴스는 오늘 밤 이 쪽들을 번역해 보겠다고 했다.</p>`,
    },
  },
  props: [
    // ── 북벽: 문 ──
    { id: 'door', model: 'library-door', at: [5.6, 9.0], rot: 180, opts: { open: true }, name: '묵직한 참나무 문',
      look: '두께 7 cm의 참나무 문. 12년을 쓰지 않았다는데 경첩이 삐걱이지 않는다. 바깥 손잡이엔 먼지가 앉았는데 <b>안쪽 문손잡이에는 먼지가 없다</b>.',
      looks: [
        { if: 'lockchk', text: '열쇠를 꽂아 돌려 보니 묵은 자물쇠가 기름 먹인 듯 부드럽게 돈다. 기름 냄새가 희미하다. 열쇠 구멍 둘레 놋쇠판엔 긁힌 자국 하나 없다 — 갈고리로 딴 자물쇠가 아니다.' },
        { if: 'listen', text: '방금 문 바깥에서 무언가 판자를 스치는 소리가 났다.' },
        { if: 'burst', text: '문을 확 열었을 때 복도는 비어 있었다. 홀 쪽 휘장 하나가 흔들리고 있었을 뿐.' },
      ],
      actions: [{ label: '문을 확 열어젖힌다', if: 'listen&!burst', set: 'burst', say: '문으로 성큼 다가가 홱 열어젖혔다. 아무도 없다. 누군가 엿듣고 있었다.' }],
      use: { libkey: { set: 'lockchk', say: '열쇠를 안쪽에서 꽂아 한 바퀴 돌렸다가 되돌렸다. 소리 없이 돈다.' } } },
    { model: 'library-bookcase', at: [1.2, 9.0], rot: 180, deco: true },
    { model: 'library-bookcase', at: [3.2, 9.0], rot: 180, deco: true },

    // ── 동벽: 창과 흉상 서가 ──
    { id: 'drapes', model: 'velour-drapes', at: [0, 3.6], rot: 90, state: { open: '@day' }, name: '동쪽 창의 벨루어 커튼',
      look: '바닥까지 내려오는 바랜 와인색 벨루어 두 폭. 윗단 덮개에 먼지가 수북하다.',
      looks: [{ if: 'dr.dust', text: '커튼을 걷자 먼지가 구름처럼 피어올라 모두 기침을 했다. 이 커튼은 몇 해 동안 아무도 손대지 않았다. 밤 손님은 낮빛으로 읽지 않았다.' }],
      actions: [
        { label: '커튼을 걷는다', if: '!@day', phase: 'day', set: 'dr.dust', say: '무거운 커튼을 양옆으로 젖혔다. 회색 오후 빛이 먼지 속으로 쏟아졌다.' },
        { label: '커튼을 다시 친다', if: '@day&c.lit', phase: 'candle', say: '커튼을 도로 쳤다. 촛불 하나만 남았다.' },
        { label: '커튼을 다시 친다', if: '@day&!c.lit', phase: 'dark', say: '커튼을 도로 쳤다. 다시 칠흑이다.' },
      ] },
    { model: 'library-bookcase', at: [0, 1.2], rot: 90, deco: true },
    { model: 'library-bookcase', at: [0, 8.05], rot: 90, deco: true },
    { id: 'vshelf', model: 'vespasian-shelf', at: [0, 6.6], rot: 90, state: { gap: 'bk' }, name: '베스파시아누스 흉상 서가',
      look: '카피톨리노 박물관 베스파시아누스 흉상 복제를 얹은 좁은 서가. 모든 책등에 12년 먼지가 회색 펠트처럼 앉았다.',
      looks: [{ if: 'bk', text: '책등을 하나하나 손끝으로 훑었다. 먼지 없는 책은 여섯 권뿐. 아래서 둘째 칸의 회색 독일어 원서 두 권(그로스), 그리고 맨 아래 칸에 제자리가 아닌 듯 삐뚤게 끼운 네 권 — 영어 독물학 책 둘(블라이스, 글래스터)과 독일어 소책자 둘(브뤼겔만, 슈바르츠발트).' }],
      actions: [{ label: '책등마다 먼지를 손끝으로 훑어 본다', if: '!bk', set: 'bk,listen', say: '손끝이 금세 회색이 됐다. 먼지 없는 책등이 몇 권 있다 — 그때 문 쪽에서 무언가 판자를 스치는 소리가 났다.' }] },
    { id: 'gross', model: 'gross-handbuch', at: [0.24, 6.42], y: 0.52, rot: 90, name: '그로스 『핸드북』 2권',
      look: '회색 천 장정의 독일어 원서 두 권, 『예심판사를 위한 핸드북 — 범죄과학 체계』. 이 서가에서 가장 최근에 손이 닿은 책이다. 몇 군데 쪽 귀가 접혀 닳았다.',
      actions: [{ label: '접힌 쪽을 적어 둔다', if: '!got_gross', give: 'gross', say: '반 다인이 접힌 쪽의 숫자와 머리말을 받아 적었다.' }] },
    { id: 'poison', model: 'poison-books', at: [0.24, 6.85], y: 0.06, rot: 90, name: '맨 아래 칸의 영어 책 둘',
      look: '블라이스 『독 — 그 작용과 검출』, 글래스터 『법의학·독물학·공중보건 교과서』. 먼지가 없고 줄이 조금 삐뚤다. 제자리에서 꺼내 와 여기 끼운 듯.' },
    { id: 'hyst', model: 'hysteria-books', at: [0.24, 6.38], y: 0.06, rot: 90, name: '맨 아래 칸의 독일어 소책자 둘',
      look: '브뤼겔만 『히스테리성 몽롱 상태에 관하여』, 슈바르츠발트 『히스테리성 마비와 몽유병에 관하여』. 둘 다 독일어. 마크햄이 소리 죽여 말했다. "마비를 꾸며 낼 수 있다는 책인가. 이 집에서 마비된 사람이라면…" 모두 같은 사람을 떠올렸다.' },
    { id: 'chair', model: 'wicker-reading-chair', at: [1.05, 6.6], rot: -90, opts: { saucer: true }, state: { lit: '@candle' }, name: '낮은 등나무 독서 의자',
      look: '벽난로 맞은편 벽 가까이, 흉상 서가를 마주한 낮은 등나무 의자. 오른팔걸이가 책 받침대다. 12년 전 자리가 아니라 끌어다 놓은 듯 바닥 먼지에 다리 자국이 났다. 의자 위 먼지는 얇다 — 10년 치가 아니다.',
      looks: [
        { if: '!has:matches&!sc', text: ' 초 토막에 불을 붙일 성냥이 없다. 마크햄의 주머니에도 성냥이 없다. 체스터의 방 책상, 넘칠 듯한 재떨이 곁에 안전성냥 한 갑이 굴러 있었다.' },
        { if: 'sc', text: '팔걸이의 깊은 접시에 굵은 초 토막, 연기 섞인 촛농이 접시를 거의 채웠다. 방금 초에 불을 붙여 보니 이런 토막 하나가 다 타도 접시 바닥에 손톱만 한 웅덩이가 질 뿐이다. 이만큼 채우려면 수십 개비 — 수십 밤이다.' },
      ],
      use: { matches: { phase: 'candle', set: 'c.lit,sc', say: '성냥을 그어 초 토막에 불을 붙였다. 노란 불빛 하나가 흉상 서가를 비춘다. 이 불빛 하나로 누군가 여기서 책을 읽었다.' } } },

    // ── 가운데와 남쪽 ──
    { id: 'lamp', model: 'persian-lamp', at: [3.6, 3.5], y: 2.6, solid: false, name: '투조 황동 페르시아 램프',
      look: '천장에서 사슬로 늘어진 커다란 황동 램프. 전구에 먼지가 잿빛으로 앉았다. 스프루트: "주인 어른 돌아가신 뒤로 이 방 전기는 끊어 두었습니다." 전등으로 읽은 사람은 없다.' },
    { model: 'persian-lamp', at: [3.6, 5.7], y: 2.6, solid: false, deco: true },
    { model: 'carved-centre-table', at: [3.6, 4.6], rot: 90, deco: true },
    { model: 'chinese-sconce', at: [4.9, 5.7], rot: 0, deco: true },
    { model: 'library-desk', at: [3.5, 1.3], rot: 0, deco: true },
    { id: 'globe', model: 'library-globe', at: [5.5, 1.3], rot: 0, opts: { galoshes: true }, name: '커다란 지구본',
      look: '책상 옆 세피아빛 바닥형 지구본.',
      looks: [{ if: 'gl', text: '지구본 다리 사이, 버팀대 밑 바닥에 높은 방한 덧신 한 켤레. 오른쪽 뒤꿈치 옆면이 닳아 깎였다. 어젯밤 리넨 벽장에서 사라진 바로 그 켤레다. 히스: "이런 데다!"' }],
      actions: [{ label: '지구본 밑을 들여다본다', if: '!gl', set: 'gl', say: '무릎을 꿇고 지구본 버팀대 밑을 들여다보았다.' }] },
    { model: 'library-bookcase', at: [1.2, 0], rot: 0, deco: true },
    { model: 'library-bookcase', at: [5.2, 0], rot: 0, deco: true },
    { model: 'pamphlet-pile', at: [0.45, 2.0], rot: 30, deco: true },
    { model: 'pamphlet-pile', at: [6.3, 0.6], rot: -20, deco: true },

    // ── 서벽(잘라 냄): 벽난로와 토템폴 ──
    { id: 'hearth', model: 'library-fireplace', at: [7.0, 4.5], rot: -90, name: '석조 벽난로',
      look: '고딕풍 사암 벽난로, 12년 묵은 식은 재. 양 끝에 들보까지 닿는 채색 토템폴. 난로 앞 바닥 먼지에 폭 15 cm 남짓, 길이 60 cm가 안 되는 길쭉한 자리가 깨끗하게 남았다. 한쪽 끝이 두 갈래로 갈라진 모양. 오래 놓여 있던 무언가를 최근에 치워 갔다.' },
    { model: 'totem-pole', at: [6.7, 3.15], rot: -90, deco: true },
    { model: 'totem-pole', at: [6.7, 5.85], rot: -90, deco: true },

    // ── 사람들 ──
    { id: 'markham', model: 'common:person', at: [4.4, 8.0], rot: 200, opts: { top: 'coat', topColor: '#2c2c30', bottomColor: '#24242a', hat: 'top', hatColor: '#151518', hair: 'short', hairColor: '#6a6560', height: 1.82 }, name: '마크햄',
      look: '성냥불 너머로 서가를 올려다본다. "미국에서 손꼽힐 범죄학 장서로군. 아홉 나라 말로."',
      lock: {
        id: 'reader', need: { anySeen: ['drapes', 'vshelf', 'gross', 'chair'], say: '서가나 의자 주위를 살펴보자. 누군가 책을 꺼내 읽은 흔적이 있을까?' }, log: '밀랍 본과 촛농은 복제 열쇠와 수십 밤의 독서를 가리킨다. 독일어 책과 숨긴 덧신도 나왔다. 마비는 그린 부인의 증상이지만 독자는 아직 모른다.', type: 'choice', button: '밤 손님을 적는다',
        labels: ['열쇠', '빛', '몇 번', '읽는 말', '숨긴 것', '책이 가리키는 이'],
        slotOptions: [
          ['부인 열쇠를 빌림', '복제 열쇠', '자물쇠를 땄다'],
          ['전등', '커튼 걷은 낮빛', '촛불'],
          ['한두 번', '수십 밤'],
          ['영어만', '독일어도'],
          ['총', '덧신', '약 튜브'],
          ['그린 부인', '시벨라', '폰 블론'],
        ],
        answer: ['복제 열쇠', '촛불', '수십 밤', '독일어도', '덧신', '그린 부인'], maxTries: 3,
        prompt: '열쇠와 불빛, 드나든 횟수, 읽을 줄 아는 말과 숨긴 물건을 짚자. 마지막 칸에는 아래 칸 책에 적힌 증상이 누구에게 있었는지 적자. 그 사람이 독자였을까?',
      } },
    { model: 'common:person', at: [2.0, 8.2], rot: 160, opts: { top: 'coat', topColor: '#3a3a3e', bottomColor: '#2a2a2e', hat: 'bowler', hatColor: '#1e1e22', height: 1.8 }, deco: true },
  ],
  solution: '복제 열쇠 / 촛불 / 수십 밤 / 독일어도 / 덧신 / 그린 부인. 열쇠는 밀랍으로 본을 떴고(빌렸다면 본이 필요 없다) 자물쇠는 따지 않았다. 커튼은 몇 해 손대지 않았고 전등은 끊겼으니 초 하나로, 접시를 채울 만큼 수십 밤을 읽었다. 그로스와 히스테리 소책자 넷이 독일어, 지구본 밑엔 덧신. 히스테리성 마비와 몽유병 — 이 집에서 마비된 사람은 그린 부인이다.',
  hints: [
    '성냥이 없으면 체스터의 방으로 돌아가 책상 재떨이 곁의 성냥갑을 챙겨 오세요. 의자 팔걸이의 초에 성냥으로 불을 붙이고, 커튼을 걷어 보세요. 그 빛으로 열쇠의 홈을 비추고, 열쇠를 문 자물쇠에 꽂아 보세요. 흉상 서가의 책등을 훑고, 지구본 밑과 페르시아 램프도 보세요.',
    '밀랍 부스러기와 긁힌 데 없는 부드러운 자물쇠. 먼지 구름을 일으킨 커튼과 전기가 끊긴 램프. 초 토막 하나와 가득 찬 접시. 먼지 없는 여섯 권 가운데 넷이 어느 나라 말인지, 그리고 그 소책자들의 제목.',
    '열쇠는 홈과 밀랍 부스러기, 자물쇠의 상태로, 빛은 커튼과 램프, 초 토막으로, 몇 번 읽었는지는 접시를 채운 초의 양으로 정하세요. 책은 먼지 없는 여섯 권의 말과 소책자 제목으로, 지구본 밑에 숨긴 것은 직접 보세요. 마지막 칸은 소책자 제목이 가리키는 병과 이 집에서 그 병에 해당하는 사람을 이으면 됩니다.',
  ],
  fragment: {
    brief: '잠긴 서재에서 누군가 오랫동안 독일어 책을 읽었다. 맨 아래 칸의 책은 누구를 떠올리게 하는가. 그 사람이 읽었다는 뜻일까?',
    title: '촛농 접시',
    text: '누군가 이 방에서 밤마다 촛불 하나를 켜고 앉아, 범죄를 수사하는 판사들을 위해 쓴 책을 읽었다. 그것도 독일어로. 그리고 덧신을 지구본 밑에 숨겼다. 우리가 이 방을 수색하지 않은 2주 동안 덧신이 어디 있었는지 이제 알았다.<br><br>마크햄은 맨 아래 칸의 소책자 제목을 몇 번이고 되뇌었다. 히스테리성 마비, 몽유병. 나는 책을 제자리에 꽂고 커튼을 쳤다. 문밖에서 누가 엿들었다.<br><br>오후 4시 반, 어스름이 내린 1층 홀. 리셉션룸 휘장 뒤에서 에이다가 손가락을 입술에 대고 속삭였다. "어젯밤 자정이 넘어서… 서재 문 앞에서 누가 성냥을 그었어요. 어머니였어요. 숄을 두르고, <b>걷고 있었어요</b>."',
  },
});
