// One reconstruction per book. The same model renders the hypothesis and
// transcribes its measurements. Only Locks is allowed to judge those values.
window.G=window.G||{};
G.Recon187=(()=>{
  const cases={
    '01.3.gap':['증언의 빈 시간','위아래 손잡이를 밀어 혼자였던 때를 남기세요.','위는 시작, 아래는 끝이에요. 가운데 끊긴 곳에서 저녁 기록이 밤 기록으로 넘어가요.',[['시작',0,15,1],['끝',0,15,10]]],
    '02.6.paper':['괘선 투과대','묶음을 넘기고 고백서를 밀어 괘선을 포개세요.','오른쪽 위 묶음을 눌러 원지를 바꿔요. 고백서를 위아래로 밀어 줄의 진하기를 비교하세요.',[['묶음',1,12,1],['원지의 줄',1,16,3]]],
    '03.3.lastSample':['기록지의 박자','첫 병을 밀고 받침을 벌려요. 아래에서 병 수를 정하세요.','위에서 첫 병을 잡고 가로로 옮기세요. 가운데 접힌 받침을 당기면 병 사이가 벌어져요.',[['첫 시각',0,20,2],['간격',1,15,5],['시료 수',1,6,2]]],
    '04.4.peep':['천장 틈의 시야','틈을 옮겨 아래를 보고 시계와 감각을 바꿔 보세요.','왼쪽은 천장 네 칸이에요. 두 시계를 짚고 오른쪽 아래에서 빛과 소리를 비교하세요.',[['천장',0,3,1],['시계',0,1,1],['감각',0,1,1]]],
    '05.10.depart':['밤길의 주행계','거리 숫자를 위아래로 밀고 속도계 바늘을 돌려요.','각 숫자는 백·십·일의 자리예요. 도착 시각에서 주행 시간만큼 되짚어 보세요.',[['거리',1,200,100],['시속',10,50,25]]],
    '06.9.window':['두 열차 사이','위아래 표를 밀고 마차 두 대의 간격을 맞춰 보세요.','위는 역 도착, 아래는 열차 출발이에요. 마차를 밀면 왕복에 걸리는 시간이 함께 달라져요.',[['역에 있던 때',0,15,1],['다음 열차',0,30,17],['편도',0,15,4]]],
    '07.12.cut':['사라진 실의 길이','실타래를 돌려 감고 실 끝을 쓸어 가닥을 벌리세요.','주운 실과 대조한 다음 아래 그림을 짚어 원인도 바꿔 보세요.',[['되감기',0,10,4],['단면',0,5,3],['원인',0,2,1]]],
    '08.8.akechi8':['태엽과 빈 방','태엽을 돌리고 방에서 통로와 병을 짚어 보세요.','오른쪽 위는 통로, 아래는 병이 움직인 길이에요. 왼쪽 달력을 밀어 금연한 날도 바꿔 보세요.',[['태엽',0,3,1],['병',0,2,0],['경로',0,3,0],['금연',0,2,2]]],
    '09.3.report':['눈길의 겹자국','뒤축을 누르고 앞코를 늘려 보세요. 눈과 두 줄도 겹쳐 보세요.','오른쪽 위는 젖은 발의 동선이에요. 왼쪽 아래 눈을 쓸고 두 발자국을 포개 보세요.',[['밑창',0,2,1],['길이',0,12,4],['길',0,2,0],['눈',0,1,0],['겹침',0,2,0]]],
    '10.4.origin':['바위와 등탑','아래 표본을 밀어 돌을 견주고 등탑에 올려 보세요.','표본은 조사한 만큼 보여요. 탑 왼쪽으로 당겨 올리거나 오른쪽 계단을 따라가 보세요.',[['돌의 자리',0,4,3],['운반 경로',0,1,1]]],
    '11.6.shokai':['압수품 정산대','띠지의 번호를 대조하고 합산할 것만 아래로 옮기세요.','묶음을 누르거나 쟁반으로 끌어 놓으세요. 다시 올리면 합계에서 빠져요.',[['묶음',0,4,0],['장부',0,31,0]]],
    '12.7.height':['망루의 단면','평지와 방, 창을 위아래로 옮겨 높이를 맞춰 보세요.','평지를 옮기면 방과 창도 따라가요. 방은 평지에서, 창은 방바닥에서 잰 높이예요.',[['평지',0,90,85],['고문실',-60,60,-15],['채광창',-20,20,0]]],
    '13.4.dial':['밀랍 인형의 보행','자에서 보폭을 맞추고 마루를 톡톡 짚어 걸으세요.','인형 앞을 짚으면 걷고 뒤를 짚으면 물러나요. 문턱에 닿는 발을 살펴보세요.',[['보폭',1,20,12],['걸음',0,20,3]]],
    '14.15.wait':['네거리 신호기','두 손잡이를 당겨 멈춘 때와 출발한 때를 맞춰요.','왼쪽은 정지, 오른쪽은 출발이에요. 시계 둘레에 두 순간 사이의 시간이 남아요.',[['정지 시작',0,16,3],['재출발',0,16,6]]],
    '15.5.how':['우리 앞의 진흙길','문을 밀고 흙길에 발자국과 먹이를 대 보세요.','맨 위는 조사한 길, 그 아래는 예상한 자국이에요. 맨 아래에서 먹이와 부스러기도 견줘 보세요.',[['통과',0,2,2],['이동',0,2,0],['먹이',0,2,2]]],
    '16.1.when':['길 건너 격자','잔을 짚고 시계 테두리를 돌려요. 격자도 밀어 보세요.','테두리의 구슬로 한 잔에 걸린 시간을 바꿔요. 안쪽 바늘이 가리키는 시각을 확인하세요.',[['마신 잔',1,6,1],['한 잔',1,6,3],['안방 불',0,1,0]]],
    '17.1.amount':['급료 봉투와 빈 가방','톡 누르면 한 다발, 길게 밀면 다섯 다발씩 옮겨요.','오른쪽으로 밀어 꺼내고 왼쪽으로 밀어 돌려놔요. 지급한 돈과 가방에 남은 돈을 따로 세어 보세요.',[['20엔권',0,24,0],['10엔권',0,24,0],['5엔권',0,24,0]]],
    '18.7.route':['신사 뒤 갈림길','두 매듭을 갈림길에 걸고 머문 시간을 더하세요.','푸른 끈은 가는 길, 금색 끈은 오는 길이에요. 아래 시계를 밀어 머문 시간을 넣으세요.',[['갈 때',0,1,0],['올 때',0,1,0],['머문 시간',0,15,0]]],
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
  function model(k,p,i,st,opt,gesture){
    const [a,b,d,e,g]=p,seen=st.seen||{},f=st.flags||{},has=id=>!!st.inv?.includes(id);
    const take=(j,t)=>opt(j)?.[t]||'';
    let art='',trial='',record=null,marks=[],select,tool;
    switch(k){
      case '01.3.gap':{
        // Two discontinuous notebook pages. Mask the proposed interval on
        // both pages, but never turn the omitted hours into a measured span.
        const time=t=>[5,6,10,11][t>>2]+'시 '+pad((t%4)*15)+'분';
        const x=t=>17+17*t+(t>=8?30:0);
        const tab=(t,top)=>group(clamp(x(t),24,296),top?16:144,
          rect(-22,-13,44,26,top?mint:gold,brown,5)+text(0,5,top?'부터':'까지',navy,15));
        const pair=(u,v,tone)=>line('M'+x(u)+' 0H'+x(v),tone,7)+dot(x(u),0,4,tone)+dot(x(v),0,4,tone);
        const lap=(u,v)=>a<b&&v>a&&u<b?
          rect(x(Math.max(a,u)),39,x(Math.min(b,v))-x(Math.max(a,u)),81,'#514935',gold,1):'';
        // The statements describe a shared walk, a conversation lasting
        // about a quarter hour and a later witness. No inferred end is drawn.
        const figures=(cx,y,n)=>group(cx,y,repeat(n,j=>group(13*j,0,dot(0,-5,3,cream)+line('M-4 6Q-4 -2 0 -2Q4 -2 4 6Z',cream,1,mint))));
        art=grid(5,35,145,90)+grid(169,35,146,90)+lap(0,7)+lap(8,15)+
          line('M160 41l-5 15 10 12 -10 14 10 11 -10 14 5 12',shade,2)+
          repeat(16,j=>line('M'+x(j)+' 38v7m0 68v7',j%4?shade:cream,2))+
          [0,4,8,12].map(j=>text(x(j)+24,60,time(j).split(' ')[0],cream,14)).join('')+
          (has('record')?group(0,92,pair(0,4,mint)+pair(6,7,rust)+pair(8,15,rust))+
            figures(43,76,2)+figures(220,76,3)+text(61,112,'산책',mint,14)+text(236,112,'자크',cream,14):'')+
          line('M'+x(a)+' 27V43',mint,3)+line('M'+x(b)+' 116V133',gold,3)+
          dot(x(a),43,5,mint)+dot(x(b),116,5,gold)+tab(a,true)+tab(b,false);
        const h=t=>time(t).split(' ');
        trial=time(a)+' → '+time(b);
        if(a<b)record=[...h(a),...h(b)];
        marks=[flagText(has('record'),'산책은 다섯 시부터 한 시간. 산지기는 열다섯 분을 말했다. 자크가 돌아온 건 여섯 시 반이었다.')];
        tool={
          surface:'witness',
          actions:[['시작 −',0,-1],['시작 ＋',0,1],['끝 −',1,-1],['끝 ＋',1,1]],
          demo:'M36 16h52l-8 -6m8 6 -8 6',
          move:(z,u,v)=>{
            const j=z.y<80?0:1,at=z.drag?x(p[j])+u-z.x:u;
            let best=0;
            for(let n=1;n<16;n++)if(Math.abs(x(n)-at)<Math.abs(x(best)-at))best=n;
            return [j,best];
          }
        };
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
        const end=Math.max(48,a+(d-1)*b+2),x=t=>18+284*t/end;
        const minute=630+a+(d-1)*b;
        const vial=(u,v,on)=>group(u,v,
          rect(-7,-14,14,30,on?'#275557':navy,on?cream:shade,5)+
          rect(-8,-18,16,6,on?gold:shade,brown)+(on?rect(-4,1,8,12,mint,navy,3):''));
        const lattice=repeat(d-1,j=>{
          const u=x(a+b*j),v=x(a+b*(j+1));
          return line('M'+u+' 58L'+v+' 88M'+u+' 88L'+v+' 58',gold,3)+dot((u+v)/2,73,3,cream);
        });
        art=grid(5,5,310,95)+
          (seen.orsat?[8,16,24].map(t=>line('M'+x(t)+' 14V96',rust,2)+dot(x(t),14,4,rust)).join(''):'')+
          line('M15 51H304',shade,3)+lattice+
          repeat(d,j=>line('M'+x(a+b*j)+' 50V89',mint,2)+dot(x(a+b*j),89,4,mint)+vial(x(a+b*j),34,true))+
          rect(x(a)-12,9,24,7,cream,navy)+
          line('M8 106H312',shade,2)+repeat(6,j=>group(27+53*j,133,
            rect(-22,-21,44,43,j<d?'#3d564d':navy,shade,5)+vial(0,1,j<d)));
        trial=clock(630+a)+' · '+b+'분 간격 · '+d+'번째 '+clock(minute);
        record=hm(minute);
        marks=[flagText(seen.orsat,'분석지 · 10시 38분, 46분, 54분. 다음 시료는 장치 안에 남았다.'),flagText(seen.kakari,'계장 · 열 시 반에 도포 완료. 여덟 분마다 일했다.')];
        tool={
          surface:'rack',
          actions:[['처음 −',0,-1],['처음 ＋',0,1],['좁히기',1,-1],['벌리기',1,1],['시료 수',2,1,true]],
          demo:'M49 72h51l-7 -6m7 6 -7 6',
          move:(z,u,v)=>{
            if(z.y<52)return [0,z.drag?a+Math.round((u-z.x)*end/284):Math.round((u-18)*end/284)];
            if(z.y<105)return [1,b+(z.drag?Math.round((u-z.x)/9):u<160?-1:1)];
            return [2,1+Math.floor(u*6/320)];
          }
        };
        break;
      }
      case '04.4.peep':{
        // The opening moves over the model. No object is painted through
        // the boards, and a prop needs its own observation and a location.
        const cx=gesture?.peepX??(41+a%2*74),cy=gesture?.peepY??(43+Math.floor(a/2)*74);
        const boards=repeat(4,j=>group(5+(j%2)*74,6+Math.floor(j/2)*74,
          rect(0,0,72,72,'#664534','#ad865e')+
          repeat(4,n=>line('M4 '+(10+16*n)+'q16 -6 33 0t31 -1','#865d3e',1.6))+
          line('M12 36Q38 31 60 36',navy,3)+dot(6,6,1.6,navy,shade)+dot(66,66,1.6,navy,shade)));
        const desk=seen.desk||seen.tea;
        const under=rect(4,5,149,150,'#9a8258',shade)+
          repeat(4,n=>line('M4 '+(6+37*n)+'h148','#685633',3))+
          (seen.desk?rect(18,100,43,30,brown,cream):'')+
          (desk&&seen.book?rect(23,105,16,19,cream,brown)+line('M31 106v16',rust,1.5):'')+
          (seen.tea?dot(48,123,8,'#943c2d',brown)+dot(48,124,4,cream):'')+
          (desk&&seen.wine?dot(50,108,7,'#692537',cream)+dot(52,106,2,gold,brown):'');
        const pair=seen.ghostR?[10,0]:seen.clock2120?[20,10]:null;
        const face=(x,j)=>group(x,45,
          (j?rect(-32,-35,64,70,brown,shade)+line('M0 22v13',gold,3):dot(0,-28,7,navy,gold))+
          dot(0,0,26,cream,brown)+repeat(12,k=>group(0,0,line('M0 -24v3',brown,1.6),k*30))+
          (pair?group(0,0,line('M0 4V-19',brown,2),pair[j]*6)+group(0,0,line('M0 2V-13',navy,4),270+pair[j]*.5)+dot(0,0,2):
            text(0,6,'?',brown,18))+
          text(0,47,j?'괘종':'회중시계',cream,14));
        const heard=seen.clock2310||has('k1');
        const below=d?
          line('M172 127Q192 102 212 127Q192 152 172 127Z',cream,2)+dot(192,127,7,mint):
          line('M177 125C172 94 223 108 202 132Q197 136 195 142Q183 149 184 135M184 125Q185 114 195 121Q201 126 192 130',cream,2.5);
        art=boards+'<defs><clipPath id="peep191"><circle cx="'+cx+'" cy="'+cy+'" r="31"/></clipPath></defs>'+
          '<g clip-path="url(#peep191)">'+under+'</g>'+dot(cx,cy,32,'none',cream)+
          face(197,0)+face(276,1)+line('M'+(b?253:174)+' 97h46',gold,3)+
          rect(162,104,152,50,'#081819',shade,5)+below+
          (d&&seen.futon?rect(226,112,79,34,'#030609',shade)+line('M265 113v32',shade,2):
            !d&&heard?repeat(3,j=>line('M'+(239+j*18)+' 117q12 10 0 20',mint,2)):
            text(264,135,'?',cream,18));
        trial=['북서','북동','남서','남동'][a]+' · '+(b?'괘종':'회중시계')+' · '+(d?'빛':'소리');
        record=[take(0,a),take(1,b),take(2,d)];
        marks=[flagText(f['v.test'],'옆으로 비키면 틈이 가려졌다.'),
          flagText(seen.ghostR,'귀가할 때 회중시계는 9시 10분, 괘종은 9시였다.'),
          flagText(!seen.ghostR&&(seen.clock0317||seen.clock2120),'괘종은 십 분 늦었다.'),
          flagText(seen.futon,'덧문을 닫고 불을 껐다.'),flagText(heard,'편지에 괘종이 울린 일이 적혀 있다.')];
        tool={
          surface:'peep',
          actions:[['천장 칸',0,1,true],['시계',1,1,true],['빛과 소리',2,1,true]],
          demo:'M115 42H46l7 -6m-7 6 7 6',
          move:(s,u,v)=>{
            if(s.x<158){
              s.peepX=clamp(u,37,121);s.peepY=clamp(v,38,122);
              return [0,(u<78?0:1)+(v<80?0:2)];
            }
            if(s.y<101)return [1,u<237?0:1];
            return [2,s.drag?(u<s.x?0:1):1-d];
          }
        };
        break;
      }
      case '05.10.depart':{
        const duration=Math.round(a*60/b),t=(390-duration+1440)%1440;
        const miles=pad(a,3);
        const reel=(j)=>group(31+55*j,58,
          rect(-23,-47,46,94,'#49392f',gold,5)+
          rect(-22,-18,44,36,'#f4e4be',brown,1)+
          repeat(3,i=>text(0,(i-1)*29+(i===1?10:6),(Number(miles[j])+i+9)%10,i===1?navy:'#c9b688',i===1?28:17)));
        const theta=-120+(b-10)*6,travel=Math.round(84*60/b);
        art=repeat(3,reel)+
          dot(242,69,63,'#48362b',gold)+dot(242,69,57,navy,cream)+
          repeat(41,j=>group(242,69,line('M0 -52v'+(j%5?3:7),j%5?shade:cream,1.5),-120+6*j))+
          [10,20,30,40,50].map((n,j)=>{
            const rad=(j-2)*Math.PI/3;
            return text(242+37*Math.sin(rad),74-37*Math.cos(rad),n,cream,14);
          }).join('')+
          group(242,69,line('M0 7V-25',rust,3)+dot(0,-49,4,rust,cream),theta)+dot(242,69,6,gold,navy)+
          text(242,111,'시속 '+b,cream,15)+
          text(86,125,'주행 거리 · 마일',cream,14)+
          (has('carlog')?text(160,151,'이 속도로 84마일 · '+Math.floor(travel/60)+'시간 '+travel%60+'분',mint,15):'');
        trial=a+'마일 · '+Math.floor(duration/60)+'시간 '+duration%60+'분 · 출발 '+clock(t);
        record=hm(t);
        marks=[flagText(seen.book,'안내서 · 각 구간은 5, 99, 22마일.'),flagText(has('carlog'),'운행 수첩 · 밤길은 84마일에 4시간 12분.')];
        tool={
          surface:'drive',
          // The same departure can be obtained by scaling both inputs. The
          // road sections and night run are independent observations.
          supports:([miles,speed])=>miles===5+99+22&&speed*(4*60+12)===84*60,
          objection:'출발 시각이 같아도 길이 다를 수 있어요. 안내서의 총거리와 수첩의 밤길 속도를 따로 대조해요.',
          actions:[['거리 −10',0,-10],['거리 ＋10',0,10],['거리 −1',0,-1],['거리 ＋1',0,1],
            ['시속 −5',1,-5],['시속 ＋5',1,5],['시속 −1',1,-1],['시속 ＋1',1,1]],
          secondRow:4,
          demo:'M84 88V24l-7 7m7 -7 7 7',
          move:(z,u,v)=>{
            if(z.x<172){
              const place=[100,10,1][clamp(Math.floor((z.x-4)/55),0,2)];
              const steps=z.drag?Math.round((z.y-v)/12):z.y<58?-1:1;
              return [0,a+steps*place];
            }
            const angle=Math.atan2(u-242,69-v)*180/Math.PI;
            if(!z.drag)return [1,30+Math.round(clamp(angle,-120,120)/6)];
            const last=z.last??Math.atan2(z.x-242,69-z.y)*180/Math.PI;
            z.roll=clamp((z.roll??theta)+((angle-last+540)%360)-180,-120,120);
            z.last=angle;
            return [1,30+Math.round(z.roll/6)];
          }
        };
        break;
      }
      case '06.9.window':{
        const start=300+a*5,finish=360+b*5,m=d*5,lo=start+m,hi=finish-m;
        const x=t=>24+(t-285)*1.205,station=x(start),train=x(finish);
        const cab=(u,y,dir)=>group(u,y,
          line('M-12 3V-9H7V0H14V4H-12Z',gold,1,brown)+rect(-9,-7,6,6,cream,shade)+rect(-1,-7,5,6,cream,shade)+
          dot(-7,5,4,navy,gold)+dot(9,5,4,navy,gold)+line('M-14 -10H8',cream,2)+line(dir>0?'M15 0h7l-4 -4m4 4 -4 4':'M-15 0h-7l4 -4m-4 4 4 4',mint,2));
        const ticket=(u,y,when,tone)=>group(u,y,rect(-22,-12,44,24,tone,brown,3)+
          dot(-22,0,3,navy,navy)+dot(22,0,3,navy,navy)+text(0,5,clock(when),navy,14));
        // The two carriages share a fare distance. The space between their
        // inside edges is the proposed stay, not an indication of correctness.
        art=grid(4,34,312,91)+
          line('M42 39H295M42 120H295',shade,2)+repeat(43,j=>line('M'+x(300+5*j)+' 35v8m0 73v8',j%3?shade:cream))+
          line('M'+station+' 29V55H'+x(lo)+'V80H'+x(hi)+'V104H'+train+'V131',gold,2)+
          rect(Math.min(x(lo),x(hi)),69,Math.abs(x(hi)-x(lo)),21,'#564531',gold)+
          line('M'+x(lo)+' 52V94M'+x(hi)+' 66V107',cream,2)+
          ticket(station,16,start,mint)+ticket(train,143,finish,cream)+
          cab(x(lo),54,1)+cab(x(hi),104,-1)+
          text(233,21,'기차역 도착',mint,14)+text(57,148,'열차 출발',cream,14)+
          (Math.abs(hi-lo)>=44?text((x(lo)+x(hi))/2,85,Math.abs(hi-lo)+'분',cream,14):'');
        trial='편도 '+m+'분 · '+(lo<=hi?clock(lo)+' ~ '+clock(hi)+' · 체류 '+(hi-lo)+'분':'두 마차가 '+(lo-hi)+'분 겹침');
        if(lo<=hi&&hi<600)record=[...hm(lo).slice(1),...hm(hi).slice(1)];
        marks=[flagText(has('wfile'),'짐꾼 · 5시 25분 유스턴. 정상 운행은 35분. 도착은 12시 10분.'),flagText(has('bradshaw'),'유스턴발 · 5시 15분 → 10시 20분, 7시 15분 → 12시 10분, 9시 → 1시 45분.')];
        tool={
          // Matching the interval alone does not establish either train
          // time or the one-way trip in the cabman's statement.
          surface:'train',
          supports:([station,train,cab])=>300+5*station===5*60+25&&360+5*train===7*60+15&&5*cab===35,
          objection:'체류 시간만으로는 부족해요. 짐꾼이 본 시각과 열차표, 마차의 편도 시간을 함께 대조해요.',
          actions:[['도착 −',0,-1],['도착 ＋',0,1,true],['출발 −',1,-1],['출발 ＋',1,1,true],
            ['마차 −',2,-1],['마차 ＋',2,1]],
          secondRow:4,
          demo:'M50 55h58l-7 -6m7 6 -7 6',
          move:(z,u,v)=>{
            const delta=Math.round((u-z.x)/6.025);
            if(z.y<43)return [0,z.drag?a+delta:Math.round((u-x(300))/6.025)];
            if(z.y>116)return [1,z.drag?b+delta:Math.round((u-x(360))/6.025)];
            const dir=z.y<80?1:-1;
            return [2,d+(z.drag?delta*dir:(u<(dir>0?x(lo):x(hi))?-1:1)*dir)];
          }
        };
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
        // A half-day alarm fires only once. The evening and morning
        // candidates use the observed stopped minute and the 30-hour spring.
        const start=[-110,610,1140,1330][a],stop=start+1800;
        const bell=360+720*Math.ceil((start-360)/720);
        const when=t=>['일','월','화'][Math.floor(t/1440)]+' '+clock(t%1440);
        const dates=['토요일 밤','일요일 아침','일요일 저녁 7시','일요일 밤'];
        const wind=group(34,47,
          dot(0,0,28,brown,gold)+repeat(12,j=>group(0,0,line('M0 -27v4',cream),j*30))+
          group(0,0,line('M0 4V-19',gold,4)+dot(0,-16,7,navy,gold)+dot(0,0,4,cream),a*90));
        const day=group(5,100,rect(0,0,134,55,'#dbcbad',brown,5)+
          repeat(3,j=>rect(9+42*j,4,31,4,brown,brown))+
          text(67,30,['입주일','일요일','어제'][e],brown,15)+
          (e?repeat(3,j=>rect(43+j*17,37,13,11,e===1||j===2?brown:'none',brown,1)):
            line('M42 42h50',shade)));
        // The apparent knot and the nails above the pillow are observations.
        // A generic upper point represents an untested ceiling hypothesis.
        const known=f.knocked,hasCase=seen['case']||f.q3;
        const roof=known?251:223;
        const [ex,ey]=[[157,68],[296,65],[195,17],[roof,17]][d];
        const bx=hasCase?251:229,by=126;
        const from=b===0?[184,116]:b===1?[159,66]:[ex,ey];
        const drop=b===2;
        const dx=drop?ex:bx;
        const tt=gesture?.toss??0.55;
        const bottleX=from[0]+(dx-from[0])*tt,bottleY=from[1]+(by-from[1])*tt;
        const path='M'+from[0]+' '+from[1]+'L'+dx+' '+by;
        art=grid(4,4,135,91)+wind+
          text(98,22,'종',mint,14)+text(98,40,seen.desk?when(bell):'?',cream,15)+
          text(98,63,'정지',mint,14)+text(98,82,seen.desk?when(stop):'?',cream,15)+day+
          rect(146,5,170,149,'#253f3e',shade)+
          repeat(4,j=>rect(149+j*41,9,40,15,brown,gold))+
          (known?repeat(4,j=>dot(155+j*41,16,2,cream)+dot(181+j*41,16,2,cream))+
            line('M241 17q-2 -6 5 -5q6 -6 10 0q8 3 2 7q-17 5 -17 -2Z',gold,1,navy):'')+
          rect(151,38,21,65,brown,shade)+rect(284,43,26,41,navy,mint)+line('M297 43v41M284 63h26',mint)+
          (seen.door?line('M153 70h17m-9 -6v12',cream,3):'')+
          (seen.win?line('M289 60l15 8m-15 0 15 -8',cream,2):'')+
          (seen.futon?rect(156,121,74,26,'#c6ba97',brown,4)+rect(208,124,19,20,cream,brown,5):'')+
          (hasCase?rect(bx-17,125,34,19,'#693526',gold)+
            repeat(4,j=>line('M'+(bx-12+j*8)+' 128v13',seen['case']&&j<2?gold:cream,4)):'')+
          line('M'+ex+' '+(ey+14)+'v-13m-5 5 5 -5 5 5',cream,2)+
          line(path,mint,2)+group(bottleX,bottleY,
            line('M-4 -14H4V-8L8 -4V10H-8V-4L-4 -8Z',cream,1.5,'#537678')+
            rect(-6,-2,12,7,cream,'none'),drop?130:0);
        record=[take(0,a),take(1,b),take(2,d),take(3,e)];
        trial=dates[a]+' · '+['직접 넣음','경찰이 옮김','낙하'][b]+' · '+['입구','창','판자',known?'옹이':'천장 틈'][d]+' · 금연 '+['입주일','일요일','어제'][e];
        marks=[flagText(seen.desk,'자명종은 30시간 가며 처음 오는 6시에 울린다. 바늘은 4시 10분에 멎었다.'),
          flagText(f.q1,'월요일 아침 6시 벨이 울렸다.'),flagText(f.q2,'화요일 아침에 시계가 서 있었다.'),
          flagText(f.q3,'경찰은 처음 본 그대로 기록했다.'),flagText(known,'판마다 못이 박혀 있었다. 베개 위에 옹이가 있었다.'),
          flagText(f.q4,'수요일까지 꼬박 사흘이다.')];
        tool={
          surface:'alarm',
          actions:[['태엽',0,1,true],['병',1,1,true],['통로',2,1,true],['금연',3,1,true]],
          demo:'M34 19a28 28 0 0 1 28 28l-6 -7m6 7 6 -7',
          move:(s,u,v)=>{
            if(s.x<143){
              if(s.y>=96)return [3,(e+(s.drag&&u<s.x?2:1))%3];
              if(!s.drag)return [0,(a+1)%4];
              const angle=Math.atan2(v-47,u-34)-Math.atan2(s.y-47,s.x-34);
              return [0,(a+4+Math.round(2*angle/Math.PI))%4];
            }
            if(s.y<103)return [2,v<51?(u<220?2:3):(u<228?0:1)];
            if(!s.drag)return [1,(b+1)%3];
            s.toss=clamp(1-Math.hypot(u-bx,v-by)/125,.08,.96);
            return [1,v<78?2:u<223?0:1];
          }
        };
        break;
      }
      case '09.3.report':{
        const length=25+.5*b,size=length<27.5?0:length<29.5?1:2;
        const measured=f['m.done']||has('pattern'),len=length*5;
        const sole=w=>'M10 43Q4 25 18 21Q37 15 58 22C86 31 '+(w-4)+' 3 '+(w+10)+' 30Q'+(w+26)+' 65 '+(w-14)+' 65C90 65 84 52 55 59Q10 72 10 43Z';
        // Hypothetical outsole, not a drawing taken from an unvisited mark.
        const tread=a===0?repeat(11,j=>line('M'+(20+j*len/12)+' 33l5 8 -5 8',navy,1.6)):
          a===2?repeat(12,j=>dot(21+Math.floor(j/2)*len/6.2,34+15*(j%2),2.7,navy,cream)):line('M53 25V56',navy,2);
        const reference=measured?line(sole(157.5),cream,1.5,'#395956')+text(51,16,'본 31.5 cm',cream,14):'';
        const diagram=['M205 66V39H249','M205 66V39H249L283 16','M301 66V16H283'][d];
        const tracks=(x,flip,tone)=>repeat(3,j=>boot(x+5*(j%2),96+j*24,flip,tone));
        const [which,at]=gesture?.track||[];
        const home=tracks(which==='home'?at:g===2?279:251,false,mint);
        const gate=tracks(which==='gate'?at:g===2?224:247,true,rust);
        art=grid(3,4,182,73)+reference+line(sole(len),mint,1,mint)+tread+
          line('M'+(len+13)+' 27v27',gold,3)+text(111,75,length+' cm',cream,14)+
          grid(189,4,128,73)+line('M205 66V39H249h7v-6h7v-6h7v-6h7v-5h24v50',shade,4)+
          line(diagram,gold,3)+dot(283,16,4)+dot(249,39,4)+dot(d===2?301:205,66,5,mint)+
          text(222,23,'1층',cream,14)+text(294,40,'2층',cream,14)+
          rect(3,82,126,75,'#96b2b6',shade)+repeat(4,j=>boot(24+27*j,116+10*(j%2),false,navy))+
          '<g opacity="'+(gesture?.snow??(e?0:1))+'">'+
          repeat(64,j=>dot(10+(j*47+j*j*3)%113,88+(j*17+j*j*7)%61,1.5+j%3*.5,'#f2f4e9','none'))+
          repeat(4,j=>line('M'+(20+j*27)+' '+(106+10*(j%2))+'l6 3',cream,3))+'</g>'+
          grid(133,82,184,75)+text(171,112,'현관 ↑',mint,14)+text(171,137,'대문 ↓',rust,14)+
          (g===0?gate+home:home+gate);
        record=[take(0,a),take(1,size),take(2,d),take(3,e),take(4,g)];
        trial=record.map(w=>w.replaceAll(' ','\u00a0')).join(' · ');
        marks=[flagText(measured,'본 길이 31.5 cm.'),flagText(seen.snitkin,'덧신 여유 3~4 cm. 구두 27.5~29 cm가 8~10호.'),flagText(f['o.look'],'두 줄은 1.5 m 이상 떨어져 있다.'),flagText(f['in.look'],'젖은 발의 행선지는 현관 기록을 확인하세요.')];
        tool={
          actions:[['밑창',0,1,true],['길이',1,1,true],['동선',2,1,true],['눈',3,1,true],['겹침',4,1,true]],
          demo:'M123 43h43l-7 -6m7 6 -7 6',
          move:(z,u,v)=>{
            if(z.y<80){
              if(z.x>187)return [2,z.drag?(v<30?1:u>272?2:0):(d+1)%3];
              if(z.x<71)return [0,(a+1)%3];
              return [1,z.drag?b+Math.round((u-z.x)/5):(b+1)%13];
            }
            if(z.x<131){
              if(z.drag)z.snow=clamp(1-e+(v-z.y)/36,0,1);
              return [3,z.drag?Number(z.snow<.5):1-e];
            }
            if(z.drag)z.track=[z.x<250?'gate':'home',clamp(u,210,302)];
            return [4,z.drag?(Math.abs(u-250)>29?2:z.x<250?1:0):(g+1)%3];
          }
        };
        break;
      }
      case '10.4.origin':{
        // Only touched surfaces have a rubbing. The reference stone is
        // described at room entry, before any shoreline observation.
        const known=[f.t_barn||f.t_low,f.t_top,f.t_rub,f.t_beach,f.t_peb];
        const sites=['물가','바위 위','탑 기단','해변','바위 발치'];
        const notes=['따개비와 해초','젖은 돌과 마른 자리','소금꽃이 핀 마른 돌','둥글게 닳은 돌','주먹만 한 파편'];
        const stone=(x,y,j)=>{
          const round=j===3,dry=j===2;
          const wet=repeat(3,n=>line('M'+(-17+15*n)+' '+(-6+n%2*8)+'l3 6',mint,2));
          const patch=round?dot(0,0,23,shade,cream):
            line('M-33 12L-27 -12L-6 -24L20 -18L31 3L18 20H-15Z',cream,1.5,dry?'#948268':'#48605d')+
            line('M-27 -12L-7 6L20 -18M-7 6L18 20',navy,2);
          if(j===4)return group(x,y,repeat(4,n=>group(-14+28*(n%2),-12+23*(n>>1),
            line('M-8 4L-2 -7L7 -3L9 5Z',cream,1,shade)+dot(-1,1,1.5,mint))));
          const overlay=j===0?repeat(8,n=>dot(-18+12*(n%4),-8+16*(n>>2),4,cream)+dot(-18+12*(n%4),-8+16*(n>>2),1,navy))+
            line('M-28 3q-13 8 -4 18t-3 9',mint,3):
            dry?repeat(7,n=>line('M'+(-19+6*n)+' '+(-9+n*7%17)+'l4 5m-4 0 4 -5',cream,1.5)):
            round?line('M-20 -8Q0 -3 21 -7',cream,1.5):wet;
          return group(x,y,patch+overlay);
        };
        const u=gesture?.lift??0.52;
        const loadX=b?238+52*u:239,loadY=b?114-70*u:124-94*u;
        const cord=has('rope')?line('M239 23L239 '+loadY,gold,4)+line('M239 23H302',cream):line('M239 23V'+loadY,cream);
        const steps=repeat(5,j=>line('M'+(230+j*14)+' '+(134-j*18)+'h14v-18',cream,2));
        art=grid(4,5,198,91)+line('M104 9V93',shade,2)+
          text(53,24,'등실',cream,15)+stone(54,59,-1)+text(153,24,sites[a],cream,14)+
          (known[a]?stone(153,59,a):text(152,65,'?',cream,24))+
          rect(4,101,198,54,brown,shade)+
          repeat(5,n=>group(24+n*39,128,
            rect(-16,-19,32,38,'#302e26',shade)+
            (known[n]?'<g transform="scale(.39)">'+stone(0,0,n)+'</g>':text(0,5,'?',cream,15))))+
          line('M'+(gesture?.lens??24+a*39)+' 113v-10',gold,3)+
          rect((gesture?.lens??24+a*39)-17,107,34,42,'none',gold,4)+
          rect(209,5,107,150,navy,shade)+
          line('M262 136L269 37H296L307 136Z',shade,2,brown)+
          rect(261,20,42,17,cream,gold)+line('M260 19l22 -11 22 11Z',gold,2,brown)+
          (b?steps:cord)+
          group(loadX,loadY,line('M-16 0L-9 -12L9 -9L16 7H-11Z',cream,1.5,shade)+
            (b?line('M0 8v8m-6 -4h12m-6 4 -5 5m5 -5 5 5',gold,2):line('M-11 6L0 -14L11 6',gold,2)))+
          text(265,151,b?'계단':'인양',cream,14);
        trial=sites[a]+' · '+(b?'메고 올라감':'끌어올림');
        record=[take(0,a),take(1,b)];
        marks=[flagText(known[a],notes[a]),flagText(has('rope'),'굵은 밧줄과 가는 끈이 서로 이어졌다.')];
        tool={
          surface:'stone',
          actions:[['이전 자리',0,-1],['다음 자리',0,1],['운반 방식',1,1,true]],
          demo:'M141 126H82l8 -7m-8 7 8 7',
          move:(s,u,v)=>{
            if(s.x<206){
              s.lens=clamp(s.y>=97?u:24+39*a+u-s.x,24,180);
              return [0,!s.drag&&s.y<97?(a+1)%5:Math.round((s.lens-24)/39)];
            }
            s.lift=clamp((135-v)/108,0,1);
            return [1,s.drag?(u<263?0:1):1-b];
          }
        };
        break;
      }
      case '11.6.shokai':{
        // A slip and a bundle can carry the same serial. Keep both movable,
        // and preserve the historic five-bit ledger, including duplicate counts.
        const known=[seen.hyaku||seen.daicho,seen.juu||seen.daicho,seen.hara,seen.hara,seen.uketori];
        const tags=['지갑','지갑','복대','복대','수령증'],bills=['100×48','10×44','100×45','10×79','5,240'],worth=[4800,440,4500,790,5240];
        const seals=['313','313','증 1','증 1','313'];
        let sum=0;
        art=rect(4,3,312,67,'#1f4040',shade,5)+rect(4,90,312,67,brown,gold,5)+
          line('M8 80H100M220 80H312',gold)+text(160,85,'↓ 합산 쟁반 ↓',cream,14)+
          repeat(5,j=>{
            const on=!!(b&(1<<j)),x=8+j*61;
            if(!known[j])return rect(x,9,57,55,navy,shade)+text(x+28,43,'?',shade,20);
            if(on)sum+=worth[j];
            const y=on?96:9,paper=j===4?'#f7edda':j<2?'#ebd5a9':'#bdd8c7';
            const bundle=j===4?line('M5 3h47M5 52h47',rust):rect(1,2,56,55,brown,cream)+rect(-1,1,56,55,navy,shade);
            return '<g data-slip="'+j+'" data-rest="'+y+'">'+group(x,y,bundle+
              rect(0,0,56,55,paper,brown)+text(28,16,tags[j],brown,14)+
              rect(0,20,56,17,'#fff9e5','none',0)+text(28,33,bills[j],navy,14)+
              text(28,50,seals[j],'#803423',14))+'</g>';
          });
        trial='합산 '+sum.toLocaleString('ko-KR')+'엔';
        if(sum>0)record=digits(sum,5);
        marks=[flagText(seen.uketori,'수령증 번호 · 제313호'),flagText(seen.hyaku||seen.juu||seen.daicho,'지갑의 기록 · 제313호'),flagText(f.matched,'복대의 묶음은 기름종이와 맞았다.')];
        tool={
          bits:known,
          actions:known.map((ok,j)=>[ok?(j===4?'수령증':tags[j]+' '+(j%2?'10':'100')):'미확인',1,1<<j]),
          demo:'M35 41v78l-7 -7m7 7 7 -7',
          move:(z,u,v)=>{
            const j=clamp(Math.floor((z.x-6)/61),0,4),bit=1<<j,on=!!(b&bit);
            if(!known[j]||(on?z.y<88:z.y>72))return [1,b];
            if(z.drag){
              z.slip=j;z.top=clamp((on?96:9)+v-z.y,5,100);
              return [1,z.top>52?b|bit:b&~bit];
            }
            return [1,b^bit];
          }
        };
        break;
      }
      case '12.7.height':{
        const room=a+b/2,z=room+d/2,low=Math.min(0,room,z),high=Math.max(94,a,room,z);
        const y=t=>133-(t-low)*111/(high-low),base=y(0),land=y(a),floor=y(room),port=y(z);
        const unit=v=>(v>0?'+':'')+v;
        const chain=(x,y1,y2,c)=>line('M'+x+' '+y1+'V'+y2,c,2)+
          repeat(Math.floor(Math.abs(y1-y2)/7),j=>dot(x,y1+Math.sign(y2-y1)*(j+.5)*7,1.8,c));
        // Each stage is attached to its parent. The chamber follows the
        // terrace, and the small window travels with the chamber.
        art=grid(4,3,312,135)+
          rect(4,land,201,base-land,'#5a4638',shade,0)+
          repeat(6,j=>line('M7 '+(land+(base-land)*j/6)+'H201','#735a40',1))+
          repeat(2,j=>line('M7 '+(base+3*j)+'q8 -3 16 0t16 0'.repeat(9),mint,1.5))+
          line('M6 '+land+'H151',cream,3)+
          group(69,land,rect(-22,-16,44,15,brown,cream)+rect(-6,-9,12,8,navy,shade)+
            line('M-19 -17v-4m8 4v-4m22 4v-4m8 4v-4',cream,5))+
          chain(56,base,land,gold)+chain(153,land,floor,cream)+chain(251,floor,port,mint)+
          line('M151 '+land+'H161M153 '+floor+'H251',cream,2)+
          group(151,floor,rect(-31,-18,62,17,navy,gold)+line('M-33 0H33',gold,4)+
            repeat(4,j=>line('M'+(-26+6*j)+' -3v-11',shade,2)))+
          line('M203 '+port+'H295',mint,2)+
          group(251,port,rect(-12,-9,24,18,cream,brown)+line('M0 -8V8M-11 0H11',brown,2))+
          text(57,155,'평지 '+a,cream,15)+text(155,155,'방 '+unit(b/2),cream,15)+text(255,155,'창 '+unit(d/2),cream,15);
        trial='강물 기준 '+unit(z)+' m';
        if(Number.isInteger(z)&&z>=0&&z<=99)record=digits(z);
        else trial+=' · 0~99 m 정수로 기록';
        marks=[flagText(has('booklet'),'소책자 · 강에서 평지까지 66 m, 아래로 21.5 m, 위로 5.5 m.')];
        tool={
          surface:'cliff',
          actions:[['평지 −',0,-1],['평지 ＋',0,1],['방 −',1,-1],['방 ＋',1,1],['창 −',2,-1],['창 ＋',2,1]],
          demo:'M151 40v58l-7 -7m7 7 7 -7',
          move:(s,u,v)=>{
            const j=s.x<104?0:s.x<205?1:2;
            const ref=[land,floor,port][j];
            const delta=s.drag?Math.round((s.y-v)/[1.4,1.5,3][j]):v<ref?1:-1;
            return [j,p[j]+delta];
          }
        };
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
        const car=(u,v,c,rot=0)=>group(u,v,
          rect(-8,-14,16,28,c,navy,4)+rect(-6,-9,12,5,navy,cream)+rect(-6,6,12,4,navy,cream)+
          dot(-5,-12,1.4,cream)+dot(5,-12,1.4,cream),rot);
        // Two views of the same junction. The vehicles illustrate waiting
        // versus moving, not an inferred distance or an unobserved speed.
        const frame=(x,j,val)=>group(x,0,
          rect(-75,4,150,100,'#5c5040',shade,4)+
          line('M-73 54H73M0 5V103','#293e40',40)+
          line('M-72 54H-23M22 54H73M0 7V30M0 77V100',cream,1)+
          line('M-20 75H20M-20 33H20M-22 34V74M22 34V74',shade,2)+
          text(-48,24,j?'출발':'정지',cream,14)+text(49,93,val*5+'초',cream,14)+
          car(-10,j?49:88,'#88b6d4')+car(9,19,gold)+
          line(j?'M12 71V35l-5 6m5 -6 5 6':'M-19 72H17',gold,3)+
          dot(44,54,16,navy,cream)+group(44,54,line('M-10 0H10',cream,5),j?90:0)+
          group(-48,75,dot(0,0,23,navy,shade)+
            repeat(16,n=>group(0,0,line('M0 -20v4',n<t/5?mint:shade,2),22.5*(n+a)))+
            group(0,0,line('M0 4V-15',j?gold:mint,3),22.5*val/5)+dot(0,0,3,cream))+
          rect(-74,111,148,45,navy,shade,5)+
          repeat(9,k=>line('M'+(-61+15*k)+' 118v7',k%4?shade:cream,2))+
          group(gesture?.arm===j?gesture.shift:0,133,
            rect(-15,-12,30,24,j?gold:mint,brown,4)+repeat(3,k=>line('M'+(-6+6*k)+' -6v12',brown,2)))+
          text(-49,146,'−',cream,19)+text(49,146,'＋',cream,19));
        art=frame(80,0,a)+frame(240,1,b);
        trial='정지 '+start+'초 → 출발 '+end+'초 · '+t+'초 대기';
        if(a!==b)record=digits(t);
        marks=[flagText(seen.signal,'순경의 수첩 · 한 바퀴 80초. 남북과 동서에 같은 시간을 준다.')];
        tool={
          surface:'signal',
          actions:[['정지 −',0,-1],['정지 ＋',0,1],['출발 −',1,-1],['출발 ＋',1,1]],
          demo:'M81 133h52l-7 -6m7 6 -7 6',
          move:(s,u,v)=>{
            const j=s.x<160?0:1;
            if(!s.drag)return [j,p[j]+(s.x<80+j*160?-1:1)];
            s.arm=j;s.shift=clamp(u-s.x,-58,58);
            return [j,p[j]+Math.round(s.shift/15)];
          }
        };
        break;
      }
      case '15.5.how':{
        // Keep the saved permutation. The upper strip is the actual mud,
        // the lower one is a rubbing predicted by the chosen way of travelling.
        const trail=[1,0,2][b],crumb=seen.crumbp||has('crumbs');
        const path=(j,shift)=>repeat(4,n=>group(22+n*38+shift,0,
          group(0,-8,boot(0,0,false,cream),90)+(j===0?dot(0,7,3,gold)+dot(0,13,3,gold):'')))+
          (j===2?line('M4 -17H157M4 17H157',mint,2):'');
        const food=(i,actual)=>repeat(9,n=>{
          const x=7+n*7,y=-5+n*11%13;
          if(i===1)return dot(x,y,5,'#94724f','#ac8e5e');
          if(i===2)return group(x,y,dot(0,0,4,'#e9c07b',brown)+line('M0 -2v4',brown));
          return group(x,y,line('M-3 2L-1 -4L4 0L1 3Z',brown,1,
            actual||has('crumbs')?(n%2?'#f08676':'#8fc6f4'):'#deaa62'),n*36);
        });
        const slide=gesture?.gate??(a===0?25:0);
        const leaf=repeat(5,j=>rect(6+16*j,34,13,84,'#875b3a',brown,1)+line('M'+(11+16*j)+' 38v72','#ad7447'));
        art=rect(4,6,102,148,'#463629',shade)+
          rect(9,34,92,84,navy,shade)+group(-slide*.2,0,leaf)+
          line('M9 52H82M9 95H82','#c49360',5)+
          rect(87,30,12,92,brown,cream)+
          (a===0?group(73,74,line('M0 0H20q7 0 3 6H19',cream,4)+dot(0,0,4,gold),-67):
           a===1?line('M45 75h22l5 -6m8 16 3 -7h13',cream,5)+line('M69 82l-5 8m15 -21 3 -7',gold,2):
           line('M17 63Q35 -17 89 30l-2 -10m2 10 -10 1',cream,3))+
          text(54,143,['고리','빗장','담 너머'][a],cream,15)+
          rect(111,6,205,98,brown,shade)+line('M116 55H310',shade)+
          text(133,34,'현장',cream,14)+text(133,85,'모형',cream,14)+
          (seen.prints?group(151,30,path(0,0)):text(232,36,'?',cream,18))+
          group(151,79,path(trail,gesture?.trailShift??0))+
          rect(111,108,205,46,'#493c2b',shade)+
          (crumb?group(160,132,food(0,true)):text(192,136,'?',cream,18))+
          line('M234 114v34',shade,2)+text(133,136,'흙',cream,14)+
          group(240,132,food(d,false),gesture?.pour??0);
        record=[take(0,a),take(1,trail),take(2,d)];
        trial=['고리 풀기','빗장 부수기','넘기'][a]+' · '+['짊어짐','걸음','수레'][b]+' · '+['과자','쌀겨 죽','콩'][d];
        marks=[flagText(seen.prints,'발굽과 구두가 나란했고 바퀴 자국은 없었다.'),
          flagText(crumb,'진흙에 붉고 푸른 부스러기가 남았다.'),flagText(seen.trough2,'저녁에 준 죽이 말라붙어 있었다.')];
        tool={
          surface:'mud',
          actions:[['문',0,1,true],['발자국',1,1,true],['먹이',2,1,true]],
          demo:'M164 82h88l-8 -6m8 6 -8 6',
          move:(s,u,v)=>{
            if(s.x<108){
              if(!s.drag)return [0,(a+1)%3];
              s.gate=clamp(s.y-v,0,32);
              return [0,v<28?2:v<s.y-14?0:1];
            }
            const dir=s.drag&&u<s.x?-1:1;
            if(s.y<106){
              s.trailShift=clamp((u-s.x)/5,-9,9);
              return [1,(b+3+dir)%3];
            }
            s.pour=clamp((u-s.x)/5,-9,9);
            return [2,(d+3+dir)%3];
          }
        };
        break;
      }
      case '16.1.when':{
        const t=510-a*b*5,lookup={450:0,465:1,480:2,490:3,495:4,500:5};
        const screen=gesture?.screen??(d?244:152);
        const needle=(angle,len,c,w)=>group(78,77,line('M0 5V-'+len,c,w),angle);
        const cups=repeat(6,j=>{
          const on=j<a,c=on?cream:shade;
          return group(154+(j%3)*54,86+36*Math.floor(j/3),
            line('M29 7q18 -2 4 13h-6',c,2)+line('M0 5H30L26 25H5Z',c,2,on?brown:navy)+
            line('M-2 29h38',c,2)+(on?line('M4 10h22',gold,2):''));
        });
        // The arc measures minutes per drink. The inner clock rewinds from
        // the sighted wall clock only after it has been inspected.
        art=grid(3,3,141,154)+dot(78,77,61,brown,gold)+dot(78,77,52,navy,cream)+
          repeat(12,j=>group(78,77,line('M0 -43v-7',cream,2),j*30))+
          line('M78 20A57 57 0 0 1 '+(78+57*Math.sin(b*Math.PI/6))+' '+(77-57*Math.cos(b*Math.PI/6)),mint,5)+
          (seen.clock?needle(t*.5,26,cream,4)+needle(t*6,39,gold,2):text(78,85,'?',cream,22))+
          group(78,77,dot(0,-57,7,mint,navy),b*30)+
          (seen.clock?dot(78,77,4):'')+text(76,153,'한 잔 '+(5*b)+'분',cream,14)+
          rect(152,8,160,67,d?'#f9cb74':'#162327',gold)+
          (d?line('M194 75L152 84H289L274 75Z','none',0,'#6c5537'):'')+
          repeat(12,j=>rect(155+13*j,10,5,63,brown,shade,0))+
          rect(screen,8,68,67,'#614836',gold)+
          repeat(4,j=>line('M'+(screen+7+17*j)+' 15v53',brown,3))+
          dot(screen+34,41,4,cream)+cups;
        trial=a+'잔 × '+b*5+'분 · '+(seen.clock?clock(t):'시계 미확인')+' · '+(d?'불 켬':'불 끔');
        if(seen.clock&&lookup[t]!==undefined)record=[take(0,lookup[t]),take(1,1-d)];
        else if(seen.clock)trial+=' · 기록표에 없는 시각';
        marks=[flagText(seen.clock,'괘종은 8시 30분.'),flagText(seen.waitress,'한 잔에 십 분.'),flagText(seen.empties,'빈 잔 세 개.')];
        tool={
          actions:[['잔 −',0,-1],['잔 ＋',0,1],['잔당 시간',1,1,true],['불빛',2,1,true]],
          demo:'M105 25Q151 61 124 109l-2 -10m2 10 9 -4',
          move:(z,u,v)=>{
            if(z.x<148){
              const angle=Math.atan2(Math.max(0,u-78),77-v);
              return [1,Math.round(angle*6/Math.PI)];
            }
            if(z.y<81){
              if(z.drag)z.screen=clamp((d?244:152)+u-z.x,152,244);
              return [2,z.drag?Number(z.screen>=198):1-d];
            }
            return [0,1+clamp(Math.floor((u-147)/56),0,2)+(v>=119?3:0)];
          }
        };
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
        const ticket=has('stopwatch'),short=seen.kando,cut=short&&a;
        // The return strand doubles back over the same fork. Offset the two
        // tracks so the repeated leg is visible in both directions.
        const thread=(path,c)=>line(path,navy,6)+line(path,c,3);
        const stops=[[24,90,'화장터'],[89,90,'골짜기'],[181,90,'신사'],[294,90,'뒷문']];
        const forest='M183 90Q242 107 294 90',road='M181 90L144 25L294 90';
        const [strand,sx,sy]=gesture?.pin||[];
        const to=strand===0?'L'+sx+' '+sy+'L181 90':cut?'H181':'L136 25L177 90';
        const from=strand===1?'M181 90L'+sx+' '+sy+'L294 90':b?forest:road;
        art=grid(4,4,312,118);
        if(ticket){
          art+=line('M24 90H89L136 25L181 90M136 25L294 90',shade,4)+line(forest,shade,4)+
            (short?line('M89 90H181',shade,3)+repeat(4,j=>dot(107+j*18,90,6,'#968671',cream)):'')+
            thread('M24 90H89'+to,mint)+thread(from,gold)+
            text(54,81,'10',cream)+text(93,47,'10',cream)+text(183,55,'15',cream)+text(241,51,'24',cream)+
            text(241,86,'18',cream)+(short?text(131,78,'8',cream):'')+
            dot(139,25,6,cream)+text(139,17,'갈림길',cream,14)+
            (strand===0?dot(sx,sy,7,mint):dot(cut?125:111,cut?90:60,6,mint))+
            (strand===1?dot(sx,sy,7,gold):dot(243,b?98:68,6,gold))+
            stops.map(([x,y,t])=>dot(x,y,6,cream)+text(x,115,t,cream,14)).join('');
        }else art+=text(160,69,'구간 기록 미확인');
        art+=text(55,145,'체류 '+d+'분',cream,14)+
          line('M109 140H303',shade,3)+repeat(16,j=>dot(109+j*12.9,140,3,j<=d?gold:shade))+
          dot(109+12.9*d,140,10,navy,gold)+line('M'+(109+12.9*d)+' 133v7l5 2',cream,2);
        if(ticket&&(!a||short)){
          const t=10+(a?8:25)+(b?18:39)+d;
          trial=(a?'샛길':'큰길')+' → '+(b?'숲길':'갈림길')+' · '+t+'분';record=digits(t);
        }else trial='현장에서 구간 기록을 확인하세요.';
        marks=[flagText(ticket,'화장터부터 10분. 큰길은 10분과 15분. 숲길은 18분. 갈림길에서 뒷문까지 24분.'),flagText(short,'디딤돌 메모 · 골짜기에서 신사까지 8분.')];
        tool={
          actions:[['갈 때',0,1,true],['올 때',1,1,true],['체류 −',2,-1],['체류 ＋',2,1]],
          locked:[!ticket||!short,!ticket],
          demo:'M110 139h75l-7 -6m7 6 -7 6',
          move:(z,u,v)=>{
            if(z.y>=122)return [2,Math.round((u-109)/12.9)];
            if(ticket&&z.drag){
              if(z.x<181&&short)z.pin=[0,clamp(u,95,168),clamp(v,24,97)];
              if(z.x>=181)z.pin=[1,clamp(u,146,287),clamp(v,24,99)];
            }
            if(z.x<181)return [0,!ticket||!short?a:z.drag?Number(v>=76):1-a];
            return [1,!ticket?b:z.drag?Number(v>=79):1-b];
          }
        };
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
    const coach=G.Experience?.rehearsal?.(c,k);
    q('.r187-instruction').textContent=coach?.first||instruction;
    const svg=q('svg'),hint=q('.r187-results'),range=q('input'),take=q('[data-ink]'),back=q('[data-unroll]');
    hint.id='trial-reading-'+k;
    hint.setAttribute('aria-atomic','true');
    q('.r187-axes').setAttribute('role','group');
    q('.r187-axes').setAttribute('aria-label',title);
    q('.r187-axes').setAttribute('aria-describedby',hint.id);
    const log=document.createElement('details');
    log.className='r187-observed';
    log.innerHTML='<summary>현장 기록 대조</summary><div></div>';
    root.querySelector('.fw-tip').before(log);
    const {values,axis}=state.trial187||{};
    const defaults=axes.map(z=>z[3]);
    let p=axes.map(([,min,max,v],j)=>Number.isInteger(values?.[j])?clamp(values[j],min,max):v);
    // A resting drawing is not a submitted measurement. Old drafts can be
    // reviewed as-is. Touch preview, cancellation and merely focusing an axis
    // do not count as moving a part.
    const instrument=[
      '01.3.gap','02.6.paper','04.4.peep','08.8.akechi8',
      '05.10.depart','06.9.window','09.3.report','10.4.origin','15.5.how',
      '03.3.lastSample','07.12.cut','13.4.dial','14.15.wait','18.7.route','19.1.wake'
    ].includes(k);
    const carriesRecord=()=>state.hand?.some(Boolean)||state.draft?.some(Boolean);
    const measured=()=>!instrument||carriesRecord()||p.some((x,j)=>x!==defaults[j]);
    let i=Number.isInteger(axis)?clamp(axis,0,axes.length-1):0;
    let touch=null,slide=null,live=true,version=0;
    const edits=[];
    const device=model(k,p,i,c.st,opt).tool;
    const taps=[];
    if(device){
      region.classList.add('r188');
      if(device.surface)region.dataset.surface=device.surface;
      svg.setAttribute('viewBox','0 0 320 160');
      q('.r187-adjust').remove();
      let row=q('.r187-axes');
      for(const [name,axis,increment,wrap] of device.actions){
        const b=document.createElement('button'),index=taps.length;
        if(index===device.secondRow){
          const next=row.cloneNode(false);
          row.after(next);row=next;
        }
        b.type='button';b.textContent=name;
        b.dataset.change=axis+':'+increment;
        const [label,min,max]=axes[axis];
        const step=device.surface==='drive'?Math.abs(increment)+'마일':'5분';
        b.setAttribute('aria-label',device.supports?label+' '+step+(increment<0?' 줄이기':' 늘리기'):label+' · '+name);
        b.onclick=()=>{
          if(!live||touch||slide)return;
          const old=p.slice(),v=device.bits?p[axis]^increment:p[axis]+increment;
          p[axis]=wrap&&v>max?min:clamp(v,min,max);
          i=axis;commit(old);
        };
        taps.push(()=>{
          if(device.bits){
            b.disabled=!device.bits[index];
            b.setAttribute('aria-pressed',String(!b.disabled&&!!(p[axis]&increment)));
          }else b.disabled=!!device.locked?.[index]||(!wrap&&(p[axis]+increment>max||p[axis]+increment<min));
        });
        row.append(b);
      }
    }
    const axisButtons=device?[]:axes.map(([name],j)=>{
      const b=document.createElement('button');b.type='button';b.textContent=name;
      b.onclick=()=>{if(!touch&&!slide&&live){i=j;draw();store()}};
      q('.r187-axes').append(b);return b;
    });
    // The ledger now uses the same pointer and keyboard path as the other devices.
    const valid=m=>m.record?.every(x=>typeof x==='string'&&!!x);
    function draw(){
      const moving=touch?.drag&&!touch.out?touch:null;
      const m=model(k,p,i,c.st,opt,moving);
      svg.innerHTML=pattern+m.art;
      if(moving?.slip!=null){
        const el=svg.querySelector('[data-slip="'+moving.slip+'"]');
        if(el)el.setAttribute('transform','translate(0 '+(moving.top-Number(el.dataset.rest))+')');
      }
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
      take.disabled=!valid(m)||!measured();
      back.disabled=!edits.length;
      if(!m.marks.length)log.hidden=true;
      else{
        log.hidden=false;
        log.children[1].textContent=m.marks.join(' ')+(coach?' '+coach.compare:'');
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
      if(measured()&&valid(m))record(m.record.map((word,j)=>[j,word]));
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
      i=r;
      draw();
    }
    svg.onpointerdown=e=>{
      if(!live||touch||slide||e.button!==0||e.isPrimary===false)return;
      touch={id:e.pointerId,axis:i,start:p.slice(),model:model(k,p,i,c.st,opt)};
      try{svg.setPointerCapture(e.pointerId)}catch{touch=null;return}
      move(e);
    };
    svg.onpointermove=move;
    svg.onpointerup=e=>{
      if(!live||!touch||touch.id!==e.pointerId)return;
      move(e);
      if(touch.out){svg.onpointercancel(e);return}
      const old=touch.start;touch=null;commit(old);
    };
    function cancelPreview(){
      if(!live||(!touch&&!slide))return;
      if(touch){p=touch.start;i=touch.axis;touch=null}
      if(slide){p=slide.start;slide=null}
      draw();
    }
    svg.onlostpointercapture=svg.onpointercancel=e=>{
      if(touch?.id===e.pointerId)cancelPreview();
    };
    if(!device)range.onpointerdown=e=>{
      if(!live||touch||slide||e.isPrimary===false){e.preventDefault();return}
      slide={start:p.slice(),id:e.pointerId};
    };
    if(!device)range.oninput=()=>{
      if(!live||touch)return;
      const old=p.slice();
      p[i]=+range.value;
      if(slide)draw();else commit(old);
    };
    if(!device)range.onpointerup=e=>{
      if(!live||!slide||slide.id!==e.pointerId)return;
      const old=slide.start;slide=null;commit(old);
    };
    if(!device)range.onlostpointercapture=range.onpointercancel=e=>{
      if(slide?.id===e.pointerId)cancelPreview();
    };
    // The browser can resize or suspend the page before dispatching
    // pointercancel. Never persist the last preview on a later pointerup.
    const guards=[];
    function listen(target,type,fn){
      if(!target?.addEventListener)return;
      target.addEventListener(type,fn,true);
      guards.push(()=>target.removeEventListener(type,fn,true));
    }
    for(const type of ['orientationchange','pagehide','resize'])listen(window,type,cancelPreview);
    listen(window,'blur',e=>{if(e.target===window)cancelPreview()});
    listen(region.ownerDocument,'visibilitychange',cancelPreview);
    listen(window,'pointerdown',e=>{if(e.isPrimary===false)cancelPreview()});
    listen(window,'keydown',e=>{
      if(e.key==='Escape'&&(touch||slide)){
        e.preventDefault();e.stopImmediatePropagation();cancelPreview();
      }
    });
    return {
      // Only deliberate transcription captures a setup, never a drag
      // preview. Older records carry their digits without a setup.
      setup:()=>device?.supports?p.slice():null,
      objection:device?.objection,
      supports:values=>!device?.supports||values==null||
        Array.isArray(values)&&values.length===axes.length&&values.every(Number.isInteger)&&device.supports(values),
      sync(){if(!version)draw()},
      dispose(){live=false;touch=slide=null;guards.splice(0).forEach(off=>off())},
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
  // Reuse the physical drawing and scale on the full-size reconstruction
  // sheets. No second instrument or transcription button is mounted.
  function study(k,axes,st){
    if(k!=='03.3.lastSample'&&k!=='13.4.dial')return;
    const frame=model(k,axes,0,st,()=>[]);
    return {art:pattern+frame.art,text:frame.trial,notes:frame.marks};
  }
  return {modeOf,info,mount,lesson,study};
})();
