// 체험한 현장을 설명하는 대신, 방금 시도한 가설을 시험한다.
window.G = window.G || {};
// The only values available to a question are the player's own picks. Use
// plain text, never HTML. The format indices are one based. #0 joins digits.
G.RetryQuestion = pattern => (_c, hand) => {
  const v = Array.isArray(hand) ? hand : [];
  const raw = v.join('');
  const time = digits => digits.slice(0,-2)+':'+digits.slice(-2);
  function value(code){
    if (!v.length) return '…';
    if (code==='0') return raw;
    if (code==='time') return time(raw);
    if (code==='date') return raw.slice(0,2)+'월 '+raw.slice(2)+'일';
    if (code==='money') return raw.slice(0,2)+'파운드 '+raw.slice(2)+'실링';
    if (code==='period') return raw.slice(0,2);
    if (code==='duration') return raw.slice(-1);
    if (code==='first') return v[0];
    if (code==='last') return v[v.length-1];
    if (code==='start') return raw.includes('시') ? v.slice(0,2).join(' ') : time(raw.slice(0,3));
    if (code==='end') return raw.includes('시') ? v.slice(2).join(' ') : time(raw.slice(3));
    if (code==='hit') return v.join(' · ');
    if (code==='plot') return time(raw.slice(0,3))+' / '+raw.slice(3,5)+'° / '+raw[5]+'.'+raw[6];
    if (code==='range') return raw.slice(0,3)+'° / '+raw.slice(3,5)+'.'+raw[5]+' m';
    return v[Number(code)-1] ?? '…';
  }
  return pattern.replace(/#(\d+|time|date|start|end|money|period|duration|first|last|hit|plot|range)(’?)(으로|로|을|를|와|과|이라면|라면|이라는|라는|이라고|라고)?/g, (_,code,q,part) => {
    const text=String(value(code));
    if(!part||!G.UI?.josa)return text+q+(part||'');
    const pair=part==='을'||part==='를'?['을','를']:part==='으로'||part==='로'?['으로','로']:
      part==='와'||part==='과'?['과','와']:['이'+part.replace(/^이/,''),part.replace(/^이/,'')];
    const suffix=G.UI.josa(text,...pair);
    return text+q+(suffix.includes('(')?part:suffix);
  });
};
G.RetryLines = Object.assign(G.RetryLines || {}, {
  // 01
  '01.1.route': (c,v=[])=>{
    const seen=c?.st?.seen||{};
    // Pick a comparison from the observed scene only. A changed path
    // must not flip the message merely because it contains a decoy.
    const check=seen.pout&&seen.pin?'피가 떨어진 곳에서 걸음 간격은 어떻게 달라졌나요?':
      seen.pmess?'계단에 겹친 자국도 같은 밑창이었나요?':
      seen.oaks?'무른 흙과 길 위에서 같은 밑창은 어떤 차이를 남겼을까요?':
      '중간에 걸음이 바뀔 자리가 있습니까?';
    return G.RetryQuestion('“#first에서 #last까지. '+check+'”')(c,v);
  },
  '01.2.card': G.RetryQuestion('‘#1’에 들어와 ‘#2’ 차림이라면, 장화를 챙길 틈은 언제였을까?'),
  '01.3.gap': G.RetryQuestion('#start부터 #end까지. 그사이 마틸드를 직접 보았다는 사람은 없었나?'),
  '01.4.sort': G.RetryQuestion('손자국은 #1, 목 자국은 #5. 이 시각대로 몸을 움직여 보자.'),
  '01.4.height': G.RetryQuestion('#0을 키로 놓고 같은 자세를 취하면 손이 벽의 어느 높이에 닿을까?'),
  '01.5.jacq': G.RetryQuestion('꺼낸 이와 가져간 이를 ‘#1’과 ‘#2’로 적으면 #3의 동선도 맞을까?'),
  '01.6.larsan6': G.RetryQuestion('여섯 줄에서 직접 본 흔적과 이름을 붙인 추측을 나눠 보자. 같은 자국을 두 가지로 해석할 수 있을까?'),
  '01.7.inn': G.RetryQuestion('‘#1’ 쪽에서 소리를 냈다고 하자. 손님이 들은 울음과 ‘#2’ 쪽이 움직인 때가 맞을까?'),
  '01.8.route8': G.RetryQuestion('#1 쪽에서 출발해 #2 기차를 탔다면 여덟 시에 어디까지 갈 수 있을까?'),
  '01.9.gal': G.RetryQuestion('‘#2’에서 수염을 뗀다고 치자. 그동안 복도에서는 몇 사람을 보게 될까?'),
  '01.10.yard': G.RetryQuestion('‘#1’ 쪽으로 시선을 돌리자. 그 길을 안뜰에서도 볼 수 있을까?'),
  '01.10.final': G.RetryQuestion('‘#4’의 이름을 #5에 말한다면 세 현장을 한 사람의 동선으로 설명할 수 있을까?'),
  // 02
  '02.1.gryce1': G.RetryQuestion('‘#1’에 서서 의자 쪽을 보자. 그 자리에서 문까지 어떤 길로 움직일까?'),
  '02.2.night': G.RetryQuestion('‘#first’부터 ‘#last’까지 이어 보자. 같은 종소리를 들은 사람들이 그때 어디에 있었을까?'),
  '02.3.third': G.RetryQuestion('띠가 ‘#2’에 들어왔다면 ‘#3’이라는 짐작과 맞을까?'),
  '02.4.glue': G.RetryQuestion('A를 ‘#1’, D를 ‘#4’에 두면 두 띠 사이에 들어갈 글자는 몇 개일까?'),
  '02.4.chrono': G.RetryQuestion('혼인일을 #2로 적었다. 그날 신부와 증인이 같은 곳에 있을 수 있었나?'),
  '02.5.telegram': G.RetryQuestion('‘#1’에 쓴 고백서라면 글씨와 종이의 주인도 반드시 같아야 할까?'),
  '02.6.paper': G.RetryQuestion('#1#2번째 묶음의 #3#4번째 줄에 종이를 포개면 괘선 간격이 맞을까?'),
  '02.7.final': G.RetryQuestion('열쇠를 숨긴 이가 ‘#3’이라면, 그 손에 열쇠가 들어갈 때가 있었나?'),
  // 03
  '03.1.report': G.RetryQuestion('‘#1’ 등은 마지막으로 어디에 걸렸을까? 전표의 번호와 실제로 든 사람을 구별해 보자.'),
  '03.2.statement': G.RetryQuestion('쇳소리가 난 곳은 ‘#3’. 그 자리에서 어느 쪽 등불이 보였을까?'),
  '03.3.lastSample': G.RetryQuestion('#time에 뜬 시료라면 분석 수첩과 기구에 각각 무엇이 남았을까?'),
  '03.4.alibi': G.RetryQuestion('‘#4’에서 ‘#5’까지 이동했다고 하자. 누군가 본 시각과 보지 못한 시간을 구별했나?'),
  '03.5.lamp121': G.RetryQuestion('‘#2’와 ‘#3’. 불이 꺼진 일과 등을 놓은 일 중 어느 쪽이 먼저일까?'),
  '03.6.bait': G.RetryQuestion('‘#2’에서 온 석탄 덩이라면 그 무게가 닿은 자리에 무엇이 남을까?'),
  '03.7.inside': G.RetryQuestion('‘#2’에 틈이 생겼다고 하자. 불길이 지나간 자리가 틈 안팎에서 어떻게 보여야 할까?'),
  '03.8.argument': G.RetryQuestion('어둠 속의 ‘#1’과 감독 옷을 입은 ‘#2’. 사람을 알아본 근거가 서로 같은가?'),
  '03.9.signal': G.RetryQuestion('#hit. 쉼표마다 손을 멈춰 보자. 한 덩어리로 들린 소리는 없을까?'),
  '03.9.motive': G.RetryQuestion('‘#1’에 바다를 보았다면 감독은 이미 무슨 일을 알고 있었을까?'),
  // 04
  '04.0.note': G.RetryQuestion('점을 ‘#4’에 찍었다. 증인이 본 사람과 얼굴을 같은 쪽으로 돌려 보자.'),
  '04.1.concl': G.RetryQuestion('‘#2’의 눈을 빌려 그 밤을 떠올려 보자. 끝까지 보인 것은 어디까지일까?'),
  '04.2.where': G.RetryQuestion('‘#1’에 몸을 숨기면 이야기 속 장면을 모두 볼 수 있을까?'),
  '04.3.up': G.RetryQuestion('‘#3’ 쪽으로 올라가면 ‘#1’ 소리가 아래 어디에서 가장 잘 들릴까?'),
  '04.4.peep': G.RetryQuestion('‘#1’에 눈을 대 보자. 불이 꺼지면 시간과 움직임을 어떻게 구별할까?'),
  '04.5.trail': G.RetryQuestion('#1에서 #2를 거쳐 #3까지. 판자를 밟지 않고 건너야 할 틈은 없나?'),
  '04.6.plan': G.RetryQuestion('‘#1’ 쪽을 지켜도 놓칠 길이 있을까? ‘#2’ 쪽 천장은 전에 본 곳과 어떻게 다를까?'),
  '04.7.pier': G.RetryQuestion('#4에 다리를 지났다고 치자. 그 전에 옷을 가져갈 시간도 있었을까?'),
  '04.8.owner': G.RetryQuestion('‘#1’의 물건이라면 단추는 어떤 길로 천장까지 갔을까?'),
  '04.9.means': G.RetryQuestion('‘#2’에서 본명을 알았다면 그때 필적까지 배울 수 있었을까?'),
  '04.10.iken': G.RetryQuestion('‘#4’에서 떨어졌다고 치자. 그 높이에서 등을 스칠 곳이 있을까?'),
  '04.11.days': G.RetryQuestion('달력을 #0칸 넘겨 보자. 처음 짚었던 날도 한 칸으로 세었을까?'),
  '04.11.map': G.RetryQuestion('‘#1’과 ‘#2’의 장면을 겹쳐 보자. 실제로 같은 수법인가, 닮아 보일 뿐인가?'),
  '04.11.planted': G.RetryQuestion('단추가 떨어진 때는 ‘#1’, 놓인 때는 ‘#2’. 그 사이 어디에 있었을까?'),
  '04.12.excl': G.RetryQuestion('‘#1’과 ‘#2’ 두 곳을 빼면 나머지 주소들은 어떤 모양으로 남을까?'),
  '04.12.henso': G.RetryQuestion('안경으로 ‘#2’, 고약으로 ‘#4’. 둘을 벗겼을 때도 같은 얼굴일까?'),
  '04.12.accuse': G.RetryQuestion('‘#1’에 원을 그리자. 그 중심을 떠나도 아무도 눈치채지 못할 때가 있었나?'),
  '04.13.last': G.RetryQuestion('‘#4’ 쪽에서 편지를 썼다면 그 밤을 어디까지 직접 보았어야 할까?'),
  // 05
  '05.0.wire': G.RetryQuestion('#time 도착으로 전보를 보내면 그 전에 탈 열차와 갈아탈 시간이 맞을까?'),
  '05.1.road': G.RetryQuestion('역에서 ‘#1’ 쪽으로 출발해 보자. 지배인이 지나친 순서와 난간에서 보인 풍경이 한 길로 이어질까?'),
  '05.2.habits': G.RetryQuestion('‘#1’로 분류한 커프스는 발견 당시에도 그 모습이었나? 드로잉의 평소 옷차림과 나눠 보자.'),
  '05.3.route': G.RetryQuestion('‘#2’에서 ‘#3’ 쪽으로 걸으면 어느 지점에서 소리가 날까?'),
  '05.4.returned': G.RetryQuestion('‘#7’까지 봤다고 치자. 마틴이 선 곳에서 모자와 외투는 어떻게 보였을까?'),
  '05.5.exit': G.RetryQuestion('계단에서 #1, 나간 곳은 ‘#4’. 문을 나서는 순간에도 이 셈이 성립할까?'),
  '05.6.loan': G.RetryQuestion('장부에 #money을 되돌려 넣자. 빌리기 전 잔액이 맞아떨어질까?'),
  '05.7.impostor': G.RetryQuestion('‘#5’의 몸에 맞춘 차림이라면 구두와 재킷에는 어떤 흔적이 남을까?'),
  '05.8.balcony': G.RetryQuestion('‘#4’ 쪽으로 빠져나간다면 침대와 문간에서 같은 모습이 보일까?'),
  '05.9.telegram': G.RetryQuestion('‘#0’. 전보에 이 말을 넣으면 사진에 나온 재주를 대학에 묻는 문장이 될까?'),
  '05.10.depart': G.RetryQuestion('#time에 차를 출발시키자. 각 구간에 걸린 시간을 더하면 제때 도착할까?'),
  '05.11.manuscript': G.RetryQuestion('‘#2’에 사건이 일어났다면 그 시각에 ‘#1’의 모습을 누가 보았나?'),
  '05.12.reread': G.RetryQuestion('마로에 대한 판단은 ‘#1’, 부인에 대한 판단은 ‘#5’. 확인과 추측을 갈랐나?'),
  '05.13.trap': G.RetryQuestion('지갑도 열쇠도 손대지 않았다면 ‘#7’이라는 결론까지 갈 수 있었을까?'),
  '05.14.third': G.RetryQuestion('‘#4’에서 몸을 내밀면 다가오는 차에서는 어느 순간부터 보일까?'),
  '05.15.who': G.RetryQuestion('‘#2’에서 ‘#3’ 쪽으로 들어가면 그 차림을 누가 볼 수 있었나?'),
  '05.16.final': G.RetryQuestion('‘#1’의 손에 열쇠를, ‘#2’의 손에 지갑을 놓자. 그 사이 물건이 오갈 수 있었을까?'),
  // 06
  '06.1.rise': G.RetryQuestion('#time에 눈을 떴다면 그 뒤에 일을 마칠 시간이 얼마나 남을까?'),
  '06.2.door4': G.RetryQuestion('‘#2’ 쪽으로 나간 뒤 누가 안에서 문을 걸 수 있었나?'),
  '06.3.shut': G.RetryQuestion('자물쇠는 ‘#1’, 위 빗장은 ‘#2’. 안과 밖에서 차례로 밀면 어디가 버틸까?'),
  '06.4.win': G.RetryQuestion('창턱이 ‘#1’ 높이라면 사다리에 선 사람의 손끝은 어디까지 닿을까?'),
  '06.5.sorted': G.RetryQuestion('안쪽 열쇠는 ‘#3’. 문틀이 달라진 순간에 열쇠까지 움직였다는 증거가 있나?'),
  '06.6.board': G.RetryQuestion('사다리 가설과 ‘#2’. 그 일을 실제로 해냈다면 어디에 흔적이 남을까?'),
  '06.7.denzil': G.RetryQuestion('행선지는 ‘#1’, 까닭은 ‘#2’. 남에게 말한 까닭과 속셈이 같았을까?'),
  '06.8.heard': G.RetryQuestion('‘#1’을 가리켰다고 치자. 그 말을 들은 쪽에서도 같은 사람을 떠올렸을까?'),
  '06.9.window': G.RetryQuestion('#start부터 #end까지 집에 있었다면 양쪽 열차 시각과 마차 시간이 모두 맞을까?'),
  '06.10.dark': G.RetryQuestion('‘#2’에서 가스를 잠갔다면 톰이 ‘#3’ 쪽으로 갈 때도 불이 켜져 있었을까?'),
  '06.11.door': G.RetryQuestion('안쪽 열쇠는 ‘#1’, 빗장 받이쇠는 ‘#2’. 문을 열기 전에도 그 모습일까?'),
  '06.12.judge': G.RetryQuestion('‘#4’에 ‘#5’ 쪽에서 움직였다면, 그때 방 안을 들여다본 사람은 누구였나?'),
});
