// Working models for the first five Wave 1 investigations. The long-form
// testimony is still in the notebook. Only Locks can judge these experiments.
window.G=window.G||{};
G.WavePuzzles=(()=>{
  const pages={
    '04.2.where':['가려진 시야','밤에 방 안을 볼 수 있었던 자리와 그 장면을 닮은 소설은 무엇일까요?','sight',
      '눈을 옮겨 시야가 어디까지 닿는지 살펴요.','지금 서 있는 방과 그날 밤 시즈코가 있던 방의 천장이 같았을까요?','빛이 통할 틈과 이야기 속 장면이 겹친다.'],
    '04.8.owner':['기슭의 흐름','단추를 잃은 장갑의 주인은 누구였고, 떠내려온 물건은 어디서 왔을까요?','stream',
      '강에 물건을 놓아 물길을 따라가 보세요.','노인이 말한 교각의 어느 쪽으로 흐를까요? 장갑을 처음 낀 날과 받은 날도 구별해요.','물길과 장갑의 시간이 서로 다른 방향을 가리킨다.'],
    '04.9.means':['사진 대조','일기와 책을 대조하면 언제부터 본명과 필체를 알 수 있었을까요?','plate',
      '경계를 밀어 같은 획에 빛을 비춰 보세요.','인쇄 때 생긴 자국이라면 같은 호의 같은 획에는 무엇이 남아야 할까요?','같은 사진 위에 서로 다른 자국이 남아 있다.'],
    '16.3.shoji':['문지방','어디서 격자를 닫았고, 이후 사람이 문을 지났을까요?','screen',
      '사람을 옮기고 문짝을 밀어 보세요.','격자살만 움직일 때와 문짝이 홈을 지날 때, 날개에 닿는 쪽은 어디일까요?','격자와 문짝은 따로 움직였다.'],
    '16.6.routes':['퇴로','그때 통과할 수 있던 길은 어디였을까요?','exits',
      '길 끝을 눌러 열거나 막아 보세요.','지나는 길마다 흔적을 남길 물건이 있었나요? 아직 확인할 길과 나눠 보세요.','지나갈 수 있던 길만 남았다.'],
    '16.7.nikai':['지붕 너머','앞뒤 창의 흔적과 퉁소가 들린 집은 어디에 있었을까요?','roof',
      '창과 기와를 바꾸고 지붕에서 소리의 방향을 짚어요.','길 건너에서 봤을 때와 북쪽을 보고 기댔을 때 가게들의 순서가 같을까요?','창과 지붕을 지켜볼 수 있는 자리가 이어진다.'],
    '02.1.gryce1':['서재 약도','의자에 앉은 사람 뒤에서 어디까지 움직일 수 있었을까요?','study',
      '약도 위에서 자리를 옮기고 퇴로를 그려 보세요.','의자의 등과 통로를 잇는 선, 그리고 퇴로에서 마지막으로 잠가야 할 문을 살펴보세요.','의자 뒤의 선과 문단속이 하나의 동선이 됐다.'],
    '04.12.excl':['이사 기록','기자들의 방문과 관계없는 두 주소를 이사한 순서대로 빼면 어떤 모양이 남을까요?','pins',
      '핀을 눌러 빼거나 실 밖으로 옮겨요. 다시 누르면 돌아와요.','모양만 보지 말고, 편지만 오간 시기와 기자들이 드나든 시기를 대조해 보세요.','남은 주소에 붉은 실을 둘렀다.'],
    '04.11.days':['달력','단추가 떨어져 천장에 놓이기까지 적어도 며칠이 지났을까요?','calendar',
      '달력에서 처음과 끝을 차례로 짚어요.','출발한 날까지 하루로 셌나요? 달이 바뀌는 경계도 확인해 보세요.','두 날짜 사이에 빈 시간이 남는다.'],
    '04.11.planted':['단추의 행방','단추가 떨어져 천장에 놓이기까지 누구의 손을 거쳤을까요?','button',
      '두 흔적을 날짜선에서 움직여요.','처음 떨어진 때와 물청소를 지난 때를 나눠 보세요. 그동안 단추는 어디에 있었을까요?','장갑과 천장 사이의 시간이 맞물렸다.'],
    '08.5.gaku':['나흘의 기록','나흘의 위치를 포개면 다음 밤도 예측할 수 있을까요?','mat',
      '구멍 안에 든 밤을 짚고 원을 늘려 그다음 거리를 재요.','구멍의 지름과 반지름을 구별하고, 겹친 자리의 순서에도 규칙이 있는지 살펴보세요.','네 밤의 어긋남이 한눈에 보인다.'],
    '11.1.genkan1':['문의 울림','어느 문을 어떻게 지나야 옆집에서 눈치채지 못했을까요?','gate',
      '출입구를 짚고 문을 밀어 소리의 차이를 살펴요.','그때 잠겨 있던 문과 이웃이 들을 만한 소리를 함께 따져 보세요.','문단속과 이웃의 증언이 맞물렸다.'],
    '11.8.memo8':['반응 시간','지연이 번진 순간과 유난히 빠른 대답은 어디였을까요?','trace',
      '기준선을 밀어 일반 낱말 중 가장 짧은 막대와 번호가 붙은 막대를 견줘요.','평균과 최단 시간은 달라요. 늦은 대답 바로 앞에서 들은 말도 살펴보세요.','두 사람의 대답이 서로 다른 리듬으로 드러난다.'],
    '11.9.chosho9':['청취서','병풍을 볼 수 있었던 시간에는 누가 그 집에 있었을까요?','visit',
      '날짜와 시간이 만나는 칸을 짚어요.','병풍이 들어온 때와 그 집을 지키던 사람이 바뀐 때를 겹쳐 보세요.','방문할 수 있었던 구간이 좁혀졌다.'],
    '11.9.wana':['병풍의 행방','그의 방문과 병풍이 들어온 때를 비교하면 무엇을 물어야 할까요?','fold',
      '병풍과 방문을 각각 움직여 순서를 맞춰요.','그가 말한 날 그 방에 있었다면 무엇을 볼 수 있었고, 무엇은 볼 수 없었을까요?','진술과 병풍 사이에 어긋난 시간이 남았다.']
  };
  const key=(c,L)=>(c?.themeId||'').slice(0,2)+'.'+c?.n+'.'+L.id;
  const page=(c,L)=>pages[key(c,L)];
  const esc=v=>G.UI.esc(String(v));
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink='#352b24',blue='#174d50',teal='#3d7470',copper='#984525',parchment='#fff1cf',gold='#d39743';
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const dot=(x,y,r=4,f=copper,s=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
  const rect=(x,y,w,h,f=parchment,s=ink,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
  const line=(d,s=ink,w=2,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const word=(x,y,v,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="700" fill="'+c+'">'+esc(v)+'</text>';
  const marker=(x,y,v)=>dot(x,y,13,copper,parchment)+word(x,y,v,parchment);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const nearest=(points,x,y)=>points.reduce((a,p,i)=>{
    const d=Math.hypot(x-p[0],y-p[1]);return d<a.d?{d,i}:a;
  },{d:Infinity,i:-1});
  const row=(xs,y)=>xs.map(x=>[x,y]);
  const button=(id,v,cls='',extra='')=>'<button type="button" data-wp="'+id+'" class="'+cls+'" '+extra+'>'+v+'</button>';
  const addresses=['이케부쿠로','우시고메 기쿠이초','네기시','야나카 하쓰네초','닛포리 가나스기','간다 스에히로초','우에노 사쿠라기초','혼조 야나기시마초','무코지마 스사키초'];
  // Same diagram as the paper map in props/04-injuu.js, in map units.
  const pins=[[60,90],[95,250],[312,111],[282,164],[370,74],[332,282],[292,214],[490,248],[480,117]].map(([x,y])=>[x*.58+3,y*.57-10]);
  const ring=[4,8,7,5,6,1,0,3,2];
  const exits=[[40,90],[166,34],[280,90],[166,152]];
  const study=[[164,58],[245,59],[95,90],[39,55]];
  const doorways=[[28,14],[242,145],[68,121],[68,161]];
  const mats=[[177,122],[177,26],[153,122],[177,178]];
  const dayNames=['첫째','둘째','셋째','넷째'];
  const traceWords=['돈','화분','범죄','훔치다'];

  const html=()=>'<div class="wp-sheet"><div class="wp-column"><section class="wp-copy"><p class="wp-question"></p><p class="wp-notice" role="status"></p><div class="wp-readout"></div></section><div class="wp-tool"></div></div><section class="wp-board"><svg viewBox="0 0 320 192" role="img" aria-label="가설을 시험하는 모형"></svg></section></div><p class="lock-msg" role="status"></p>';
  function blocked(k,st){
    const seen=id=>!!st.seen?.[id],flag=id=>!!st.flags?.[id],has=id=>st.inv?.includes(id)||flag('got_'+id);
    const observed=(id,at)=>st.flags?.['observed:'+id]??seen(at);
    switch(k){
      case 'sight':return !flag('s.house')&&'시즈코에게 그날 밤 집의 구조를 물어보세요.';
      case 'stream':return !(flag('d.when')&&flag('d.from'))&&'운전수에게 장갑을 언제 누구에게 받았는지 물어보세요.';
      case 'plate':return !flag('sn.light')&&'책상 위 화보가 잘 보이도록 빛의 방향을 바꿔 보세요.';
      case 'screen':return !(seen('shoji')&&observed('shoji','shoji'))&&'먼저 장지문의 문지방을 살펴보세요.';
      case 'roof':return !observed('nikai','uramado')&&'뒤창에서 지붕을 살펴보세요.';
      case 'pins':return !flag('map.pins')&&'지도에 주소 핀을 먼저 꽂아 보세요.';
      case 'mat':return !(has('techo')&&seen('tatami'))&&'나흘의 기록과 방바닥의 눈금을 먼저 살펴보세요.';
      case 'trace':return !seen('hyou')&&'탁자의 반응 시간 기록을 먼저 읽어 보세요.';
      case 'study':return !(seen('arm')&&seen('pdoor'))&&'의자와 통로가 어느 쪽을 향하는지 먼저 살펴보세요.';
      case 'gate':return !flag('q_koto')&&'그날의 소리를 기억하는 이웃을 찾아보세요.';
      case 'exits':return !(seen('itabei')&&(seen('engawa')||seen('uramado')))&&'마당을 둘러싼 경계와 그 위쪽을 살펴보세요.';
    }
  }
  // Read the two numeric series from the actual table, not an answer key.
  function traceData(c){
    const temp=document.createElement('template');
    temp.innerHTML=c.stage.items?.rensou?.look||c.stage.props.find(p=>p.id==='hyou')?.look||'';
    const rows=Array.from(temp.content.querySelectorAll('table:last-of-type tbody tr'),r=>{
      const a=Array.from(r.cells),time=i=>Math.round(10*parseFloat(a[i]?.querySelector('b')?.textContent));
      const raw=a[1]?.textContent||'';
      return {n:Number(a[0]?.textContent),word:raw.replace('○','').trim(),event:raw.includes('○'),f:time(2),s:time(3)};
    });
    return [...new Map(rows.map(r=>[r.n,r])).values()].sort((a,b)=>a.n-b.n);
  }
  // Coordinates describe the current reconstruction, never the verdict.
  function paint(k,idx,v,model,rows){
    const at=i=>idx[i],is=(i,s)=>v[i]===s;
    const bar=(x,y,w=50)=>rect(x,y,w,6,'#8b6540');
    const person=(x,y)=>dot(x,y-11,9,blue,parchment)+line('M'+(x-13)+' '+(y+11)+'q1 -18 13 -13q12 -5 13 13Z',blue,2,blue);
    const house=(x,y,w,h)=>rect(x,y,w,h,'#ead5a9')+line('M'+(x-4)+' '+y+'l'+(w/2+4)+' -15l'+(w/2+4)+' 15Z',ink,1,blue);
    const lattice=(x,y,w,h)=>rect(x,y,w,h,'#d7b87e')+each(8,j=>line('M'+(x+w*(j+.5)/8)+' '+y+'v'+h,blue,3));
    switch(k){
      case 'screen':{
        const door=is(1,'있다')?82:0;
        const x=[39,133,274][at(0)];
        return rect(7,12,306,104,'#d6be8b')+rect(220,12,93,104,'#f9d790')+
          each(5,i=>line('M8 '+(26+i*20)+'H219','#aa8c5e',1))+rect(101,50,76,64,'#e8ce95')+
          line('M218 12V83',ink,7)+bar(225,62,22)+line('M218 21v55',gold,2)+word(53,30,'가게')+word(268,30,'안방')+
          each(3,i=>dot([39,133,274][i],85,13,parchment,teal))+
          (x?line('M'+x+' 85L'+(x<218?213:235)+' 65',copper,3)+person(x,78):'')+
          line('M18 173H302M18 181H302',ink,2)+lattice(17+door,125,114,48)+each(8,j=>line('M'+(28+door+j*14)+' 126v46',x===274?'#714d35':'#fdd67b',4))+
          '<g transform="translate(156 176) scale(1 '+(door ? .22 : 1)+')">'+line('M0 0q-18 -16 -12 -1q-6 11 12 1q18 12 12 -1q6 -15 -12 1',ink,1,gold)+'</g>'+
          line('M239 149h53m-9 -7l9 7l-9 7',teal,3);
      }
      case 'exits':{
        return rect(84,56,151,72,'#dcc499')+word(159,87,'안방')+
          exits.map(([x,y],i)=>{
            const open=is(i,'열려 있다'),horizontal=i===0||i===2;
            const lineTo='M'+(horizontal?(i===0?120:204):166)+' '+(horizontal?90:(i===1?65:116))+'L'+x+' '+y;
            return line(lineTo,'#b79563',10)+(open?line(lineTo,blue,4):'')+dot(x,y,17,parchment,ink)+
              (at(i)<0?word(x,y,'?'):open?dot(x,y,9,'none',blue):line('M'+(x-8)+' '+(y-8)+'l16 16m0 -16l-16 16',copper,3))+
              word(x+(horizontal?0:55),y+(horizontal?33:0),['장지문','마당 담','뒷문','2층'][i]);
          }).join('');
      }
      case 'roof':{
        const x=[38,100,220,282][at(2)];
        return each(5,j=>house(13+j*60,43,54,45))+each(5,j=>word(40+j*60,67,['국수','버선','책방','시계','과자'][j]))+
          (x?line('M160 140L'+(x-20)+' 27h40Z',copper,1,'#b668363d')+dot(x,27,6):'')+
          (is(0,'뜯겼다')?rect(12,112,120,65):lattice(12,112,120,65))+
          rect(186,112,122,65,'#9a9c8e')+each(7,j=>line('M'+(194+j*17)+' 113v64',ink,2))+
          (is(1,'자국 있다')?line('M201 134h34m-34 8h34m26 18h35m-35 8h35',copper,5):'')+
          line('M160 163V103l-6 10m6 -10l6 10',blue,3);
      }
      case 'study':{
        const start=study[at(0)],end=doorways[at(2)];
        return rect(7,12,144,128)+rect(151,33,60,45)+rect(211,15,100,123)+
          rect(32,36,77,39,teal)+rect(117,41,21,31,'#845431')+line('M139 39v35',ink,5)+
          line('M150 42v28m61 -28v28M17 12h26M51 139h32M227 139h32',parchment,5)+
          word(67,105,'서재')+word(258,102,'침실')+word(170,173,'복도')+
          (start?line('M128 57L'+start.join(' '),copper,3):'')+
          (end?line('M'+(start||[129,57]).join(' ')+'L'+(start?.[0]>200&&at(2)!==1?'178 57L':'')+(at(2)===1?'242 57L':'')+end.join(' '),blue,3):'')+
          study.map(([x,y],i)=>dot(x,y,7,i===at(0)?copper:parchment)).join('')+
          doorways.map(([x,y],i)=>rect(x-6,y-6,12,12,i===at(2)?blue:parchment)).join('');
      }
      case 'pins':{
        const left=ring.filter(i=>!v.includes(addresses[i]));
        return each(10,i=>line('M'+(25+i*31)+' 3v185','#bba47a',1))+each(6,i=>line('M5 '+(22+i*31)+'h310','#bba47a',1))+
          line('M135 0Q148 89 117 126T125 193','#819e9a',7)+
          line('M'+left.map(i=>pins[i].join(' ')).join('L')+'Z',copper,2,'#98452512')+
          pins.map(([x,y],i)=>v.includes(addresses[i])?dot(x,y,8,parchment,ink)+line('M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12',copper,2):marker(x,y,i+1)).join('');
      }
    }
    return secondary(k,idx,v,model,rows);
  }
  function secondary(k,idx,v,m,rows){
    const at=i=>idx[i];
    switch(k){
      case 'sight':{
        const from=[[146,32],[276,56],[138,165],[25,118]],to=[[146,104],[204,86],[141,134],[56,110]];
        const p=from[at(0)],q=to[at(0)];
        return rect(6,142,308,39,'#c4ab7b')+rect(76,65,125,68,'#efdba6')+rect(234,32,78,102,'#d8cbb1')+
          line('M59 73L134 16L216 73',blue,6)+line('M77 68H137M154 68H202M78 134H202M234 85H311',ink,4)+
          line('M235 26H312M56 70V137M201 70V131',ink,5)+word(273,111,'서양관')+word(101,86,'일본관')+
          line('M146 115v15m-8 -5h16',ink,4)+dot(146,108,6,ink)+
          (p?line('M'+p.join(' ')+'L'+q.join(' '),gold,7):'')+
          from.map(([x,y],j)=>dot(x,y,13,j===at(0)?blue:parchment)+dot(x,y,6,j===at(0)?parchment:blue)).join('');
      }
      case 'stream':{
        const sources=[[93,32],[224,32],[93,158]];
        const paths=['M93 32Q79 94 42 111','M224 32Q200 97 244 172','M93 158L90 189'];
        return rect(30,2,260,188,'#abc2b4',teal)+each(6,j=>line('M'+(44+j*44)+' 9q-14 35 1 81t3 85',teal,1))+
          line('M41 111H14V83',ink,8)+rect(148,83,31,25,'#896844')+word(162,69,'교각')+
          word(52,71,'발착소')+line('M159 136v39l-8 -9m8 9l8 -9',blue,3)+
          (at(1)<0?'':line(paths[at(1)],copper,5))+
          sources.map(([x,y],j)=>dot(x,y,12,j===at(1)?copper:parchment)+word(x,y,j+1,j===at(1)?parchment:ink)).join('');
      }
      case 'plate':{
        const x=m.light??160,copy=m.compared;
        // A diagram of pressure and ink, not a transcription of the document.
        const strokes='M36 72l47 -8m-28 -8l-2 52q30 -22 37 1m7 -35q20 -26 33 8l-18 32m31 -47l26 3m-19 14l24 4m-22 -37l5 66m31 -51l60 19m-56 30l37 -53m27 2l18 29l-31 24';
        return rect(6,8,308,176,'#e6d9b8')+each(10,j=>line('M'+(24+j*30)+' 42v92','#beaa81',1))+
          each(4,j=>line('M18 '+(43+j*30)+'H302','#beaa81',1))+
          '<defs><clipPath id="wp-lamp"><rect x="'+x+'" y="36" width="'+(313-x)+'" height="105"/></clipPath></defs>'+
          word(72,24,copy?'내 책':'정면광')+word(247,24,copy?'로쿠로의 책':'비스듬한 빛')+
          line(strokes,ink,3)+'<g clip-path="url(#wp-lamp)">'+rect(7,38,306,102,'#d5b479','none')+
          '<g transform="translate(1 4)">'+line(strokes,'#745232',6)+'</g>'+
          '<g transform="translate(0 2)">'+line(strokes,'#fff2ca',6)+'</g>'+line(strokes,ink,3)+'</g>'+
          line('M'+x+' 37v126',blue,3)+dot(x,160,13,blue)+line('M'+(x-6)+' 160h12',parchment,2);
      }
      case 'calendar':{
        const locate=d=>[18+(d%10)*31,19+Math.floor(d/10)*31];
        return rect(2,2,316,92,'#e5d7ac')+rect(2,95,316,94,'#d5dbbd')+
          each(60,j=>{
            const [x,y]=locate(j),pin=m.dates?.includes(j),between=m.dates?.length===2&&j>m.dates[0]&&j<m.dates[1];
            return (pin?dot(x,y,14,blue):between?dot(x,y,13,'#d6ac64','none'):'')+word(x,y,j%30+1,pin?parchment:ink);
          });
      }
      case 'button':
      case 'fold':{
        const buttonCase=k==='button';
        const a=buttonCase?[35,278][at(0)]:[58,160,262][at(1)],b=buttonCase?[125,278][at(1)]:[58,160,262][at(2)];
        return (buttonCase?
          word(76,20,'11월 28일')+word(219,20,'12월 25일')+line('M76 35V182M219 35V182',teal,1):
          each(3,i=>word(58+102*i,18,(i+3)+'일')+line('M'+(58+102*i)+' 33v141',teal,1)))+
          line('M15 73H305M15 149H305',ink,2)+
          (a&&b?line('M'+a+' 73L'+b+' 149',copper,3):'')+
          (a?(buttonCase?dot(a,73,17,blue)+dot(a-6,73,3,parchment)+dot(a+6,73,3,parchment):
            each(3,i=>rect(a-24+16*i,51+i%2*4,16,40,i%2?gold:'#dcc78b'))):word(160,58,buttonCase?'단추':'병풍'))+
          (b?(buttonCase?rect(b-25,140,50,16,blue)+dot(b,131,9,copper):
            line('M'+b+' 135v26m-11 -13h22',copper,6)+dot(b,131,8,copper)):word(160,134,buttonCase?'천장':'방문'));
      }
      case 'mat':{
        const r=[8,24,48,56][at(1)];
        return rect(8,6,304,180,'#e0ce9a')+each(38,j=>line('M'+(12+j*8)+' 7v178','#a39363',.7))+
          each(22,j=>line('M10 '+(10+j*8)+'h300','#b8a57a',.65))+
          line('M177 16V186M14 122H306',ink,1)+dot(177,122,8,blue)+
          (r?dot(177,122,r,'none',copper)+line('M177 122h'+r,copper,3)+dot(177+r,122,5,gold):'')+
          mats.map(([x,y],i)=>dot(x,y,5,m.mark&(1<<i)?copper:parchment,ink)+word(x+(i===2?-18:18),y,i+1)).join('')+
          word(45,28,'북쪽')+line('M44 66V43l-5 6m5 -6l5 6',teal,2);
      }
      case 'gate':{
        const x=[56,160,264][at(0)],lift=at(1)===1?10:0,shift=at(1)<0?0:70;
        return each(3,j=>rect(12+j*104,8,88,50,j===at(0)?blue:parchment)+word(56+j*104,33,['현관','부엌','툇마루'][j],j===at(0)?parchment:ink))+
          (x?line('M160 80L'+x+' 58',copper,3):'')+line('M12 174H308M12 180H308')+
          rect(29+shift,91-lift,125,70,'#dbbb83')+each(9,i=>line('M'+(38+shift+i*13)+' '+(92-lift)+'v67',blue,3))+
          dot(50+shift,167-lift,7,ink)+dot(131+shift,167-lift,7,ink)+
          line('M253 81v11l-14 24h28l-14 -24',ink,2,gold)+dot(253,119,3)+
          (at(1)===0?line('M230 95q-9 12 0 22m46 0q9 -10 0 -22m8 -7q15 20 0 36',copper,3):'');
      }
      case 'visit':{
        const i=at(0),j=at(1);
        return each(4,c=>word(68+70*c,22,['3일','4일 밤','5일','7일 뒤'][c]))+
          each(3,r=>word(19,62+48*r,['전','중','후'][r])+each(4,c=>{
            const x=68+70*c,y=62+48*r;
            return rect(x-32,y-21,64,42,c===i||j===r?'#b9cbb8':'#f6e9c6','#a88d5a')+
              (c===i&&r===j?dot(x,y,12,copper):'');
          }));
      }
      case 'trace':{
        const y=n=>170-(n-5)*9;
        const h=at(2)<0?null:y(6+at(2));
        const series=rows.filter(r=>!r.event);
        const focus=traceWords.map(w=>rows.find(r=>r.word===w));
        return rect(3,4,314,183,'#f5eacc')+
          each(6,j=>line('M10 '+y(6+2*j)+'H310','#b8985f',.7))+
          series.map((r,i)=>line('M'+(17+6*i)+' 177V'+y(r.f),teal,4)).join('')+
          focus.map((r,i)=>{
            const x=173+40*i;
            return line('M'+x+' 177V'+y(r.f),at(3)===i?copper:blue,13)+dot(x,y(r.f),5,parchment,ink)+word(x,24,i+1);
          }).join('')+
          word(79,24,'일반 낱말')+word(259,76,'○ 표시')+
          (h===null?'':line('M8 '+h+'H312',copper,2)+dot(308,h,5,gold))+
          (at(3)<0?'':dot(173+40*at(3),24,15,'none',copper));
      }
    }
  }
  function bind(root,c,L,state,action){
    const [title,question,k,tip,retry,finish]=page(c,L);
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const options=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    const initial=state.hand||state.draft;
    const clean=a=>L.labels.map((_,i)=>options(i).includes(a?.[i])?a[i]:null);
    let v=clean(initial),m=state.wpTrial||{},pointer=null,inactive=false;
    const history=[],snapshot=()=>JSON.stringify({v,m});
    if(k==='plate')m={...m,compared:!!c.st.flags?.['sn.cmp']};
    const restore=s=>{const a=JSON.parse(s);v=clean(a.v);m=a.m||{}};
    if(state.wpPrevious?.to===snapshot())history.push(state.wpPrevious.from);
    let block=blocked(k,c.st);
    const rows=k==='trace'&&!block?traceData(c):[];
    if(k==='trace'&&(rows.length!==30||rows.some(r=>!Number.isFinite(r.f))||!traceWords.every(w=>rows.some(r=>r.word===w))))block='진단 기록표가 온전히 펼쳐지지 않았어요. 기록표를 다시 확인해 주세요.';
    q('.wp-question').textContent=question;
    const undo=document.createElement('button');
    undo.type='button';undo.className='btn wp-undo';undo.textContent='되돌리기';action.before(undo);
    action.textContent='추리 확인';
    const canEdit=()=>!block&&!inactive&&G.Play.cur===c&&root.isConnected;
    const index=()=>v.map((x,i)=>options(i).indexOf(x));
    function pick(i,j){v[i]=options(i)[j]??null}
    function cycle(i,d=1){
      const j=index()[i],n=options(i).length;
      pick(i,((j<0&&d<0?0:j)+d+n)%n);
    }
    function pin(i){
      const x=addresses[i],a=v.filter(Boolean);
      if(a.includes(x))a.splice(a.indexOf(x),1);
      else if(a.length<2)a.push(x);
      else a[1]=x;
      v=clean(a);
    }
    function mark(i){
      m={...m,mark:(m.mark||0)^(1<<i)};
      pick(0,dayNames.filter((_,j)=>m.mark&(1<<j)).length-1);
    }
    function calendar(i){
      const prev=m.dates||[];
      m={...m,dates:prev.length!==1?[i]:[prev[0],i]};
      v=m.dates.length===2?[...String(Math.abs(m.dates[1]-m.dates[0])).padStart(2,'0')]:[null,null];
    }
    function alter(id,d=1){
      const [type,j]=id.split(':'),i=Number(j);
      if(type==='lamp')m={...m,light:(m.light??160)>100?30:290};
      if(type==='pin')pin(i);
      if(type==='mark')mark(i);
      if(type==='day')calendar(i);
      if(type==='slot')cycle(i,d);
      if(type==='word')pick(3,i);
    }
    // Locate a physical part once, on contact. A pass over another track
    // cannot rewrite that track; crossing the rim cancels the entire preview.
    function project(x,y,start){
      const {x:s,y:t}=start,pt=(i,ps)=>pick(i,nearest(ps,x,y).i);
      switch(k){
        case 'sight':pt(0,[[146,32],[276,56],[138,165],[25,118]]);break;
        case 'stream':pt(1,[[93,32],[224,32],[93,158]]);break;
        case 'plate':m={...m,light:clamp(Math.round(x),22,298)};break;
        case 'screen':if(t<117)pt(0,row([39,133,274],85));else pick(1,x>138?0:1);break;
        case 'roof':if(t<100)pt(2,row([38,100,220,282],52));else cycle(s<160?0:1);break;
        case 'exits':{
          const i=nearest(exits,s,t).i;
          if(Math.hypot(x-s,y-t)<12)cycle(i);
          else pick(i,Math.hypot(x-165,y-94)>62?0:1);
          break;
        }
        case 'study':{
          const dest=nearest(doorways,s,t),source=nearest(study,s,t);
          if(dest.d<source.d)pt(2,doorways);else pt(0,study);break;
        }
        case 'pins':{const p=nearest(pins,s,t);if(p.d<26)pin(p.i);break}
        case 'mat':{
          const p=nearest(mats,s,t);
          if(p.d<13&&Math.hypot(x-s,y-t)<12)mark(p.i);
          else pick(1,nearest(row([8,24,48,56],0),Math.hypot(x-177,y-122),0).i);
          break;
        }
        case 'calendar':{
          const date=(u,w)=>clamp(Math.floor((w-4)/31),0,5)*10+clamp(Math.floor((u-3)/31),0,9);
          if(date(s,t)!==date(x,y)){m={};calendar(date(s,t))}
          calendar(date(x,y));break;
        }
        case 'button':if(t<110)pick(0,x<165?0:1);else pick(1,x<215?1:0);break;
        case 'fold':pt(t<110?1:2,row([58,160,262],t));break;
        case 'gate':if(t<70)pt(0,row([56,160,264],32));else pick(1,y<124?1:0);break;
        case 'visit':pt(0,row([68,138,208,278],y));pt(1,[[x,62],[x,110],[x,158]]);break;
        case 'trace':
          if(t<63&&s>=150)pt(3,row([173,213,253,293],24));
          else pick(2,clamp(Math.round((161-y)/9),0,3));break;
      }
    }
    const captions={
      sight:['눈이 있던 자리','소설'],stream:['장갑의 주인','흘러온 방향'],plate:['알게 된 때','본명의 출처','필체의 출처'],
      screen:['사람의 위치','지나간 사람'],roof:['앞 창 격자','기와 자국','퉁소 소리'],
      study:['시작 위치','권총 상태','퇴로','사람'],button:['장갑에서 떨어짐','천장에 놓임','옮긴 사람'],
      mat:['구멍 안','그다음 거리','다음 밤'],gate:['출입구','격자문','방문한 이'],
      trace:['사이토의 지연','후키야의 ○ 평균','일반 낱말 최단','더 빠른 ○'],
      visit:['방문한 날','방문 시간','함께 있던 이'],fold:['병풍의 장소','병풍이 온 때','진술한 방문일','물어볼 내용']
    };
    const slot=i=>button('slot:'+i,'<span>'+esc(captions[k]?.[i]||L.labels[i])+'</span><b>'+esc(v[i]||'—')+'</b>','wp-slot','aria-label="'+esc((captions[k]?.[i]||L.labels[i])+' · '+(v[i]||'미정')+' · 눌러 바꾸기')+'"');
    const date=d=>(d<30?'11월 ':'12월 ')+(d%30+1)+'일';
    const read=(a,b)=>'<div><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>';
    function controls(){
      const idx=index();
      let info='',buttons='';
      if(k==='pins'){
        info=read('먼저 뺀 핀',v[0]||'—')+read('다음 핀',v[1]||'—');
        buttons=addresses.map((x,i)=>button('pin:'+i,'<b>'+(i+1)+'</b> '+esc(x),'wp-address','aria-pressed="'+v.includes(x)+'"')).join('');
      }else if(k==='mat'){
        info=read('구멍 안',v[0]||'—')+read('눈 하나','5푼 안팎');
        buttons='<div class="wp-four">'+dayNames.map((x,i)=>button('mark:'+i,x,'','aria-pressed="'+!!(m.mark&(1<<i))+'"')).join('')+'</div>'+slot(1)+slot(2);
      }else if(k==='calendar'){
        info=read('위 · 아래','11월 · 12월')+read('처음',m.dates?.length?date(m.dates[0]):'—')+read('끝',m.dates?.length===2?date(m.dates[1]):'—')+
          read('경과',v.includes(null)?'—':Number(v.join(''))+'일');
        buttons='<details><summary>날짜를 크게 보기</summary>'+[11,12].map((month,i)=>'<b>'+month+'월</b><div class="wp-month">'+each(30,j=>button('day:'+(30*i+j),j+1,'','aria-label="'+date(30*i+j)+'" aria-pressed="'+!!m.dates?.includes(30*i+j)+'"'))+'</div>').join('')+'</details>';
      }else if(k==='trace'){
        const series=rows.filter(r=>!r.event),marked=rows.filter(r=>r.event);
        const sum=a=>(a.reduce((s,x)=>s+x.f,0)/10).toFixed(1)+'초 ÷ '+a.length;
        const bird=rows.findIndex(r=>r.word==='새');
        info=read('일반',sum(series))+read('○ 표시',sum(marked));
        if(bird>0)info+=read('사이토',rows.slice(bird-1,bird+1).map(r=>r.word+' '+(r.s/10).toFixed(1)+'초').join(' → '));
        buttons='<div class="wp-four">'+traceWords.map((word,i)=>button('word:'+i,(i+1)+' '+word,'','aria-pressed="'+(idx[3]===i)+'"')).join('')+'</div>'+slot(2)+slot(1)+slot(0);
      }else{
        buttons=v.map((_,i)=>slot(i)).join('');
        if(k==='plate'){
          buttons=button('lamp:0',m.compared?'두 책 번갈아 보기':'빛의 방향 바꾸기','wp-lamp')+buttons;
          if(!m.compared)info=read('대조','같은 호가 더 있으면 두 책을 포개 볼 수 있어요.');
        }
        if(k==='screen')info=read('손잡이',v[0]?(idx[0]===2?'앞에 있음':'종이 너머'):'—')+read('홈의 나방',v[1]?(idx[1]===0?'날개가 눌림':'날개가 펼쳐짐'):'—');
        if(k==='gate'&&v[1])info=read('쇠바퀴',idx[1]===0?'레일과 맞닿음':'레일에서 뜸');
        if(k==='exits')info=read('남은 길',v.filter(x=>x==='열려 있다').length+'곳');
        if(k==='visit')info=read('전 · 중 · 후','오전 · 정오~4시 · 4시 뒤');
        if(k==='study')info=read('둥근 점 · 네모','자리 · 퇴로');
        if(k==='fold'&&v[1]&&v[2])info=read('두 기록',idx[1]===idx[2]?'같은 날':idx[1]>idx[2]?'방문 뒤에 도착':'도착 뒤에 방문');
        if(k==='button'&&v[0]&&v[1])info=read('두 사건',idx[0]===1&&idx[1]===1?'놓임이 먼저':idx[0]===0&&idx[1]===0?'사이에 청소':'같은 시기');
      }
      // Keep native focus when changing a single mark with the keyboard.
      const focus=tool.contains(document.activeElement)?document.activeElement.dataset.wp:null;
      const expanded=tool.querySelector('details')?.open;
      tool.innerHTML=buttons;readout.innerHTML=info;
      if(expanded)tool.querySelector('details').open=true;
      if(focus)tool.querySelector('[data-wp="'+focus+'"]')?.focus({preventScroll:true});
    }
    function draw(){
      svg.innerHTML=paint(k,index(),v,m,rows);
      svg.setAttribute('aria-label',title+' · '+v.map(x=>x||'미정').join(' · '));
    }
    function render(){
      undo.disabled=!history.length;
      action.disabled=!!block||v.includes(null)||k==='mat'&&!m.mark||k==='calendar'&&m.dates?.length!==2||k==='plate'&&m.light==null;
      notice.classList.remove('wp-miss');
      notice.textContent=block||(k==='plate'&&!v.includes(null)&&m.light==null?'경계를 한 번 옮겨 두 표면을 비교해 보세요.':tip);
      board.hidden=!!block;
      if(!block){draw();controls()}
      G.Typeset?.apply(root);
    }
    function commit(prev,revert=false){
      const now=snapshot();
      if(now===prev){draw();return}
      if(!revert){history.push(prev);if(history.length>30)history.shift()}
      state.hand=v.slice();state.draft=v.slice();
      state.wpTrial=JSON.parse(JSON.stringify(m));
      if(history.length)state.wpPrevious={to:now,from:history[history.length-1]};
      else delete state.wpPrevious;
      delete state.cross;
      G.Save.persist();G.FX?.tick?.();render();
    }
    undo.onclick=()=>{
      if(!canEdit()||pointer||!history.length)return;
      const prev=snapshot();restore(history.pop());commit(prev,true);
    };
    tool.onclick=e=>{
      const id=e.target.closest('[data-wp]')?.dataset.wp;
      if(!id||!canEdit()||pointer)return;
      const prev=snapshot();alter(id);commit(prev);
    };
    tool.onkeydown=e=>{
      const id=e.target.closest('[data-wp]')?.dataset.wp;
      if(!id?.startsWith('slot:')||!canEdit()||pointer||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const prev=snapshot();alter(id,e.key==='ArrowLeft'?-1:1);commit(prev);
    };
    const xy=e=>{
      const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
      return p.matrixTransform(svg.getScreenCTM().inverse());
    };
    function cancel(){
      if(!pointer)return;
      restore(pointer.before);pointer=null;draw();
    }
    svg.onpointerdown=e=>{
      if(!canEdit()||pointer||e.button!==0||e.isPrimary===false)return;
      svg.setPointerCapture(e.pointerId);
      pointer={start:xy(e),id:e.pointerId,before:snapshot()};
    };
    function drag(e,stop=false){
      if(pointer?.id!==e.pointerId||!canEdit())return;
      const {start,before}=pointer,{x,y}=xy(e);
      restore(before);
      if(x<0||x>320||y<0||y>192){if(stop)cancel();else draw();return}
      project(x,y,start);
      if(stop){pointer=null;commit(before)}else draw();
    }
    svg.onpointermove=e=>drag(e);
    svg.onpointerup=e=>drag(e,true);
    svg.onpointercancel=svg.onlostpointercapture=cancel;
    const keyboard=e=>{if(e.key==='Escape'&&pointer){e.preventDefault();e.stopImmediatePropagation();cancel()}};
    window.addEventListener('keydown',keyboard,true);
    window.addEventListener('resize',cancel);
    window.addEventListener('blur',cancel);
    function dispose(){
      cancel();inactive=true;
      window.removeEventListener('keydown',keyboard,true);
      window.removeEventListener('resize',cancel);
      window.removeEventListener('blur',cancel);
    }
    root.dataset.model=board.dataset.model=k;
    render();
    return {
      dispose,
      read:()=>v.includes(null)?null:v.slice(),
      check:()=>canEdit()&&!pointer&&!action.disabled,
      // A chosen set must support its numeric summary: a count alone cannot
      // certify a different night or an unrelated pair of dates.
      consistent(){
        if(k==='mat')return mats.every(([x,y],j)=>!!(m.mark&(1<<j))===(Math.hypot(x-177,y-122)<=8));
        if(k==='calendar')return m.dates?.[0]===27&&m.dates?.[1]===54;
        return true;
      },
      reject(){
        notice.textContent=retry;notice.classList.add('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:1},{opacity:.62},{opacity:1}],{duration:360});
        notice.scrollIntoView({block:'nearest'});
      },
      win(){
        dispose();delete state.wpTrial;delete state.wpPrevious;
        board.inert=true;undo.disabled=true;
        notice.textContent=finish;notice.classList.remove('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:.6},{opacity:1}],{duration:380});
        return still()?0:720;
      }
    };
  }
  return {page,html,bind};
})();
