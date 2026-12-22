// Hands-on studies. Models consume observation flags and player drawings only.
// No solution, classifier, correct-slot counter, or hidden prop text enters this file.
window.G=window.G||{};
G.Instruments186=(()=>{
  const table={
    '01.1.route':['정원 · 보폭 대조','약도에 두 곳 이상을 잇고 눈금을 밀어 한 걸음씩 되짚으세요.','되짚은 곳부터 갈래를 바꿀 수 있어요.'],
    '02.4.glue':['편지 압착판','띠를 바꾸고 붙일 자리를 짚거나 끌어 보세요.','찢긴 선과 남은 활자를 맞춘 다음 한 띠씩 붙이세요.'],
    '03.5.lamp121':['안전등 받침대','등을 기울여 기름과 유리의 흔적을 살펴보세요.','명부를 넘겨 등 주인을 적고 나머지 두 칸을 채우세요.'],
    '04.3.up':['천장 단면','벽장을 따라 탐침을 옮겨 본 곳의 틈을 재 보세요.','들어갈 곳을 적고 소리와 판자에 대한 가설을 이어 보세요.'],
    '05.0.wire':['철도 시간자','가로로 밀어 출발과 도착, 밤을 넘기는지 비교하세요.','열차를 고른 뒤 ‘시각 찍기’를 누르면 기록돼요.'],
    '06.3.shut':['빗장 단면','판자를 누를 높이를 옮기고 걸쇠와 열쇠를 바꿔 보세요.','모형의 휘는 모양과 현장 기록을 대조한 뒤 두 칸을 옮기세요.'],
    '07.11.third':['축도 · 방위와 거리','나침반 위에 그림자 끝을 짚고 두 눈금을 맞추세요.','각도와 거리는 따로 미세 조정한 뒤 함께 옮길 수 있어요.'],
    '08.3.knot3':['옹이 투시경','끈을 옆으로 움직여 구멍과 아래층이 겹치는 자리를 보세요.','어긋난 거리를 기록하고 머리맡을 복원하세요.'],
    '09.0.plan':['맞은편 방','복도 위에서 자를 움직여 같은 줄의 문을 마주 보세요.','두 문패를 맞바꾸거나 약도에서 따로 바꿔 보세요.'],
    '10.6.tsurube':['두레박 실험','레버를 정하고 재생하거나 눈금을 밀어 시간을 되감으세요.','앞뒤 순간을 짚어 빛과 울림의 순서를 대조하세요.'],
    '11.4.drawer':['글자 맞춤 · 탁본','바퀴를 굴린 뒤 종이 위를 밀어 글자를 떠 보세요.','탁본을 남기고 바퀴를 다시 돌려 두 가설을 대조하세요.'],
    '12.1.panel':['연결문 · 반향','판자를 짚어 두드림과 옆빛을 번갈아 살피세요.','두 관찰을 비교한 다음 누를 판자를 정하세요.'],
    '13.9.holbein':['활자 치환자','낱말을 넘겨 머리글자를 읽고 암호 행을 밀어 보세요.','눈금에 놓인 평문을 한 글자씩 찍으세요.'],
    '14.6.shadow':['작업등 · 그림자 실험','사람을 끌거나 바닥을 짚어 자리를 옮기세요.','불을 껐다 켜며 벽에 진 그림자를 본 뒤 서 있던 자리를 적으세요.'],
    '15.7.train':['철도 · 운행 복원','눈금을 밀어 커브 통과 시각과 선로를 비교하세요.','열차가 커브 앞을 지나는 순간에 기록하세요.'],
    '16.3.shoji':['장지문 단면','격자를 옆으로 밀고 문지방에 남을 자국을 시험하세요.','살만 움직인 경우와 문 전체를 민 경우를 비교하세요.'],
    '17.5.route':['거스름돈 접시','동전을 골라 접시로 밀고 값을 빼 보세요.','남는 돈을 대조한 뒤 건넨 동전을 적으세요.'],
    '18.10.cup':['찻잔 대조','테두리를 돌려 살펴본 뒤 두 잔의 자리를 바꿔 보세요.','살핀 잔과 그 잔을 놓은 자리를 적으세요.'],
    '19.5.genko':['원고 · 이음매','원고를 쌓은 뒤 책등을 따라 이음새를 짚으세요.','끝 줄과 다음 첫 줄을 비교하고 두 권의 위치를 바꿔 보세요.']
  };
  const info=k=>table[k];
  const key=(c,l)=>c.themeId.slice(0,2)+'.'+c.n+'.'+l.id;
  const modeOf=(c,l)=>info(key(c,l))&&({'14.6.shadow':'shadow','15.7.train':'rail'})[key(c,l)];
  const gold='#e9c17b',ink='#291f18',paper='#faebc5',teal='#86c6b5',dark='#101f21',metal='url(#i186brass)';
  const clamp=(x,max,min=0)=>Math.max(min,Math.min(max,x)),mod=(x,n)=>(x%n+n)%n;
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const box=(x,y,w,h,fill=dark,edge=gold,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${edge}"/>`;
  const path=(d,s=gold,w=1,f='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const dot=(x,y,r,f=gold,s=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}"/>`;
  const text=(x,y,t,size=15,f=paper)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${size}" text-anchor="middle">${G.UI.esc(String(t))}</text>`;
  const at=(x,y,art,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${art}</g>`;
  const cursor=x=>path(`M${x-5} 101h10l-5 7Z`,ink,1,metal);
  const rail=(v,n)=>path('M18 101H302','#97866a',1)+seq(n+1,i=>path(`M${18+284*i/n} 101v${i%5?4:8}`,paper))+cursor(18+284*v/n);
  const scale=(x,n)=>clamp(Math.round((x-18)*n/284),n);
  const mark=(a,i=0)=>Array.from(a,(v,j)=>[i+j,v]);
  const defs=`<defs><linearGradient id="i186brass" x2="0" y2="1"><stop stop-color="#fff1b7"/><stop offset=".6" stop-color="#c88f49"/><stop offset="1" stop-color="#664023"/></linearGradient>
    <radialGradient id="i186glow"><stop stop-color="#fffec7"/><stop offset=".26" stop-color="#eac374" stop-opacity=".58"/><stop offset="1" stop-color="#dca050" stop-opacity="0"/></radialGradient>
    <pattern id="i186grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#b8d4c8" opacity=".14"/></pattern></defs>`;

  // Axis values, not evidence, are persisted. A cancelled gesture discards the
  // entire preview, even if a second finger touches another control.
  function mount(root,k,c,state,opt,record){
    const guest=G.Studies186?.info(k);
    if((!info(k)&&!guest)||k==='10.6.tsurube')return;
    const [name,help]=guest||info(k),st=c.st||{},seen=st.seen||{},f=st.flags||{},has=id=>st.inv?.includes(id);
    const region=document.createElement('section');
    region.className='i186';region.setAttribute('aria-label',name);
    region.innerHTML=`<div class="i186-help"></div><svg viewBox="0 0 320 112" role="img"><g/></svg><div class="i186-note" aria-live="polite"></div><div class="i186-controls"></div>`;
    // Route and drawer experiments need at least one move. Keep the input
    // above the comparison strip so a new mark never pushes it off screen.
    if(k==='01.1.route'||k==='11.4.drawer')root.querySelector('.fw-field').after(region);
    else root.querySelector('.fw-tip').before(region);
    region.querySelector('.i186-help').textContent=help;
    const svg=region.querySelector('svg'),layer=svg.querySelector('g'),note=region.querySelector('.i186-note'),controls=region.querySelector('.i186-controls');
    const init={'07':[0,200],'14':[15,1],'15':[8],'17':[0,0]};
    const id=guest?'study':k.slice(0,2);
    const prior=guest&&k.startsWith('15.')&&c.n>7?G.Save.theme?.(c.themeId)?.states?.[7]?.seen||{}:{};
    let p=Array.from({length:5},(_,i)=>{
      const a=state.model186?.[i];
      return Number.isInteger(a)&&a>=0&&a<=1000?a:(init[id]?.[i]||0);
    });
    let draft=[],drag=null,alive=true;
    const step=(i,n,d=1)=>()=>{p[i]=mod(p[i]+d,n)};
    function view(){
      const [a,b,d]=p,v=draft;
      let art='',status='',buttons=[],stamp='',changes=[],touch=null;
      if(guest){
        return G.Studies186.view({k,p,opt,seen,f,prior,inv:st.inv,has,box,path,dot,text,at,seq,rail,scale,mod,clamp,
          gold,ink,paper,teal,dark,metal,record});
      }
      switch(id){
        case '14': {
          // Arc around the overhead light. Trace each side of the silhouette
          // up to its first intersection with the west, south or east wall.
          const angle=clamp(a,180)*Math.PI/180,lit=!!b;
          const hit=t=>{
            const x=-Math.cos(t),y=Math.sin(t),s=Math.min(145/Math.abs(x),y>0?74/y:Infinity);
            return [160+x*s,21+y*s];
          };
          const x=160-91*Math.cos(angle),y=21+47*Math.sin(angle);
          const t=Math.atan2(y-21,x-160),r=Math.atan2(6,Math.hypot(x-160,y-21));
          const ray=hit(Math.PI-t),left=hit(Math.PI-t-r),right=hit(Math.PI-t+r);
          const pos=a<=30?'소파':a>=150?'중문 앞':a>=70&&a<=110?'군상과 들창 사이':null;
          const wall=Math.abs(ray[0]-160)>144?ray[0]<160?'서쪽 벽':'동쪽 벽':'남쪽 벽';
          art=box(15,5,290,90,'#342f2c','#cdb18a',0)+seq(10,i=>path('M'+(20+i*30)+' 6v88','#cbaa752e'))+
            path('M95 96H225',teal,5)+seq(16,i=>path(`M${99+i*8} 92v6`,'#265452',2))+
            box(23,11,36,28,'#643938','#bf8965',6)+box(25,13,15,24,'#8d584b','#ac7356')+box(41,13,15,24,'#8d584b','#ac7356')+
            box(267,9,30,31,'#60402d',gold,1)+path('M282 10v29M270 12h9v24h-9zM285 12h9v24h-9z',gold)+
            seq(3,i=>at(145+i*15,40+i%2*3,box(-7,-3,14,8,'#a79884','#d8c4a7')+dot(0,-2,5,'#decdb3','#9d8a76'),i*35-35))+
            (lit?dot(160,21,105,'url(#i186glow)','none')+path(`M160 21L${left}L${right}Z`,'none',0,'#ffe8a82a')+
              path(`M${x} ${y}L${left}L${right}Z`,'none',0,'#060b10ba')+path(`M${left}L${right}`,'#090f15',7):box(15,5,290,90,'#040a12ac','none'))+
            dot(160,21,7,lit?'#fff3a6':'#66513e',gold)+text(42,59,'소파',14)+text(280,59,'중문',14)+text(160,110,'남쪽 커튼',13)+
            at(x,y,box(-12,-5,24,12,'#b77e46',ink,5)+path('M-10 4v5M10 4v5',gold,3)+dot(0,-1,8,'#271f1c',gold)+dot(0,-1,5,'#3c2b25','#ba8c5e')+path('M-5 1H5',gold,2),90-a);
          touch=x=>{p[0]=Math.round(Math.acos(clamp((160-x)/91,1,-1))*180/Math.PI)};
          status=!lit?'등이 꺼졌다.':pos||'가구나 커튼 가까이 옮겨 보세요.';
          region.dataset.wall=lit?wall:'';
          G.Resonance?.project(c,region,lit,ray[0],wall==='남쪽 벽');
          buttons=[['왼쪽',()=>{p[0]=clamp(a-15,180)}],[lit?'불 끄기':'불 켜기',step(1,2)],['오른쪽',()=>{p[0]=clamp(a+15,180)}]];
          // The unhandled drawing starts at 15°, inside the sofa zone.
          // Changing the light alone is not a measured position.
          if(pos&&lit&&(a!==init[id][0]||draft[0]))changes=[[0,pos]];stamp='자리 기록';
          break;
        }
        case '15': {
          const t=clamp(a,36),time=n=>(n>=20?'05:':'04:')+String((n+40)%60).padStart(2,'0');
          const trains=[['야간 여객',2,1,'#d3997e'],['하행 화물',25,-1,teal],['444호 화물',32,1,'#99bfeb']];
          const current=trains.find(([,m])=>Math.abs(m-t)<=1);
          art=path('M8 42H312M8 72H312','#8f765c',11)+seq(25,i=>path('M'+(16+i*12)+' 34v16m0 14v16',ink,3))+
            path('M8 38H312M8 46H312M8 68H312M8 76H312','#d6c5ac',1.5)+path('M160 22V85',paper)+text(73,18,'상행 →')+text(160,18,'커브')+text(247,18,'← 하행')+
            (seen.diagram?trains.map(([label,m,dir,color])=>{
              const x=160+(t-m)*dir*17,y=dir>0?41:71;
              return at(x,y,box(-42,-11,84,22,color,ink)+dot(-24,12,3)+dot(24,12,3)+(x>=33&&x<=287?text(0,5,label,14,ink):''));
            }).join(''):'')+text(39,96,'04:40',14)+text(280,96,'05:16',14)+rail(t,36);
          status=time(t)+' · '+(!seen.diagram?'현장에서 운행 도표를 살펴보세요.':current?current[0]+' · '+time(current[1])+' 통과':'커브가 비었다.');
          touch=x=>{p[0]=scale(x,36)};
          buttons=[['−1분',()=>{p[0]=clamp(t-1,36)}],['+1분',()=>{p[0]=clamp(t+1,36)}]];
          if(seen.diagram&&current)changes=[[0,current[0]]];
          stamp='열차 기록';break;
        }
        case '01': {
          const places=opt(0),points=[[80,89],[16,66],[49,77],[81,59],[43,48],[74,24],[39,26],[16,90],[12,10]];
          const stops=v.filter(Boolean),n=stops.length-1,pos=clamp(a,n*8),i=Math.max(0,Math.ceil(pos/8));
          const point=j=>points[places.indexOf(stops[j])].map((q,i)=>i?6+q*.86:13+q*2.9);
          art=path('M147 18H300V57H147Z','#bd9a64',1,'#6f523e')+
            path('M0 90Q80 66 152 71L231 59','#ad927055',10)+path('M8 34Q51 29 110 21','#447269',8)+
            points.map(([x,y])=>dot(13+x*2.9,6+y*.86,2,'#9eaa97')).join('');
          if(stops.length){
            art+=path('M'+stops.map((_,j)=>point(j).join(' ')).join('L'),teal,1.5)+
              stops.map((_,j)=>dot(...point(j),7,j===i?gold:dark,gold)+text(point(j)[0],point(j)[1]+4,j+1,12,j===i?ink:paper)).join('');
            if(n>0)art+=seq(pos,j=>{
              const k=Math.floor(j/8),[x,y]=point(k),[u,w]=point(k+1),q=(1+j%8)/8;
              return at(x+(u-x)*q,y+(w-y)*q+(j%2?2:-2),path('M-2 -1h4v4h-4Zm0 6h4v2h-4Z',ink,.5,paper),Math.atan2(w-y,u-x)*180/Math.PI+90);
            })+rail(pos,n*8);
          }
          status=n<1?'약도에서 두 지점을 이어 보세요.':stops[Math.max(0,i-1)]+' → '+stops[i||1];
          touch=x=>{p[0]=scale(x,Math.max(0,n*8))};
          buttons=[['이전 지점',()=>{p[0]=Math.max(0,(i-1)*8)}],['다음 지점',()=>{p[0]=clamp((i+1)*8,Math.max(0,n*8))}]];
          break;
        }
        case '02': {
          const i=a%4,j=b%8,owned=has('strips_flat');
          const strips=[['Mr. Hora','Dear'],['…use,','…1876.'],['charming','      He'],['is, tend','hie Clav']];
          const paperAt=(x,y,m)=>{
            const zig=(dir,side)=>seq(7,q=>'l'+((q%2?1:-1)*side*2)+' '+(dir*5));
            const edge='M0 0H72'+(m===1?'v35':zig(1,1))+'H0'+(m===0||m===2?'v-35':zig(-1,-1))+'Z';
            return at(x,y,path(edge,'#bd9c67',1,paper)+text(36,14,owned?strips[m][0]:'ABCD'[m],13,ink)+
              (owned?text(m===2?59:36,30,strips[m][1].trim(),13,ink):''));
          };
          art=seq(8,u=>{
            const x=10+76*(u%4),y=13+49*Math.floor(u/4),m=u===j?i:v.indexOf(opt(0)[u]);
            return box(x-1,y-1,74,37,'#234443','#638075',1)+(m>=0&&(m!==i||u===j)?paperAt(x,y,m):'')+
              (u===j?box(x-3,y-3,78,41,'none',teal):'');
          });
          touch=(x,y)=>{p[1]=clamp(Math.floor((x-8)/76),3)+(y<55?0:4)};
          status='띠 '+'ABCD'[i]+' · '+opt(0)[j]+(v.includes(opt(0)[j])&&v[i]!==opt(0)[j]?' · 자리 교환':'');
          buttons=[['이전 띠',step(0,4,-1)],['다음 띠',step(0,4)]];
          stamp='한 띠 붙이기';changes=[[i,opt(0)[j]]];break;
        }
        case '03': {
          const angle=clamp(a,90),name=['쓰네키치','미네키치','오시나','요시','간타'][b%5];
          const found=seen.lamp||has('lamp121'),oil=f['lamp.shook']||has('lamp121');
          art=at(79,53,`<defs><clipPath id="i186tank">${box(-23,19,46,21)}</clipPath></defs>`+
            path('M-9 -35Q0 -65 9 -35M-22 -24V22M22 -24V22',gold,3)+box(-23,-35,46,12,metal)+
            box(-18,-23,36,42,'#70867a55')+box(-26,18,52,23,'#433427')+
            (oil?`<g clip-path="url(#i186tank)">${at(0,29,box(-40,-3,80,40,'#c28a39',paper),-angle)}</g>`+
              path('M0 18V7',ink,4)+path('M12 -20q8 24 2 35','#1d1919',6):'')+
            box(-27,16,54,4,metal)+box(-27,39,54,4,metal),angle)+
            text(221,28,found?'하–121':'번호판 미확인',16)+box(145,41,155,41,'#f0dcb1',gold)+
            text(222,67,(seen.kogashira?'하–'+(120+b%5)+'  ':'')+name,16,ink)+rail(angle/5,18);
          touch=x=>{p[0]=scale(x,90)};
          status=angle+'° · '+(oil?'기름은 중력 방향으로 쏠린다.':'기름통은 아직 확인하지 못했다.');
          buttons=[['바로 세우기',()=>{p[0]=0}],['명부 넘기기',step(1,5)]];
          stamp='주인 기록';changes=[[0,name]];break;
        }
        case '04': {
          const i=a%3,pos=['벽장 천장','옷장 위 틈','툇마루 처마'][i],x=55+i*105;
          art=seq(3,j=>at(j*105+6,0,
            box(5,37,89,48,'#57402d','#c99961',0)+path('M49 37v48M6 61h87',gold)+
            path('M0 27h99M0 32h99',gold,2)+text(50,104,['벽장','옷장','툇마루'][j],14)))+
            (f['oshi.hatch']&&i===0?path('M19 29H90','#162e2e',9)+path('M19 29L86 6',gold,4):'')+
            (seen.gapboard&&i===1?path('M124 29H191','#162e2e',8)+path('M124 29Q162 16 191 29',gold,3):'')+
            path(`M${x} 77V${i===0&&f['oshi.hatch']?15:35}`,teal,4)+dot(x,77,9,metal);
          touch=x=>{p[0]=clamp(Math.floor(x/107),2)};
          status=pos+' · '+([f['oshi.hatch']&&'판자가 들린다.',seen.gapboard&&'손가락 너비의 틈.',null][i]||'탐침을 댄 자리');
          buttons=[['왼쪽',step(0,3,-1)],['오른쪽',step(0,3)]];
          changes=[[2,pos]];stamp='경로 기록';break;
        }
        case '05': {
          const rows=[['14:40','19:55','급행'],['17:30','23:58','환승 S'],['19:50','06:40','환승 M'],['21:15','09:40','침대차 ‡'],['00:00','07:00','완행'],['05:30','11:20','우편']];
          const [start,end,label]=rows[a%6],open=f['brad.open'];
          const dial=(x,str)=>at(x,47,dot(0,0,34,paper,'#ab8347')+seq(12,i=>at(0,0,path('M0 -29v4',ink,2),i*30))+
            (open?at(0,0,path('M0 0V-15',ink,3),30*(+str.slice(0,2))+str.slice(3)/2)+at(0,0,path('M0 0V-24','#7c3525',2),6*str.slice(3))+dot(0,0,3,ink):'')+text(0,49,open?str:'—'));
          art=dial(55,start)+dial(264,end)+path('M102 46H217l-8 -5m8 5l-8 5',gold,2)+
            text(160,28,open?label:'시간표')+text(160,76,open&&start>end?'이튿날':'',14)+rail(a%6,5);
          status=open?start+' 출발 → '+end+' 도착':'현장에서 시간표를 펼쳐 보세요.';
          touch=x=>{p[0]=scale(x,5)};
          buttons=[['이전 열차',step(0,6,-1)],['다음 열차',step(0,6)]];
          stamp='시각 찍기';if(open)changes=mark(end.replace(':',''));break;
        }
        case '06': {
          const y=clamp(a,80)+16,bolt=!!(b%2),lock=d%3,delta=bolt?Math.max(0,(y-22)/6):Math.abs(y-55)*.36;
          const keyName=['밖에서 잠김','안 잠김','안쪽 열쇠로'][lock];
          const flex=lock===1&&!bolt?22:lock===1?Math.max(0,(y-22)/4):delta*.45;
          art=box(18,5,107,101,'#3e3027')+box(29,15,73,36,'#60462e')+box(29,60,73,36,'#60462e')+
            box(95,bolt?0:10,9,25,metal)+dot(103,55,6,metal)+path('M182 8V104','#9b9381',2)+
            path(`M185 8Q${185+flex*2} ${y} ${185+(lock===1?flex:0)} 104`,gold,5)+
            (lock===1?dot(192,55,4,ink):at(192,55,path('M0 0h19M3 0v5M7 0v4',gold,2)+dot(24,0,5,'none',gold),lock===2?0:180))+
            path(`M139 ${y}h26l-8 -5m8 5l-8 5`,teal,3)+text(259,42,keyName,14)+text(259,74,bolt?'빗장 걸림':'빗장 풀림',14);
          status=(y<55?'위':'아래')+' 판자 · '+(y<55&&f['h.up']?'현장에서는 움직이지 않았다.':y>=55&&f['h.low']?'현장에서는 안쪽으로 휘었다.':'가설에 따라 밀어 보는 중');
          touch=(_,y)=>{p[0]=clamp(Math.round(y-16),80)};
          buttons=[['열쇠 돌리기',step(2,3)],['빗장 밀기',step(1,2)]];
          stamp='두 칸 기록';changes=[[0,keyName],[1,bolt?'걸림':'안 걸림']];break;
        }
        case '07': {
          const angle=a%360,len=b%1000,axis=d%2;
          const ray=(deg,r,col,w)=>at(72,56,path('M0 0V-'+r,col,w)+dot(0,-r,3,col),deg);
          art=dot(72,56,49,'#102726',gold)+seq(36,i=>at(72,56,path('M0 -48v'+(i%3?4:8),gold),i*10))+
            text(72,31,'北',12)+(seen.stone?ray(99,25.57,teal,1):'')+ray(angle,Math.min(45,len/10),gold,3)+
            dot(72,56,3,metal)+text(215,25,'방위   '+angle+'°',18,axis?paper:gold)+text(215,58,'거리   '+(len/10).toFixed(1)+' m',18,axis?gold:paper)+
            text(217,92,seen.stone?'돌   99°  ·  25.57 m':'눈금 조정',14,teal);
          status=axis?'거리 · 한 눈금은 0.1 m':'방위 · 한 눈금은 1°';
          touch=(x,y)=>{
            if(x>135){p[2]=y>40?1:0;return}
            p[0]=mod(Math.round(Math.atan2(x-72,56-y)*180/Math.PI),360);
            p[1]=clamp(Math.round(Math.hypot(x-72,y-56)*10),999);
          };
          buttons=[[axis?'방위로':'거리로',step(2,2)],['−',step(axis,axis?1000:360,-1)],['＋',step(axis,axis?1000:360)]];
          if(a!==init[id][0]||b!==init[id][1]||draft.some(Boolean))
            changes=mark([angle,len].map(z=>String(z).padStart(3,'0')).join(''));
          stamp='축도 기록';break;
        }
        case '08': {
          const j=a%21,x=60+10*j,offset=Math.abs(j-10);
          art=path('M12 21H135L148 43H12ZM308 21H185L172 43H308Z',gold,1,'#875934')+
            seq(4,i=>path('M16 '+(26+4*i)+'h116m56 0h116','#42321e'))+
            (f.saw?box(96,76,116,24,paper)+dot(160,85,22,'#cc976e')+path('M150 75h4m12 0h4',ink,2)+
              (f.aimed?dot(160,88,4,'#5b3124'):'')+box(216,65,31,26,'#742f29',gold)+seq(5,i=>box(219+5*i,69,4,17,paper,ink,0))+
              dot(266,79,13,metal)+dot(259,65,5,metal)+dot(273,65,5,metal)+path('M266 62v5',ink,3)+
              dot(298,79,12,'#af7130')+path('M298 71l4 15l-11 -10h14l-11 10Z',gold):'')+
            path(`M${x} 2V76`,teal,2)+dot(x,78,4,teal)+rail(j,20);
          status=(f.aimed?'끈의 위치':'가상 눈금')+' · '+(offset===10?'한 자':offset+'치')+(offset>1&&offset<10?' · 보기의 간격을 맞추세요.':'');
          touch=x=>{p[0]=clamp(Math.round((x-60)/10),20)};
          buttons=[['한 칸 왼쪽',step(0,21,-1)],['한 칸 오른쪽',step(0,21)]];
          stamp='간격 기록';if([0,1,10].includes(offset))changes=[[3,offset===0?'한 점':offset===1?'한 치 비낌':'한 자 비낌']];
          break;
        }
        case '09': {
          const row=a%3,y=90-row*34;
          art=seq(6,i=>{
            const x=i<3?7:202,y=90-i%3*34;
            return box(x,y-14,111,28,'#543e2c','#b2986c')+text(x+56,y+5,v[i]||'—',15)+
              path('M'+(i<3?118:202)+' '+(y-8)+'v16',gold,4);
          })+text(160,27,'뒤',13)+text(160,61,'가운데',13)+text(160,95,'앞',13)+
            box(4,y-16,312,32,'#8dd3ce20',teal)+path('M120 '+y+'h13m54 0h13',teal,2);
          status=['앞쪽','가운데','뒤쪽'][row]+' · '+([f['k.w4']&&'서쪽에서 종이 소리',f['n.talk']&&'간호사가 말한 드레싱룸을 대조해 보자.',f['w.voice']&&'서쪽에서 노부인의 목소리'][row]||'서쪽과 동쪽의 문을 대조한다.');
          touch=(_,y)=>{p[0]=clamp(Math.round((90-y)/34),2)};
          buttons=[['옆줄 비교',step(0,3)]];
          stamp='문패 맞바꾸기';if(v[row]&&v[row+3])changes=[[row,v[row+3]],[row+3,v[row]]];break;
        }
        case '11': {
          const x=clamp(a,300);
          const imprint=i=>p[i+1]?opt(i)[p[i+1]-1]||'':'';
          art=box(9,9,302,93,paper,'#836441')+seq(3,i=>{
            const x=65+i*94;
            return box(x-37,17,74,75,'none','#a08f70')+text(x,69,imprint(i)||'·',39,'#4b4542');
          })+seq(23,i=>path('M14 '+(12+i*4)+'h292','#a37c5d28'))+path('M'+(9+x)+' 10v90','#43321a',2)+
            at(x+8,55,box(-5,-38,10,70,metal,ink)+path('M-5 31L0 42L5 31Z',ink,1,ink),10);
          touch=x=>{
            p[0]=clamp(Math.round(x-9),300);
            for(let i=0;i<3;i++)if(p[0]>=60+i*94)p[i+1]=opt(i).indexOf(v[i])+1;
          };
          status='바퀴 · '+v.map(z=>z||'—').join('  ')+'　탁본 · '+[0,1,2].map(i=>imprint(i)||'—').join('  ');
          buttons=[['종이 교체',()=>{p.fill(0)}],['전부 뜨기',()=>touch(310)]];
          for(let i=0;i<3;i++)if(imprint(i))changes.push([i,imprint(i)]);
          stamp='탁본 복원';break;
        }
        case '12': {
          const i=a%6,sun=!!(b%2),data=sun?f.sun&&seen.cdoor:f.tap,light=sun?[4,3].includes(i):[4,1].includes(i);
          art=seq(6,j=>at(12+74*(j%2),4+35*Math.floor(j/2),box(0,0,68,31,'#70482e','#a47745')+box(5,5,58,21,'#573b2a','#ab8051',0)+
            path('M9 22q16 -8 30 -2t20 -2M7 12l46 1','#9c7244')+(j===i?dot(34,16,6,teal,ink):'')))+
            (sun?box(179,12,127,61,'#805c40')+box(190,24,106,39,'#614629',gold,0)+
              path('M178 13L300 44V62H178Z','#ebc988',1,'#ffe5aa60')+(data&&light?path('M190 62V24H297','#220f08',4):''):
              path('M176 47h130','#648e80')+(data?path('M178 47'+seq(120,j=>'L'+(179+j)+' '+(47+Math.sin(j*(light?.81:.35))*Math.exp(-j/(light?60:24))*29)),gold,2):''))+
            text(240,93,sun?'옆빛':'두드림');
          status=opt(0)[i]+' · '+(!data?'현장 기록이 없다.':sun?light?'테두리에 실금':'틈이 보이지 않는다.':light?'가벼운 울림':'묵직한 울림');
          touch=(x,y)=>{if(x<165)p[0]=2*clamp(Math.floor(y/36),2)+(x>=83?1:0)};
          buttons=[[sun?'두드리기':'빛 비추기',step(1,2)],['다음 판자',step(0,6)]];
          stamp='판자 누르기';changes=[[0,opt(0)[i]]];break;
        }
        case '13': {
          const plain='BCDFGHJKLMNPQRSTVWXYZAEIOU',cipher='PQRSTVWXYZBNMLKJHGFDEEIOUA';
          const words='Quean locked in Kains Jew yawning in knot Knell karagoz Jainists underlie below inferno'.split(' ');
          const i=a%words.length,j=b%26,owned=has('dance');
          art=text(160,20,owned?(i+1)+'  ·  '+words[i]:'여백의 표가 없다.')+
            text(31,50,'암호',14)+text(31,82,'평문',14)+seq(7,h=>{
              const x=64+h*36,z=mod(j+h-3,26);
              return box(x-16,29,32,60,h===3?'#675338':dark,h===3?gold:'#55766e')+
                text(x,51,owned?cipher[z]:'·',17)+text(x,81,owned?plain[z]:'·',17,teal);
            })+rail(j,25);
          status=owned?'첫 글자와 암호 행을 대조해 보자.':'현장에서 『죽음의 무도』를 살펴보세요.';
          touch=x=>{p[1]=scale(x,25)};
          buttons=[['이전 낱말',step(0,14,-1)],['다음 낱말',step(0,14)],['한 칸',step(1,26)]];
          stamp='활자 찍기';if(owned)changes=[[i,plain[j]]];break;
        }
        case '16': {
          const dx=clamp(a,100),all=!!(b%2),travel=all?dx:0;
          art=box(21,9,276,85,'#122423')+at(travel,0,box(24,12,160,79,'#eac591','#d5bb95')+
            seq(9,i=>box(27+17*i+(!all?dx*.08:0),14,8,73,'#2b2923','none',0))+
            seq(9,i=>box(35+17*i,12,8,78,'#724127','#aa8157',0))+
            box(174,31,7,29,metal,ink)+path('M25 26h156M25 73h156','#744a30',4))+
            path('M22 95H298M22 99H298','#765238',2)+
            (seen.shoji&&all?path('M184 96h'+travel,teal,3):'')+rail(dx/5,20);
          status=all?'문지방 위를 문 전체가 지난다.':'살이 미끄러져도 문지방은 그대로다.';
          touch=x=>{p[0]=scale(x,100)};
          buttons=[[all?'격자만':'문 전체',step(1,2)],['닫기',()=>{p[0]=0}],['밀기',()=>{p[0]=100}]];
          stamp='통과 기록';changes=[[1,all&&dx?'있다':'없다']];break;
        }
        case '17': {
          const j=a%3,coin=[5,10,50][j],x=clamp(b,220)+45,cost=seen.hako||f.bat2?7:null;
          const paid=x>=175,remain=cost!=null?coin-cost:0;
          art=box(12,8,296,85,'#65462f','#ab834d')+box(164,13,139,75,'#392c20',gold)+
            text(89,28,'배트 · '+(cost===null?'—':cost+'전'),14)+
            (paid&&cost!==null?text(86,60,remain<0?(-remain)+'전 부족':remain+'전 남음',16):'')+
            dot(x,57,22,j===2?'#d4d7ce':metal)+dot(x,57,18,'none',ink)+text(x,63,coin,17,ink)+rail((x-45)/10,22);
          status=cost===null?'현장에서 값표를 살펴보세요.':paid?coin+'전에서 '+cost+'전을 뺀다.':'동전을 오른쪽 접시로 옮겨 보자.';
          touch=x=>{p[1]=clamp(Math.round(x-45),220)};
          buttons=[['동전 바꾸기',step(0,3)],[paid?'거두기':'내기',()=>{p[1]=paid?0:220}]];
          stamp='동전 기록';if(paid)changes=[[0,coin+(j===2?'전 은화':'전 백동화')]];break;
        }
        case '18': {
          const cup=a%2,flip=b%2,angle=d%360,seat=cup^flip;
          const known=[seen.kayocup,seen.pikacup],seats=['가요코','피카이치'];
          art=seq(2,j=>{
            const m=j^flip;
            return at(80+j*160,48,dot(0,0,45,'#324e48',j===seat?gold:'#52756b')+
              at(0,0,box(24,-8,19,16,'none',paper,7)+dot(0,0,34,paper,ink)+dot(0,0,28,known[m]?(m?'#4c2f23':'#dfd2be'):'#a39f8c','#81785b')+
                (known[m]?seq(2+m*2,h=>at(0,0,dot(0,-34,h%2?2.5:5,'#324e48','#324e48'),h*73)):'')+
                (known[m]&&!m?dot(-4,-6,6,'#fffdef','#f5e8cd'):''),
                j===seat?angle:0)+text(0,61,seats[j],14));
          });
          status=(known[cup]?'테두리 '+angle+'°':'아직 조사하지 않은 잔')+' · '+seats[seat]+' 자리';
          touch=(x,y,sx)=>{const j=sx<160?0:1;p[0]=j^flip;p[2]=mod(Math.round(Math.atan2(y-48,x-(80+j*160))*180/Math.PI),360)};
          buttons=[['한 번 돌리기',step(2,360,45)],['잔 맞바꾸기',step(1,2)]];
          stamp='두 칸 기록';if(known[cup])changes=[[0,opt(0)[cup]],[1,seats[seat]]];break;
        }
        case '19': {
          const i=a%5,j=(i+1)%5;
          const ends={'빨간 끈':['거울 속 낯선 얼굴','남향 창의 볕','#ab453b'],'검은 끈':['부우우――웅','복도로 나섰다','#282222'],'파란 끈':['그 방의 문','부우우――웅','#316580'],'누런 끈':['복도로 나서자','김 서린 거울','#bb8223'],'흰 끈':['볕 속의 목소리','그 방으로 돌아갔다','#efe8d0']};
          art=seq(5,h=>at(14+h*60,8,box(0,0,50,34,paper,i===h||j===h?teal:ink)+path('M3 6H47M3 12H47M3 18H47M3 24H47','#b4a47a')+
            path('M21 1v32m6 -32v32',ends[v[h]]?.[2]||'#b0a17b',3)+text(41,28,h+1,13,ink)))+
            text(80,66,(i+1)+'권 끝',14,teal)+text(242,66,(j+1)+'권 첫 줄',14,teal)+path('M143 62h33l-7 -4m7 4l-7 4',gold)+
            text(80,94,seen.genko&&v[i]?ends[v[i]][1]:'—',14)+text(242,94,seen.genko&&v[j]?ends[v[j]][0]:'—',14);
          status=seen.genko?'원고의 앞뒤를 비교한다.':'현장에서 다섯 권의 원고를 살펴보세요.';
          touch=x=>{p[0]=clamp(Math.floor((x-10)/60),4)};
          buttons=[['다음 이음새',step(0,5)]];
          stamp='두 권 맞바꾸기';if(v[i]&&v[j])changes=[[i,v[j]],[j,v[i]]];break;
        }
      }
      if(stamp)buttons.push([stamp,changes.length?()=>{
        if(id==='13'||id==='02'){
          const n=id==='13'?14:4;
          // Advance to an unused place, never to one selected by correctness.
          for(let i=1;i<n;i++){
            const j=(a+i)%n;
            if(!v[j]){
              p[0]=j;
              if(id==='02')p[1]=opt(0).findIndex(x=>x!==changes[0][1]&&!v.includes(x));
              break;
            }
          }
          state.model186=p.slice();
        }
        record(changes);
      }:null,true]);
      return {art,status,buttons,touch};
    }
    const save=()=>{state.model186=p.slice();G.Save.persist()};
    function render(){
      const m=view();
      layer.innerHTML=defs+box(0,0,320,112,'url(#i186grid)','none')+m.art;
      svg.setAttribute('aria-label',name+' · '+m.status+(region.dataset.wall?' · 그림자 방향 '+region.dataset.wall:''));
      if(note.textContent!==m.status)note.textContent=m.status;
      m.buttons.forEach(([label,act,commit],i)=>{
        let btn=controls.children[i];
        if(!btn){btn=document.createElement('button');btn.type='button';controls.append(btn)}
        if(btn.textContent!==label)btn.textContent=label;
        btn.className=commit?'i186-stamp':'';
        btn.disabled=!act;
        btn.onclick=()=>{
          if(drag||!alive||!act||!region.isConnected)return;
          if(commit){act();return}
          act();render();save();G.FX?.tick?.();
        };
      });
    }
    function xy(e){
      const inv=svg.getScreenCTM().inverse();
      return [clamp(e.clientX*inv.a+inv.e,320),clamp(e.clientY*inv.d+inv.f,112)];
    }
    function preview(e){
      if(!drag||drag.id!==e.pointerId)return;
      const [x,y]=xy(e);
      drag.touch(x,y,drag.start);
      render();
    }
    svg.onpointerdown=e=>{
      if(!alive||drag||e.button!==0)return;
      const touch=view().touch;
      if(!touch)return;
      drag={id:e.pointerId,before:p.slice(),start:xy(e)[0],touch};
      svg.setPointerCapture(e.pointerId);
      preview(e);
    };
    svg.onpointermove=preview;
    svg.onpointerup=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      preview(e);drag=null;save();G.FX?.tick?.();
    };
    svg.onpointercancel=svg.onlostpointercapture=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      p=drag.before;drag=null;render();
    };
    return {
      sync(v){
        if(drag){p=drag.before;drag=null}
        draft=v;render();
      },
      dispose(){alive=false;drag=null;G.Resonance?.unproject(region)}
    };
  }
  return {modeOf,key,info,mount};
})();
