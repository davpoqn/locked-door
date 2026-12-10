// 〈화이트 게이블스〉 방 0: 『레코드』 사주실 — Bradshaw 시간표의 각주와 받아쓰기·벽시계·전화로 탈 열차를 하나로 좁혀 도착 시각을 전보에 적는다(숫자 4칸).
// 근거: design/puzzles/05-trent.md ‘방 0’, design/themes/05-trent.md ‘방 0’ 배치표, 원작 2장. 검사: tools/puzzles/05-trent/room00.py
G.registerRoom('05-trent', 0, {
  title: '신문사 사주실',
  intro: '6월 14일 월요일 오후, 런던의 신문사 사주실. 미국의 거물 시그스비 맨더슨이 남쪽 바닷가 별장에서 총에 맞아 죽었다.',
  cards: [
    { id: 'r0-clock', title: '벽시계 3시 50분', text: '오후 3시 50분을 가리킨다.', at: 'clock' },
    { id: 'r0-trains-a', title: '시간표 앞 세 편', text: '14:40 19:55 급행\n17:30 23:58 엑서터에서 지선으로 갈아탐 S\n19:50 06:40 웨스트버리에서 지선으로 갈아탐 M', at: 'brad', if: 'brad.open' },
    { id: 'r0-trains-b', title: '시간표 뒤 세 편', text: '21:15 09:40 침대차. 비숍스브리지에 서지 않음 — 톤턴에서 첫 지선 열차 ‡\n0:00 7:00 완행, 모든 역 정차\n5:30 11:20 우편 열차', at: 'brad', if: 'brad.open' },
    { id: 'r0-notes', title: '시간표 각주', text: 'S 갈아탈 지선 열차는 토요일만 운행. M 월요일 밤에는 지선 열차 없음. ‡ 톤턴 대기 약 6시간.', at: 'brad', if: 'brad.open' },
    { id: 'r0-autopsy', title: '부검 아침 9시', text: '부검은 내일 아침 9시, 마을 진료소입니다. 역에서 말스톤까지 제 차로 반 시간이니, 보시려면 늦어도 8시 무렵에는 역에 내리셔야 합니다.', at: 'phone', if: 'call' },
  ],
  place: '몰로이 경의 방',
  stand: [4.8, 2], face: 'w',   // 동쪽 트인 바닥에서 몰로이 경과 책상·전화가 있는 서쪽을 본다
  size: [6.0, 5.0], height: 3.4, cut: 's',
  floor: '#6a4a2e', floorTile: 0.5, floorStyle: 'boards', wall: '#3e4a3a', skirting: 0x3d1b12,
  mood: 'day',
  ambience: ['crowd', 'clock'],
  lights: [{ at: [3.0, 2.4, 2.2], color: '#ffe2a8', power: 1.0, range: 5 }],
  start: [3.0, 4.2],
  startItems: ['notebook', 'figgis'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: '얇은 가죽 수첩. 방마다 평면도와 그 방의 결론을 적어 둔다.',
    },
    figgis: {
      name: '피기스의 받아쓰기', model: 'diary-leaves',
      look: `<div class="paper"><b>6월 14일 월요일</b>, 오후 3시 몇 분 지나. 맨더슨의 비서 칼빈 버너가 비숍스브리지 근처에서 전화로 알려 옴. (피기스 받아 적음)

· 맨더슨 부부와 비서 둘이 2주 전부터 말스톤의 별장 '화이트 게이블스'에 머묾.
· 어젯밤(일요일) 11시 반쯤 평소처럼 잠자리에 듦. 언제 일어나 나갔는지 아무도 모름.
· 오늘 아침 10시쯤 정원사가 정원 헛간 옆에서 시신을 발견. 왼쪽 눈 관통 총상, 즉사.
· 강도 흔적 없음. 손목에 몸싸움 흔적(긁힘과 멍).
· 말스톤의 스톡 의사가 <b>내일(화요일) 아침 9시</b>에 부검. 비숍스브리지 경찰은 단서를 못 잡음.</div>`,
    },
    sketch: {
      name: '맨더슨 드로잉', model: 'manderson-sketch',
      look: `몇 해 전 대서양을 건너는 배 위에서 내가 그린 맨더슨.<div class="paper">여백에 그때 적어 둔 메모:
· 커프스는 늘 빳빳하게, <b>손등까지</b> 내려온다.
· 금시곗줄은 <b>왼쪽</b> 조끼 주머니에서 — 시계를 넣는 그 주머니만 섀미가죽 안감.
· 구두는 늘 반짝이고, 끈은 양쪽 고르게 맨 나비매듭.
· 낮에는 접은 칼라, <b>날개 칼라는 저녁 정장에만</b>.
· 웃을 때 위 앞니에 금이 반짝인다(틀니).</div>`,
    },
  },
  props: [
    { id: 'molloy', model: 'common:person', at: [3.0, 1.05], rot: 0, opts: { top: 'coat', topColor: '#26282c', bottomColor: '#26282c', hairColor: '#1c1a18', height: 1.88 }, name: '제임스 몰로이 경',
      look: '『레코드』의 사주 겸 주필. "오늘 밤 떠나시오. 내 차 <i>the Buster</i>를 내주겠소. 일곱 시간이면 바닷가에 닿을 거요."',
      looks: [{ if: 'buster', text: '그 차는 한 번 타 본 걸로 족하다. "그럼 열차요. 실버가 지배인에게 마중을 부탁해 둘 거요."' }],
      actions: [{ label: '『the Buster』를 사양한다', if: '!buster', set: 'buster', say: '몰로이 경의 고속차는 사양했다. 열차로 간다.' }] },
    { id: 'desk', model: 'record-writing-table', at: [3.0, 2.2], rot: 0, name: '몰로이 경의 집필용 탁자',
      look: '실버가 전보 용지를 펴 두었다. 열차를 정하면 말스톤 호텔 지배인에게 마중 전보를 친다.',
      lock: {
        id: 'wire', log: '시간표 각주와 받아쓰기, 벽시계, 전화로 탈 열차를 하나로 좁혔다. 패딩턴 자정발 완행뿐이었고, 도착은 07:00이라고 전보에 적었다.', type: 'digits', labels: ['시', '시', '분', '분'], answer: '0700', maxTries: 3, button: '전보 용지에 적는다',
        cards: ['r0-clock', 'r0-notes', 'r0-autopsy', 'r0-trains-b'],
        aha: '3시 50분이라 14:40은 떠났고, 월요일 밤엔 지선이 없다. 21:15·5:30은 부검에 늦다. 남는 건 자정 완행, 7시 도착.',
        prompt: '전보 용지: ‘말스톤 호텔 지배인 앞 — 트렌트 내일 아침 비숍스브리지 <b>__:__</b> 도착 열차로 감. 역에 차 바람. 몰로이’<br>부검 전에 시신을 볼 수 있게 닿는 열차의 <b>비숍스브리지 도착 시각</b>을 네 자리(24시간제)로 적는다.',
      } },
    { model: 'candlestick-telephone', at: [3.6, 2.0], y: 0.76, rot: 200, id: 'phone', state: { lifted: 'call' }, name: '탁상 전화기',
      look: '검은 캔들스틱 전화기. 장거리 통화도 된다.',
      looks: [{ if: 'call', text: '말스톤 호텔 지배인: "부검은 내일 아침 9시, 마을 진료소입니다. 역에서 말스톤까지 제 차로 반 시간이니, 보시려면 <b>늦어도 8시 무렵</b>에는 역에 내리셔야 합니다."' }],
      actions: [{ label: '말스톤 호텔에 장거리 전화를 대 달라고 한다', if: '!call', set: 'call', say: '실버가 교환을 불러 말스톤 호텔을 댔다. 지배인이 부검 시각과 역까지의 거리를 알려 주었다.' }] },
    { id: 'sketchP', model: 'manderson-sketch', at: [2.6, 2.4], y: 0.76, rot: 10, take: 'sketch', name: '맨더슨 드로잉',
      look: '배 위에서 그린 맨더슨 드로잉. 몰로이 경: "가져가시오. 그 사람을 아는 건 당신 눈이니까."' },
    { id: 'brad', model: 'bradshaw-rack', at: [6.0, 3.0], rot: -90, state: { open: 'brad.open' }, name: 'Bradshaw 철도시간표',
      look: '누런 표지의 Bradshaw 철도시간표.',
      looks: [{ if: 'brad.open', text: `<div class="paper"><b>패딩턴 → 비숍스브리지</b> (6월)
<table><tr><th>패딩턴 발</th><th>비숍스브리지 착</th><th>비고</th></tr>
<tr><td>14:40</td><td>19:55</td><td>급행</td></tr>
<tr><td>17:30</td><td>23:58</td><td>엑서터에서 지선으로 갈아탐 <b>S</b></td></tr>
<tr><td>19:50</td><td>06:40</td><td>웨스트버리에서 지선으로 갈아탐 <b>M</b></td></tr>
<tr><td>21:15</td><td>09:40</td><td>침대차. 비숍스브리지에 서지 않음 — 톤턴에서 첫 지선 열차 ‡</td></tr>
<tr><td>0:00</td><td>7:00</td><td>완행, 모든 역 정차</td></tr>
<tr><td>5:30</td><td>11:20</td><td>우편 열차</td></tr></table>
<b>S</b> 갈아탈 지선 열차는 토요일만 운행. <b>M</b> 월요일 밤에는 지선 열차 없음. ‡ 톤턴 대기 약 6시간.</div>` }],
      actions: [{ label: '시간표를 펼친다', if: '!brad.open', set: 'brad.open', say: 'Bradshaw를 펼쳐 패딩턴발 서부선을 찾았다.' }] },
    { id: 'clock', model: 'office-wall-clock', at: [1.8, 0], rot: 0, opts: { time: '15:50' }, name: '사무실 벽시계',
      look: '사무실 벽시계. 오후 3시 50분을 가리킨다.' },
    { id: 'win', model: 'mabel-sash-window', at: [0, 3.4], rot: 90, opts: { open: 0.4 }, name: '거리 쪽 창',
      look: '길 건너 석간 『선』 건물에서 신문팔이 소년들이 벽보를 안고 달려 나간다.' },
    { model: 'mabel-sash-window', at: [0, 1.6], rot: 90, deco: true },
    { id: 'placard', model: 'sun-placard', at: [0.15, 3.4], y: 0.85, rot: 90, name: '『선』의 벽보',
      look: '소년이 창턱에 두고 간 벽보. 목활자 세 줄: <b>Murder of / Sigsbee / Manderson</b>.' },
    { model: 'bedroom-door', at: [6.0, 4.0], rot: -90, deco: true },
    { model: 'flat-fireplace', at: [4.2, 0], rot: 0, opts: { lit: true }, deco: true },
  ],
  solution: '07:00. 14:40은 이미 떠났고, 17:30·19:50은 월요일 밤엔 갈아탈 지선 열차가 없고, 21:15·5:30은 부검에 늦고, the Buster는 사양했다. 남는 것은 패딩턴 자정발 완행뿐이다.',
  hints: [
    '피기스의 받아쓰기와 Bradshaw 시간표를 함께 보세요. 벽시계, 몰로이 경의 제안, 말스톤 호텔과의 전화도 조건이 됩니다.',
    '벽시계는 이미 떠난 열차를, 받아쓰기의 날짜(월요일)는 시간표의 각주 S·M을, 호텔 지배인의 말(부검 9시, 역에서 차로 반 시간)은 늦게 닿는 열차를 지웁니다. 몰로이 경의 차는 사양했습니다.',
    '열차를 하나씩 지우세요. 이미 떠난 열차, 월요일에 연결이 안 되는 열차, 부검 시각에 늦게 닿는 열차, 사양한 차를 제외하면 한 편만 남습니다. 남은 열차가 비숍스브리지에 닿는 시각(출발 시각이 아님)을 시·분 네 칸에 24시간제로 채우세요.',
  ],
  fragment: {
    title: '맨더슨의 묘비명',
    text: '실버가 전보를 들고 나가자 몰로이 경은 창가로 갔다. 길 건너 『선』 건물 계단에서 소년들이 벽보를 안고 쏟아져 나왔다. 석 줄의 목활자 — <i>Murder of Sigsbee Manderson.</i> 월가를 사흘 동안 뒤흔들 이름이 젖은 종이가 되어 Fleet Street로 달려갔다. <i>Such was Manderson’s epitaph.</i><br><br>나는 수첩 첫 장에 적었다. 떠돌이의 짓이라면, 맨더슨 같은 사람을 쏜 가엾은 녀석을 교수대로 보내는 일은 내키지 않는다고. 그러나 받아쓰기에는 강도 흔적이 없었고, 손목에는 몸싸움의 자국이 있었다. 자정의 완행열차는 아침 7시에 바닷가에 닿는다.',
  },
});
