// One reconstruction per book. The same model renders the hypothesis and
// transcribes its measurements. Only Locks is allowed to judge those values.
window.G=window.G||{};
G.Recon187=(()=>{
  const cases={
    '01.3.gap':['증언의 빈 시간','시작점과 끝점을 옮겨 혼자였던 구간만 남기세요.','두 장의 시각표 사이가 언제 비는지 살펴보세요.',[['시작',0,15,1],['끝',0,15,10]]],
    '02.6.paper':['괘선 투과대','묶음을 넘기고 고백서를 밀어 괘선을 포개세요.','오른쪽 위 묶음을 눌러 원지를 바꿔요. 고백서를 위아래로 밀어 줄의 진하기를 비교하세요.',[['묶음',1,12,1],['원지의 줄',1,16,3]]],
    '03.3.lastSample':['기록지의 박자','첫 줄을 잡고 간격을 벌려 채취 기록에 포개세요.','시료 수를 조절하면 마지막 눈금이 움직여요.',[['첫 시각',0,20,0],['간격',1,15,5],['시료 수',1,6,2]]],
    '04.4.peep':['천장 틈의 시야','천장 틈을 짚고 같은 밤을 두 시계로 재현하세요.','불을 끈 뒤 빛과 소리 중 어느 쪽의 기록이 남는지 비교하세요.',[['천장',0,3,1],['시계',0,1,1],['감각',0,1,1]]],
    '05.10.depart':['밤길의 주행계','거리와 속도로 출발 시각을 찾으세요.','거리계는 마일, 속도계는 시속 마일입니다. 마지막 눈금은 출발 시각이에요.',[['거리',1,200,100],['시속',10,50,25]]],
    '06.9.window':['두 열차 사이','양쪽에서 마차 시간을 빼세요.','두 끝이 겹치면 집에 머물 시간은 없어요.',[['역에 있던 때',0,15,1],['다음 열차',0,30,17],['편도',0,15,4]]],
    '07.12.cut':['사라진 실의 길이','실타래를 돌려 감고 실 끝을 쓸어 가닥을 벌리세요.','주운 실과 대조한 다음 아래 그림을 짚어 원인도 바꿔 보세요.',[['되감기',0,10,4],['단면',0,5,3],['원인',0,2,1]]],
    '08.8.akechi8':['태엽과 빈 방','태엽을 감은 때를 옮기며 벨과 정지 시각을 비교하세요.','방 안에서 병이 이동한 경로와 드나든 곳을 짚고 금연 기간을 거꾸로 세세요.',[['태엽',0,3,1],['병',0,2,0],['경로',0,3,0],['금연',0,2,1]]],
    '09.3.report':['눈길의 겹자국','밑창을 대고 젖은 길을 그리세요.','눈과 두 방향의 자국을 차례로 포개고 어떤 흔적이 가려지는지 확인하세요.',[['밑창',0,2,1],['길이',0,12,4],['길',0,2,0],['눈',0,1,0],['겹침',0,2,0]]],
    '10.4.origin':['바위와 등탑','돌을 해안 단면 위에 옮겨 표면과 놓였던 자리를 대조하세요.','끌어올리기와 계단으로 옮기기 두 길을 직접 그어 보세요.',[['돌의 자리',0,4,3],['운반 경로',0,1,1]]],
    '11.6.shokai':['압수품 정산대','지폐 묶음을 쟁반에 옮겨 보세요.','같은 번호의 대장과 수령증은 같은 돈을 가리킬 수 있어요.',[['묶음',0,4,0],['장부',0,31,0]]],
    '12.7.height':['절벽 단면자','절벽 기준선 위에 두 개의 눈금자를 이어 붙이세요.','각 길이의 부호는 위쪽과 아래쪽 방향을 뜻해요.',[['평지',0,90,40],['고문실',-60,60,0],['채광창',-20,20,0]]],
    '13.4.dial':['밀랍 인형의 보행','자에서 보폭을 맞추고 마루를 톡톡 짚어 걸으세요.','인형 앞을 짚으면 걷고 뒤를 짚으면 물러나요. 문턱에 닿는 발을 살펴보세요.',[['보폭',1,20,12],['걸음',0,20,3]]],
    '14.15.wait':['네거리 신호기','신호의 경계 두 곳을 옮겨 순찰차의 정지 구간을 만드세요.','갈라진 신호 주기에서 어느 구간이 정지 시간인지 비교하세요.',[['정지 시작',0,16,2],['재출발',0,16,7]]],
    '15.5.how':['우리 앞의 진흙길','자리와 이동 방식을 바꿔 보세요.','남은 부스러기까지 대조해 지난밤의 상황을 재현하세요.',[['통과',0,2,2],['이동',0,2,0],['먹이',0,2,2]]],
    '16.1.when':['길 건너 격자','마신 잔을 되짚고 잔마다 걸린 시간을 맞춰 보세요.','창 너머의 빛을 바꿔 마지막으로 열린 순간을 재현하세요.',[['마신 잔',1,6,1],['한 잔',1,6,3],['안방 불',0,1,0]]],
    '17.1.amount':['급료 봉투와 빈 가방','톡 누르면 한 다발, 길게 밀면 다섯 다발씩 옮겨요.','오른쪽으로 밀어 꺼내고 왼쪽으로 밀어 돌려놔요. 지급한 돈과 가방에 남은 돈을 따로 세어 보세요.',[['20엔권',0,24,0],['10엔권',0,24,0],['5엔권',0,24,0]]],
    '18.7.route':['신사 뒤 갈림길','들어갈 길과 나올 길을 이어 이동 시간을 재세요.','신사에 머무를 시간을 넣으면 전체 시간이 달라집니다.',[['갈 때',0,1,0],['올 때',0,1,0],['머문 시간',0,15,0]]],
    '19.1.wake':['젖빛 창의 새벽','종을 울려 기억과 대조하고 빛과 이름표를 옮기세요.','위는 시계, 아래는 기억한 박자예요. 푸른 띠를 옮기고 이름표를 놓을 자리를 짚으세요.',[['첫 종',0,3,3],['새벽',0,3,0],['이름표',0,3,2]]]
  };
  const info=k=>cases[k];
  const modeOf=(c,L)=>info(c.themeId.slice(0,2)+'.'+c.n+'.'+L.id)&&'rebuild';
  const navy='#132e30',cream='#faebc9',gold='#e7b86e',mint='#89c5b9',rust='#d78d68',shade='#57716c',brown='#573d30';
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const pad=(n,d=2)=>String(n).padStart(d,'0');
  const digits=(n,d=2)=>[...pad(n,d)];
  const clock=m=>pad(Math.floor(m/60))+':'+pad(m%60);
  const hm=m=>[...clock(m).replace(':','')];
  const pos=(x,y,a=0)=>`translate(${x} ${y}) rotate(${a})`;
  const group=(x,y,s,a=0)=>`<g transform="${pos(x,y,a)}">${s}</g>`;
  const rect=(x,y,w,h,bg=navy,s=gold,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${s}" fill="${bg}"/>`;
  const dot=(x,y,r=4,f=gold,s=navy)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}"/>`;
  const line=(d,s=gold,w=1,f='none')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  const text=(x,y,t,f=cream,size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${f}">${G.UI.esc(String(t))}</text>`;
  const pattern='<defs><pattern id="p187" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0h12v12" stroke="#859f92" opacity=".22" fill="none"/></pattern></defs>';
  const grid=(x,y,w,h)=>rect(x,y,w,h,'url(#p187)',shade);
  const rule=(y,n)=>line('M18 '+y+'h284',shade,2)+repeat(n+1,i=>line('M'+(18+284*i/n)+' '+y+'v'+(i%5?5:10),cream));
  const hand=(x,y,c=gold)=>group(x,y,line('M-7 -14h14L0 0Z',navy,1,c)+dot(0,-11,2,navy));
  const span=(a,b,y,c)=>line('M'+a+' '+y+'H'+b,c,5)+dot(a,y,5,c)+dot(b,y,5,c);
  const boot=(x,y,flip=false,c=gold)=>group(x,y,line('M-4 1Q-8 -10 0 -11Q7 -11 4 1Z M-3 4H3V9H-3Z',navy,1,c),flip?180:0);

  const flagText=(ok,v)=>ok?v:'';
  function model(k,p,i,st,opt){
    const [a,b,d,e,g]=p,seen=st.seen||{},f=st.flags||{},has=id=>!!st.inv?.includes(id);
    const take=(j,t)=>opt(j)?.[t]||'';
    let art='',trial='',record=null,marks=[],select,tool;
    switch(k){
      case '01.3.gap':{
        // The notebook deals with two separate windows, not a linear jump of four hours.
        const time=t=>[5,6,10,11][t>>2]+'시 '+pad((t%4)*15)+'분';
        const x=t=>20+(t%8)*18+(t>7?154:0);
        art=grid(10,10,146,97)+grid(164,10,146,97)+text(84,32,'저녁 · 5시부터')+text(237,32,'밤 · 10시부터')+
          repeat(16,j=>line('M'+x(j)+' 54v'+(j%4?24:44),shade))+
          (has('record')?span(x(0),x(4),52,mint)+span(x(6),x(7),52,mint):'')+
          span(x(a),x(b),84,gold)+hand(x(i?b:a),82);
        const h=t=>[time(t).split(' ')[0],time(t).split(' ')[1]];
        trial=time(a)+' → '+time(b);
        if(a<b)record=[...h(a),...h(b)];
        marks=[flagText(has('record'),'산책은 다섯 시부터 한 시간. 산지기는 열다섯 분을 말했다.')];
        select=(x,y)=>[i,Math.round((x-(x>160?174:20))/18)+(x>160?8:0)];
        break;
      }
      case '02.6.paper':{
        const runs=[[0,0],[5,14],[0,0],[7,16],[6,15],[0,0],[7,18],[0,0],[4,13],[7,16],[0,0],[9,18]];
        const count=[8,12,12,f['q.recount']?12:11,12,12,12,12,11,11,12,12][a-1];
        const defect=f['q.lines']?runs[a-1]:[],conf=f['c.lines'];
        // Each sheet is ruled at the same pitch. A translucent wide overlap
        // leaves both outside margins visible even when their inks coincide.
        const y=n=>10+5*(n-1),h=y(b);
        const stroke=(x,end,y,light,dark,col)=>line('M'+x+' '+y+'H'+end,
          light?'#fff3d7':col,dark?2.9:light?1.8:.8);
        const overlay=clamp(h-13,1,150);
        art=rect(3,2,208,151,'#e7cd9f',brown)+
          repeat(28,j=>stroke(15,203,y(j+1),j+1===defect[0],j+1===defect[1],'#825031'))+
          rect(78,overlay,231,Math.min(5*16+8,155-overlay),'#fff8e78c','#674931')+
          repeat(17,j=>h+(j-2)*5<3||h+(j-2)*5>153?'':stroke(81,296,h+(j-2)*5,conf&&j===2,conf&&j===11,'#296260'))+
          repeat(3,j=>rect(221+j*3,5+j*3,84,46,'#dec69b',brown))+
          text(268,31,'제'+a+'묶음',brown)+text(268,50,f['q.count']?count+'장':'장수 미상',brown,14)+
          line('M69 '+h+'l-12 -6v12Z',brown,1,rust)+
          line('M302 '+(h-3)+'l6 3 -6 3',brown,2)+
          rect(6,119,68,31,brown,'#795736')+text(40,140,b+'번째',cream)+
          rect(222,125,87,27,brown,'#795736')+text(266,144,'고백서',cream);
        trial='제'+a+'묶음 · 원지 '+b+'번째 줄';record=[...digits(a),...digits(b)];
        marks=[flagText(conf,'고백서 세 번째 줄은 옅고 열두 번째 줄은 진하다.'),flagText(f['q.recount'],'다시 세자 붙어 있던 두 장이 떨어졌다.')];
        tool={
          actions:[['앞 묶음',0,-1],['뒤 묶음',0,1],['한 줄 위',1,-1],['한 줄 아래',1,1]],
          demo:'M184 34v49m-7 -7l7 7 7 -7',
          move:(z,x,v)=>{
            if(z.x>214&&z.y<58)return [0,a+(x-z.x>14?-1:1)];
            if(z.x<75)return [1,1+Math.round((v-10)/5)];
            return [1,b+Math.round((v-z.y)/5)];
          }
        };
        break;
      }
      case '03.3.lastSample':{
        const end=Math.max(50,Math.ceil((a+(d-1)*b)/10)*10);
        const x=t=>18+t*284/end;
        art=rule(91,end/5)+repeat(d,j=>group(x(a+j*b),62,rect(-6,-21,12,44,'none',gold,4)+rect(-4,-3,8,23,mint,navy)+rect(-7,-24,14,6,gold,brown)))+
          (seen.orsat?[8,16,24].map(t=>line('M'+x(t)+' 15V91',rust,2)).join(''):'')+hand(x(a+(d-1)*b),37)+text(46,115,'10:30')+text(270,115,clock(630+end));
        const minute=630+a+(d-1)*b;
        trial=clock(630+a)+'부터 '+b+'분 간격 · '+d+'번째 '+clock(minute);
        record=hm(minute);
        marks=[flagText(seen.orsat,'분석지 · 10시 38분, 46분, 54분. 다음 시료는 장치 안에 남았다.'),flagText(seen.kakari,'계장 · 여덟 분마다 일했다.')];
        select=(u,y)=>{
          const m=(u-18)*end/284;
          return i===0?[0,Math.round(m)]:i===1?[1,Math.round((m-a)/Math.max(1,d-1))]:[2,1+Math.round((m-a)/b)];
        };
        break;
      }
      case '04.4.peep':{
        const x=49+a%2*70,y=30+Math.floor(a/2)*55;
        art=repeat(4,j=>rect(14+j%2*70,4+Math.floor(j/2)*55,68,53,'#664835','#b68d64'))+
          (seen.desk?rect(31,77,37,16,brown,cream):'')+(seen.wine?dot(57,84,3,rust):'')+
          dot(x,y,18,'#ffeda02e',cream)+line('M'+(x-12)+' '+y+'h24',gold,3)+
          dot(235,44,34,cream,gold)+group(235,44,line('M0 -25V0',brown,2),b?0:60)+group(235,44,line('M0 -17V0',brown,3),b?270:275)+
          (d?rect(178,88,118,24,'#071415',shade)+dot(237,101,4,shade):line('M185 100h20l7 -11l7 20l8 -14l6 7h52',mint,2));
        trial=take(0,a)+' · '+take(1,b)+' · '+take(2,d);
        record=[take(0,a),take(1,b),take(2,d)];
        marks=[flagText(f['v.test'],'판자 바로 아래를 벗어나면 틈은 보이지 않았다.'),flagText(seen.ghostR||seen.clock0317,'집 시계는 십 분 늦다.'),flagText(seen.futon,'덧문을 닫고 불을 껐다.')];
        select=(x,y)=>x<165?[0,(x>=83?1:0)+(y>=58?2:0)]:y<81?[1,1-b]:[2,1-d];
        break;
      }
      case '05.10.depart':{
        const duration=Math.round(a*60/b),t=(390-duration+1440)%1440;
        const road='M16 91C75 97 44 28 120 32S260 117 303 25';
        const t0=(b-10)/40,u=t0<.5?2*t0:t0*2-1;
        const curve=(p,q,r,s)=>p*(1-u)**3+3*q*u*(1-u)**2+3*r*u*u*(1-u)+s*u**3;
        const carX=t0<.5?curve(16,75,44,120):curve(120,196,260,303),carY=t0<.5?curve(91,97,28,32):curve(32,36,117,25);
        art=line(road,'#6e563c',16)+line(road,'#b29570',10)+
          (seen.book?[5,104,126].map(n=>line('M'+(14+n*1.45)+' 3v14',mint,3)).join(''):'')+
          line('M14 15H304',shade,2)+span(14,14+a*1.45,15,gold)+dot(15,90,7,rust)+dot(302,25,7,cream)+
          group(clamp(carX,21,299),carY-9,rect(-18,-8,36,12,rust,cream)+rect(-12,-17,17,9,navy,cream)+dot(-10,5,5,navy,cream)+dot(11,5,5,navy,cream))+
          text(65,113,clock(t))+text(263,113,'06:30');
        trial=a+'마일 ÷ 시속 '+b+' · '+Math.floor(duration/60)+'시간 '+duration%60+'분';
        record=hm(t);
        marks=[flagText(seen.book,'안내서 · 각 구간은 5, 99, 22마일.'),flagText(has('carlog'),'운행 수첩 · 밤길은 84마일에 4시간 12분.')];
        select=(x,y)=>y<24?[0,Math.round((x-14)/1.45)]:[1,10+Math.round((x-14)/7.25)];
        break;
      }
      case '06.9.window':{
        const start=300+a*5,finish=360+b*5,m=d*5,lo=start+m,hi=finish-m;
        const x=t=>17+(t-285)*1.24;
        art=grid(7,9,306,96)+rule(93,21)+span(x(start),x(lo),35,mint)+span(x(hi),x(finish),64,rust)+
          text(55,25,clock(start))+text(258,25,clock(finish))+
          span(x(lo),x(hi),84,gold)+text(172,50,Math.max(0,hi-lo)+'분');
        trial='편도 '+m+'분 · '+clock(lo)+' ~ '+clock(hi);
        if(lo<=hi&&hi<600)record=[...hm(lo).slice(1),...hm(hi).slice(1)];
        marks=[flagText(has('wfile'),'짐꾼 · 5시 25분 유스턴. 정상 운행은 35분. 도착은 12시 10분.'),flagText(has('bradshaw'),'유스턴발 · 5시 15분, 7시 15분, 9시.')];
        break;
      }
      case '07.12.cut':{
        const strand=(x,y,spread,col)=>group(x,y,repeat(7,j=>line('M0 '+(j*2)+'q35 -2 '+(68+((j*5)%7-3)*spread)+' '+((j-3)*spread*.56),col,1.7)));
        const cut=a<5?0:1,shape=b>=3?0:1,r=17+a*1.95;
        const causes=[
          line('M-14 5l7 -15 12 4 9 12Z',cream,1,shade),
          line('M-16 -7q8 -6 16 4q8 -10 16 -4l-4 10 -8 -2 -4 6 -4 -6 -8 2Z',gold,1,brown),
          dot(0,-7,5,cream)+line('M0 -1v8m-8 -6h16M-6 11l6 -5 6 5',cream,3)
        ];
        art=grid(2,2,314,155)+line('M49 85L'+(101+a*19)+' 108',gold,2)+
          dot(49,48,43,brown,cream)+dot(49,48,r,'#84552a',gold)+
          repeat(a+3,j=>group(49,48,'<ellipse rx="'+(r-.8)+'" ry="'+(r*.45)+'" stroke="'+cream+'" fill="none"/>',j*31+a*23))+
          group(49,48,dot(0,0,9,navy,cream)+dot(0,-34,6,rust,cream),a*34)+
          text(49,117,'감은 실')+text(49,139,a+' / 10',gold)+
          strand(109,14,b,gold)+text(142,52,'실 끝',cream,14)+
          (seen.cutend?strand(219,14,0,mint):'')+text(251,49,seen.cutend?'주운 실':'미확인',cream,14)+
          (seen.refP||f.ref?strand(219,59,4,cream):'')+
          span(101,291,108,shade)+dot(101+a*19,108,6,gold)+
          text(121,79,'일행',cream,14)+text(293,98,'입구',cream,14)+
          repeat(3,j=>group(132+j*70,136,rect(-31,-17,62,34,j===d?brown:navy,j===d?gold:shade)+causes[j]));
        trial=take(0,shape)+' · '+take(1,cut)+' · '+take(2,d);
        record=[take(0,shape),take(1,cut),take(2,d)];
        marks=[flagText(seen.cutend,'오른쪽 위 · 주운 실 끝.'),flagText(f.ref||seen.refP,'오른쪽 아래 · 바위에 비빈 토막.'),flagText(f.rewound,'되감은 실타래가 처음 굵기로 돌아왔다.')];
        tool={
          actions:[['풀기',0,-1],['감기',0,1],['가닥',1,1,true],['원인',2,1,true]],
          demo:'M14 46a36 36 0 1 1 57 32l1 -11m-1 11 11 1',
          move:(z,x,v)=>{
            if(z.x<99){
              const angle=Math.atan2(v-48,x-49),before=z.turn??Math.atan2(z.y-48,z.x-49);
              const diff=angle-before;
              z.arc=(z.arc||0)+Math.atan2(Math.sin(diff),Math.cos(diff));z.turn=angle;
              return [0,a+(z.drag?Math.round(z.arc*5/Math.PI):z.x<49?-1:1)];
            }
            if(z.y>=116)return [2,Math.floor((x-97)/70)];
            if(z.y>92)return [0,Math.round((x-101)/19)];
            return [1,z.drag?b+Math.round((v-z.y)/10):(b+1)%6];
          }
        };
        break;
      }
      case '08.8.akechi8':{
        const starts=[-210,480,1140,1330],t=starts[a],ends=t+1800;
        const bell=360+720*Math.ceil((t-360)/720);
        const when=t=>['일','월','화'][Math.floor(t/1440)]+' '+clock(t%1440);
        const x=t=>17+(t+300)*.079;
        const end=when(ends);
        const loc=[[180,85],[254,76],[196,111],[234,57]][d],origin=[[270,95],[180,104],[234,57]][b];
        art=span(x(t),x(ends),30,gold)+rule(31,21)+dot(x(t),29,7,rust)+
          (seen.desk?text(79,16,'정지 '+end)+dot(x(bell),30,6,mint)+text(237,16,'벨 '+when(bell),mint):'')+
          grid(173,54,130,60)+rect(219,90,29,16,brown)+line('M'+origin+'L234 95',mint,3)+dot(...origin,5,cream)+dot(...loc,8,rust)+
          repeat(3,j=>rect(12+50*j,69,46,31,j===e?brown:navy,shade)+text(35+50*j,90,
            ['입주',f.q4?'사흘':'일요일','하루'][j],cream,14));
        trial=take(0,a)+' · '+take(1,b)+' · '+take(2,d)+' · '+take(3,e);
        record=[take(0,a),take(1,b),take(2,d),take(3,e)];
        marks=[flagText(seen.desk,'태엽 30시간 · 4시 10분 정지.'),flagText(f.q1,'월요일 아침 6시 벨이 울렸다.'),flagText(f.q4,'수요일까지 꼬박 사흘이다.')];
        select=(x0,y)=>y<52?[0,starts.map(x).map(h=>Math.abs(h-x0)).reduce((best,q,j,arr)=>q<arr[best]?j:best,0)]:
          x0<164?[3,Math.floor((x0-10)/46)]:i===1?[1,Math.floor((x0-170)/44)]:[2,Math.floor((x0-170)/33)];
        break;
      }
      case '09.3.report':{
        const length=25+.5*b,size=length<27.5?0:length<29.5?1:2;
        const route=['M204 85L204 59L180 59','M204 85L204 51L246 51L246 24','M286 85L286 29L246 29'][d];
        art=grid(7,8,150,103)+rect(16,25,126,43,'#425b5a',shade,18)+
          repeat(8,j=>a===0?line('M'+(20+j*14)+' 31l8 10l8 -10',mint,2):a===2?dot(27+j*14,35,3,cream):'')+
          span(16,16+length*4,52,gold)+text(79,91,length+' cm')+
          grid(168,8,144,103)+line(route,gold,3)+repeat(3,j=>{
            const x=184+43*j,one=boot(x,96,false,mint),two=boot(x+(g===2?16:4),g===2?79:91,true,rust);
            return g===0?one+two:two+one;
          })+(!e?repeat(25,j=>dot(178+j*5,68+(j*11)%39,2,cream)):'');
        trial=take(0,a)+' · '+take(1,size)+' · '+take(2,d)+' · '+take(3,e)+' · '+take(4,g);
        record=[take(0,a),take(1,size),take(2,d),take(3,e),take(4,g)];
        marks=[flagText(f['m.done']||has('pattern'),'본 길이 31.5 cm.'),flagText(seen.snitkin,'덧신 여유 3~4 cm. 구두 27.5~29 cm가 8~10호.'),flagText(f['o.look'],'두 줄은 1.5 m 이상 떨어져 있다.'),flagText(f['in.look'],'젖은 발의 행선지는 현관 기록을 확인하세요.')];
        select=(x,y)=>x<163?(i===0?[0,Math.floor(x/53)]:[1,Math.round(((x-16)/4-25)*2)]):[i>=2?i:2,Math.floor((x-168)/48)];
        break;
      }
      case '10.4.origin':{
        const heights=[91,39,70,98,78],pos=[32,89,150,207,260],x=pos[a],y=heights[a];
        const facts=[f.t_barn&&'따개비와 해초',f.t_top&&'젖은 안산암과 마른 자리',f.t_rub&&'기단 옆 돌무더기',f.t_beach&&'둥글게 닳은 돌',f.t_peb&&'바위 발치 파편'];
        art=line('M2 109L42 91L70 40L100 40L126 82L149 72L173 109L215 100L258 77L316 79V118H2Z',shade,2,'#3d5148')+
          line('M277 82L282 20H305L310 82Z',gold,2,brown)+rect(278,8,30,13,cream)+
          repeat(5,j=>group(pos[j],heights[j],facts[j]?j===3?dot(0,-6,7,shade,cream):line('M-10 0l6 -12l12 3l2 9Z',cream,1,shade):dot(0,-6,4,navy,shade)))+
          line(b?'M'+x+' '+y+'L272 81L290 78V28':'M'+x+' '+y+'L291 14',mint,2)+dot(x,y-9,9,rust);
        trial=take(0,a)+' · '+take(1,b);
        record=[take(0,a),take(1,b)];
        marks=[facts[a],flagText(has('rope'),'굵은 밧줄 끝과 훨씬 가는 끈이 서로 이어졌다.')];
        select=(x,y)=>x>274?[1,y>56?1:0]:[0,Math.round((x-32)/57)];
        break;
      }
      case '11.6.shokai':{
        // The receipt and the two denominations are separate physical papers.
        // An unknown bundle is never assigned a value on behalf of the user.
        const known=[seen.hyaku||seen.daicho,seen.juu||seen.daicho,seen.hara,seen.hara,seen.uketori];
        const tags=['지갑','지갑','복대','복대','수령증'],bills=['100×48','10×44','100×45','10×79','5,240'],worth=[4800,440,4500,790,5240];
        let sum=0;
        art=line('M8 62H312',mint,2)+repeat(5,j=>{
          const on=!!(b&(1<<j));if(on&&known[j])sum+=worth[j];
          return group(9+j*61,on?69:8,rect(0,0,56,43,known[j]?cream:navy,j===a?rust:shade)+
            text(28,17,known[j]?tags[j]:'—',known[j]?brown:cream,13)+text(28,34,known[j]?bills[j]:'',brown,14));
        });
        trial='정산대에 놓은 돈 · '+sum.toLocaleString('ko-KR')+'엔';
        if(sum>0)record=digits(sum,5);
        marks=[flagText(seen.uketori,'수령증 번호 · 제313호'),flagText(seen.hyaku||seen.juu,'두 띠지의 번호 · 제313호'),flagText(f.matched,'복대의 묶음은 기름종이와 맞았다.')];
        select=(x,y,start)=>{const j=clamp(Math.floor((x-8)/61),0,4);return [1,known[j]?start[1]^(1<<j):start[1]]};
        break;
      }
      case '12.7.height':{
        const z=a+b/2+d/2,y=t=>clamp(107-t*.98,6,109);
        art=grid(12,6,296,102)+line('M12 107H305',mint,3)+
          rect(42,y(a),73,a*.98,'#64513a',gold,0)+line('M52 '+y(a)+'H147V'+y(a+b/2)+'H205V'+y(z)+'H275',gold,3)+
          dot(147,y(a+b/2),6,rust)+dot(205,y(z),6,mint)+hand(80,y(a))+text(263,39,z+' m');
        trial=a+' m　'+(b>=0?'+':'')+b/2+' m　'+(d>=0?'+':'')+d/2+' m';
        if(Number.isInteger(z)&&z>=0&&z<=99)record=digits(z);
        else trial+=' · 0~99 m 정수로 기록';
        marks=[flagText(has('booklet'),'소책자 · 강에서 평지까지 66 m, 아래로 21.5 m, 위로 5.5 m.')];
        select=(x,y0)=>{const h=(107-y0)/.98;return x<112?[0,Math.round(h)]:x<183?[1,Math.round((h-a)*2)]:[2,Math.round((h-a-b/2)*2)]};
        break;
      }
      case '13.4.dial':{
        const cm=5*a,dist=b*cm,unit=Math.min(.56,270/Math.max(400,dist));
        const x=24+dist*unit,edge=24+400*unit;
        art=rect(3,3,314,154,'#48362b','#ae865b')+
          repeat(7,j=>line('M5 '+(6+j*17)+'H315','#765743'))+
          repeat(13,j=>line('M'+(9+j*24)+' '+(j%3*17+6)+'v17','#b89369',.8))+
          (f.measured?rect(edge-4,6,8,109,'#987248',cream)+text(Math.abs(x-edge-28)<28?edge-28:edge+28,25,'문턱',cream,14):'')+
          repeat(b,j=>boot(24+(1+j)*cm*unit,j%2?75:99,j%2>0,j+1===b?gold:cream))+
          group(x,27,dot(0,0,8,cream)+line('M-6 8h12l10 26h-32Z',cream,1,'#406481')+
            line('M-6 35v8M6 35v8',gold,3))+
          rect(5,117,310,38,navy,shade)+text(40,141,'보폭')+
          line('M79 142H299',cream,2)+repeat(20,j=>line('M'+(79+j*11.5)+' 142v'+(j%5===4?-14:-6),cream))+
          hand(79+(a-1)*11.5,144)+
          (f.measured?line('M24 15h'+(50*unit)+'m0 -5v10M24 10v10',mint,2):'');
        trial=cm+' cm × '+b+'걸음 · '+dist+' cm · '+(!b?'출발':b%2?'오른발':'왼발');
        record=digits(b);
        marks=[flagText(f.measured,'줄자 · 문지방까지 4 m, 걸음 간격 50 cm.')];
        // A tap makes a single step. Even a long swipe never teleports the doll.
        tool={
          actions:[['좁히기',0,-1],['넓히기',0,1],['뒤로',1,-1],['걷기',1,1]],
          demo:'M82 94h49l-8 -6m8 6 -8 6',
          move:(z,u,v)=>z.y>114?[0,1+Math.round((u-79)/11.5)]:
            [1,b+((z.drag?u-z.x:u-x)<-6?-1:1)]
        };
        break;
      }
      case '14.15.wait':{
        const start=a*5,end=b*5,t=(end-start+80)%80||(a!==b?80:0);
        art=grid(8,7,114,105)+line('M64 18V101M18 58H112','#575753',28)+line('M64 9V109M8 59H122',cream,1)+
          rect(51,70,12,29,'#416985',cream)+rect(69,19,12,25,gold,cream)+
          rect(9+t*1.2,49,17,10,mint,navy)+
          dot(220,60,50,navy,shade)+repeat(16,j=>group(220,60,line('M0 -48v8',seen.signal&&j%8===0?rust:cream,2),j*22.5))+
          group(220,60,line('M0 0V-44',gold,4),a*22.5)+group(220,60,line('M0 0V-37',mint,4),b*22.5)+dot(220,60,5,cream)+
          text(148,101,t+'초');
        trial='멈춤 '+start+'초 · 출발 '+end+'초';
        if(a!==b)record=digits(t);
        marks=[flagText(seen.signal,'교통순경의 수첩 · 남북과 동서가 40초씩 교대한다.')];
        select=(x,y)=>[i,Math.round(((Math.atan2(x-220,60-y)+2*Math.PI)%(2*Math.PI))*8/Math.PI)];
        break;
      }
      case '15.5.how':{
        // The dial starts with the faintest trail. Keep the model and saved answer labels aligned.
        const trail=[1,0,2][b];
        const tracks=(x,y,j)=>group(x,y,j===0?dot(0,0,3,mint)+dot(6,0,3,mint):j===1?boot(0,0,false,rust):line('M-7 -9v19M7 -9v19',cream,2));
        art=rect(10,8,95,101,brown,gold)+repeat(6,j=>line('M'+(19+j*15)+' 12v91','#b98559',5))+
          (a===0?line('M77 54q15 -23 20 1',mint,3):a===1?line('M12 55H56l6 9l5 -16l5 7h30',gold,5):line('M24 31Q85 -16 126 35',mint,3))+
          grid(112,8,197,101)+repeat(5,j=>(trail===1?'':tracks(125+j*40,40,trail))+boot(129+j*40,78,true))+
          repeat(8,j=>dot(124+j*24,97-(j%3)*6,d===0?3:5,d===0?(j%2?'#d58578':'#719aba'):d===1?'#a17f49':'#cabf83'));
        trial=take(0,a)+' · '+take(1,trail)+' · '+take(2,d);
        record=[take(0,a),take(1,trail),take(2,d)];
        marks=[flagText(seen.prints,'발굽과 구두가 나란하다. 바퀴 자국은 없다.'),flagText(seen.crumbp||has('crumbs'),'진흙에 두 빛깔 부스러기가 남았다.')];
        select=(x,y)=>x<107?[0,Math.floor(y/40)]:[y<77?1:2,Math.floor((x-110)/66)];
        break;
      }
      case '16.1.when':{
        const t=510-a*b*5,lookup={450:0,465:1,480:2,490:3,495:4,500:5};
        art=grid(10,11,193,98)+rect(214,12,93,96,d?'#f6d480':'#192021',shade)+
          repeat(7,j=>rect(220+j*12,17,6,85,brown,shade))+
          repeat(a,j=>group(22+(j%3)*61,19+Math.floor(j/3)*42,line('M-2 2H39L34 31H4Z',cream,2,brown)+line('M39 6q15 12 0 20',gold,3)+text(19,22,b*5,cream,14)))+
          (seen.empties?repeat(3,j=>dot(39+j*61,102,4,mint)):'');
        trial=a+'잔 × '+b*5+'분 · '+clock(t)+' · '+(d?'불 켬':'불 끔');
        if(lookup[t]!==undefined)record=[take(0,lookup[t]),take(1,1-d)];
        else trial+=' · 기록표에 없는 시각';
        marks=[flagText(seen.clock,'괘종은 8시 30분.'),flagText(seen.waitress,'한 잔에 십 분.'),flagText(seen.empties,'빈 잔 세 개.')];
        select=(x,y)=>x>206?[2,1-d]:i===1?[1,1+Math.floor(x/35)]:[0,1+Math.floor(clamp(x-10,0,185)/62)+(y>57?3:0)];
        break;
      }
      case '17.1.amount':{
        const amounts=[20,10,5],sum=(20*a+10*b+5*d)*100;
        const packet=(x,y,j,v)=>group(x,y,
          repeat(Math.min(4,Math.ceil(v/5)),n=>rect(-26+n,-10-n*2,52,25,['#e2c58c','#b6d0b9','#d2ac9a'][j],brown))+
          (v?line('M17 -13V14',brown,4)+text(-4,7,v+'',brown,16):line('M-15 0h30',shade,2)));
        art=text(37,19,'권종')+text(132,19,'남은 묶음')+text(263,19,'꺼낸 돈')+
          repeat(3,j=>{
            const y=46+j*44;
            // The stock in the test tray is a hypothetical pool, not a calculated answer.
            const stock=has('denpyo')?[18,22,14][j]:null;
            return group(0,y,rect(4,-21,312,42,j===i?'#264e46':navy,shade)+
              text(37,5,amounts[j]+'엔',cream,16)+
              (stock===null?text(130,5,'미확인',cream,14):packet(130,0,j,Math.max(0,stock-p[j])))+
              line('M171 0h50m-7 -6 7 6 -7 6M178 -6l-7 6 7 6',gold,2)+packet(263,0,j,p[j])+
              (stock!==null&&stock<p[j]?text(82,6,'!',rust,19):''));
          });
        trial='한 다발 100장 · '+sum.toLocaleString('ko-KR')+'엔';
        if(sum>0&&sum<100000)record=digits(sum,5);
        marks=[flagText(has('denpyo'),'출금 18 · 22 · 14다발'),flagText(f.payrollRead,'지급 3 · 2 · 4다발'),flagText(seen.kaban,'가방에는 5엔권 열 다발이 남았다.')];
        tool={
          actions:[['20엔',0,1],['10엔',1,1],['5엔',2,1]],
          demo:'M135 48h106l-7 -7m7 7 -7 7',
          move:(z,x,v)=>{
            const row=clamp(Math.floor((z.y-24)/44),0,2),dx=x-z.x;
            if(!z.drag)return [row,p[row]+(z.x>202?-1:1)];
            const delta=Math.abs(dx)<25?0:Math.abs(dx)>88?5:1;
            return [row,p[row]+Math.sign(dx)*delta];
          }
        };
        break;
      }
      case '18.7.route':{
        const ticket=has('stopwatch'),short=seen.kando;
        const labels=['화장터','골짜기','신사','뒷문'];
        art=grid(7,6,305,108)+line('M35 76L112 81L190 73L282 77M112 81L155 21L190 73L155 21L282 77',shade,4)+
          line('M35 76L112 81'+(a?'L190 73':'L155 21L190 73')+(b?'L282 77':'L155 21L282 77'),mint,3)+
          [[35,76],[112,81],[190,73],[282,77]].map(([x,y],j)=>dot(x,y,7,gold)+text(x,105,labels[j],cream,14)).join('')+
          dot(155,21,7,gold)+text(58,27,'갈림길')+text(252,24,'휴식 '+d+'분');
        if(ticket&&(!a||short)){
          const t=10+(a?8:25)+(b?18:39)+d;
          trial=(a?'샛길':'큰길')+' → '+(b?'숲길':'갈림길')+' · '+t+'분';record=digits(t);
        }else trial='현장에서 구간 기록을 확인하세요.';
        marks=[flagText(ticket,'화장터부터 10분. 큰길은 10분과 15분. 숲길은 18분. 갈림길에서 뒷문까지 24분.'),flagText(short,'디딤돌 메모 · 골짜기에서 신사까지 8분.')];
        select=(x,y)=>x<193?[0,y>54?1:0]:[1,y>54?1:0];
        break;
      }
      case '19.1.wake':{
        const dawn=[7,8,10,11][b],first=a+1;
        const bell=j=>j%2?1:Math.round(j/2)%12||12;
        const xx=j=>78+j*22;
        const beats=repeat(11,j=>group(xx(j),48,
          repeat(bell(first+j),n=>dot(0,-n*5,2.3,cream))+
          (f.dawn&&j>=1&&j<=8?repeat([1,2,1,3,1,4,1,5][j-1],n=>dot(0,15+n*5,2.3,mint)):'')));
        const names=['명함','빈 곳','침구','쪽지'];
        const icon=name=>name==='침구'?rect(-22,-11,44,23,'#456562',cream,5)+
            rect(-18,-9,13,16,cream,brown,3)+line('M0 -10v20m5 -20v20',mint):
          name==='쪽지'?line('M-12 -12h18l7 7v17h-25Z',cream,1,'#beaa81')+
            line('M6 -12v7h7M-8 -2H7M-8 3H5M-8 8h9',brown):
          name==='명함'?rect(-20,-10,40,21,cream,brown)+dot(-12,-1,4,brown)+
            line('M-4 -3h17M-4 3h12',brown):
          '<rect x="-20" y="-11" width="40" height="23" fill="none" stroke="'+mint+'" stroke-dasharray="4 3"/>';
        const badge=(x,y)=>group(x,y,line('M-13 -6h23l6 6 -6 6h-23Z',cream,1,gold)+
          line('M-9 -2h12M-9 2h7',brown,1.5)+dot(10,0,1.6,brown),-12);
        art=grid(64,5,250,87)+rect(xx(dawn-first)-9,7,b===1?43:20,82,'#96ced447',mint)+beats+
          line('M65 55H312',shade)+
          '<g class="r188-bell">'+group(31,29,dot(0,14,5,gold)+line('M-18 10Q-11 6 -11 -7A11 11 0 0 1 11 -7Q11 6 18 10Z',cream,1,brown)+line('M-18 11H18',gold,2))+'</g>'+
          text(31,67,'첫 종',cream,14)+text(31,86,f.dawn?'기억':'',mint,14)+
          repeat(4,j=>{
            const name=({'배식 쪽지':'쪽지','없다':'빈 곳'})[take(2,j)]||take(2,j)||names[j];
            return group(43+j*78,126,rect(-37,-27,74,55,j===d?'#574538':navy,j===d?gold:shade)+
              group(-4,-11,icon(name))+(j===d?badge(16,-7):'')+text(0,19,name,cream,14));
          });
        trial=take(0,a)+' · '+take(1,b)+' · '+take(2,d);
        record=[take(0,a),take(1,b),take(2,d)];
        marks=[flagText(f.dawn,'깬 뒤 1 · 2 · 1 · 3 · 1 · 4 · 1 · 5번. 다음 소리 전에 창이 푸르러졌다.'),flagText(seen.tray,'식사 쪽지에 방 번호가 보인다.')];
        tool={
          actions:[['종 울리기',0,1,true],['새벽빛',1,1,true],['이름표',2,1,true]],
          demo:'M48 118H120l-8 -6m8 6 -8 6',
          move:(z,x,v)=>{
            if(z.y>=96)return [2,Math.floor((x-4)/78)];
            if(z.x<65)return [0,(a+1)%4];
            const t=(x-78)/22+first;
            return [1,t<7.5?0:t<9.5?1:t<10.5?2:3];
          }
        };
        break;
      }
    }
    return {art,trial,record,marks:marks.filter(Boolean),select,tool};
  }
  function mount(root,k,c,state,opt,record){
    const spec=info(k);
    if(!spec)return;
    const [title,instruction,,axes]=spec;
    const region=root.querySelector('.fw-field');
    region.classList.add('r187');
    region.innerHTML=`<div class="r187-instruction"></div><div class="r187-stage"><svg viewBox="0 0 320 120" role="img"></svg>
      <div class="r187-results" role="status"></div></div><div class="r187-axes"></div>
      <div class="r187-adjust"><button type="button" data-less aria-label="한 눈금 줄이기">−</button><input type="range">
      <button type="button" data-more aria-label="한 눈금 늘리기">＋</button></div>
      <div class="r187-actions"><button type="button" data-unroll>조작 취소</button><button type="button" data-ink>가설 기록</button></div>`;
    const q=s=>region.querySelector(s);
    q('.r187-instruction').textContent=instruction;
    const svg=q('svg'),hint=q('.r187-results'),range=q('input'),take=q('[data-ink]'),back=q('[data-unroll]');
    const log=document.createElement('details');
    log.className='r187-observed';
    log.innerHTML='<summary>현장 기록 대조</summary><div></div>';
    root.querySelector('.fw-tip').before(log);
    const {values,axis}=state.trial187||{};
    const defaults=axes.map(z=>z[3]);
    let p=axes.map(([,min,max,v],j)=>Number.isInteger(values?.[j])?clamp(values[j],min,max):v);
    let i=Number.isInteger(axis)?clamp(axis,0,axes.length-1):0;
    let touch=null,slide=null,live=true,version=0;
    const edits=[];
    const device=model(k,p,i,c.st,opt).tool;
    const taps=[];
    if(device){
      region.classList.add('r188');
      svg.setAttribute('viewBox','0 0 320 160');
      q('.r187-adjust').remove();
      for(const [name,axis,increment,wrap] of device.actions){
        const b=document.createElement('button');
        b.type='button';b.textContent=name;
        b.dataset.change=axis+':'+increment;
        const [label,min,max]=axes[axis];
        b.setAttribute('aria-label',label+' · '+name);
        b.onclick=()=>{
          if(!live||touch||slide)return;
          const old=p.slice(),v=p[axis]+increment;
          p[axis]=wrap&&v>max?min:clamp(v,min,max);
          i=axis;commit(old);
        };
        taps.push(()=>{b.disabled=!wrap&&(increment>0?p[axis]>=max:p[axis]<=min)});
        q('.r187-axes').append(b);
      }
    }
    const axisButtons=device?[]:axes.map(([name],j)=>{
      const b=document.createElement('button');b.type='button';b.textContent=name;
      b.onclick=()=>{if(!touch&&!slide&&live){i=j;draw();store()}};
      q('.r187-axes').append(b);return b;
    });
    const ledger=k==='11.6.shokai';
    if(ledger){
      axisButtons[0].textContent='묶음 이동';
      axisButtons[1].textContent='넣기 · 빼기';
      axisButtons[1].onclick=()=>{
        if(!live||touch||slide)return;
        const old=p.slice(),m=model(k,p,i,c.st,opt);
        p[1]=m.select(9+61*p[0],0,p)[1];i=0;commit(old);
      };
      i=0;
    }
    const valid=m=>m.record?.every(x=>typeof x==='string'&&!!x);
    function draw(){
      const m=model(k,p,i,c.st,opt);
      svg.innerHTML=pattern+m.art;
      svg.setAttribute('aria-label',title+' · '+m.trial);
      hint.textContent=m.trial;
      axisButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
      if(device)taps.forEach(update=>update());
      else{
        const [label,min,max]=axes[i];
        range.min=min;range.max=max;range.value=p[i];
        range.setAttribute('aria-label',label);range.setAttribute('aria-valuetext',m.trial);
        q('[data-less]').disabled=p[i]<=min;q('[data-more]').disabled=p[i]>=max;
      }
      take.disabled=!valid(m);
      back.disabled=!edits.length;
      if(!m.marks.length)log.hidden=true;
      else{
        log.hidden=false;
        log.children[1].textContent=m.marks.join(' ');
      }
      version++;
    }
    function store(){state.trial187={values:p.slice(),axis:i};G.Save.persist()}
    function commit(old){
      if(old.some((v,j)=>v!==p[j])){
        if(edits.length>=32)edits.shift();
        edits.push(old);G.FX?.tick?.();
      }
      draw();store();
      if(old[0]!==p[0]&&!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
        svg.querySelector('.r188-bell')?.animate?.(
          [0,-21,15,-9,4,0].map(angle=>({transform:'rotate('+angle+'deg)'})),{duration:420});
    }
    function step(n){
      if(!live||touch||slide)return;
      const old=p.slice();p[i]=clamp(p[i]+n,axes[i][1],axes[i][2]);commit(old);
    }
    if(!device){
      q('[data-less]').onclick=()=>step(-1);q('[data-more]').onclick=()=>step(1);
    }
    back.onclick=()=>{
      if(!edits.length||!live||touch||slide)return;
      p=edits.pop();draw();store();
    };
    take.onclick=()=>{
      if(!live||touch||slide)return;
      const m=model(k,p,i,c.st,opt);
      if(valid(m))record(m.record.map((word,j)=>[j,word]));
    };
    function move(e){
      if(!touch||touch.id!==e.pointerId||!live)return;
      const ctm=svg.getScreenCTM();
      if(!ctm){touch.out=true;return}
      const t=ctm.inverse(),u=e.clientX*t.a+t.e,w=e.clientY*t.d+t.f;
      const x=clamp(u,0,320),y=clamp(w,0,device?160:120);
      const j=touch.axis,[,min,max]=axes[j],m=touch.model;
      if(device){
        touch.out=u<0||w<0||u>320||w>160;
        if(touch.out){p=touch.start.slice();i=j;draw();return}
        touch.x??=x;touch.y??=y;
        if(Math.hypot(x-touch.x,y-touch.y)>6)touch.drag=true;
      }
      const [r,v]=device?m.tool.move(touch,x,y):
        m.select?.(x,y,touch.start)||[j,min+Math.round((max-min)*clamp((x-12)/296,0,1))];
      if(!axes[r]||!Number.isFinite(v))return;
      p=touch.start.slice();
      p[r]=clamp(Math.round(v),axes[r][1],axes[r][2]);
      i=ledger?0:r;
      draw();
    }
    svg.onpointerdown=e=>{
      if(!live||touch||slide||e.button!==0)return;
      touch={id:e.pointerId,axis:i,start:p.slice(),model:model(k,p,i,c.st,opt)};
      svg.setPointerCapture(e.pointerId);move(e);
    };
    svg.onpointermove=move;
    svg.onpointerup=e=>{
      if(!live||!touch||touch.id!==e.pointerId)return;
      move(e);
      if(touch.out){svg.onpointercancel(e);return}
      const old=touch.start;touch=null;commit(old);
    };
    svg.onlostpointercapture=svg.onpointercancel=e=>{
      if(!touch||touch.id!==e.pointerId)return;
      p=touch.start;i=touch.axis;touch=null;draw();
    };
    if(!device)range.onpointerdown=e=>{
      if(!live||touch||slide){e.preventDefault();return}
      slide=p.slice();
    };
    if(!device)range.oninput=()=>{
      if(!live||touch)return;
      const old=p.slice();
      p[i]=+range.value;
      if(slide)draw();else commit(old);
    };
    if(!device)range.onpointerup=range.onchange=()=>{
      if(!live||!slide)return;
      const old=slide;slide=null;commit(old);
    };
    if(!device)range.onpointercancel=()=>{
      if(!slide)return;
      p=slide;slide=null;draw();
    };
    return {
      sync(){if(!version)draw()},
      dispose(){live=false;touch=slide=null},
      clear(){i=0;p=defaults.slice();touch=slide=null;edits.length=0;delete state.trial187;draw()}
    };
  }
  function lesson(k,rail=''){
    const spec=info(k);
    if(!spec)return '';
    const blank=model(k,spec[3].map(a=>a[3]),0,{},()=>[]);
    if(blank.tool){
      const still=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      const trace='<path d="'+blank.tool.demo+'" fill="none" stroke="#ff9658" stroke-width="4" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1">'+
        (still?'':'<animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.2s" fill="freeze"/>')+'</path>';
      return '<g transform="translate(0 5) scale(.93)">'+pattern+blank.art+trace+'</g>';
    }
    return '<g transform="translate(0 1) scale(.93)">'+pattern+blank.art+'</g>'+rail;
  }
  return {modeOf,info,mount,lesson};
})();
