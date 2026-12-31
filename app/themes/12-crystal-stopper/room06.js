// 〈수정 마개〉 방 6: 앙기앵 서재와 응접실(그해 봄, 클라리스의 기억) — 휴지통 쪽지의 지워진 낱말(글자 7칸), 견본과 주문품을 가른다(선택 3칸).
// 근거: design/puzzles/12-crystal-stopper.md 「방 6」, design/themes/12-crystal-stopper.md 「방 6」(로컬 5.8 × 6.0), 원작 I·V. 검사: tools/puzzles/12-crystal-stopper/room06.py
// 되돌아가기: 쪽지(note6)를 들고 방 3 술병 세트에 쓰면 $twisted → 결론 문구
G.registerRoom('12-crystal-stopper', 6, {
  title: '앙기앵 서재',
  place: '앙기앵 빌라 서재 — 그해 봄',
  intro: '클라리스가 들려준 그해 봄의 앙기앵 빌라. 도브레크가 정원에 나간 사이, 그녀는 서재와 응접실을 혼자 뒤졌다.',
  view: 'top',   // 서재와 응접실 두 구역
  size: [5.8, 6.0], height: 3.2, cut: 's',
  floor: '#7c5a36', floorTile: 0.5, floorStyle: 'boards', wall: '#d8ccaa', walls: { n: '#6a7a5a' }, skirting: 0xe8e4da,
  partitions: [{ from: [0, 2.6], to: [5.8, 2.6], gaps: [[0.55, 1.45]] }],
  mood: 'day',
  ambience: ['clock', 'bell'],
  start: [3.6, 4.6],
  items: {
    note6: {
      name: '구겨진 쪽지', model: 'english-note',
      look: `<div class="paper">책상 밑 휴지통에서 주운 편지 첫머리. 도브레크의 굵은 글씨. 영국의 유리공에게 보낼 편지를 쓰다가 구겨 버린 초고. 클라리스가 곁에 뜻을 옮겨 적었다.

« Évidez le <span style="background:#2a2620;color:#2a2620">███████</span> à l’intérieur, de manière à laisser un vide qu’il soit impossible de soupçonner. »
(속을 파내라, 아무도 의심하지 못할 빈 곳이 남도록.)

잉크 얼룩 밑 낱말은 일곱 자. 끝 글자는 위로 솟은 l.</div>`,
    },
    invoice: {
      name: '반쯤 탄 송장', model: 'howard-invoice',
      look: `<div class="paper">응접실 벽난로 재 속에서 건진 영국 송장 반쪽. 가장자리가 탔다.
JOHN HOWARD — … — STOURBRIDGE
« … bouchon de cristal conforme au modèle … »
(견본 그대로의 크리스털 마개 하나.)
날짜와 값은 타 버렸다.</div>`,
    },
  },
  props: [
    // ── 서재 ──
    { id: 'table', model: 'enghien-work-table', at: [2.9, 1.3], rot: 0, name: '서재 글쓰기 책상',
      look: '호두나무 글쓰기 책상에 가죽 상판. 탁상 등은 없다. 벽의 가스등 하나가 서재를 밝힌다.',
      looks: [{ if: 'word', text: '쪽지의 낱말: CRISTAL. 크리스털의 속을 파내라.' }],
      lock: {
        id: 'word', need: { proof: 'has:note6&has:invoice', say: '글자만으로는 빈칸을 메울 수 없다. 버린 종이와 태우다 남은 종이를 나란히 놓아 보자.' }, log: 'CRISTAL. 수정의 속을 파 달라는 주문이다. 빛이 고르게 지나던 마개와는 어떻게 맞을까?', type: 'text', labels: ['1', '2', '3', '4', '5', '6', '7'], answer: 'CRISTAL', maxTries: 4, button: '지워진 낱말을 채운다',
        reference(c) {
          const bag = c?.st?.inv || [];
          if (!bag.includes('note6') || !bag.includes('invoice')) return '';
          return '<details class="f-notes"><summary>쪽지와 송장의 활자</summary><p>쪽지　· · · · · · l</p><p>송장　bouchon de c······ conforme au modèle</p><p>양쪽 종이에 남은 첫 획과 끝 획을 원래 송장에 대어 보자.</p></details>';
        },
        prompt: '쪽지에는 재료의 이름이 지워졌다. 같은 주문을 적은 송장에서 일곱 칸에 맞는 낱말을 찾자. 송장에 찍힌 철자를 그대로 쓴다.',
        then: { set: 'word', say: 'CRISTAL. 도브레크는 크리스털의 속을 파내 아무도 의심하지 못할 빈 곳을 만들라고 누군가에게 주문했다.' },
      } },
    { id: 'bin', model: 'corbeille', at: [3.75, 1.5], rot: 0, state: { note: '!got_note6' }, name: '책상 곁 휴지통',
      look: '버들 휴지통. 구겨진 종이 뭉치가 맨 위에 있다.',
      actions: [{ label: '맨 위 종이 뭉치를 편다', if: '!got_note6', give: 'note6', say: '구겨진 편지 첫머리. 도브레크의 글씨다. 그때 정원에서 무거운 발소리가 뛰어 들어왔고, 클라리스는 쪽지를 블라우스에 감추었다.' }] },
    { id: 'gas', model: 'gas-bracket', at: [0, 1.3], rot: 90, name: '서재 가스등',
      look: '놋쇠 가스등 브래킷 하나. 이 서재의 불은 이것뿐이다.' },
    { model: 'casement-window', at: [2.9, 0], rot: 0, opts: { shutters: false }, deco: true },

    // ── 응접실 ──
    { id: 'fire', model: 'salon-fireplace', at: [0, 4.3], rot: 90, state: { ashes: '!got_invoice' }, name: '응접실 벽난로',
      look: '흰 대리석 벽난로. 재가 수북하다. 한 달 뒤 클라리스는 여기서 종이 타다 남은 것을 보았다.',
      actions: [{ label: '재를 헤친다', if: '!got_invoice', give: 'invoice', say: '재 밑에서 반쯤 탄 송장이 나왔다. 영국 상호, 스타워브리지.' }] },
    { model: 'gouthiere-sconce', at: [0, 3.4], rot: 90, deco: true },
    { model: 'gouthiere-sconce', at: [0, 5.2], rot: 90, deco: true },
    { model: 'aubusson-fauteuil', at: [1.3, 4.9], rot: 60, deco: true },
    { id: 'chair0', model: 'aubusson-fauteuil', at: [1.3, 3.7], rot: 120, if: '!$twisted', name: '오뷔송 안락의자',
      look: '클라리스가 앉아 이 이야기를 들려준 의자의 짝. 쪽지대로 크리스털의 속을 판 마개라면, 라마르틴 서재의 술병 마개 넷과 금빛 머리 마개도 돌려 봐야 했다. 쪽지를 들고 가 확인하기 전에는 수첩을 정리할 수 없다.' },
    { id: 'chair', model: 'aubusson-fauteuil', at: [1.3, 3.7], rot: 120, if: '$twisted', name: '오뷔송 안락의자',
      look: '클라리스가 앉아 이 이야기를 들려준 의자의 짝. 라마르틴 서재의 술병 마개 넷과 금빛 머리 마개는 하나도 돌아가지 않았다. 주문품은 마개 모양으로 그 서재에 꽂혀 있지 않다. 그녀의 말을 수첩에 정리한다.',
      lock: {
        id: 'order', log: '통짜 견본과 달리 주문품은 머리 안이 빈다. 모양과 금박이 같아도 견본이 오가며 생긴 긁힘까지 옮겨갈 리 없다.', type: 'choice', labels: ['견본의 속', '주문품의 머리', '둘을 가르는 표지'],
        slotOptions: [['통짜', '비었다'], ['통짜', '속이 비었다'], ['긁힘이 없다', '금박이 없다', '크기가 다르다']],
        answer: ['통짜', '속이 비었다', '긁힘이 없다'], maxTries: 3, button: '수첩에 적는다',
        prompt: '송장에는 견본과 꼭 같게 만들라 적혀 있다. 견본의 속과 주문품의 머리를 견주고, 둘을 가려낼 겉의 표지를 찾자.',
      } },
    { id: 'swin', model: 'casement-window', at: [5.8, 4.3], rot: -90, opts: { shutters: false }, name: '응접실 옆창',
      look: '응접실 옆으로 난 창. 그해 가을 습격의 밤, 나는 이 창을 열고 « 이쪽이다! »를 외쳤다.' },
    { model: 'casement-window', at: [2.9, 6.0], rot: 180, opts: { shutters: false }, deco: true },
    {model:'enghien-verriere',at:[2.9,2.6],deco:true,solid:false,opts:{width:5.8,gap:[.55,1.45]}},
  ],
  solution: '낱말은 CRISTAL. 결론은 통짜 / 속이 비었다 / 긁힘이 없다. 우리가 쥔 견본은 빛이 고르게 지나는 통짜였다(방 5). 쪽지대로라면 주문품은 머리 속을 파내 아무도 의심 못 할 빈 곳을 남겼다. 송장은 "견본 그대로"라 했으니 모양도 금박도 크기도 같다. 다른 것은 견본이 오가며 얻은 줄기 밑동 긁힘뿐이다.',
  hints: [
    '서재 책상 곁 휴지통과 응접실 벽난로의 재를 뒤지세요. 쪽지의 지워진 낱말은 송장에 적힌 낱말 가운데 있습니다. 결론을 적기 전에 쪽지를 들고 라마르틴 서재(방 3)의 술병 세트에 가서 마개를 돌려 보세요.',
    '일곱 자, 끝 글자가 l인 낱말은 송장의 무엇인가요? 결론은 방 5에서 본 마개(불빛), 쪽지의 "빈 곳", 송장의 "견본 그대로"를 함께 보세요.',
    '지워진 낱말은 송장에 적힌 낱말 가운데 일곱 글자이고 끝 글자가 l인 것입니다. 결론은 방 5의 마개(불빛에 비친 모습), 쪽지의 "빈 곳", 송장의 "견본 그대로"를 이어 견본과 주문품이 어디까지 같고 무엇이 다른지로 세 칸을 채우세요.',
  ],
  fragment: {
    brief: '생김새가 같아도 가져갔던 것과 새로 주문한 것이 다르다. 후작의 흔적은 피카르디의 폐성으로 이어진다.',
    title: '피로 쓴 서명',
    text: '운하 회사 사장이 죽기 전 피로 서명한 명단, 뇌물을 받은 스물일곱 명의 이름. 그것을 쥔 도브레크는 의원들을 쥐어짰고, 클라리스의 남편은 버티다 못해 하원 복도에서 생을 마쳤다. 질베르는 그녀의 큰아들이었다.<br><br>목요일 저녁, 질베르와 보슈레에게 사형이 선고되었다.<br><br>그 무렵 도브레크는 대낮에 납치되었다. 서재 앞 보도에 깨진 상아 지팡이 손잡이가 떨어져 있었다. 돌려 비추면 그 윤곽은 나폴레옹의 옆얼굴, 보나파르트파 알뷔펙스 후작의 것이다. 그의 몰이꾼이 사는 곳은 피카르디의 폐성 모르트피에르.',
  },
});
