// 〈흑사관〉 방 9: 도서실과 약품실 — 홀바인 여백의 머리글자를 치환표로 풀고(글자 14칸 → crestnote), 張出縁 아래 두 발자국의 주인을 노란 필터로 가린다(선택형 3칸, 3장 결론).
// 書庫(1층 동쪽 날개)와 2층 뒤쪽 薬物室·張出縁 방을 裏階段 앞 복도로 이어 한 공간에 묶었다. 裏庭은 張出縁 방 창과 발코니에서 내려다본다.
// 근거: design/puzzles/13-kokushikan.md 「방 9」, design/themes/13-kokushikan.md 「방 9」, 원작 三-一·三-二·六-二·七-一·七-二.
// 검사: tools/puzzles/13-kokushikan/room09.py
(() => {
const quote='Quean locked in Kains. Jew yawning in knot. Knell karagoz! Jainists underlie below inferno.';
const rows=['bcdfghjklmnpqrstvwxyz','pqrstvwxyzbnmlkjhgfde','aeiou','eioua'];
const printRow=i=>[...rows[i]].join(' ');
G.registerRoom('13-kokushikan', 9, {
  title: '도서실과 약품실',
  place: '서고와 약품실',
  intro: '1층 서고에서 뒷계단을 오르면 2층 뒤쪽에 잠긴 약품실과 발코니 달린 빈방이 잇닿아 있다. 발코니 아래 탄 잔디밭에서 그 밤의 발자국 두 줄이 나왔다.',
  size: [16, 9], height: 5.4, view: 'top',
  floor: '#4a3424', floorTile: 0.6, floorStyle: 'boards', wall: '#e6e0d2', skirting: 0x4a3424,
  mood: 'dusk',
  ambience: ['clock', 'wind'],
  lights: [{ at: [2.6, 1.2, 5.0], color: '#ffc070', power: 0.9, range: 4 }, { at: [13.5, 2.5, 1.0], color: '#e8ecf4', power: 1.0, range: 6 }, { at: [9.0, 2.5, 3.0], color: '#e8e0d0', power: 0.7, range: 4, if: 'pin' }],
  start: [5.2, 8.0],
  startItems: ['yfilter', 'dance'],
  partitions: [
    { from: [6.5, 0], to: [6.5, 7], h: 2.6 },
    { from: [11, 0], to: [11, 7], h: 2.6 },
    { from: [0, 7], to: [16, 7], gaps: [[2.4, 3.4], [8.4, 9.4], [13.0, 14.0]], h: 2.6 },
  ],
  items: {
    yfilter: { name: '노란 K2 필터', model: 'yellow-filter', look: '하타타로에게 빌린 황색 필터. 손에 든 채 무엇을 조사하면 이 노란 유리 너머로 본다.' },
    dance: { name: '홀바인 『죽음의 무도』(1538)', model: 'dance-of-death',
      look: `<div class="paper">해골이 기사를 꿰는 그림 위 여백에 디그스비의 영문 자필:
<b>${quote}</b>

아래 여백의 표(평문 → 암호):
자음 ${printRow(0)}
　　 ${printRow(1)}
모음 ${printRow(2)}
　　 ${printRow(3)}</div>` },
    pkey: { name: '‘약품실’ 꼬리표 열쇠', icon: '🗝️', look: '깃발 도끼 모양 열쇠에 ‘약품실’ 꼬리표. 2층 뒤쪽 약품실 문을 연다.' },
    crestnote: { name: '홀바인 해독 메모', icon: '🗒️', look: 'CRESTLESS STONE — 문장 없는 돌. 열지 않는 방 벽난로, 오른쪽 아랫단에 문장 없는 돌이 하나 있었다.' },
  },
  props: [
    // ── 書庫 ──
    { model: 'stack-shelf', at: [1.6, 1.2], rot: 0, deco: true },
    { id: 'stack', model: 'stack-shelf', at: [4.6, 1.2], rot: 0, state: { hatch: 'hatch' }, name: '서고의 20단 서가',
      look: '사다리를 걸어 오르는 서가. 오른쪽 아래에 들어 올리는 쪽문 — 재장정을 기다리는 잡서가 ABC순으로 꽂힌 칸이다.',
      looks: [{ if: 'hatch', text: 'L 칸에 레서(Lesser)의 이름이 박힌 검은 클로스 표지의 책. 표지와 속이 다르다.' }],
      actions: [{ label: '쪽문을 들어 올린다', if: '!hatch', set: 'hatch', say: '쪽문을 들자 ABC 칸막이가 드러났다.' }] },
    { id: 'book', model: 'tartuffe-book', at: [4.9, 1.95], y: 0.35, rot: 0, if: 'hatch', state: { open: 'bopen' }, name: '레서 표지의 책',
      look: '표지는 레서, 속은 몰리에르 『타르튀프』 — 위선자의 희곡. 책장 가운데를 파낸 홈이 있다.',
      actions: [{ label: '펼친다', if: '!bopen', set: 'bopen', give: 'pkey', say: '홈 속에 깃발 도끼 모양 열쇠. 꼬리표에 ‘약품실’. 누군가 조롱하듯 여기 숨겼다.' }] },
    { id: 'desk', model: 'monogram-desk', at: [3.0, 5.0], rot: 0, name: '시즈코의 책상',
      look: '튈르리식 모노그램 책상. 시즈코가 밤마다 아칸서스 촛대 하나만 켜고 저술하는 자리. 펼쳐 놓은 산테쓰의 일과 기록에 이런 구절이 있다. "디그스비는 낱말마다 첫 글자만을 귀히 여겼다."',
      lock: {
        id: 'holbein', log: 'CRESTLESSSTONE. 문장 없는 돌이다. 집안의 무늬를 찾던 눈으로 이제 무늬가 빠진 곳을 찾아야 한다.', type: 'text', labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'], answer: 'CRESTLESSSTONE', maxTries: 5, button: '해독을 적는다',
        reference(c) {
          if (!c?.st) return '';
          if (!c.st.inv?.includes('dance')) return '<p>종루의 해독 메모가 가리킨 곳을 조사하자. 『죽음의 무도』가 있어야 여백의 표를 펼칠 수 있다.</p>';
          const line=(name,text)=>'<tr><th scope="row" style="width:3em">'+name+'</th>'+[...text].map(ch=>'<td style="padding:2px 0;text-align:center">'+ch+'</td>').join('')+'</tr>';
          let tables='';
          for(let i=0;i<rows.length;i+=2)for(let j=0;j<rows[i].length;j+=7){
            tables+='<table style="width:100%;table-layout:fixed;font-size:16px;text-align:center;border-top:1px solid #9e805e;line-height:1.25"><tbody>'+line('평문',rows[i].slice(j,j+7))+line('암호',rows[i+1].slice(j,j+7))+'</tbody></table>';
          }
          return '<div class="paper" style="padding:10px;white-space:normal;text-align:left;font-size:15px"><b>『죽음의 무도』 여백</b><br>'+quote+'<br>'+tables+'</div>';
        },
        prompt: '낱말마다 첫 글자를 차례로 읽자. 표의 암호 줄에서 그 글자를 찾고 같은 열의 평문을 한 칸씩 찍는다. 틀린 칸만 고쳐도 된다.',
        then: { give: 'crestnote', say: 'crestless stone — 문장 없는 돌. 열지 않는 방 벽난로의 그 돌이다.' },
      } },
    { model: 'acanthus-candlestick', at: [2.4, 5.0], y: 0.86, rot: 0, opts: { lit: true }, deco: true },
    { id: 'chizuko', model: 'common:person', at: [1.04, 6.0], rot: 55,
      opts: { top: 'coat', topColor: '#151214', bottom: 'skirt', bottomColor: '#151214', hair: 'bun', hairColor: '#3a3632', height: 1.58 },
      name: '구가 시즈코',
      look: '“그 밤 발코니 아래 발자국 말씀이군요. 뒷계단 벽장에서 작은 원예 장화와 큰 덧신이 나왔다지요. 장화는 에키스케 것, 덧신은 레베즈 씨 것이고요. <br>갑옷에 딸린 가죽신이요? 갑옷을 손질하던 에키스케만 신었습니다.”' },

    // ── 薬物室(열쇠로 연다) ──
    { id: 'pdoor', model: 'st-patrick-door', at: [8.9, 7], rot: 0, state: { open: 'pin' }, name: '약품실 문',
      look: '잠긴 오크 문. 특유의 약 냄새가 새어 나온다.',
      use: { pkey: { set: 'pin', say: '‘약품실’ 열쇠로 문을 열었다. 먼지 다섯 푼의 선반들.' } } },
    { id: 'shelf', model: 'pharmacy-shelf', at: [8.8, 1.4], rot: 0, if: 'pin', opts: { disturbed: true }, name: '약품 선반',
      look: '열 줄 남짓한 선반, 먼지가 다섯 푼. 앞줄에 최근 움직인 병 네 개의 둥근 빈자리. 그중 하나의 꼬리표: ‘산토닌’. 바닥에 슬리퍼 자국이 어지럽다.' },
    { model: 'pharmacy-shelf', at: [8.8, 4.6], rot: 180, if: 'pin', deco: true },
    { id: 'jar', model: 'litharge-jar', at: [7.4, 6.0], rot: 0, if: 'pin', opts: { open: true, empty: true }, name: '밀타승 큰 병',
      look: '산화연 가루 속에 납 용기가 묻혀 있던 자국만 남았다. 구마시로: "라듐 2그램이 들어 있었소." 고대 시계실에 스스로 갇혔던 사람이 그 밤 어디를 다녀왔는지 짐작이 간다.' },
    { id: 'bottle', model: 'digsby-empty-bottle', at: [10.2, 6.0], rot: 0, if: 'pin', name: '산테쓰 필적의 빈 병',
      look: '옆구리에 산테쓰의 글씨: ‘디그스비는 있는 곳을 넌지시 비쳤으나…’ 디그스비가 남긴 독을 끝내 찾지 못한 병이다.' },

    // ── 張出縁 방 ──
    { model: 'twin-shutter-window', at: [13.5, 0], rot: 0, opts: { open: true, shutter: true }, deco: true },
    { id: 'balcony', model: 'acanthus-balcony', at: [13.5, 0], rot: 180, name: '창 밖 아칸서스 발코니',
      look: '창 넷이라 밝은 방. 발코니에서 9 m 아래 탄 잔디밭이 보인다. 발자국이 두 줄: 큰 덧신 자국은 곧게 갔다 오고, 얕다. 작은 장화 자국은 폭 석 자의 타다 남은 노란 잔디 띠 앞에서 펄쩍 뛰어 건넜다. 다른 데선 보폭이 고르다. 띠 양쪽에 자국이 그대로 남았다. 구마시로: "잔디는 며칠 전에 태운 거요. 이미 식었지."',
      looks: [{ if: 'yel', text: '노란 유리 너머로 보니 노란 잔디 띠가 검은 흙 속에서 물웅덩이처럼 번들거린다. 노래진 눈에는 저것이 물로 보인다.' }],
      use: { yfilter: { set: 'yel', say: '필터를 눈에 대고 내려다보았다.' } } },
    { id: 'boots', model: 'garden-boots', at: [12.2, 5.6], rot: 0, opts: { reversed: true }, name: '에키스케의 원예 장화',
      look: '발 길이 20 cm, 허벅지까지 오는 순고무 장화. 뒤꿈치 가죽이 안으로 접혀 받침처럼 눌렸다 — 거꾸로 신은 자국. 제 발에 맞는 장화를 거꾸로 신을 사람은 없다.' },
    { id: 'over', model: 'overshoes', at: [13.0, 5.6], rot: 0, name: '레베즈의 덧신',
      look: '26~27 cm 검은 고무 덧신. 안쪽 바닥에 붉은 가죽 부스러기 — 가죽신의 것이다.' },
    { id: 'shards', model: 'dry-plate-shards', at: [14.4, 5.8], rot: 0, name: '탄 땅의 건판 파편',
      look: '감광된 사진 건판이 잘게 깨진 것. 일부만 남아 글자는 읽히지 않는다. 곁에 젖은 쪽지 ‘Undinus sich winden’ (물의 정령이여 굽이쳐라).' },
    { id: 'hazekura', model: 'common:person', at: [13.5, 8.0], rot: 180,
      opts: { top: 'coat', topColor: '#3a3634', bottom: 'pants', bottomColor: '#2e2b2a', hat: 'bowler', hatColor: '#2a2624', glasses: true, height: 1.70 },
      name: '하제쿠라 검사',
      look: '"그 밤 11시 45분, 비가 그친 뒤 발코니 아래를 걸은 두 사람. 장화의 주인이 걸은 게 아니라면?"',
      lock: {
        id: 'lawn', log: '작은 장화를 거꾸로 신은 노부코에게는 노란 띠가 물웅덩이로 보였다. 큰 덧신을 신은 것은 주인 레베즈가 아니라 에키스케였다.', type: 'choice', labels: ['작은 장화로 걸은 사람', '노란 띠를 뛰어넘은 까닭', '덧신으로 걸은 사람'], button: '수첩에 적는다',
        slotOptions: [['노부코', '에키스케', '시즈코', '세레나', '크리보프'], ['물웅덩이로 보였다', '발자국을 숨기려', '뜨거워서', '그냥 장난'], ['에키스케', '레베즈', '하타타로', '신사이']],
        answer: ['노부코', '물웅덩이로 보였다', '에키스케'], maxTries: 3,
        prompt: '주인 이름만 믿지 말자. 작은 원예 장화를 거꾸로 신은 이와 노란 잔디 띠를 건너뛴 까닭, 큰 덧신을 실제 신은 이를 가리자.',
      } },
  ],
  solution: 'CRESTLESSSTONE / 노부코 / 물웅덩이로 보였다 / 에키스케. 머리글자 qlik jyik kk jubi를 표로 되돌리면 c-r-e-s-t-l-e-s-s / s-t-o-n-e. 산토닌으로 노래진 눈에 노란 띠가 물로 보여 뛰어넘었고, 레모네이드를 맛본 노부코가 장화를 거꾸로 신고 걸었습니다. 얕은 덧신 자국 속 가죽신 부스러기는 에키스케의 것입니다.',
  hints: [
    '서고 서가의 쪽문, 시즈코의 책상과 일과 기록, 『죽음의 무도』의 여백을 보세요. 열쇠를 찾으면 약품실로, 그다음 발코니 달린 방에서 노란 필터로 내려다보세요.',
    '암호는 네 문장 각 낱말의 첫 글자만 모읍니다. 표는 평문에서 암호로 가는 것이니 거꾸로 읽어야 합니다. 발자국: 띠는 식었고 양쪽에 자국이 남았으니 숨기거나 뜨거워서가 아닙니다. 노란 눈으로 띠를 보세요. 그 밤 노란 눈을 가진 사람은 방 3에서 알아낸 사람입니다.',
    '머리글자는 qlik jyik kk jubi, 표를 거꾸로 하면 c-r-e-s / t-l-e-s / s-s / t-o-n-e 입니다. 발자국: 노란 띠를 물로 본 사람은 산토닌 레모네이드를 마신 사람, 방 3에서 부인보다 먼저 맛을 본 노부코입니다. 덧신 속 붉은 가죽 부스러기는 갑옷에 딸린 가죽신이고, 그 가죽신을 신던 사람은 시즈코가 말해 줍니다.',
  ],
  fragment: {
    brief: '신발의 주인과 신은 사람은 달랐다. 연주회 초대장에는 핀 색으로 답해 달라 적혔다. 누구에게 보냈을까?',
    title: '연주회 초대장',
    text: '레모네이드를 맛본 사람은 부인과 노부코 둘뿐이었다. 그 밤 노란 눈으로 발코니 아래를 걸은 사람은 노부코다. 다만 그것만으로는 아무도 죽이지 못한다.<br><br>2월 1일, 이슬비. 해마다 한 번 여는 공개 연주회의 초대장이 왔다. 레퍼토리 끝에 레베즈가 손수 쓴 한 줄 — "오늘 밤 왕관 핀으로 대답을 주시오. 노랑이면 예, 핏빛이면 아니오." 받는 이의 이름은 지워져 있었다.',
  },
});
})();
