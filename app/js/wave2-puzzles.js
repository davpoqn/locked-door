// Six case books. The models can inspect a recorded observation and a draft.
// They never read a solution. The only verdict is still in G.Locks.open.
window.G=window.G||{};
G.Wave2Puzzles=(()=>{
  const pages={
    '05.3.route':['헛간까지','총성과 시신이 발견된 자리는 어떻게 이어질까요?','garden',
      '문과 길을 지나 헛간까지 그려 보세요. 총성은 아래에서 짚어요.',
      '열린 창에 닿는 소리와 짓밟힌 풀의 폭을 함께 살펴요.','누군가 지나간 길과 다툰 자리가 갈라졌다.'],
    '05.14.third':['그린의 거리','팔이 닿는 곳과 총구의 흔적이 함께 맞을까요?','span',
      '가로로 밀어 간격을 재고 차가 돌아올 때 숨을 곳을 짚어요.',
      '손목을 움켜쥔 순간과 발사 순간이 꼭 같아야 할까요? 차에서 보이는 곳도 살펴요.','손목의 멍과 거리가 사건을 두 순간으로 나눴다.'],
    '06.5.sorted':['달라진 방','처음부터 이 모습이었을까요?','rewind',
      '아래 시간을 되감고 그림의 물건을 짚어 그때 바뀐 것으로 놓아요.',
      '문이 부서질 때 튄 조각, 창 안팎의 습기와 화로 위에 겹친 자국을 견줘요.','바뀐 흔적을 걷어 내자 밤새 남은 상태가 보인다.'],
    '05.8.balcony':['문 너머','부인과 하녀가 같은 것을 보았을까요?','hinge',
      '위쪽 가구를 짚고 문짝을 돌려 두 시선을 견줘요.',
      '베개에서 보는 밤과 복도에서 들어오는 아침은 시선이 달라요. 창의 흔적도 대조해요.','문 하나가 두 시야를 갈랐다.'],
    '06.3.shut':['잠긴 문','문을 밀 때 어디가 버틸까요?','latch',
      '빗장과 열쇠를 밀어요. 오른쪽 판자를 눌러 휘는 곳을 살펴요.',
      '문이 버텼다는 사실만으로 열쇠가 꽂힌 쪽을 알 수 있을까요? 이웃한 방도 확인해요.','판자가 버틴 높이와 열쇠 구멍이 맞물렸다.'],
    '06.4.win':['창턱까지','보도에서 저 창에 닿을 수 있을까요?','reach',
      '왼쪽 자를 올리고 사다리와 붙잡을 곳을 놓아 봐요.',
      '창까지의 높이와 손이 닿는 거리는 달라요. 보도에 남을 자국도 생각해요.','높이와 발판을 따져 보니 창의 의미가 달라졌다.'],
    '09.5.inside':['눈 위의 길','덧신은 어디를 거쳐 돌아왔을까요?','snow',
      '아래 눈밭을 쓸어 발을 옮기고 위쪽 문을 짚어요.',
      '눈이 그친 때를 기준으로, 돌아온 자국과 남지 않은 자국을 나눠 봐요.','닫힌 문과 눈 위의 한 줄이 이어졌다.'],
    '09.6.device':['장미 패널','렉스가 움직였을 때 무엇이 따라 움직였을까요?','mantel',
      '판을 당겨 끈을 시험하고 렉스의 자세를 바꿔요.',
      '시선과 당기는 힘을 따로 보세요. 그 위치에서 소리는 어느 길로 퍼질까요?','판의 움직임과 벽 안의 울림이 이어졌다.'],
    '10.1.roster':['불이 꺼진 때','각자 그때 어디에 있었다고 했나요?','post',
      '아래 명패를 짚고 건물에 놓아요. 한곳에 여럿도 돼요.',
      '사는 곳과 그 순간 머문 곳을 구분해요. 같은 지붕 아래 두 사람의 말을 모두 들었나요?','그 밤에 서로 확인할 수 있던 자리가 드러났다.'],
    '10.3.memo':['유리 아래','얼룩과 파편은 어떤 순서로 쌓였을까요?','layers',
      '아래 재료를 쌓고 단면을 짚어 벗겨요.',
      '파편을 들면 바닥에 남는 것과 함께 들리는 것이 달라요. 잘린 밧줄도 대조해요.','바닥의 층과 상처가 서로 다른 순간을 가리킨다.'],
    '15.3.route':['끊긴 짚새끼','무엇에 묶어야 어느 선로를 가로지를까요?','twine',
      '왼쪽 기둥에서 오른쪽 쇠붙이로 줄을 긋고 가운데 고리를 옮겨요.',
      '팽팽한 줄과 매듭 사이에 틈이 있나요? 묶은 자리에 짚이 걸릴 턱도 필요해요.','선로 위에 끊긴 두 끝이 이어졌다.'],
    '15.8.match':['두 전병','가게를 떠난 뒤 덧붙은 것이 있을까요?','wafer',
      '왼쪽 전병을 포개고 가장자리의 열매와 잎가루를 견줘요.',
      '겉에 붙은 조각과 반죽의 얼룩은 달라요. 잎을 비볐을 때의 냄새도 떠올려요.','같은 반죽 위에 더해진 흔적이 남았다.'],
    '17.4.count':['쉼표 사이','종이쪽에 반복되는 규칙이 있을까요?','script',
      '종이 위를 훑어 묶음을 읽고 아래에 글자를 모아요.',
      '같은 글자를 거듭 세고 있나요? 쉼표 사이에서 글자가 놓이는 순서도 보세요.','흩어진 글자가 일정한 자리로 돌아왔다.'],
    '17.5.route':['담뱃값','그 동전은 정말 거스름돈이었을까요?','change',
      '동전을 위로 밀어 지불하고 남은 금액에서 동전을 덜어 봐요.',
      '셈이 맞아도 종이가 건너온 길까지 설명될까요? 붙잡히기 전 행적을 되짚어요.','거스름돈에서 시작한 가설을 기록했다.']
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
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const nearest=(points,x,y)=>points.reduce((a,p,i)=>{
    const d=Math.hypot(x-p[0],y-p[1]);return d<a.d?{d,i}:a;
  },{d:Infinity,i:-1});
  const button=(id,v,cls='',extra='')=>'<button type="button" data-wp="'+id+'" class="'+cls+'" '+extra+'>'+v+'</button>';
  const html=()=>G.WavePuzzles.html();
  function blocked(k,st){
    const seen=(...names)=>names.some(id=>st.seen?.[id]),f=st.flags||{};
    switch(k){
      case 'garden':return !seen('gate','rhodo','grass','shed','drive')&&'정원에서 사람이 지나간 자리를 살펴보세요.';
      case 'span':return !seen('gun','green','hat','car','furze')&&'그린에서 남은 물건과 길까지의 거리를 살펴보세요.';
      case 'rewind':return !seen('door','lwin','rwin','grate')&&'방 안에서 누군가 손을 댄 자리를 먼저 찾아보세요.';
      case 'hinge':return !seen('bed','cdoor')&&!f.lay&&'침대 쪽에서 연결문을 살펴보세요.';
      case 'latch':return !seen('bdoor')&&!f['h.peek']&&'침실 문을 가까이에서 살펴보세요.';
      case 'reach':return !seen('f11')&&!f.bricks&&'집 앞에서 창 아래 벽을 살펴보세요.';
      case 'snow':return !seen('dSib','dChe','dMrs','closet','dAda','baize')&&!f['l.lift']&&'복도에서 문을 닫아 보세요.';
      case 'mantel':return !f.pan_open&&!f.p1&&!f.p2&&!f.p3&&'벽난로 위의 패널 안을 먼저 살펴보세요.';
      case 'post':return !seen('tower','radio','h1','h2','h3','mitamura','sano','aki','kazama')&&'탑과 집에 걸린 표식이나 당직자의 말을 확인해요.';
      case 'layers':return !seen('glass')&&'파편과 바닥이 맞닿은 자리를 먼저 살펴보세요.';
      case 'twine':return !seen('post','chock','postend','nailend')&&!st.inv?.includes('ropes')&&'선로 근처에 남은 짚을 살펴보세요.';
      case 'wafer':return !f.boxopen&&'상자를 열어 가게의 과자를 살펴보세요.';
      case 'script':return !f.got_angou&&!st.inv?.includes('angou')&&!f.musume&&'동전에 남은 자국을 먼저 살펴보세요.';
      case 'change':return !seen('hako')&&!f.got_bat2&&!st.inv?.includes('bat2')&&'가게에서 담뱃값을 먼저 확인해요.';
    }
  }
  // No candidate, distance, light or response depends on correctness.
  const olive='#748456',honey='#c39a5a',wash='#efdbb0';
  const tag=(x,y,s,on,w=62)=>rect(x-w/2,y-14,w,28,on?blue:parchment,on?ink:honey,5)+word(x,y,s,on?parchment:ink);
  const thread=(pts,w=4,c=copper)=>line('M'+pts.map(p=>p.join(' ')).join('L'),c,w);
  const rim=(x,y)=>dot(x,y,8,parchment,ink)+dot(x,y,4,copper);
  const dashed=(pts)=>'<g stroke-dasharray="5 5">'+thread(pts,2,blue)+'</g>';
  const region=(x,n,extent=320)=>clamp(Math.floor(x*n/extent),0,n-1);
  const sequence=['피','유리','액체'];
  const people=['도모','가자','미도','아키','미타','사노'];
  const buildings=['등실','북','중앙','남','무전실','창고'];
  const doors=['시벨','체스','부인','벽장','에이','녹색'];
  const anchors=[[46,23],[46,165],[46,103]],bolts=[[269,89],[269,50],[269,155]];
  const point=(x,y,pts)=>nearest(pts,x,y).i;
  const shelf=[40,120,200,280];
  const group=(x,y,s='',rotate=0)=>'<g transform="translate('+x+' '+y+') rotate('+rotate+')">'+s+'</g>';
  const shrub=(x,y)=>group(x,y,each(5,i=>dot(9*Math.sin(1.26*i),7*Math.cos(1.26*i),7,i%2?'#889864':olive,'#4c6549')));
  const coin=(x,y,n,live=false)=>group(x,y,dot(0,2,21,honey)+dot(0,0,21,live?blue:n===50?'#cbcec7':'#edc278')+dot(0,0,17,'none',live?parchment:copper)+word(0,0,n,live?parchment:ink));
  const palette=['#97432e','#678c90','#b98b3b'];
  const bills=[5,10,50];
  const cost=7;
  const roomAt=i=>[53+(i%3)*107,31+Math.floor(i/3)*61];
  const labelAt=i=>[27+i*53,150];
  const findRoom=(x,y)=>region(x,3)+(y>=61?3:0);
  function getScript(c){
    const txt=c.stage.items?.angou?.look||'';
    return (txt.match(/[나무아미타불]+(?=\s*,)/g)||[]);
  }
  const asLayer=v=>v?.split('→').map(x=>sequence.indexOf(x));
  const loadViews=(s,i,m,groups,st)=>{
    const [a,b,d]=i;
    switch(s){
      case 'span':return b<0?'':b===2?'손끝 밖에 놓인 총구':b===0?'사이에 틈이 없어요.':'손끝에 닿는 거리';
      case 'rewind':return ['문을 부수기 전','문을 부술 때','문을 연 뒤부터 경찰이 오기 전','경찰이 온 뒤'][m.time??0];
      case 'latch':return a<0&&b<0?'':(a===2&&b===1?'문이 밀려남':b===0?'위쪽에서 받침':a>=0&&a!==2?'열쇠 높이에서 받침':'—');
      case 'reach':return a<0||d<0?'':d===2?'발판을 쓰지 않음':d===1?'긴 사다리를 놓은 가정':!st.seen?.lighter?'사다리의 길이는 아직 몰라요.':'창턱과 발판 차이 '+([9,14.5,20][a]-8)+'피트';
      case 'change':return a<0?'':bills[a]<cost?(cost-bills[a])+'전 모자람':(bills[a]-cost-(m.taken||0))+'전 남음';
      case 'layers':return '';
      case 'script':return m.at==null?'':groups[m.at]+' · '+(m.at%15+1)+'번째 묶음';
      case 'post':return m.card!=null?['도모다','가자마','미도리','아키','미타무라','사노'][m.card]+'의 위치를 짚어요.':i.some(n=>n>=0)?'명패를 놓은 건물 '+new Set(i.filter(n=>n>=0)).size+'곳':'';
      case 'twine':return a<0||b<0||d<0?'':Math.abs((anchors[a][1]+bolts[b][1])/2-[54,96,139][d])<12?'줄이 고리에 걸쳐요.':'고리까지 줄이 휘어요.';
    }
    return '';
  };
  // Diagrams are deliberately schematic. Rust denotes the player's marks,
  // teal the movable parts. No highlight is reserved for a matching hypothesis.
  function paint(k,idx,v,m,groups,c){
    const [a,b,d,e]=idx;
    switch(k){
      case 'garden':{
        const entry=[[40,40],[40,116],[40,78],[40,155]],road=[[154,42],[154,80],[154,116],[154,154]],barn=[[274,104],[274,41],[274,74]];
        const pts=[entry[b],road[d],barn[e]].filter(Boolean);
        const beds=each(4,j=>shrub(79+j*37,18))+each(3,j=>shrub(88+j*26,97))+shrub(214,80)+shrub(229,76);
        return rect(0,0,320,192,'#e4d8af','none')+beds+line('M2 5V188M8 5V188',ink,2)+
          line('M13 42C120 46 203 34 229 145',honey,13)+each(9,i=>line('M'+(64+7*i)+' 36v11',ink,.7))+
          rect(242,58,65,34,'#917155')+each(8,i=>line('M'+(245+i*8)+' 58v34','#70523b',1))+
          thread([[237,59],[274,45],[311,59]],4)+rect(246,141,58,45,blue)+each(3,i=>rect(252+16*i,148,11,19,wash))+
          (pts.length>1?thread(pts,6,parchment)+thread(pts):'')+
          (a<0?'':each(3,i=>{const [x,y]=[[287,111],[265,162],[15,87],[-38,44]][a],r=12+i*18;return dot(x,y,r,'none',copper)}))+
          entry.map(([x,y],i)=>tag(x,y,['정문','흰 문','뒷문','울타리'][i],b===i)).join('')+
          road.map(([x,y],i)=>tag(x,y,['자갈','잔디','진달래','과수원'][i],d===i,72)).join('')+
          barn.map(([x,y],i)=>tag(x,y,['앞','뒤','안'][i],e===i,41)).join('')+
          word(161,179,'정원',ink)+word(275,177,'창',parchment);
      }
      case 'span':{
        const pos=m.distance??196;
        return rect(7,7,306,111,wash,honey,8)+
          line('M57 44H287M57 38V50M154 38V50M248 38V50',ink,1)+
          each(22,j=>line('M'+(58+10*j)+' 41v6',ink,1))+
          word(152,24,'팔 길이')+word(254,24,'1야드 밖')+
          dot(47,82,21,blue)+line('M65 79L89 86L129 79',blue,11)+
          line('M129 78L149 77M132 81L149 82M134 75L147 73M133 85L145 86',honey,4)+
          line('M'+pos+' 57V108',copper,2)+rim(pos,61)+
          rect(pos,72,29,10,ink)+line('M'+(pos+22)+' 76l9 20',ink,10)+
          line('M13 177Q153 115 304 177',honey,7)+
          each(3,j=>tag(55+105*j,147,['돌담','덤불','클럽'][j],e===j,80))+
          (e>=0?dashed([[55+105*e,162],[145,184]]):'');
      }
      case 'rewind':{
        const t=m.time??0;
        const visible=j=>idx[j]>=0&&idx[j]<=t;
        const inspected=j=>!!c.st.seen?.[['door','door','door','lwin','rwin','grate'][j]];
        return each(6,j=>{
          const x=53+j%3*107,y=32+64*Math.floor(j/3);
          let figure='';
          if(j<2)figure=rect(-29,-23,58,23,'#aa7944')+
            (visible(j)?line('M-29 -9L-15 -18L-9 -4L7 -21L11 -7L28 -16',parchment,4):'')+
            (j===1?rect(17,-21,13,19,gold):'');
          if(j===2)figure=dot(-19,-10,9,gold)+dot(-19,-10,4,ink)+line('M-9 -10H25V-3H19V-8',honey,5);
          if(j===3||j===4)figure=rect(-22,-23,44,25,blue)+
            line('M0 -23V2M-21 -12H21',wash,2)+(visible(j)&&j===3?rect(-21,-8,42,10,parchment):'');
          if(j===5)figure=rect(-23,-23,46,25,ink)+(visible(j)?each(12,h=>dot(-18+h*3,-8+Math.sin(h)*4,3,'#a69e90')):'');
          if(!inspected(j))figure=word(0,-10,'?');
          return group(x,y,rect(-48,-28,96,60,visible(j)?'#ccd6bc':parchment,idx[j]===t?copper:honey,3)+
            '<g opacity="'+(visible(j)?1:.28)+'">'+figure+'</g>'+
            word(0,15,['장부','받이쇠','열쇠','왼쪽 창','오른쪽 창','화로'][j]));
        })+line('M40 160H280',blue,2)+each(4,j=>tag(40+j*80,160,['전','파손','직후','경찰'][j],j===t,64));
      }
      case 'hinge':{
        const target=shelf[[0,2,1,3][a]]||152,angle=[180,102,87][b]||135;
        const rad=angle*Math.PI/180,edge=[188+83*Math.cos(rad),87+83*Math.sin(rad)];
        const crossing=62+(target-62)*(128-87)/(128-52);
        const rayEnd=b===0||(c.st.flags?.lay&&(crossing<105||crossing>188))?[crossing,87]:[target,52];
        return each(4,j=>rect(9+79*j,8,65,45,[0,2,1,3][j]===a?blue:wash,ink,3)+
          word(41+79*j,30,['침대','선반','옷장','서랍'][j],a===[0,2,1,3][j]?parchment:ink))+
          rect(25,115,77,66,'#eeeddf')+rect(32,121,63,18,parchment,ink,6)+word(64,157,'침대')+
          line('M0 87H105M188 87H320M297 135V185H250',ink,7)+word(260,164,'복도')+
          line('M105 87A83 83 0 0 0 188 170',honey,1.5)+
          (a>=0?dashed([[62,128],rayEnd]):'')+
          (b>=0?dashed([[282,151],b===1?edge:[145,87]]):'')+
          (b===2?each(6,i=>line('M'+(111+12*i)+' 62v48',copper,7)):'')+
          thread([[188,87],edge],9,teal)+rim(188,87)+rim(...edge)+
          dot(62,128,5,copper)+dot(282,151,5,copper);
      }
      case 'latch':{
        const y=m.push??92,pinned=b===0,lock=a===0||a===1;
        const top=pinned?0:lock?(y<90?22:4):26,base=lock?(y<90?4:24):30;
        const mid=lock?0:pinned?base*.43:26;
        const bend=y<96?top+(mid-top)*(y-20)/76:mid+(base-mid)*(y-96)/74,tip=230+bend;
        return rect(17,10,139,172,'#ac7951',ink,3)+each(4,i=>rect(26+i%2*64,20+Math.floor(i/2)*81,55,69,'#875335','#533525',4))+
          rect(150,9,16,174,'#734935')+rect(150,32,17,22,ink)+
          rect(55,33,89,19,'#b08a4b',ink,5)+rect(b===0?89:62,37,75,10,'#edc570')+rim(b===0?110:83,42)+
          word(90,71,'빗장',parchment)+rect(34,111,108,27,wash,ink,10)+
          each(3,i=>dot(48+40*i,125,5,ink))+
          (a>=0?group([47,128,88][a],125,dot(0,0,11,gold)+dot(0,0,6,ink)+line('M0 9V26h7v-4',gold,5)):'')+
          word(85,166,['안쪽','바깥','풀림'][a]||'열쇠',parchment)+
          line('M230 20V170',honey)+line('M'+(230+top)+' 20Q'+(230+(top+mid)/2+(y<90?6:0))+' 55 '+(230+mid)+' 96Q'+(230+(mid+base)/2+(y>=90?5:0))+' 130 '+(230+base)+' 170',blue,7)+
          (pinned?rect(221,11,23,13,gold):'')+(lock?dot(230,96,6,gold):'')+
          line('M185 '+y+'H'+(tip-12)+'l-8 -6m8 6l-8 6',copper,4)+word(194,177,'밀기');
      }
      case 'reach':{
        const length=[9,14.5,20][a],y=length?169-length*6.65:66;
        return rect(91,11,215,158,'#c39460')+each(18,i=>line('M91 '+(15+i*9)+'h215','#8f6743',.8))+
          each(2,i=>group(128+95*i,y,rect(0,-33,55,33,'#3b595a')+line('M28 -32V-2M1 -18H54',wash)+rect(-7,-3,69,6,wash)))+
          line('M12 171H309',ink,4)+rect(49,14,28,155,'#e1b863')+each(21,i=>line('M49 '+(169-i*6.65)+'h'+(i%5?8:17),ink,1))+
          each(3,i=>word(25,169-[9,14.5,20][i]*6.65,[9,'14½',20][i]))+
          (a>=0?thread([[54,y],[116,y]],3,blue)+rim(63,y):rim(63,165))+
          (b===0?line('M108 10V165',blue,7):b===1?rect(94,126,212,7,wash):'')+
          (d===0&&c.st.seen?.lighter||d===1?group(203,166,line('M-17 0v-'+(d?136:53)+'M17 0v-'+(d?136:53),ink,5)+each(d?10:4,i=>line('M-17 '+(-9-i*13)+'h34',honey,5)),12):'')+
          word(164,179,'보도');
      }
      case 'snow':{
        const head=d===1?44:274;
        return rect(0,76,320,116,'#e4e5de','none')+
          each(6,i=>group(26+53*i,9,rect(-21,1,42,53,a===i?blue:'#886042',ink,1)+rect(-16,6,32,41,'none',honey)+word(0,26,doors[i],parchment)+dot(15,42,3,gold)))+
          each(3,i=>rect(5+i*5,87+10*i,68-10*i,11,wash)+rect(246+i*5,87+10*i,68-10*i,11,wash))+
          word(40,78,'현관')+word(280,78,'발코니')+word(160,178,'거리')+
          (d<0?dashed([[42,128],[278,128]]):
            each(10,i=>{
              const u=i/9,x=d===1?head+232*(1-u):head-232*(1-u);
              const y=d===2?166-40*Math.sin(Math.PI*u):134;
              return group(x,y+(i%2?7:-7),rect(-7,-4,12,8,copper,ink,4)+rect(7,-3,4,6,blue,ink,1),d===1?0:180);
            }));
      }
      case 'mantel':{
        const lift=m.lift||0,face=[[208,85],[251,122],[257,65]][d]||[236,78];
        const pane=81+lift,origin=[[195,125],[89,80],[289,37],[305,125]][a];
        return rect(17,15,142,161,'#926540')+each(12,i=>rect(24+i%4*33,21+Math.floor(i/4)*21,28,18,wash)+dot(38+i%4*33,30+Math.floor(i/4)*21,5,copper))+
          rect(26,77,140,30,ink)+line('M42 169V131Q86 86 131 131V169',ink,4,'#573c28')+
          rect(284,6,30,55,blue)+line('M299 7V61M285 34H313',wash,2)+
          (e>=0?dashed([[100,90],[[248,168],[77,166],[299,29]][e]]):'')+
          (origin?thread([origin,face],2,copper)+rim(...origin):'')+
          (b===1?thread([[52,90],[pane,90]],3,gold):'')+
          rect(pane,71,19,44,teal,ink,3)+rim(pane+8,91)+
          group(face[0],face[1],'<g transform="scale('+(d===2?-1:1)+' 1)">'+group(0,0,
            line(d===1?'M-13 12L-21 37H-44L-50 55H-40L-34 44L14 48L10 13Z':'M-13 12Q-21 26 -14 65L14 65Q23 35 9 13Z',ink,1,blue)+
            line('M-9 10L2 28L8 10Z',honey,1,wash)+
            line(d===0?'M-9 22L-27 26L-51 14':d===1?'M-8 23L-15 38L-33 31':'M11 20L13 41L9 52',blue,10)+
            dot(d===0?-53:d===1?-35:8,d===0?13:d===1?30:54,4,wash)+
            line('M-10 -10Q5 -16 11 -6L7 10L-5 12L-9 10L-10 5L-14 4Z',ink,1,wash)+
            line('M-14 -8Q-3 -20 9 -12Q17 -7 9 6L3 7L1 -5L-10 -3Z',ink,1,ink)+dot(-7,0,1.5,ink),d===0?-17:0)+'</g>')+
          word(92,150,'맨틀',parchment)+word(226,29,'렉스');
      }
      case 'post':{
        return each(6,i=>{
          const [x,y]=roomAt(i),ids=idx.map((n,j)=>n===i?j:-1).filter(j=>j>=0);
          const span=Math.min(40,88/Math.max(1,ids.length));
          return group(x,y,rect(-48,-22,96,48,wash,ink)+line('M-48 -22L0 -29L48 -22',teal,3)+word(0,-9,buildings[i])+
            ids.map((j,h)=>rect((h-(ids.length-1)/2)*span-span/2,2,span,21,blue,ink,3)+word((h-(ids.length-1)/2)*span,13,ids.length>2?j+1:people[j],parchment)).join(''));
        })+each(6,j=>group(...labelAt(j),rect(-22,-21,44,43,m.card===j?gold:idx[j]>=0?blue:parchment,ink,4)+word(0,0,people[j],idx[j]>=0&&m.card!==j?parchment:ink)+word(0,28,j+1)));
      }
      case 'layers':{
        const stack=asLayer(v[1])||m.stack||[];
        const film=(i,y)=>group(160,y,rect(-130,-14,260,28,wash,honey,3)+
          (i===1?each(7,j=>group(-108+j*34,0,line('M-17 10L-6 -9L17 3Z',blue,1,'#96c8c7'))):
            each(14,j=>dot(-115+17*j,4*Math.sin(j),5+2*Math.sin(j),palette[i],palette[i])))+
          tag(0,0,sequence[i],false,56));
        return each(3,j=>rect(30,8+34*j,260,30,'none',honey,4))+
          stack.map((i,j)=>film(i,91-34*j)).join('')+line('M19 112H301',ink,4)+word(160,125,'바닥')+
          each(3,i=>tag(53+107*i,160,sequence[i],stack.includes(i),78));
      }
      case 'twine':{
        const w=anchors[a],z=bolts[b],ring=[156,[54,96,139][d]||97];
        return each(2,i=>group(0,54+i*85,each(15,j=>rect(9+j*21,-26,10,52,'#a8855d',ink,1))+
          each(2,j=>line('M0 '+(j?16:-16)+'h320','#3e494a',6)+line('M0 '+(j?17:-15)+'h320','#dfdfcb',1))))+
          (w&&z&&d>=0?dashed([w,z]):'')+
          (w||z?thread([w,d>=0||!(w&&z)?ring:null,z].filter(Boolean),8,ink)+thread([w,d>=0||!(w&&z)?ring:null,z].filter(Boolean),5,gold):'')+
          each(2,i=>tag(107,54+i*85,i?'하행':'상행',false,50))+
          (d>=0?rim(...ring):each(3,i=>dot(156,54+i*42,9,parchment,copper)))+
          anchors.map(([x,y],i)=>tag(x,y,['이정표','전신주','소나무'][i],i===a,69)).join('')+
          bolts.map(([x,y],i)=>tag(x,y,['버팀목','볼트','침목'][i],i===b,68)).join('');
      }
      case 'wafer':{
        const x=m.slide??65;
        const piece=(x,offset,berries)=>group(x,80,each(8,j=>group(0,0,dot(39,0,17,'#dfbd78','#926135'),j*45))+
          dot(0,0,39,'#dfbd78','#dfbd78')+
          each(5,j=>group(0,0,dot(27,0,6,j%2?blue:copper),60*j+offset))+
          (berries?each(7,j=>group(0,0,line('M27 10l15 -9l3 10Z',ink,1,'#72502e'),j*51)):''));
        return (a<0&&b<0?dot(191,80,51,wash,honey)+word(191,80,'?'):piece(191,a===1?27:0,b===1))+'<g opacity=".68">'+piece(x,0,true)+'</g>'+
          thread([[43,146],[196,146]],3)+rim(x,146)+
          word(65,172,'미끼')+word(193,172,'가게')+
          each(3,j=>group(284,32+60*j,line(['M0 16Q-24 -2 1 -19Q24 -2 0 16','M0 16L-11 7l4 -1l-8 -7l6 1l-5 -6l14 -15l14 15l-5 6l6 -1l-8 7l4 1Z','M0 16L-15 5L-4 3L-18 -8L-6 -7L0 -21L6 -7L18 -8L4 3L15 5Z'][j],ink,1,d===j?blue:olive)+line('M0 18V-11',wash,1)));
      }
      case 'change':{
        const paid=bills[a],rest=paid-cost-(m.taken||0);
        return rect(12,12,296,89,'#ab8053',ink,15)+rect(20,19,280,73,'#674831',ink,12)+
          rect(31,27,74,57,wash)+word(68,43,'배트')+word(68,68,cost+'전')+
          (paid?coin(151,55,paid):dot(151,55,24,'none',wash))+
          (rest>=0?(rest>=2?coin(217,55,2,true):'')+(rest>=1?coin(271,55,1,true):word(246,55,'빈 접시',parchment)):word(243,55,'거스름',parchment))+
          each(3,j=>coin(52+108*j,146,bills[j],a===j));
      }
      case 'script':{
        const at=m.at??0,entry=groups[at]||'',lineNo=Math.floor(at/15);
        return each(5,j=>each(15,i=>rect(9+i*20,8+j*16,17,13,at===j*15+i?copper:j===lineNo?teal:wash,honey,2)))+
          tag(160,109,entry,false,146)+
          word(160,158,m.letters?.join('  ')||'모은 글자');
      }
    }
  }
  function bind(root,c,L,state,action){
    const [title,question,k,tip,retry,finish]=page(c,L);
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const options=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    const initial=state.hand||state.draft;
    const clean=a=>L.labels.map((_,i)=>options(i).includes(a?.[i])?a[i]:null);
    let v=clean(initial),m=JSON.parse(JSON.stringify(state.wp2Trial||{})),pointer=null,inactive=false;
    const history=[],snapshot=()=>JSON.stringify({v,m});
    const block=blocked(k,c.st);
    const restore=s=>{const a=JSON.parse(s);v=clean(a.v);m=a.m||{}};
    if(state.wp2Previous?.to===snapshot())history.push(state.wp2Previous.from);
    const groups=k==='script'&&!block?getScript(c):[];
    q('.wp-question').textContent=question;
    const undo=document.createElement('button');
    undo.type='button';undo.className='btn wp-undo';undo.textContent='되돌리기';action.before(undo);
    action.textContent='추리 확인';
    const canEdit=()=>!block&&!inactive&&G.Play.cur===c&&root.isConnected;
    const index=()=>v.map((x,i)=>options(i).indexOf(x));
    function pick(i,j){v[i]=options(i)[j]??null}
    function cycle(i,d=1){
      const j=index()[i],n=options(i).length;
      let seed=i+1;
      for(const ch of key(c,L))seed=(seed*31+ch.charCodeAt(0))%65521;
      pick(i,(j<0?seed:j+d+n)%n);
      if(k==='span'&&i===1)m.distance=[68,154,262][index()[1]];
      if(k==='rewind')m.time=index()[i];
      if(k==='layers'&&i===1)m.stack=asLayer(v[i]);
      if(k==='change'&&i===0)m.taken=0;
      if(k==='script'&&i===0)delete m.letters;
      if(k==='mantel'&&i===1)m.lift=index()[1]===1?72:0;
      if(k==='wafer'&&i===0)m.slide=index()[0]===0?191:146;
      if(k==='post')m.card=null;
    }
    function alter(id,d=1){
      const [op,value]=id.split(':'),i=Number(value);
      if(op==='slot')cycle(i,d);
      if(op==='scan')scan(((m.at||0)+i+groups.length)%groups.length);
      if(op==='time')m.time=((m.time??0)+3)%4;
      if(op==='press')m.push=m.push>90?40:143;
      if(op==='take')take(i);
      if(op==='grain')layer(-1);
    }
    function layer(j){
      let stack=(asLayer(v[1])||m.stack||[]).filter(i=>i!==j);
      if(j>=0)stack.push(j);else stack.pop();
      m.stack=stack;
      const text=stack.map(j=>sequence[j]).join('→');
      v[1]=options(1).includes(text)?text:null;
    }
    function scan(at){
      m.at=at;
      const known=new Set(m.letters||[]);
      for(const ch of groups[at]||'')known.add(ch);
      m.letters=[...known];
      const count=m.letters.length+'가지';
      v[0]=options(0).includes(count)?count:null;
    }
    function take(n){
      const remaining=bills[index()[0]]-cost-(m.taken||0);
      if(remaining>=n)m.taken=(m.taken||0)+n;
    }
    function project(x,y,start,move){
      const sx=start.x,sy=start.y,drag=Math.hypot(x-sx,y-sy)>9;
      switch(k){
        case 'garden':{
          const entry=y=>point(0,y,[[0,40],[0,116],[0,78],[0,155]]);
          const road=y=>point(0,y,[[0,42],[0,80],[0,116],[0,154]]);
          const barn=y=>point(0,y,[[0,104],[0,41],[0,74]]);
          // Keep every crossing of the path, even if the finger leaves the
          // middle section before lifting. A single tap edits just one place.
          if(sx<93)pick(1,entry(sy));
          else if(sx>=228)pick(3,barn(sy));
          if(x<93)pick(1,entry(y));
          else if(x<228)move.bend=road(y);
          else pick(3,barn(y));
          if(move.bend!=null)pick(2,move.bend);
          else if((sx<93&&x>=228)||(x<93&&sx>=228))pick(2,road((y+sy)/2));
          break;
        }
        case 'span':
          if(sy>=121)pick(3,region(x,3));
          else {const band=x<110?0:x<218?1:2;m.distance=[68,154,262][band];pick(1,band)}
          break;
        case 'rewind':{
          if(sy>=130)m.time=region(x,4);
          else{
            const j=region(sx,3)+(sy<64?0:3);
            if(y>=130)m.time=region(x,4);
            pick(j,m.time??0);
          }
          break;
        }
        case 'hinge':
          if(sy<=58)pick(0,[0,2,1,3][region(x,4)]);
          else if(!drag)cycle(1);
          else pick(1,x>206?2:y<110?0:1);
          break;
        case 'latch':
          if(sx>=172)m.push=clamp(y,25,157);
          else if(sy<86){if(drag)pick(1,x>94?0:1);else cycle(1)}
          else if(drag)pick(0,[0,2,1][region(x,3,168)]);
          else cycle(0);
          break;
        case 'reach':
          if(sx<92)pick(0,point(0,y,[[0,109],[0,73],[0,36]]));
          else if(sx<163)cycle(1);
          else if(!drag)cycle(2);
          else pick(2,y<81?1:y<150?0:2);
          break;
        case 'snow':
          if(sy<72)pick(0,region(x,6));
          else if(y>=166)pick(2,2);
          else if(drag)pick(2,x>sx?0:1);
          else cycle(2);
          break;
        case 'mantel':
          if(sx>=185){if(drag)pick(2,y>115?1:x>249?2:0);else cycle(2)}
          else if(sy<67)cycle(0);
          else if(!drag)cycle(1);
          else {m.lift=clamp(Math.round(x-83),0,73);pick(1,m.lift>23?1:0)}
          break;
        case 'post':{
          const j=sy>=127?region(sx,6):m.card;
          if(j==null)return;
          if(y<127){pick(j,findRoom(x,y));m.card=null}
          else m.card=m.card===j?null:j;
          break;
        }
        case 'layers':
          layer(sy>123?region(sx,3):-1);break;
        case 'twine':{
          const slot=u=>u<101?0:u>209?1:2;
          const place=(u,t)=>{
            const n=slot(u);
            pick(n,n===0?point(46,t,anchors):n===1?point(269,t,bolts):region(t-32,3,126));
          };
          if(slot(sx)!==2)place(sx,sy);
          place(x,y);break;
        }
        case 'wafer':
          if(sx>=245)pick(2,region(y,3));
          else if(sy>130||drag){m.slide=clamp(Math.round(x),43,191);pick(0,m.slide>=178?0:1)}
          else if(sx<128){m.slide=m.slide===191?65:191;pick(0,m.slide===191?0:1)}
          else cycle(1);
          break;
        case 'script':{
          if(!groups.length)break;
          const n=clamp(Math.floor((y-8)/16),0,4)*15+region(x-9,15,300);
          if(y<110){
            if(!move.found)move.found=new Set(m.letters||[]);
            for(const ch of groups[n]||'')move.found.add(ch);
            m.letters=[...move.found];scan(n);
          }
          else cycle(2);
          break;
        }
        case 'change':
          if(sy>=104){pick(0,region(sx,3));m.taken=0}
          else if(sx>=190)take(sx<244?2:1);
          else m.taken=0;
          break;
      }
    }
    const captions={
      span:['손목의 멍','발사 거리','발사한 이','숨은 곳'],
      garden:['총성','문','길','놓은 곳'],hinge:['부인의 시야','하녀의 시야','큰 지문','나간 길'],
      change:['낸 돈','종이의 경로','직접 못 알린 이유'],
      latch:['열쇠','위 빗장','다른 길'],reach:['창턱 높이','붙잡을 곳','사다리'],
      mantel:['총의 위치','방아쇠','자세','소리','들여온 쪽'],
      snow:['들은 문','덧신 도착','발자국','신분'],
      layers:['도구','쌓인 순서','로프의 단면','신음'],
      twine:['기둥','쇠붙이','묶인 자리'],wafer:['모양과 얼룩','열매','잎가루'],
      script:['글자 종류','묶음 수','글자 순서']
    };
    const slot=i=>button('slot:'+i,'<span>'+esc(captions[k]?.[i]||L.labels[i])+'</span><b>'+esc(v[i]||'—')+'</b>','wp-slot','aria-label="'+esc((captions[k]?.[i]||L.labels[i])+' · '+(v[i]||'미정')+' · 눌러 바꾸기')+'"');
    function controls(){
      const focus=tool.contains(document.activeElement)?document.activeElement.dataset.wp:null;
      const idx=index();
      const info=loadViews(k,idx,m,groups,c.st);
      let more='';
      if(k==='rewind')more=button('time:0','시간 되감기','wp-extra');
      if(k==='latch')more=button('press:0',m.push>90?'위쪽 밀기':'아래쪽 밀기','wp-extra');
      if(k==='script')more=button('scan:-1','이전 묶음')+button('scan:1','다음 묶음');
      if(k==='change'&&idx[0]>=0&&bills[idx[0]]>cost){
        const left=bills[idx[0]]-cost-(m.taken||0);
        more=button('take:2','2전 덜기','',left<2?'disabled':'')+button('take:1','1전 덜기','',left<1?'disabled':'');
      }
      if(k==='layers'&&m.stack?.length)more=button('grain:-1','맨 위 벗기기');
      tool.innerHTML=v.map((_,i)=>slot(i)).join('')+more;
      readout.textContent=info;
      if(focus)tool.querySelector('[data-wp="'+focus+'"]')?.focus({preventScroll:true});
    }
    function draw(){
      svg.innerHTML=paint(k,index(),v,m,groups,c);
      svg.setAttribute('aria-label',title+' · '+v.map(x=>x||'미정').join(' · '));
    }
    function render(){
      undo.disabled=!!block||!history.length;
      action.disabled=!!block||v.includes(null);
      notice.classList.remove('wp-miss');
      notice.textContent=block||tip;
      board.hidden=!!block;
      if(!block){draw();controls()}
      G.Typeset?.apply(root);
    }
    function commit(prev,revert=false){
      const now=snapshot();
      if(now===prev){draw();return}
      if(!revert){history.push(prev);if(history.length>30)history.shift()}
      state.hand=v.slice();state.draft=v.slice();
      state.wp2Trial=JSON.parse(JSON.stringify(m));
      if(history.length)state.wp2Previous={to:now,from:history[history.length-1]};
      else delete state.wp2Previous;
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
      project(x,y,start,pointer);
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
    function rethink(){
      const [a,b,d]=index();
      switch(k){
        case 'garden':return '‘'+v[2]+'’에 남을 발자국은 ‘'+v[3]+'’까지 이어질까요? 창까지 들릴 소리도 생각해요.';
        case 'span':return '‘'+v[1]+'’의 거리에서 손목을 잡을 수 있는지 먼저 재 봐요. 차에서 보인 것과도 비교해요.';
        case 'rewind':return '왼쪽 창을 ‘'+v[3]+'’로 보았어요. 그때 생길 흔적과 더 늦게 묻은 자국을 가려 보세요.';
        case 'hinge':return b===0?'밤과 아침에 문이 모두 닫혀 있어야 가능한 장면인가요?':retry;
        case 'latch':return a===2&&b===1?'이대로 밀면 문짝 전체가 움직여요. 현장에서는 어디까지 밀렸나요?':retry;
        case 'reach':return d===0?'그 길이의 사다리에서 닿는 곳과 실제로 짚을 곳을 따로 살펴요.':retry;
        case 'snow':return d===2?'거리를 왕복한다면 눈 위에 남을 방향과 줄 수를 생각해요.':retry;
        case 'mantel':return '‘'+v[2]+'’ 자세라면 손끝이 어디에 닿을까요? 소리가 갈 길도 따라가 봐요.';
        case 'post':return '‘'+v[0]+'’에 도모다를 놓았어요. 당직과 가족의 거처를 가른 뒤 다른 명패도 확인해요.';
        case 'layers':return '마지막에 놓은 ‘'+v[1].split('→').pop()+'’부터 걷어 보세요. 조각에 묻는 것과 밑에 남는 것이 달라요.';
        case 'twine':return '‘'+v[0]+'’에서 팽팽히 당긴 줄이 ‘'+v[2]+'’까지 올까요? 반대쪽 턱도 살펴요.';
        case 'wafer':return b===1?'두 곳 다 열매가 있다면 상자 안에서는 어디에 붙어 있어야 할까요?':retry;
        case 'script':return '묶음 수를 '+v[1]+'로 보았어요. 줄이 바뀌는 곳에서 쉼표를 빠뜨리지 않았나요?';
        case 'change':return '‘'+v[0]+'’로 계산한 뒤에도 손에 동전이 남을까요? 돈을 건넬 사람도 떠올려요.';
        default:return retry;
      }
    }
    return {
      dispose,read:()=>v.includes(null)?null:v.slice(),
      check:()=>canEdit()&&!pointer&&!action.disabled,
      consistent:()=>true,
      reject(){
        notice.textContent=rethink();notice.classList.add('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:1},{opacity:.64},{opacity:1}],{duration:350});
        notice.scrollIntoView({block:'nearest'});
      },
      win(){
        dispose();delete state.wp2Trial;delete state.wp2Previous;
        board.inert=true;undo.disabled=true;
        notice.textContent=finish;notice.classList.remove('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:.66},{opacity:1}],{duration:365});
        return still()?0:720;
      }
    };
  }
  return {page,html,bind};
})();
