// 〈수정 마개〉 방 9: 지하 방(두 연인의 탑 고문실) — 후작의 수첩 쪽과 두 서재의 책상을 견주어 숨긴 곳을 가린다(선택 2칸).
// 근거: design/puzzles/12-crystal-stopper.md 「방 9」, design/themes/12-crystal-stopper.md 「방 9」, 원작 VII·VIII. 검사: tools/puzzles/12-crystal-stopper/room09.py
// 수위(설계서 0절): 조임쇠·결박된 사람은 없다. 침상은 빈 채(사슬이 풀려 늘어짐), 고문은 수첩의 한 줄과 그을음으로만.
// 얻는 것: 후작의 수첩 쪽(marie) → 방 3′ 되돌아가기
G.registerRoom('12-crystal-stopper', 9, {
  title: '지하 방',
  place: '탑 아래 지하 방',
  intro: '관목 사다리 끝, 젖은 포석 위. 기둥 넷이 받친 둥근 지하 방에 램프 하나만 남았다.',
  view: 'fp', stand: [4.5, 4.3], face: 'w',
  size: [9.0, 8.4], height: 7.0, cut: 's',
  floor: '#7a746a', floorTile: 0.7, floorStyle: 'tile', wall: '#9a948a', skirting: 0x6a6458,
  mood: 'lamp',
  ambience: ['drip'],
  lights: [
    { at: [1.75, 1.0, 4.6], color: '#ffb35c', power: 1.2, range: 5 },
    { at: [6.2, 5.0, 0.4], color: '#5a6a80', power: 0.3, range: 3 },
  ],
  start: [4.5, 4.3],
  items: {
    marie: {
      name: '후작의 수첩 한 쪽', model: 'notebook-981',
      look: `<div class="paper">후작이 급히 연필로 적은 심문 기록 한 쪽.
넷째 심문, 자정.
— 그것은 어디 있나.
— (헐떡이며) …서재… 책상… 초록 갓 램프 곁…
— « Sur la table même de votre cabinet ? » (바로 당신 서재 책상 위?)
— (고개를 끄덕임)
— 무엇 속에?
— « Marie… Marie… »
(기절.) 세바스티아니: « le mot est resté en route. » (그 말은 나오다 말았다.)
메모: 안경을 벗기려 하자 사슬이 끊어질 듯 날뛰었다. 그만두었다. / 니스 빌라는 겨우내 닫혀 있다.</div>`,
    },
  },
  props: [
    { id: 'lamp', model: 'escabeau-lamp', at: [1.75, 4.6], rot: -30, name: '걸상 위의 램프',
      look: '떡갈나무 걸상 위 함석 폭풍 램프. 갓이 침상 머리 쪽, 사람 얼굴 높이를 정면으로 향해 있다.',
      lock: {
        need: { proof: 'has:marie', say: '램프만 보고 그날의 말을 짐작할 순 없다. 걸상 곁의 기록을 챙겨 읽어 보자.' },
        id: 'where', log: '초록 갓의 램프는 라마르틴 서재에만 있다. ‘Marie…’ 뒤가 끊겼다. 이 말만으로 이름을 단정하지 말고 서재로 돌아가자.', type: 'choice', labels: ['숨긴 곳', '그 물건의 이름'],
        slotOptions: [['라마르틴 침실', '니스 빌라', '앙기앵 서재', '라마르틴 서재'], ['다 말했다', '끊겼다']],
        answer: ['라마르틴 서재', '끊겼다'], maxTries: 3, button: '수첩에 적는다',
        reference(c) {
          if (!c?.st?.inv?.includes('marie')) return '';
          const journal = G.Save?.theme?.(c.themeId)?.journal || [];
          const saw = (n,id,phrase) => journal.some(r => r.n===n && r.k?.startsWith(n+':'+id+':') && r.text?.includes(phrase));
          const lines = [];
          if (saw(3,'desk','초록 갓')) lines.push('라마르틴 서재　초록 갓 탁상 등');
          if (saw(6,'table','가스등')) lines.push('앙기앵 서재　벽의 가스등');
          return lines.length ? '<details class="f-notes"><summary>수첩에 남은 조명</summary><p>'+lines.join('</p><p>')+'</p></details>' : '';
        },
        prompt: '후작이 받아 적은 조명과 두 서재의 조명을 맞춰 보자. 심문이 끝났을 때 장소와 물건 이름 중 어디까지 확인됐을까?',
      } },
    { id: 'page', model: 'notebook-981', at: [2.25, 4.15], rot: 40, take: 'marie', name: '걸상 곁에 떨어진 수첩 쪽',
      look: '걸상 곁 젖은 포석에 연필 글씨가 빽빽한 종이 한 장. 후작이 서둘러 물러나며 떨어뜨렸다.',
      actions: [{ label: '수첩을 들고 도브레크의 서재로', if: 'where_open&has:marie&!$maryland', revisit: 3 }] },
    { id: 'grabat', model: 'grabat', at: [0.45, 4.0], rot: 90, name: '빈 침상',
      look: '짚을 깐 초라한 침상. 벽 쇠갈고리에서 늘어진 쇠사슬과 가죽끈은 풀려 있다. 머리맡 벽에 램프 그을음이 둥글게 앉았다. 바닥에 검은 알 코안경 한 짝이 떨어져 있다.' },
    { id: 'bell', model: 'alarm-bell', at: [1.53, 5.8], rot: -90, name: '기둥의 종',
      look: '침상에서 기둥까지 노끈이 이어진 작은 종. 침상 위에서 몸을 움직이면 울린다.' },
    { id: 'trap', model: 'oubliette-trap', at: [0.8, 5.65], rot: 0, state: { open: 'trap.open' }, name: '침상 발치의 쇠고리',
      look: '침상 발치 포석에 박힌 녹슨 쇠고리. « La trappe est là… » (바닥 문은 저기요…)',
      actions: [{ label: '쇠고리를 들어 돌린다', if: '!trap.open', set: 'trap.open', say: '포석이 70도로 기울며 검은 구멍이 드러났다. 아래는 물방울 소리뿐, 나가는 길은 없다. 겁주는 장치다.' }] },
    { id: 'wine', model: 'wine-cognac', at: [4.4, 7.7], rot: 0, name: '와인과 코냑',
      look: '평평한 돌 위에 빈 와인병과 반쯤 남은 코냑, 잔 하나. 도브레크는 버틸 힘을 내려고 마셨다.' },
    { id: 'door', model: 'dungeon-door', at: [5.0, 8.4], rot: 180, name: '두꺼운 문',
      look: '무쇠 띠를 두른 떡갈나무 문. 바깥에서 빗장이 질렸다. 그 너머 작은 방에 세 아들이 있다. 이 문은 소리를 하나도 넘기지 않는다.' },
    { id: 'grille', model: 'lucarne-grille', at: [6.2, 0], rot: 0, opts: { cut: true }, name: '채광창',
      look: '바닥에서 5.5 m 위 채광창. 내가 자른 왼쪽 창살 틈에 관목 사다리가 매여 있다. 도브레크는 저리로 올라갔다.' },
    { model: 'vault-pillar', at: [2.8, 2.8], rot: 0, deco: true },
    { model: 'vault-pillar', at: [6.2, 2.6], rot: 0, deco: true },
    { model: 'vault-pillar', at: [2.6, 5.8], rot: 0, deco: true },
    { model: 'vault-pillar', at: [6.4, 5.9], rot: 0, deco: true },
    { model: 'flambeau', at: [1.4, 3.1], rot: 0, opts: { lit: false }, deco: true },
    { model: 'flambeau', at: [1.5, 5.3], rot: 0, opts: { lit: false }, deco: true },
    { model: 'flambeau', at: [3.7, 4.3], rot: 0, opts: { lit: false }, deco: true },
  ],
  solution: '라마르틴 서재 / 끊겼다. 초록 갓 램프는 라마르틴 서재 책상에만 있고, 니스 빌라는 겨우내 닫혀 있었다. 침실은 책상이 아니다. "낱말이 도중에 멈췄다", 그는 "Marie…"까지만 말하고 기절했다.',
  hints: [
    '걸상 곁에 떨어진 수첩 쪽을 주워 읽으세요. 도브레크가 말한 "초록 갓 램프"는 어느 책상에 있었나요? 앞에서 본 두 서재의 책상을 떠올리세요.',
    '라마르틴 서재(방 3)의 책상에는 초록 갓 탁상 등이 있었고, 앙기앵 서재(방 6)의 책상에는 탁상 등이 없이 벽 가스등뿐이었습니다. 니스 빌라는 수첩 메모가 지웁니다. 세바스티아니의 말 "le mot est resté en route"는 무슨 뜻일까요.',
    '초록 갓 램프가 있던 책상은 앞에서 본 두 서재 가운데 어느 쪽이었는지, 침실과 니스 빌라가 왜 제외되는지를 수첩 메모로 가리세요. 세바스티아니의 말 "le mot est resté en route"는 낱말이 도중에 어떻게 되었다는 뜻인지 새기면 두 번째 칸이 나옵니다.',
  ],
  fragment: {
    brief: '초록 갓 아래의 책상. 그가 잠깐 서재에 들렀다가 나갔단다. 수색표와 지금 그 위에 있는 것을 다시 볼 때다.',
    title: '20초',
    text: '사다리를 타고 굴로 돌아오니 그가 먼저 와 있었다. 어둠 속에서 무언가 번쩍였고, 어깨에 뜨거운 것이 박혔다. 다음 기억은 아미앵 여관의 침대다. 열여드레를 앓는 사이 질베르의 상고는 기각되었다.<br><br>3월 6일 정오, 파리. 라마르틴 저택을 지키던 블랑숑 형사가 말했다. "오늘 아침 열 시에 도브레크가 돌아왔습니다. 서재에 20초 들렀다가 곧장 나갔지요." 그날 저녁 클라리스는 남쪽으로 가는 호화열차를 탔다. 호텔 방 탁자에 편지 한 통을 남기고.',
  },
});
