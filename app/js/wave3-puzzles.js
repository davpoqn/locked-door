// Wave 3. Measurements and prior observations are inputs. Only Locks has
// the verdict. Moving an object previews a hypothesis, release commits it.
window.G=window.G||{};
G.Wave3Puzzles=(()=>{
  const pages={
    '03.6.bait':['깨진 탄벽','석탄 덩이를 원래 자리에 맞추세요. 없어진 물건과 범인이 숨을 수 있는 곳은?','coal',
      '깨진 면을 맞춰 보고 입구와 막다른 길을 살펴요.','천장과 옆 벽 중 어느 쪽에 틈이 남나요? 운반부들 눈을 피할 길도 짚어 봐요.','탄벽의 단면이 맞물렸다. 등은 사라졌지만 그걸 들고 편반을 빠져나간 이는 없었다.'],
    '03.7.inside':['그을린 막장','뼈가 보였나요? 틈이 벌어진 때를 짚고 물과 쇳소리의 출처를 가리세요.','lamp',
      '등을 움직여 바닥을 살피고 천장에 생긴 틈을 짚어요.','불이 꺼진 뒤 생긴 틈이라면 안쪽도 탈까요? 레일에 걸린 쇠붙이를 다시 보세요.','뼈 대신 레일 위의 곡괭이가 나왔다. 불이 나기 전부터 틈으로 바닷물이 새고 있었다.'],
    '07.2.entry':['마루 밑','어느 집에서 안방까지 이어질까요?','floor',
      '입구와 지난 방을 짚어요.','두 집을 가르는 벽 아래도 막혔나요? 방을 지날 때 누가 깰지 떠올려요.','두 뚜껑을 이으니 어머니를 깨우지 않고 안방에 닿는 길이 보인다.'],
    '12.2.climber':['멈춘 발소리','몇 층에서 멎었나? 문틈을 지날 몸집은?','stair',
      '난간을 따라 층을 짚고 문틈에 맞는 몸집을 골라요.','층계참에서 잠깐 멎은 떨림을 한 층으로 세지 않았나요?','떨림이 그친 층과 경첩이 잠깐 운 까닭이 맞아떨어졌다.'],
    '12.11.stopper':['금박 마개','어떤 마개일까? 어디를 열면 무엇이 나올까?','stopper',
      '경계를 짚거나 옆으로 밀어요. 마개 종류와 내용물은 따로 골라요.','돌려도 움직이지 않은 부분과 손톱에 걸린 선을 구별해요.','금박 끝이 돌아가자 속이 빈 머리에서 종이 공이 떨어졌다.'],
    '13.2.knights':['계단의 기사','갑옷을 옮긴 까닭과 밤에 가려던 곳은?','armor',
      '갑옷을 그림 앞으로 밀고 깃발 너머의 목적지를 골라요.','깃발을 걷었을 때 그림이 어디에 비쳤나요?','깃발이 반사될 얼굴을 가렸다. 계단을 올라가도 거울 같은 문에 얼굴이 뜨지 않는다.'],
    '13.8.arrow':['유리의 기포','무엇이 시위를 태웠나? 창과 분수는 누가 움직였나?','focus',
      '창을 올려 초점을 맞춰요. 발사 원인과 두 사람을 각각 골라요.','불이 붙은 높이와 남은 그을음이 맞나요?','빛이 못 자리에서 시위를 태웠다. 창을 올린 손과 물안개를 만든 발은 따로 있었다.'],
    '14.14.shot':['두 시선','숲과 오상억의 자리에서 홍서방이 모두 보였을까?','ray','왼쪽 두 점에서 각각 홍서방까지 선을 그으세요.','같은 곳을 향해도 출발점에 따라 중간에 만나는 바위가 달라져요.','숲에서 그은 선만 부부암에 막힌다. 홍서방을 볼 수 있던 자리와 증언이 어긋난다.'],
    '18.4.ch2':['주방의 시선','약을 넣은 그릇과 시점은? 그때 주방 사람들은 뭘 했나?','vessel',
      '그릇과 시점을 짚고 아래에서 상황을 고르세요.','약을 옮겨 담았다면 어디까지 흔적이 남을까요? 그때 주방을 지켜본 사람이 있었나요?','두 그릇의 흔적이 이어졌다. 주방을 보는 눈이 없던 바로 그때였다.'],
    '19.8.reizou':['뜯긴 장부','대장에서 빠진 시체 번호는? 어느 서랍에 있었나?','ledger',
      '기록을 넘겨 보세요. 위에서 시체 번호를 골라 아래 서랍에 이으세요.','고른 번호가 다른 칸에 이미 있나요? 제본선의 숫자와 서랍 꼬리표를 대조해 보세요.','뜯긴 줄과 꼬리표 없는 칸이 이어졌다. 서랍 안은 비어 있다.'],
    '19.10.loop':['진자의 끝','다음 종은 몇 시에 울리나? 눈뜰 자리와 다친 곳, 내 이름에 대한 기억을 되짚자.','loop',
      '교수실 시계는 12시 12분. 이후 종이 한 번 울렸어요. 추를 끌어 다음 시각을 맞추세요.','문이 닫힌 때보다 나중인가요? 몸에 묻은 먼지와 이마의 상처가 생긴 자리를 나눠 보세요.','마지막 종이 첫 기억에 포개졌다. 눈을 뜨면 또다시 내 이름을 모른다.']
  };
  const key=(c,L)=>(c?.themeId||'').slice(0,2)+'.'+c?.n+'.'+L.id;
  const page=(c,L)=>plans[key(c,L)]||pages[key(c,L)];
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
  function gate(k,s){
    const f=s.flags||{},seen=(...ids)=>ids.some(id=>s.seen?.[id]);
    const has=id=>s.inv?.includes(id)||f['got_'+id];
    switch(k){
      case 'coal':return !(seen('body','scar')||f['slab.moved'])&&'탄벽과 그 옆에 떨어진 덩어리를 살펴요.';
      case 'lamp':return !(f['crack.lit']||f.z3)&&'먼저 등불로 막장 안쪽을 비춰요.';
      case 'floor':return !seen('kamado','wire1','hatch','kg','ceil','genkan','akari','front','amado')&&'집 둘레의 문과 바닥을 먼저 살펴요.';
      case 'stair':return !f.rail&&'난간에 손을 대고 떨림을 느껴요.';
      case 'stopper':return !has('hstopper')&&!f.opened&&'담뱃잎 사이를 살펴요.';
      case 'armor':return !(f.moved||f.face||seen('anatomy','kn_l','kn_l2','kn_r'))&&'회랑의 갑옷과 그림을 먼저 살펴요.';
      case 'focus':return !seen('win')&&!f.sash6&&!has('mistnote')&&'오르내리창의 유리를 먼저 살펴요.';
      case 'ray':return !(f.aim1&&f.aim2)&&'두 증인의 자리에서 각각 벼랑을 살펴요.';
      case 'vessel':return !(f['observed:ch2']||seen('yomisugi','yakan','konro'))&&'주방의 물건과 형사의 보고를 대조해요.';
      case 'ledger':return !seen('daicho')&&'서랍에 대 볼 장부를 먼저 살펴요.';
      case 'loop':return !seen('grille','westwall','door','bulb')&&'병실에서 아침의 흔적을 찾아요.';
    }
  }
  const slate='#456266',paper='#f7e7c4',umber='#815d41',shade='#d4b57e',night='#203437',light='#f3cf7d';
  const region=(x,n,width=320)=>clamp(Math.floor(n*x/width),0,n-1);
  const group=(x,y,s,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+s+'</g>';
  const rope=(x,y,X,Y,s=ink,w=2)=>line('M'+x+' '+y+'L'+X+' '+Y,s,w);
  const target=(x,y)=>dot(x,y,9,parchment,ink)+dot(x,y,5,copper);
  const tag=(x,y,label,on=false,w=60)=>rect(x-w/2,y-15,w,30,on?blue:paper,on?ink:umber,4)+word(x,y,label,on?parchment:ink);
  const centre=(i,n)=>320*(i+.5)/n;
  const initials=(labels,j,y=164)=>labels.map((s,i)=>tag(centre(i,labels.length),y,s,i===j,Math.min(94,308/labels.length-3))).join('');
  const face=(x,y,coat=teal)=>group(x,y,line('M-11 33L-8 14Q0 8 7 13L12 33Z',ink,1,coat)+dot(0,4,8,parchment)+line('M-10 3Q-7 -11 9 0L8 5L0 1L-6 5Z',ink,1,ink));
  const gear=(x,y,r=6)=>dot(x,y,r,gold,ink)+dot(x,y,r/2,ink,umber);
  const clear=(s,t)=>s?.inv?.includes(t)||s.flags?.['got_'+t];
  const pos=(n,i,start)=>i<0?start:centre(i,n);
  const sounds=['9:30','9:42','9:54','10:06','10:18','10:30'];
  const cabinet=['412','414','415','423'],drawers=['3','5','7','9'];
  const folio=[[411,3],[412,5],[413,2],[415,9],[423,4]];
  const timing=['8:40','9:20','10:40','10:50','12:20'];
  const prows=[['단고','F'],['미야케','N'],['모로이','N']];
  const trace=(j,angle)=>{
    // Test two sight lines against the projection of two separate rocks.
    const sx=35,sy=j?123:36,tx=278,ty=angle;
    const hits=[[128,62,25],[185,67,21]].filter(([x,y,r])=>Math.abs((ty-sy)*x-(tx-sx)*y+tx*sy-ty*sx)/Math.hypot(tx-sx,ty-sy)<r);
    return {sx,sy,tx,ty,hits};
  };
  const labels={
    coal:['없어진 물건','석탄이 떨어진 곳','숨을 수 있는 곳'],lamp:['뼈의 위치','갈라진 때','물방울','쇳소리'],
    floor:['입구','이어진 곳','거쳐 간 곳'],
    stair:['멈춘 층','문틈을 지난 몸집'],stopper:['마개 종류','돌려 볼 곳','내용물'],armor:['갑옷의 역할','밤에 가려던 곳'],
    focus:['발사 원인','창을 맞춘 이','분수를 밟은 이'],
    ray:['숲에서','오상억 자리에서'],vessel:['그릇','넣은 때','사람들의 시선'],
    ledger:['장부 번호','냉장 칸'],
    loop:['다음 종','눈을 뜬 자리','다친 곳','기억']
  };
  const entryPins=[[23,36],[104,35],[194,35],[276,35],[194,111],[121,111],[272,111],[154,14],[50,111]];
  const lower=[[50,153],[126,154],[285,150],[199,151]];
  // The hand explores the full twelve-hour dial. The weight compares four
  // neighbouring chimes in that sector. A time copied from the ward clock
  // is a valid hypothesis even if it falls between chimes.
  const stops=[-47,-15,15,47];
  const dial=Array.from({length:24},(_,i)=>(Math.floor(i/2)||12)+'시'+(i%2?' 반':''));
  const dialTime=v=>v==='6시 4분'?364:dial.indexOf(v)*30;
  const strikes=t=>t<0||t%30?0:t%60?1:t/60||12;
  const strikeLabel=['없음','한 번','두 번','세 번','네 번','다섯 번','여섯 번','일곱 번','여덟 번','아홉 번','열 번','열한 번','열두 번'];
  const phase=t=>t<0||t%30?-1:(t/30+3)%4;
  const sector=t=>t<0?0:Math.floor((t-1)/120)*4;
  const bob=deg=>[88+102*Math.sin(deg*Math.PI/180),60+102*Math.cos(deg*Math.PI/180)];
  function pendulum(t,angle){
    const [x,y]=bob(angle??stops[phase(t)]??0);
    const [lx,ly]=bob(-48),[rx,ry]=bob(48);
    const pendulum=rope(88,60,x,y,ink,6)+rope(88,60,x,y,gold,3)+
      dot(x,y,14,umber)+dot(x,y,11,gold)+dot(x,y,7,'#efc376',umber)+dot(x-3,y-3,2,parchment,parchment);
    const hands=t<0?rope(88,60,88,21,umber,2):
      group(88,60,rope(0,6,0,-32,copper,6),t/2)+group(88,60,rope(0,7,0,-42,ink,3),6*(t%60));
    return rect(4,4,168,184,'#5d4435',ink,14)+rect(8,8,160,176,'#302e29',gold,12)+
      line('M'+lx+' '+ly+' A102 102 0 0 0 '+rx+' '+ry,gold,2)+
      stops.map(deg=>dot(...bob(deg),6,parchment,umber)).join('')+
      pendulum+dot(88,60,57,umber)+dot(88,60,54,gold,umber)+dot(88,60,50,paper,ink)+
      each(12,j=>group(88,60,rope(0,-48,0,-40,ink,j%3?2:4),30*j)+
        group(88,60,rope(0,-48,0,-45,umber,1.5),30*j+15))+
      each(strikes(t),j=>'<g data-gong="'+j+'">'+dot(17,20+7*j,2.5,gold)+'</g>')+
      hands+gear(88,60,6);
  }
  function paint(k,idx,v,m,s){
    const [a,b,d,e]=idx,f=s.flags||{},seen=s.seen||{};
    switch(k){
      case 'coal':{
        const offset=m.coal||[[152,44],[276,94],[57,91]][b]||[159,144];
        const slab=line('M-33 -9L-7 -20L12 -13L33 -19L34 13L5 20L-25 16Z',ink,2,slate)+line('M-32 -8L-6 -2L15 -11M-6 -2L5 19',night,2);
        return rect(0,0,320,192,night,'none')+line('M13 173V20L70 8H275L307 25V169H250V57H74V173Z',ink,2,'#634f39')+
          each(10,i=>line('M'+(45+i*24)+' 14l9 21l-6 13',ink,2))+
          each(4,i=>rect(104+i*33,92,12,93,umber,ink,1))+
          line('M83 114H243M83 157H243','#8ca3a1',5)+
          (seen.scar?group(57,91,slab,-90):'')+
          group(...offset,slab+target(0,0),b===2?-90:0)+
          each(3,i=>{const x=[44,162,275][i],y=i===1?67:147;
            return rect(x-25,y-13,50,26,night,'none')+word(x,y,['탄벽','천장','외부'][i],light);
          });
      }
      case 'lamp':{
        const x=m.x??159,zone=region(x,3),y=m.y??123;
        const lit=[f.z1,f.z2,f.z3][zone];
        return rect(0,0,320,192,night,'none')+each(4,i=>rect(13+i*95,47,10,97,umber,shade))+
          line('M0 11H320V49L278 43L255 53L212 37L176 43L139 35L113 53L54 42L0 46Z',ink,1,slate)+
          (f['crack.lit']?line('M130 6l19 7l-2 7l14 13l-5 15M147 19l24 -6l18 4',b===1?light:ink,b<0?3:6):'')+
          tag(70,24,'불 나기 전',b===0,100)+tag(248,24,'불 꺼진 뒤',b===1,100)+
          each(3,j=>rect(8+j*105,99,92,29,'#242321',shade))+
          (seen.z3&&f.z3?line('M257 129L278 97M252 94Q279 93 291 123',shade,4):'')+
          line('M0 105H320M0 123H320','#859692',3)+
          '<g opacity=".32">'+dot(x,y,44,light,light)+'</g>'+gear(x,y,10)+
          word(160,78,lit?['입구 쪽','레일 사이','막장 쪽'][zone]:'미조사',parchment)+
          initials(['입구','중간','막장','없음'],a);
      }
      case 'floor':{
        return rect(13,23,296,106,'#dbc095',ink)+each(4,j=>rect(23+71*j,38,59,75,paper,umber))+
          each(3,j=>line('M'+(86+j*71)+' 26v38m0 19v34',blue,6))+
          line('M12 121H307M12 130H307',ink,4)+
          (a<0?'':(b<0?'':rope(...lower[b],...entryPins[a],copper,4))+
            (d<0?'':rope(...entryPins[a],52+71*d,98,copper,3)))+
          entryPins.map(([x,y],i)=>i===a?target(x,y):gear(x,y,6)).join('')+
          each(4,i=>tag(...lower[i],['바닥','안뜰','앞길','이웃'][i],b===i,60))+
          each(4,i=>tag(52+71*i,72,['거실','현관','툇마루','변소'][i],d===i,59));
      }
      case 'stair':{
        const steps=m.steps??Math.max(0,a)*24;
        return rect(0,0,320,192,'#f2e3be','none')+
          each(72,j=>rect(17+j*3,155-j*1.8,3.3,13,j<steps?teal:shade,umber,0))+
          each(7,i=>gear(17+i*36,145-i*21.6,4))+
          rope(17,145,233,15,umber,3)+target(17+steps*3,145-steps*1.8)+
          each(4,i=>word(i===3?222:23+72*i,i===3?70:179-i*43,(i+1)+'층'))+
          rect(249,16,60,154,'#704538',ink)+rect(255,24,48,136,parchment)+
          rect(260,24,b===0?12:b===1?29:40,136,umber,ink)+gear(267+(b===0?0:b===1?17:28),94,4)+
          (b<0?'':face(b===1?296:287,b===0?75:125,copper))+
          tag(90,32,steps+'단',false,84);
      }
      case 'stopper':{
        const dx=m.turn??(b<0?0:30);
        const x=154+(b===0||b===1?dx:0);
        const stem=b===1?dx:0;
        const y=[97,154,33][b]??97;
        return rect(31,14,256,164,'#c1b191',umber,9)+
          each(14,i=>group(47+i*17,i%2?28:158,line('M-7 0Q3 -11 11 1Q2 7 -7 0Z',umber,1,'#936442'),i*17))+
          group(stem,0,rect(130,87,48,73,'#b1ccbf',blue,8)+line('M143 98V154M168 98V154',paper,3))+
          rect(128,155,52,9,'#8cb1a8',blue,3)+
          group(x,61,line('M-52 4L-30 -29H27L52 5L26 40H-26Z',ink,2,'#b0cec8')+
            line('M-51 4H51M-30 -28L-16 4L-26 39M27 -28L16 4L27 39M-16 4L0 -27L16 4',parchment,2)+
            (a===1?dot(0,6,19,night):'')+(d===0?dot(0,6,12,paper,umber)+line('M-8 2L2 6L-2 12',umber):'')+
            rect(-30,31,60,11,gold,ink,2))+
          group(b===2?dx:0,0,line('M124 33l12 -9h37l10 9Z',ink,1,'#d5e7d8'))+
          (b<0?'':rope(73,y,241,y,copper,2)+target(184+dx,y))+
          word(64,55,'머리')+word(63,142,'줄기');
      }
      case 'armor':{
        const crossing=a===1,low=a===2;
        const x=[48,113,130,62][a]??42;
        const knight=(x,s)=>group(x,low?79:41,
          rect(-14,63,28,42,slate,ink,4)+rect(-23,18,46,55,blue,ink,11)+
          each(4,i=>line('M-19 '+(42+i*7)+'h38',shade,1))+
          dot(0,13,17,slate)+line('M-13 12H13M-10 17H10',gold)+
          line('M'+(22*s)+' -21v127',ink,4)+
          line('M'+(22*s)+' -21h'+(34*s)+'v41l'+(-34*s)+' -4Z',ink,1,copper));
        return rect(75,13,170,106,umber,ink,3)+rect(84,21,152,88,night,gold)+
          each(6,i=>dot(101+23*i,47,9,i%2?gold:paper,umber))+
          line('M92 98Q124 48 164 83T224 74',slate,13)+
          each(4,i=>rect(98-10*i,120+16*i,124+20*i,16,shade,ink))+
          knight(x,1)+knight(320-x,-1)+(crossing?rope(151,62,169,62,ink,1):'');
      }
      case 'focus':{
        const y=m.sash??154,slot=clamp(Math.round((154-y)/41),0,3);
        const focus=[171,123,81,21][slot];
        return rect(0,0,320,192,night,'none')+rect(22,13,73,164,'#8aa69e',shade)+
          each(4,i=>rope(24,31+41*i,94,31+41*i,blue,4))+
          rect(29,y-14,58,28,'#adcbc6',parchment)+target(57,y)+
          line('M110 57Q160 102 110 127L105 125Q135 98 105 59Z',gold,3,umber)+
          each(4,i=>rope(63,y,120,67+i*17,light,2)+rope(120,67+i*17,276,slot===3?38+i*33:focus,light,1.8))+
          line('M276 26Q320 81 276 142',shade,6)+rope(276,26,276,142,parchment,1)+
          gear(276,81)+(slot===3?'':dot(276,focus,5,light,gold))+
          word(157,23,'기포와 주석 잔',parchment)+word(199,174,'시위',parchment);
      }
      case 'ray':{
        const rock=(x,y,r)=>group(x,y,line('M-'+r+' 0L-'+Math.round(r*.62)+' -'+r+'H10L'+r+' -2L16 '+r+'H-15Z',ink,2,slate)+line('M-14 0L-8 -10L6 -9',shade,2));
        return rect(0,0,320,192,'#c6c8a1','none')+line('M260 0L270 50L259 104L282 125L272 192H320V0Z',teal,2,'#8aada6')+
          rock(128,62,25)+rock(185,67,21)+
          each(2,j=>{
            const {sx,sy,tx,ty,hits}=trace(j,m.lines?.[j]??116);
            const checked=j?f.aim2:f.aim1;
            const obstacle=checked&&hits[0],stop=obstacle?obstacle[0]:tx;
            const dy=sy+(ty-sy)*(stop-sx)/(tx-sx);
            return (m.lines?.[j]!=null?rope(sx,sy,stop,dy,j?blue:copper,4)+target(stop,dy):'')+gear(sx,sy,9);
          })+
          word(44,15,'숲')+word(54,146,'오상억')+word(267,164,'벼랑')+face(278,114,umber);
      }
      case 'vessel':{
        const kettle=group(65,72,dot(0,0,36,'none',ink)+rect(-37,-5,74,39,shade,ink,11)+
          line('M35 7L55 -9L59 -5L35 22Z',ink,2,gold)+line('M-30 -7h60',ink,4)+gear(0,-13));
        const flask=group(246,56,line('M-9 -16H9V9L34 46Q34 55 26 55H-26Q-34 55 -34 46L-9 9Z',blue,2,'#b2d1c9')+
          (b===2?line('M-15 22H15L32 48H-33Z',umber,2,shade):''));
        return rect(0,0,320,192,paper,'none')+kettle+flask+
          (b===0?each(4,i=>line('M'+(33+20*i)+' 126q-9 -6 0 -13q8 7 0 13',copper,2,gold)):'')+
          (b===1?line('M42 37q-10 -10 0 -20M65 32q-10 -10 0 -20M88 37q-10 -10 0 -20',teal,2):'')+
          (b===2?line('M121 67Q181 5 232 37',umber,3):'')+
          (a>=0?target(a===0?246:66,91):'')+
          (d>=0?line(['M158 154L22 79L111 46Z','M158 154L151 29H210Z','M158 154L115 164H190Z'][d],slate,1,'#e4c999'):'')+
          rect(135,9,58,23,teal)+word(164,20,'창',parchment)+
          initials(['반죽','창가','낮잠'],d,160);
      }
      case 'ledger':{
        const x=pos(4,a,160),u=pos(4,b,160);
        const row=m.folio??0;
        return rect(9,8,302,46,paper,umber)+
          each(4,i=>tag(centre(i,4),31,cabinet[i],i===a,63))+
          each(4,i=>group(centre(i,4),157,rect(-35,-26,70,51,b===i?blue:'#ae946e',ink,4)+
            rect(-26,-21,52,22,paper,ink)+word(0,-10,drawers[i]+'번')+
            rect(-13,8,26,6,gold,ink,3)))+
          rect(5,65,310,56,'#dac29b',umber,3)+
          each(5,i=>{const cx=32+i*64;
            return (i===row?rect(cx-26,68,52,50,paper,blue,3):'')+
              word(cx,81,folio[i][0])+rope(cx-19,92,cx+19,92,umber,1)+word(cx,105,folio[i][1]+'번');
          })+
          (a>=0&&b>=0?rope(x,50,32+64*row,62,copper,3)+rope(32+64*row,124,u,132,copper,3):'')+
          (a>=0?target(x,51):'')+(b>=0?gear(u,131):'');
      }
      case 'loop':{
        return pendulum(dialTime(v[0]),m.swing)+rect(182,11,123,169,'#c6b18d',ink)+rect(198,25,82,31,paper,umber)+
          word(239,41,'침대')+rect(207,76,72,52,'none',umber,4)+word(243,88,'바닥')+
          tag(242,159,'복도',b===2)+
          (b>=0?target([285,243,286][b],[44,111,151][b]):'')+
          (d===1?line('M188 76l11 -12M188 83l14 -16',copper,3):'');
      }
    }
  }
  function bind(root,c,L,state,action){
    const plan=plans[key(c,L)];
    if(plan)return bindPlan(root,c,L,state,action,plan);
    const [title,question,k,tip,retry,finish]=page(c,L);
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const options=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    const initial=state.hand||state.draft;
    const clean=a=>L.labels.map((_,i)=>options(i).includes(a?.[i])||k==='loop'&&!i&&dial.includes(a?.[i])?a[i]:null);
    let v=clean(initial),m=JSON.parse(JSON.stringify(state.wp3Trial||{})),pointer=null,inactive=false;
    const history=[],snapshot=()=>JSON.stringify({v,m});
    const block=gate(k,c.st);
    const restore=s=>{const a=JSON.parse(s);v=clean(a.v);m=a.m||{}};
    if(state.wp3Previous?.to===snapshot())history.push(state.wp3Previous.from);
    q('.wp-question').textContent=question;
    const undo=document.createElement('button');
    undo.type='button';undo.className='btn wp-undo';undo.textContent='되돌리기';action.before(undo);
    action.textContent='추리 확인';
    const canEdit=()=>!block&&!inactive&&G.Play.cur===c&&root.isConnected;
    const index=()=>v.map((x,i)=>options(i).indexOf(x));
    function pick(i,j){v[i]=options(i)[j]??null}
    const height=()=>clamp(Math.round((154-(m.sash??154))/41),0,3);
    const lift=j=>{m.sash=154-clamp(j,0,3)*41};
    function alter(id,d=1){
      const [op,t]=id.split(':'),i=Number(t);
      manual(id,perform,pick);
      if(k==='loop'&&op==='chime'){
        const t=Math.max(0,dialTime(v[0])),n=i<0?Math.ceil(t/30)-1:Math.floor(t/30)+1;
        v[0]=dial[(n+24)%24];m.turn=dialTime(v[0])/2;
      }
      if(op==='sash')lift((height()+1)%4);
      if(op==='light'){m.x=centre(((m.zone??-1)+1)%3,3);m.zone=region(m.x,3);m.y=111}
      if(op==='rail'){m.steps=((m.steps||0)+12)%84;pick(0,m.steps%24?-1:m.steps/24)}
      if(op==='folio')m.folio=((m.folio??0)+1)%folio.length;
    }
    function project(x,y,start){
      const sx=start.x,sy=start.y,drag=Math.hypot(x-sx,y-sy)>10;
      switch(k){
        case 'coal':
          m.coal=[clamp(x,34,286),clamp(y,35,167)];
          pick(1,x<101?2:x>226?1:0);
          break;
        case 'lamp':
          if(sy>143)pick(0,region(x,4));
          else{
            m.x=clamp(x,12,307);m.y=clamp(y,13,142);m.zone=region(x,3);
            if(y<53)pick(1,x<160?0:1);
          }
          break;
        case 'floor':{
          const entrance=(x,y)=>nearest(entryPins,x,y);
          if(sy>133)pick(1,nearest(lower,sx,sy).i);
          else if(entrance(sx,sy).d<24)pick(0,entrance(sx,sy).i);
          if(y>133)pick(1,nearest(lower,x,y).i);
          else if(y>53&&y<97)pick(2,region(x-16,4,288));
          else if(entrance(x,y).d<32)pick(0,entrance(x,y).i);
          break;
        }
        case 'stair':
          if(sx>=249)pick(1,y<101?0:1);
          else if(!drag&&Math.abs(sx-222)<=18&&Math.abs(sy-70)<=16){
            m.steps=72;pick(0,3);
          }
          else{
            // Snap taps to a floor, never a fraction of the next flight.
            m.steps=24*clamp(Math.round(((x-17)*3+(145-y)*1.8)/(12.24*24)),0,3);
            pick(0,m.steps/24);
          }
          break;
        case 'stopper':
          // The glass shows where it could split. Never infer its contents from a tap.
          pick(1,sy<65?2:sy>125?1:0);
          m.turn=drag?clamp(Math.round(x-sx),-49,49):30;
          break;
        case 'armor':
          pick(0,y>126?2:x>99&&x<221?1:y<54?0:3);
          break;
        case 'focus':
          if(sx<146){
            if(drag){m.sash=clamp(y,31,154)}
            else lift((height()+1)%4);
          }else {if(m.sash==null)lift(0);pick(0,0)}
          break;
        case 'ray':{
          if(sx>90||x<228)return;
          const j=sy>83?1:0;

          const observed=c.st.flags?.[j?'aim2':'aim1'];
          if(!observed){m.unseen=j;break}
          delete m.unseen;
          m.lines=m.lines||[null,null];m.lines[j]=clamp(y,18,135);
          const stopped=trace(j,m.lines[j]).hits.length>0;
          pick(j,options(j).indexOf(stopped?'바위가 막는다':'트였다'));
          break;
        }
        case 'vessel':
          if(sy>129)pick(2,region(x,3));
          else{
            pick(0,sx>150?0:1);
            if(drag)pick(1,x>=176?2:y>74?1:0);
          }
          break;
        case 'ledger':
          if(sy>=62&&sy<=124){m.folio=region(x,5);break}
          if(sy<62)pick(0,region(sx,4));else pick(1,region(sx,4));
          if(y>124)pick(1,region(x,4));else if(sy>124&&y<62)pick(0,region(x,4));
          break;
        case 'loop':
          if(sx<176){
            if(sy>=114){
              // Pull the brass weight along its arc. While held, it follows
              // the finger continuously. Only release seats the escapement.
              m.swing=clamp(Math.atan2(x-88,Math.max(1,y-60))*180/Math.PI,-47,47);
              const n=nearest(stops.map(deg=>[deg,0]),m.swing,0).i;
              v[0]=dial[(sector(dialTime(v[0]))+n+1+24)%24];
            }else{
              if(Math.hypot(x-88,y-60)<9)break;
              const deg=(Math.atan2(y-60,x-88)*180/Math.PI+450)%360;
              v[0]=dial[Math.round(deg/15)%24];
            }
          }else if(sx>=182)pick(1,y<69?0:y<133?1:2);
          break;
      }
    }
    const captions=labels;
    const {part,present,manual,contrast}=G.WavePuzzles;
    const targets={
      coal:{1:['천장','다른 곳','탄벽']},
      lamp:{0:['입구','중간','막장','어디에도 없음'],1:['불 나기 전','불 꺼진 뒤']},
      floor:{0:options(0),1:['바닥','안뜰','앞길','이웃'],2:['거실','현관','툇마루','변소']},
      stair:{0:['출발점','24단','48단','72단']},
      stopper:{1:['금박','밑동','머리']},
      armor:{0:['깃대 세우기','위로 모으기','아래로 모으기','바깥쪽']},
      focus:{0:['빛에 걸기','크리보프','숨은 사람','충격']},
      ray:{0:['위쪽','가운데','기슭'],1:['위쪽','가운데','기슭']},
      vessel:{0:['플라스크','주전자'],1:['달일 때','식힐 때','옮긴 뒤'],2:['반죽','창가','낮잠']},
      ledger:{0:cabinet,1:drawers.map(n=>n+'번')},
      loop:{0:options(0),1:['침대','방바닥','복도']}
    };
    const heading=i=>captions[k]?.[i]||L.labels[i];
    function slot(i){
      const hot=targets[k]?.[i],at=index()[i];
      const pos=k==='ray'&&m.lines?.[i]!=null?nearest([23,78,116].map(y=>[0,y]),0,m.lines[i]).i:at;
      const value=v[i];
      return part(i,heading(i),value,hot||options(i),hot?'move':'set',pos);
    }
    function perform(i,j){
      const touch=(x,y,s=x,t=y)=>project(x,y,{x:s,y:t});
      switch(k){
        case 'coal':return touch(...[[158,34],[276,94],[57,91]][j]);
        case 'lamp':return i?touch(j?228:90,25,150,28):touch(centre(j,4),166);
        case 'floor':return touch(...(i===0?entryPins[j]:i===1?lower[j]:[52+71*j,72]));
        case 'stair':return touch(17+72*j,145-43.2*j);
        case 'stopper':return touch(212,[97,154,33][j],149,[97,154,33][j]);
        case 'armor':return touch(...[[68,22],[137,72],[141,173],[36,80]][j],245,89);
        case 'focus':if(j===0&&m.sash==null)lift(0);pick(i,j);return;
        case 'ray':return touch(278,[23,78,116][j],35,i?123:36);
        case 'vessel':if(i===2)return touch(centre(j,3),160);
          if(i===0)return pick(0,j);
          if(v[0]==null){pick(1,j);return}
          return touch([63,81,245][j],[14,117,61][j],index()[0]===0?216:56,85);
        case 'ledger':return touch(centre(j,4),i?161:29);
        case 'loop':if(i)return touch(250,[41,111,158][j]);pick(0,j);m.turn=dialTime(v[0])/2;return;
      }
    }
    function reading(){
      const [a,b,d]=index(),s=c.st;
      switch(k){
        case 'coal':return b<0?'':!s.seen?.scar?'깨진 단면을 아직 보지 못했어요.':'탄벽과 석탄 덩이의 모서리를 대조해요.';
        case 'lamp':return m.y<53?!s.flags?.['crack.lit']?'천장을 아직 비추지 않았어요.':b===1?'이 가설이면 틈 안은 불에 닿지 않아요.':'이 가설이면 틈 안까지 그을려요.':
          m.zone!=null&&!s.flags?.['z'+(m.zone+1)]?'이 구간은 아직 비추지 않았어요.':'';
        case 'floor':return [v[1]||'출발지',v[0]||'입구',v[2]||'거친 방'].join(' → ');
        case 'stair':return m.steps==null?'':m.steps%24?m.steps+'단 · 층계참에서 한 번 더 올라야 다음 층이에요.':
          m.steps+'단 · '+Math.floor(m.steps/12)+'구간'+(c.st.flags?.['door.test']?'':' · 문을 조금 열어 소리도 견줘요.');
        case 'stopper':return m.turn==null?'':Math.abs(m.turn)<10?'두 부분을 포갰어요.':'이 선에서 분리한 모양이에요.';
        case 'armor':return a===1?'그림을 가린 높이를 계단에서 견줘요.':a===2?'사람이 지날 폭을 견줘요.':'';
        case 'focus':return m.sash==null?'':'창 높이 '+['0.2','0.4','0.6','0.8'][height()]+' m';
        case 'ray':return m.unseen!=null?'그 자리에 먼저 서서 시야를 확인해요.':m.lines?.some(y=>y!=null&&Math.abs(y-116)>21)?'벼랑의 사람에게 닿는 선인가요?':'왼쪽에서 끌거나 아래에서 각 선의 끝을 고르세요.';
        case 'vessel':return b<0?'':b===2?'옮긴 뒤 남는 자국을 생각해요.':'약을 옮기기 전의 주방이에요.';
        case 'ledger':return m.folio==null?'':'장부 '+folio[m.folio][0]+'호 · 냉장 '+folio[m.folio][1]+'번';
        case 'loop':return v[0]?v[0]+' · 종 '+strikeLabel[strikes(dialTime(v[0]))]:'추 한 눈금 · 30분';
        default:return '';
      }
    }
    function controls(){
      const extra={focus:['sash','창 높이 바꾸기'],stair:['rail','층계참까지 가기'],lamp:['light','다음 구간 비추기'],ledger:['folio','다음 기록 대조']};
      const aux=extra[k];
      present(tool,v.map((_,i)=>slot(i)).join('')+(aux?button(aux[0]+':0',aux[1],'wp-extra'):''));
      if(k!=='loop')readout.textContent=reading();
    }
    function draw(){
      G.WavePuzzles.artwork(svg,paint(k,index(),v,m,c.st));
      if(k==='loop'){
        const idx=index(),bell=reading();
        const [face,hits]=bell.split(' · ');
        G.WavePuzzles.gauge(readout,'chime',face,hits);
        for(const i of [0,1])G.WavePuzzles.preview(tool,i,v[i],idx[i]);
      }
      svg.setAttribute('aria-label',title+' · '+v.map(x=>x||'미정').join(' · '));
    }
    const missKey=()=>JSON.stringify([v,k==='focus'?height():k==='ray'?m.lines:null]);
    function render(){
      undo.disabled=!!block||!history.length;
      const repeated=state.wp3Miss===missKey();
      action.disabled=!!block||v.includes(null)||repeated;
      notice.classList.toggle('wp-miss',!block&&repeated);
      notice.textContent=block||(repeated?rethink():tip);
      board.hidden=!!block;
      if(!block){draw();controls()}
      G.Typeset?.apply(root);
    }
    function commit(prev,revert=false){
      const now=snapshot();
      if(now===prev){draw();return}
      if(!revert){history.push(prev);if(history.length>30)history.shift()}
      state.hand=v.slice();state.draft=v.slice();
      state.wp3Trial=JSON.parse(JSON.stringify(m));
      if(history.length)state.wp3Previous={to:now,from:history[history.length-1]};
      else delete state.wp3Previous;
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
    if(k==='loop')readout.onclick=tool.onclick;
    G.WavePuzzles.anchor(svg,()=>pointer);
    const xy=e=>G.WavePuzzles.spot(svg,e,pointer);
    function cancel(e){
      if(!pointer||e?.pointerId!=null&&e.pointerId!==pointer.id)return;
      restore(pointer.before);pointer=null;draw();
    }
    svg.onpointerdown=e=>{
      if(!canEdit()||pointer||e.button!==0||e.isPrimary===false)return;
      pointer=G.WavePuzzles.begin(svg,e,snapshot());
    };
    function drag(e,stop=false){
      if(pointer?.id!==e.pointerId||!canEdit())return;
      const {start,before}=pointer,{x,y}=xy(e);
      restore(before);
      if(x<0||x>320||y<0||y>192){if(stop)cancel();else draw();return}
      project(x,y,start,pointer);
      if(stop){
        if(k==='loop'&&start.x<176){
          delete m.swing;
          if(v[0])m.turn=dialTime(v[0])/2;
        }
        pointer=null;commit(before);
      }else draw();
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
        case 'coal':return b===0?'천장에서 내려왔다면 머리 위와 발치에 어떤 흔적이 남을까요?':b===1?'이 덩이를 옮기는 데 몇 사람이 들었나요? 운반부 곁을 지나쳐야 했을까요?':
          d===0?'밖으로 나가려면 빗장을 어느 쪽에서 풀어야 할까요?':d===1?'7번 막장의 철문을 그때 열 수 있었나요?':retry;
        case 'lamp':return a<3?'그 자리에서 등불로 확인한 것과 막장 끝의 쇳소리를 비교해요.':retry;
        case 'floor':return '‘'+v[1]+'’에서 ‘'+v[0]+'’까지 걸리는 것이 없나요? ‘'+v[2]+'’에서 잠든 어머니가 보일지 살펴요.';
        case 'stair':return '‘'+v[0]+'’까지 난간이 몇 번 떨릴까요? 그 몸집이면 경첩이 얼마나 오래 울까요?';
        case 'stopper':return '‘'+v[1]+'’에서 돌리면 어디가 떨어져 나올까요? 밑동의 흠도 견줘요.';
        case 'armor':return a===2?'길을 막는 게 목적이라면 두 깃대가 어느 쪽을 향해도 같을까요?':retry;
        case 'focus':return a===0&&m.sash!=null&&height()!==2?'빛이 맺힌 곳과 그을린 못 자리가 겹치나요?':a===0?'창을 움직인 손과 디딤돌의 자국은 각기 누구를 가리키나요?':retry;
        case 'ray':return m.lines?.some(y=>y!=null&&Math.abs(y-116)>21)?'선이 바위를 피해도 벼랑 기슭의 사람에게 닿을까요?':v[0]===v[1]?'서로 다른 출발점에서 같은 결론에 닿았나요? 중간에 만나는 바위를 따져요.':retry;
        case 'vessel':return '‘'+v[1]+'’에는 어느 그릇에 약이 있었을까요? 그때 주방을 본 사람도 따져요.';
        case 'ledger':return '‘'+v[0]+'’이 이미 장부에 있는지 살피고 찢긴 흔적과 칸 번호를 비교해요.';
        case 'loop':{
          const t=dialTime(v[0]);
          if(!strikes(t))return '바늘이 여기서 종을 칠까요?';
          if(strikes(t)>1)return '아침에도 '+strikeLabel[strikes(t)]+' 울렸나요?';
          if(t%60)return '방금 들은 반시 종에서 다음 종까지 몇 눈금인가요?';
          return b===0?'이불에 어떤 자국이 남을까요?':
            b===2?'안에서 문을 열 수 있었나요?':
            '눈을 떴을 때 이름을 알았나요?';
        }
        default:return retry;
      }
    }
    return {
      dispose,read:()=>v.includes(null)?null:v.slice(),
      check:()=>canEdit()&&!pointer&&!action.disabled,
      consistent(){
        if(k==='focus'&&index()[0]===0&&m.sash!=null)return height()===2;
        if(k==='ray'&&m.lines)return m.lines.every(y=>y==null||Math.abs(y-116)<=21);
        return true;
      },
      reject(){
        state.wp3Miss=missKey();action.disabled=true;
        notice.textContent=k==='loop'?rethink():contrast(history[history.length-1],v,v.map((_,i)=>heading(i)),rethink());notice.classList.add('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:1},{opacity:.64},{opacity:1}],{duration:350});
        notice.scrollIntoView({block:'nearest'});
      },
      win(){
        dispose();delete state.wp3Trial;delete state.wp3Previous;delete state.wp3Miss;
        board.inert=true;undo.disabled=true;
        notice.textContent=finish;notice.classList.remove('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:.66},{opacity:1}],{duration:365});
        return still()?0:720;
      }
    };
  }
  // Reconstruction sheets. Each case projects its own physical readings into
  // the original record. The same rows drive the drawing, a tap and a drag.
  // No attempt, accepted or rejected, is used to generate any of the choices.
  const plans={
    '03.3.lastSample':['채취대의 빈자리','분석지에 맞춰 병을 놓으세요. 기록이 끊긴 뒤 마지막으로 시료를 뽑은 때는 언제일까요?','sampling',
      '위에서부터 시작 시각, 간격, 시료 수량을 맞춰요.',
      '분석이 끝나야 한 줄을 적어요. 기구에 남은 시료도 수첩에 적혔을까요?',
      '기구 속 시료까지 세니 마지막 채취 시각이 드러났다.'],
    '13.4.dial':['인형의 마지막 걸음','보폭을 맞추면 몇 걸음 뒤 왼발이 문턱에 닿을까?','walker',
      '아래 자로 보폭을 맞춰요. 인형 앞뒤를 눌러 걸음을 조절해요.',
      '문턱까지 거리가 맞아도 돌아서는 발이 다를 수 있어요.',
      '왼발이 문턱에 닿자 인형이 돌아서며 실을 당겼다.'],
    '03.2.statement':['탄차의 불빛','등불을 걸고 쇳소리가 난 곳까지 탄차를 보내세요. 돌아보니 철문 앞에 누가 보였나요?','railLamp',
      '위는 등 자리, 아래는 쇳소리가 난 곳이에요. 철문 앞과 문까지의 길도 나눠 봐요.',
      '사람이 멀어졌나요, 불빛이 멀어졌나요?',
      '멀어진 것은 등불이었다. 안은 사람의 얼굴은 보이지 않았다.'],
    '07.6.night':['맞붙은 두 집','소년은 가게에서 옆집까지 어떻게 갔나요?','underfloor',
      '한 줄에 한 곳씩 짚어요.',
      '소년은 가게에서 숨은 곳을 어떻게 불렀나요? 들고 온 것과 등에 실려 나간 것을 구별해요.',
      '두 마루를 잇자 아이의 말이 길이 됐다. 이튿날 가게를 떠난 짐 안에 아이가 있었다.'],
    '07.12.tide':['마지막 숨','바닥은 언제 보이죠?','highWater',
      '수위와 버틸 곳도 짚어요.',
      '물이 빠지기 시작하면 바로 바닥이 보일까요? 차오르는 데 걸린 시간도 헤아려요.',
      '단 위에서도 발이 떴다. 물이 빠지기 시작한 뒤에도 한참을 더 헤엄쳤다.'],
    '12.1.panel':['연결문의 여섯 판','가볍게 울리고 빛도 새는 판은?','panes',
      '판 하나를 짚어 같은 자리의 울림과 옆빛을 함께 살펴요.',
      '소리는 가벼워도 빛이 들지 않는 판이 있어요.',
      '울림과 실금이 한곳에 겹쳤다. 못이 벌어진 판이 빠졌다.'],
    '12.8.bar':['줄과 창살','어느 창살의 어느 끝을 갈아야 조용할까?','bars',
      '굴에서 방을 봐요. 쇠를 두드리고 위나 아래를 짚어요.',
      '힘을 줄 수 있는 끝과 소리가 덜 퍼지는 쇠를 함께 찾아요.',
      '둔한 쇳소리에 녹이 부서졌다. 줄이 파고든 자리부터 창살이 휘었다.'],
    '13.1.crest':['검시 카드의 고리','고리를 복원하면 어느 장식과 일치할까?','wreath',
      '오른쪽 위에 잎을 맞추고 같은 고리가 있는 곳을 짚어요.',
      '한 구간에 센 잎을 고리 전체와 혼동하지 않았나요?',
      '남은 자국을 사방에 이으니 문 위의 올리브관과 포개졌다.'],
    '14.1.clown':['무도회의 빈자리','광대가 끼어든 곡은? 그때 부인은 어디 있었고 광대는 어느 문을 썼을까?','ballroom','시각을 짚고 부인을 놓으세요. 악단에서 문까지 선을 그으세요.','연필 자국은 예약과 달라요. 그때 열 수 있던 문도 확인하세요.','엇박이 울릴 때 부인은 홀을 비웠다. 빗장이 걸린 발코니를 빼면 복도만 남는다.'],
    '14.18.drift':['바람이 옮긴 거리','풍선이 버틸 시간은? 바람을 따라 어디까지 갈까?','wind','풍선을 끌어 방향을 잡으세요. 시간을 맞추고 지도에서 도착지를 짚으세요.','광고지의 부력은 꼭지가 온전할 때예요. 점원의 말과 지도의 거리를 다시 견줘요.','꼭지가 찢겨 한 시간 남짓 버틴다. 서북으로 여섯 킬로미터면 자하문 밖이다.'],
    '18.3.hide':['밤사이의 빗장','문을 잠그고 다시 연 쪽은? 그사이 어디에 숨었나?','bolts',
      '두 시점의 잠금 장치를 짚고 은신처를 고르세요.',
      '바깥에서 열쇠를 썼다면 어떤 흔적이 남을까요? 문 앞에서 보이지 않는 곳도 살펴보세요.',
      '문을 잠갔다가 풀기까지 방 안에 숨어 있을 수 있었다.'],
    '18.8.scene':['우쓰미의 문턱','무엇을 신었고 칼은 어디서 났나? 우쓰미는 왜 등을 보였나?','visitor',
      '신발과 칼을 원래 자리에 잇고 두 사람의 관계를 고르세요.',
      '빈 신발 자리와 칼집을 확인하세요. 낯선 사람에게도 안심하고 등을 보였을까요?',
      '사라진 물건은 집 안에서 가져온 것이다. 우쓰미는 손님을 경계하지 않았다.'],
    '18.9.path':['흙 위의 두 겹','먼저 찍힌 발자국은? 어디서 돌아서 어느 문에 닿았나?','garden',
      '밑에 깔린 신발 자국을 고르고 발끝을 따라 길을 이으세요.',
      '뒤축에 눌린 쪽은 어느 자국인가요? 발끝이 반대로 향하는 곳부터 문까지 따라가세요.',
      '뒤축 아래에 남은 발자국이 돌아선 자리와 돌아온 문을 잇는다.'],
    '18.10.cup':['만찬의 커피','앙금이 든 잔의 흠은 몇 개인가? 누구의 잔이었고 누가 옮겼나?','coffee',
      '크기별로 흠을 세세요. 잔의 주인과 자리를 바꾼 손을 짚으세요.',
      '잔을 옮겨도 가장자리의 흠은 그대로예요. 흠을 센 다음 평소 자리를 확인하세요.',
      '흠은 주인을 기억한다. 잔을 옮긴 손이 앙금이 향할 곳을 바꿨다.'],
    '18.11.ch5b':['정류장의 진술','세 진술은 시각표와 맞나? 샛길 왕복은 몇 분인가?','summer',
      '진술대로 시각을 짚으세요. 흰 점은 8월 차편입니다.',
      '흰 점은 실제 차편이에요. 진술과 다른 차편이 있나요? 샛길은 가미야마가 잰 구간을 확인하세요.',
      '시각표와 어긋난 말이 드러났다. 혼자 있던 시간이 왕복보다 긴 사람도 추려졌다.'],
    '19.2.corridor':['서쪽 벽의 목소리','목소리가 난 방은? 문은 어디서 열리나? 깨어난 지 몇 시간인가?','corridor',
      '방과 손잡이를 짚으세요. 분은 반올림하세요.',
      '벽 하나를 맞댄 방인가요? 복도 시각에서 고른 시간만큼 거슬러 보세요.',
      '목소리는 벽 하나 너머다. 문을 열 수 없는 사이에 시간이 흘렀다.'],
    '19.9.date':['종이가 기억한 아침','오늘은 며칠인가? 마사키가 말한 건 언제였나?','dates',
      '위에는 오늘을, 아래에는 그날을 표시하세요.',
      '신발을 싼 신문이 오늘 나온 것인가요? 호외의 날짜와 마사키가 남긴 흔적을 견줘 보세요.',
      '아침의 목소리는 오늘의 대화가 아니었다. 신문 두 장 사이에 한 달이 놓여 있다.']
  };
  // Move the evidence on the plate. Convert the whole reading only when it
  // exists. Tracks have absolute positions: no answer or "next choice" is
  // consulted while looking, moving, tapping, cancelling or undoing.
  const fineStudies={
    '03.1.report':['빠진 등 한 자루','전표의 등 번호를 짚으세요. 운반부와 등은 어디에 있고, 누가 함께 나왔나요?','lampbook','입갱부에서 같은 시각에 나온 두 사람을 찾아요.','빈 고리는 등을 아직 돌려받지 못했다는 뜻이에요. 당번은 두 손에 무엇을 봤을까요?','운반부는 사택에 있지만 등은 갱 안에 남았다. 계장이 사택으로 순사를 보냈다.','log','입갱부에서 이름 옆에 붙은 번호와 출갱 표시를 확인해요.'],
    '03.4.alibi':['목격의 빈칸','두 사건이 가능했던 때를 짚고 그때 가족이 있던 곳을 표시하세요.','times','마지막 목격부터 발견까지의 눈금을 짚어요. 대기실은 사무소에 들어요.','순사가 데려온 시각보다 앞선 행방까지 수첩으로 알 수 있을까요?','두 번째 사건 때는 네 사람 모두 감시를 받았다. 계장이 분필을 내려놓았다.','kakari','계장의 수첩에서 마지막 목격과 발견 시각을 확인해요.'],
    '03.5.lamp121':['그을린 유리통','등 번호를 맞추고 불이 꺼진 과정을 재현하세요. 주인은 왜 여기에 등을 놓았을까요?','oil','심지와 기름, 유리의 검댕을 한꺼번에 설명할 수 있나요?','그렇게 불이 꺼졌다면 어떤 자국이 남을까요? 어두운 칸에 등을 두고 들어갈까요?','한쪽 유리에만 검댕이 남았다. 명부에 적힌 주인은 철문 안에 갇혔다던 미네키치다.','lamp','꺼진 불을 다시 켜기 전에 유리와 기름을 확인해요.'],
    '03.9.motive':['마지막 교환','감독이 기다린 소식의 시각을 맞추세요. 방화와 살인으로 번 시간은 누구에게 필요했을까요?','dispatch','왼쪽은 시, 오른쪽은 분이에요. 주가와 전화 메모를 견줘요.','매도가 멈추기 전과 그 뒤, 막장을 열려던 이들의 운명은 어떻게 달랐나요?','매도가 멎고 전화가 오자 개방을 막을 이유도 사라졌다. 기쿠치가 두 메모를 접었다.','kikuchi2','승강구에서 기사가 묻는 기다림의 끝을 들어요.'],
    '07.0.call':['활자 사이의 틈','어디서 끊어야 이름이 되나요?','type','두 경계 모두 처음부터 세요.','앞뒤 경계가 겹치지 않나요? 대조표에 없는 소리가 끼었는지 살펴요.','되풀이된 일곱 글자가 세 소리로 읽힌다. 나도 모르게 그녀를 불렀다.','tw','영문 타자기의 종이와 로마자 대조표를 확인해요.'],
    '07.3.out':['좁은 목','어느 짐이 언제 나갔나요?','vase','목 안지름과 몸통 폭을 재요.','돈을 낸 때가 짐을 내간 때일까요? 몸통이 넉넉해도 머리가 먼저 지나야 해요.','장부에 두 번 적힌 꽃병은 하나였다. 목에 걸린 내 머리가 더 큰 수수께끼를 남긴다.','vase','남은 꽃병에서 목과 몸통의 폭을 각각 재요.'],
    '07.7.cipher':['손방의 나침반','‘손방’은 어느 쪽을 가리키나요?','windRose','북쪽부터 시계 방향으로 돌려요.','사전의 방위와 표지에 쓰인 말을 견줘요. 창 밑 손님이 온 날엔 누가 책을 보냈나요?','방위와 두 말의 뜻이 이어진다. 창 밑 손님은 계보를 보낸 사람이다.','dict','헌 사전에서 방향을 가리키는 글자를 먼저 살펴요.'],
    '07.10.kami':['섬의 두 표지','어느 두 표지가 마주 보나요?','shadowMap','신의 발밑부터 거리를 재요.','북쪽부터 읽은 방위인가요? 위에서 비스듬히 잰 길이와 땅 위 거리를 구별해요.','두 표지 사이에 줄 하나를 놓았다. 이제 해가 그 길이를 그릴 때를 찾는다.','eboshi','바위에서 건너편을 본 방향과 거리를 살펴요.'],
    '12.0.placard':['열쇠의 단면','핀을 지나 홈에 맞물릴 열쇠 모양은?','keys','대롱 단면과 홈 수를 바꿔 왼쪽 자물쇠와 맞춰요.','홈 수가 같아도 가운데 핀이 통과할 수 있나요?','핀은 대롱 속으로 들어가고 날은 홈에 물렸다. 벽장이 열린다.','placard','벽장에 달린 무쇠 자물쇠의 단면을 확인해요.'],
    '12.1.room1':['빗장까지의 거리','빠진 판의 크기와 사라진 물건은?','opening','판이 빠진 자리의 폭과 높이를 맞추고 사라진 물건을 골라요.','아래 빗장에 닿은 손으로 위 빗장도 뺄 수 있나요?','빗장은 그대로다. 판이 빠진 틈으로 몸을 통째로 통과시켰다.','panel_open','판을 빼고 안쪽 턱의 폭을 확인해요.'],
    '12.5.sample':['유리의 옆빛','어떤 마개가 어느 길로 돌아왔을까?','scrape','긁힌 곳과 그늘의 수를 표시하고 들어온 길을 골라요.','손톱에 걸리는 흠과 빛을 막는 빈 곳은 다른 흔적이에요.','흠은 전과 같고 빛은 고르게 지났다. 마개가 바뀐 건 아니다.','nt','머리맡 탁자 서랍을 열고 마개의 목과 줄기를 살펴요.'],
    '12.6.order':['유리공의 주문장','두 마개의 속과 겉은 어떻게 다를까?','cores','두 마개의 빈 곳을 표시하고 겉에서 구별할 표지를 골라요.','주문서에 사용하면서 생긴 흠까지 베끼라고 했나요?','빛이 지나는 길은 달라도 겉은 닮았다. 쓰면서 난 흠만은 새것에 없다.','word','주문 쪽지에 적힌 가공 부위를 먼저 읽어요.'],
    '12.7.route':['사냥꾼의 빈 시간','후작이 돌아올 때 어느 길로 고문실에 닿을까?','castle','후작의 귀환 시각을 24시간제로 놓고 탑까지 갈 길을 짚어요.','성 안으로 들어간 뒤에도 고문실까지 계속 갈 수 있나요?','낮의 사냥개도, 마당 안의 경비도 피했다. 강에서 창까지 길이 이어진다.','bush','덤불에서 들은 귀환 시각을 확인해요.'],
    '12.10.south':['구멍 두 군데','두 빈칸은 몇 글자씩일까? 꼬리 획이 남은 쪽은?','ticket','역명과 행선지의 폭을 맞추고 밑줄을 넘은 획을 표시해요.','같은 폭의 낱말이라도 아래로 빠진 획과 출발역이 모두 맞나요?','꼬리 획으로 역이 정해졌다. 그 역의 침대차 중 빈칸에 맞는 도시는 하나다.','measured','편지를 같은 필체의 낱말 위에 대어 폭을 재요.'],
    '12.12.verdict':['투과광 아래 명단','명단의 네 가지 특징은 견본과 모두 일치할까?','affidavit','조각을 돌려 맞추고 명단에 비친 가로획을 세요. 글씨도 견줘요.','종이에 쓴 획과 종이 속에서 비친 획을 따로 세었나요?','겉의 세 흔적은 맞지만 종이 안에 있어야 할 표지가 없다.','cassette','강철 상자의 비교 자료와 창가의 종이를 확인해요.'],
    '13.3.first':['은접시와 추','부인의 시야와 걸쇠를 재현하면 무엇이 드러날까?','filter','색유리를 고르고 추가 끈에 닿게 내려요. 시야의 원인과 필자도 짚어요.','색이 달라진 때와 쪽지에 남은 연필 자국을 따로 짚어요.','시야를 바꾼 잔과 걸쇠를 당긴 물은 다르다. 쪽지의 획도 주인을 찾았다.','latch','걸쇠 시연판에서 습기에 따라 달라지는 곳을 살펴요.'],
    '13.5.arcade':['바뀐 투구','누가 투구를 바꿨나? 닫힌 문과 숨소리의 원인은?','helm','별 투구를 제자리에 놓고 소매를 돌려요. 눈높이와 숨소리도 따져요.','별이 빛을 보낸 높이는 키와 다르고 숨소리가 난 때는 사망 시각과 달라요.','소매가 차례로 문을 밀었다. 숨소리가 날 때 문으로 간 사람은 없었다.','moegi','회랑의 연두 끈 갑옷에서 소매가 어디까지 닿는지 살펴요.'],
    '13.6.sounds':['건반의 배음','방울 소리의 출처와 종의 음높이, 울림의 방향은?','octave','높아진 음의 진동 수를 맞춰요. 울림이 쏠린 방향과 방울 소리도 짚어요.','창틈을 막은 뒤의 음과 문을 닫은 뒤의 울림을 구별해요.','창틈은 음높이를, 벽은 울림의 방향을 바꿨다. 방울 같은 소리는 다른 곳에서 났다.','clavier','카리용 건반에서 창을 열고 닫았을 때를 비교해요.'],
    '13.9.lawn':['장화의 발끝','두 신발을 누가 신었나? 왜 잔디를 뛰어넘었을까?','heel','장화 길이를 맞추고 발을 돌려요. 두 사람과 뛰어넘은 까닭을 골라요.','작은 장화의 뒤축과 큰 덧신 안의 가죽은 누구의 발과 맞나요?','뒤축은 발가락에 눌렸다. 두 신발 모두 주인이 아닌 사람이 신었다.','boots','발코니 아래 원예 장화의 안쪽과 길이를 확인해요.'],
    '13.10.concert':['암전 직전의 핀','핀의 빛깔은 왜 달라졌나? 암전과 기척의 원인은?','pins','두 빛 아래 핀을 견주고 불이 꺼진 원인과 기척을 골라요.','무대에서 핀이 보인 때와 어둠 속 발소리처럼 들린 때를 나눠요.','조명이 핀의 뜻을 바꿨다. 마루가 울리지 않아도 발소리 같은 맥놀이가 남았다.','pins','왕관 핀을 전등과 햇빛 아래에서 각각 확인해요.'],
    '14.5.env':['붉은 소인','네 통의 소인은 어느 우체국 것일까? 식 전날엔 무슨 일이 예고됐을까?','mainPost','마리야의 봉투를 날짜순으로 짚고 사본과 같은 소인을 고르세요.','봉투의 글자 순서와 소인 날짜를 구별하세요. 식 전날에 부친 편지에는 어떤 일이 예고됐나요?','우체국이 같다. 같은 손이 보낸 마지막 편지는 연주가 멎은 그 식장의 광경을 예고했다.','letters','피아노 위에 남은 마리야의 봉투를 살펴보세요.'],
    '14.7.when':['괘종시계의 증언','마지막 장면까지 쓰려면 빨라도 밤 몇 시였을까?','mainWatch','괘종시계에 맞춰 시침은 안쪽, 분침은 바깥쪽에서 돌리세요.','마지막으로 깨어 있던 이의 기억을 찾아보세요. 방문이 열린 때는 상한선이에요.','둘 다 잠든 뒤에야 마지막 줄을 쓸 수 있다. 자정에 문이 열리기까지 반 시간이 남는다.','clock','괘종시계 옆에서 두 사람이 마지막으로 기억한 시각을 확인하세요.'],
    '14.19.final':['마지막 신원 대조','두 여인의 신원과 관계는? 네 사람을 죽인 자는?','mainPair','이름을 한쪽에 놓으면 둘의 자리가 정해져요. 관계와 범인도 고르세요.','입술의 흉과 점자를 읽던 습관을 가려 보세요. 편지를 보낸 사람과 죽음마다 이득을 얻은 사람이 같나요?','흉터와 점자로 자매의 행적이 갈렸다. 복수의 이름에 숨어 네 사람을 죽인 자는 오상억이었다.','got_braille','안방에서 나온 책과 책갈피를 확인하세요.'],
    '14.2.wound':['거울 속 어깨','거울 속 상처를 보면 뒤에 선 사람은 어느 손을 뻗었을까?','blade','거울에 상처를 찍으세요. 핏자국 길이를 재고 손을 고르세요.','거울은 마주 보고, 뒤에 선 사람은 부인과 같은 쪽을 봐요. 팔을 교차했나요?','거울 오른편은 실제 왼어깨다. 같은 방향에서 뻗은 왼손과 짧은 핏자국이 맞는다.','blade','손수건을 펼쳐 칼끝의 핏자국을 보세요.'],
    '14.3.hide':['사라진 변장','전속력으로 어디까지 갈까? 변장을 버린 뒤 어디서 돌아 나올까?','pursuit','약도에 달린 거리를 짚으세요. 버릴 곳과 돌아올 모퉁이도 고르세요.','순사가 모퉁이를 도는 순간을 기준으로 갈 수 있는 최대 거리를 재세요. 누가 옷을 주울까요?','불빛이 끝난 뒤 내 집 담이 이어진다. 담 안으로 옷을 던지고 다른 얼굴로 돌아 나온다.','sec_open','순사가 모퉁이를 도는 시간부터 확인하세요.'],
    '14.6.night':['커튼에 닿은 빛','그림자가 없던 인원은? 누가 다시 불을 켰을까?','project','진술에 등장한 인원과 빛을 벗어난 인원을 맞춘 뒤 스위치 곁의 사람을 짚으세요.','남수가 정원에서 본 윤곽과 불이 켜진 뒤 본 얼굴을 나누세요.','방에는 셋, 커튼에는 둘. 불빛을 벗어난 은몽은 다시 불이 켜질 때 스위치 곁에 있었다.','zone','작업등으로 커튼에 그림자가 닿는 자리를 찾으세요.'],
    '14.7.hole':['천장에 걸린 시선','어느 방에서 어디까지 보일까? 편지에 적힌 순간을 골라 보세요.','passage','위층과 아래층을 맞추고 구멍으로 보인 장면만 짚으세요.','장면 수가 같아도 방이 달라지면 시야도 달라져요. 침대에 있었던 순간을 구별하세요.','수집실 구멍은 머리맡만 비춘다. 방을 옮겨 다닌 나머지 기록은 이 시야로 쓸 수 없다.','got_elegy','벽에 꽂혔던 편지를 먼저 살펴보세요.'],
    '14.8.trace':['먼지의 결','둥근 자국과 길게 빈 줄은 같은 움직임일까?','sweep','자국에 본을 대세요. 빈 줄의 양 끝을 이으세요.','발을 떼면 자국 사이에 먼지가 남아요. 둥근 자국과 긴 줄에 같은 간격이 보이나요?','구멍 곁에는 손과 무릎이 찍혔다. 길에서는 발자국 사이 먼지까지 함께 쓸려 나갔다.','lit','회중전등을 바닥 가까이 낮춰 먼지에 빛을 비추세요.'],
    '14.9.drop':['은행잎 사이로','어느 창에서 봉투가 떨어졌을까? 던진 사람은 어디로 갔을까?','drop','창을 짚고 도착 당시 방 안과 빠져나간 길을 기록하세요.','계단에서 센 방의 순서와 열린 창의 높이를 견줘요. 가지는 사람의 무게를 견뎠을까요?','창 안의 불상은 수집실의 것이다. 방은 비었고 잎이 온전했다. 열린 방문 쪽으로 사라졌다.','sujip','은행나무 위 들창 안쪽을 살펴보세요.'],
    '14.10.dagger':['커튼 두 겹','창밖의 손이 등판에 닿았을까? 그때 사람들은 어디를 봤을까?','sill','현장 치수와 팔 길이를 견주고 그 순간의 시선을 짚으세요.','두 길이를 같은 곳에서 재세요. 사람들의 시선은 칼이 발견되기 전 어디로 움직였나요?','등판은 손끝보다 멀다. 커튼 두 겹이 흔들리자 모두의 눈이 의자를 떠났다.','measure','의자에서 들창까지 거리를 재세요.'],
    '14.12.photo':['타원 안의 얼굴','세 사진은 같은 얼굴일까? 촬영 시기는 언제일까?','locket','얼굴을 포개고 배율을 맞추세요. 뒷면에서 연대를 찾으세요.','한쪽 눈만 맞추면 다른 눈과 땋은 머리는 어긋나요. 액자에 넣은 날과 찍은 날도 구별하세요.','눈 간격과 머리 끝이 함께 맞는다. 회중시계 속 얼굴은 오래된 명함판에서 잘라 냈다.','wopen','회중시계 뒷뚜껑을 열어 사진을 확인하세요.'],
    '14.13.eye':['층층대의 눈높이','딸은 어느 방석에 앉은 누구의 입술을 읽었을까?','lip','방석을 짚고 얼굴을 돌리세요. 술상에 남은 물건의 주인도 고르세요.','층층대에서 바라본 입이 식탁 건너편 사람을 향하나요? 놓인 물건도 대조하세요.','창을 등진 홍서방의 입만 정면으로 보인다. 반대편 손님의 말은 딸이 읽을 수 없었다.','sat','층층대 끝에 앉아 얼굴이 보이는 높이를 살펴보세요.'],
    '14.14.trapl':['흙 밑의 받침','흙이 끊긴 곳보다 멀리 디디면 어느 돌이 기울까?','fulcrum','단면에서 흙의 마지막 칸을 짚고 돌 위에 발을 놓으세요.','흙이 없는 칸에 받침을 놓지 않았나요? 발을 디딘 자리까지 버틸 흙이 남아 있나요?','끝돌의 무게를 받는 흙은 안쪽에만 남았다. 발을 더 내딛자 강 쪽으로 기울었다.','tilt','솔가지 아래의 흙이 어디까지 남았는지 살펴보세요.'],
    '14.15.swap':['끊긴 추적','오상억은 어느 차에 옮겨 탔을까? 그 차에 누가 있었을까?','taxi','오상억이 탄 차를 짚으세요. 운전수와 명수대로 간 여인을 대조하세요.','운전수가 내려 준 여인과 명수대에 도착한 여인은 같은 시간에 어디 있었나요?','경찰차가 멈춘 사이 오상억만 차를 바꿨다. 같은 옷의 두 여인은 서로 다른 곳에 내렸다.','wait_open','먼저 신호기에서 경찰차가 멈춘 시간을 재세요.'],
    '14.16.partner':['파나마모의 두 구멍','총알이 지난 방향은? 유서의 몫과 총을 쏜 사람은?','panama','두 자국을 이으세요. 유서로 넘어갈 몫과 벼랑에 선 사람을 고르세요.','모자 앞뒤에 구멍이 있었나요? 집을 적은 줄 뒤에 별도의 약속이 이어지는 이유도 따져 보세요.','모자 옆으로 난 구멍은 등 뒤 습격설과 맞지 않는다. 트인 자리와 장래의 재산은 오상억을 가리킨다.','hat','파나마모의 앞뒤와 양쪽 자국을 확인하세요.'],
    '14.17.seat':['신문 위의 시야','얼굴을 숨긴 채 출입문을 볼 수 있는 자리는?','coach','좌석을 짚고 문과 신문 사이의 시야를 확인하세요.','내가 볼 수 있어도 문 앞에서 나를 알아본다면 숨어 있을 수 없어요.','먼 통로 쪽에서만 신문 구멍과 문이 이어진다. 들어오는 사람은 내 얼굴을 분간할 수 없다.','paper','구멍 뚫린 신문으로 객실 시야를 살펴보세요.'],
    '14.18.cut':['윈치의 끝','줄은 당겨져 끊겼을까, 누가 손을 댔을까?','cord','자의 양 끝을 따로 밀어 올이 멎은 높이에 맞추세요.','자 양쪽이 수평이어도 올 끝에 닿아야 해요. 올마다 끊긴 높이가 얼마나 다른가요?','올이 같은 선에서 끊겼다. 그 순간 번쩍인 물체도 점원의 증언과 맞는다.','winch','윈치에 감긴 줄이 어디에서 끊겼는지 살펴보세요.'],
    '14.19.yuseo':['등잔 옆 자리','손끝이 스친 자리에서 유서를 찾으려면?','mat','손이 스친 곳을 짚으세요. 귀퉁이를 왼쪽으로 미세요.','손이 향한 곳과 들린 귀퉁이가 만나나요? 손끝이 들어갈 틈도 남겨 두세요.','등잔 쪽 짚자리가 들리며 손끝이 스친 봉투가 드러났다.','in','안방에서 여인의 손끝과 방바닥을 살펴보세요.'],
    '18.1.guests':['여행사의 봉투','가즈마는 표를 몇 장 청했나? 손님별 초대 경위는?','guests','표 수를 맞추세요. 편지에 이름이 있으면 글을, 없으면 표의 출처를 짚으세요.','초안과 받은 편지에 모두 있는 이름인가요? 편지에 없으면 여행사 봉투를 확인하세요.','처음 부탁한 표만으로는 이 손님들이 모일 수 없었다.','kazuma','가즈마가 직접 보냈다는 표부터 대조해요.'],
    '18.2.ch1':['빈 열쇠 상자','열쇠의 마지막 목격 시각은? 누가 편지를 바꿀 수 있었나?','hooks','고리 수와 시각을 맞추세요. 종이의 출처와 출입 범위도 짚으세요.','비어 있는 상자를 본 때보다 앞선 증언을 찾아보세요. 그 편지지는 누가 꺼낼 수 있었나요?','묶음이 사라질 틈은 있었지만 편지지만으로 한 사람을 지목할 수는 없다.','desk','홀 책상 안쪽 열쇠 상자에 남은 고리를 살펴요.'],
    '18.3.bell':['침대 밑의 먼지','걸레와 방울 중 어느 쪽이 먼저였나? 방울은 누구 것인가?','dust','순서를 정하세요. 원에 방울을 맞추고 주인을 짚으세요.','걸레가 방울을 피해 갔다면 결이 어디서 끊길까요? 현장의 먼지와 견줘 보세요.','먼지가 닦인 결이 그대로다. 방울을 일부러 가져다 놓은 것이다.','dust','침대 밑 방울 주변과 먼지가 닦인 면을 비교해요.'],
    '18.5.tamao':['물컵 두 시점','물이 줄었나? 가루는 어디 있었나? 불은 누가 껐나?','tray','전후 수위를 맞추세요. 가루의 위치와 불을 끈 사람도 짚으세요.','물을 마셨다면 두 눈금이 어떻게 달라질까요? 야에가 떠날 때 불은 켜져 있었나요?','물은 줄지 않았다. 가루와 불 꺼진 방을 남긴 사람의 의도가 보인다.','tray','머리맡 쟁반의 물컵과 흰 가루 자리를 먼저 확인해요.'],
    '18.7.ch3':['신사 앞의 공백','시계를 보정하면 돌아올 틈이 있었나? 쪽지의 행방과 범행 동기는?','shortcut','구간 기록은 옮겨 뒀어요. 시계 차이를 맞추고 지구사의 수첩을 대조하세요.','도착 시계가 느리면 실제로는 몇 분이 더 지났을까요? 지구사가 무엇을 보았는지도 떠올려 보세요.','시계 차이를 더하자 샛길로 돌아올 시간이 생겼다. 지구사가 본 것이 위험했다.','route_open','화장터에서 신사를 거쳐 돌아온 시간을 먼저 재요.'],
    '18.8.ch4a':['복도 끝의 시야','피카이치의 시야를 피해 내려올 수 있나? 알리바이가 확실한 둘은?','hall','금색은 계단입니다. 보이는 양끝을 짚으세요.','양쪽 계단이 어디 있는지 확인하세요. 위층에서 내려오려면 시야를 피해 갈 수 있었나요?','계단 양쪽이 시야에 든다. 몰래 내려올 길이 없다는 증언이 두 사람을 지킨다.','k3','복도에서 경부가 들은 진술을 확인해요.'],
    '19.4.room6':['간병 일지의 두 줄','누구의 지시로 언제 옮겨 왔나? 이튿날 어느 방을 향해 벽을 두드렸나?','admit','일지의 두 날짜를 맞추세요. 벽 너머의 방과 지시자를 짚으세요.','처음 입원한 날과 이 방으로 옮긴 날을 나눠 보세요. 두드린 벽 맞은편은 어느 방인가요?','바퀴 자국과 일지가 이어졌다. 벽을 두드린 소리는 나를 향한 것이었다.','nisshi','의자 옆 간병 일지의 기록을 먼저 확인해요.'],
    '19.7.statue':['미륵상 속의 빈자리','불상 속에 남은 재는 사적기의 내용과 맞나?','ash','깊이는 치, 지름은 푼으로 맞추세요. 금실은 몇 올인가요?','한 자는 열 치, 한 치는 열 푼이에요. 금실로 수놓은 물건이 탔다면 무엇이 남을까요?','꾸러미가 빠진 모양은 남았지만 불에 타고도 남을 금실이 보이지 않는다.','miroku','불상의 목 아래 빈자리와 재를 살펴요.'],
    '19.8.autopsy':['장부의 잘린 줄','그날 밤 누가 살아 나갔나? 지금 있는 병실과 대장을 고친 사람을 짚자.','register','관 속 시체와 병실의 흔적을 대조하세요.','빈 칸에서 사라진 몸과 심장 소리가 들린 몸은 같은가요? 검인 옆의 필적도 살펴보세요.','사라진 몸은 관으로, 살아 있던 사람은 병실로 이어졌다. 대장의 필적이 바꿔치기를 드러낸다.','daicho','시체 대장 제본선의 낡은 종이 끝을 살펴요.']
  };
  Object.assign(plans,fineStudies);
  function instrument(L,k,s){
    const opts=i=>L.slotOptions?.[i]||L.options||[];
    const fact=(i,name)=>[name||L.labels[i],opts(i),i];
    const range=(name,n,unit='',min=0,step=1)=>[name,scale(n,i=>+(min+i*step).toFixed(2)+unit)];
    const axis=(name,values)=>[name,values],measure=(name,n,fmt)=>[name,scale(n,fmt)];
    const peg=(j,n,x=17,w=286)=>x+j*w/(n-1);
    const pin=(v,x,y)=>v<0?'':target(x,y);
    const short=(a,fn)=>a.every(i=>i>=0)?fn(...a):'';
    const rose=(x,y,d,j,rad=31)=>dot(x,y,rad,paper,umber)+each(8,i=>group(x,y,rope(0,-rad,0,5-rad),i*45))+
      (j<0?'':group(x,y,rope(0,6,0,5-rad,copper,4)+line('M-3 '+(10-rad)+'l3 -6 3 6',copper),d));
    const scan=(x,j,h=45)=>j<0?'':rope(x,6,x,h,copper,2)+target(x,h);
    const blocks=(n,a,names,y=35,w=0)=>each(n,i=>tag(centre(i,n),y,names[i],a===i,w||Math.min(85,306/n-4)));
    const pos=(a,n)=>clamp(Math.round((a-17)*(n-1)/286),0,n-1);
    const paperPlate=()=>wall(1,1,318,190);
    const bulb=(x,y,d)=>group(x,y,dot(0,-21,7,'none',ink)+rect(-14,-14,28,33,'#f6dc9f',ink,4)+rect(-18,17,36,7,slate)+
      rect(-17,-16,34,5,umber)+dot(0,5,6,'#ecaf3c',copper)+rope(-9,-9,-9,17,umber),d);
    const cart=(x,y)=>group(x,y,rect(-17,-10,34,16,teal,ink,4)+gear(-10,8,4)+gear(10,8,4));
    const guide=(x,y,sign)=>group(x,y,rope(0,-18,0,28,ink,3)+rect(1,-16,26,16,sign?teal:copper,ink,1));
    const ripple=(x,y,n,lit)=>each(n,i=>dot(x,y,8+7*i,'none',lit?blue:shade));
    function device(rows,n,project,draw,read,note='',valid,locate){
      const top=188-43*n;
      return {
        rows,
        image:a=>paperPlate()+group(0,1,draw(a,top))+
          each(n,i=>{
            const y=top+43*i,list=rows[i][1],j=a[i];
            return rect(4,y,312,41,i%2?'#e9d6ac':'#f8e9c6','none',3)+
              word(160,y+12,rows[i][0]+'   '+(j<0?'—':list[j]),j<0?umber:teal)+ruler(list.length,j,y+31);
          }),
        point:p=>{
          const {start,x,y}=p;
          if(start.y<top&&locate)return locate(p);
          const i=start.y<top?region(start.y,n,top):clamp(Math.floor((start.y-top)/43),0,n-1);
          return [i,pos(x,rows[i][1].length)];
        },
        read:a=>read(a)||'',note,
        finish:a=>a.includes(-1)?L.labels.map(()=>-1):project(a),
        consistent:valid,
        // A legacy text record does not contain measurements. Keep that
        // record intact until its owner actually starts to remeasure.
        restore:was=>rows.map(([, ,source])=>Number.isInteger(source)?was[source]:-1)
      };
    }
    switch(k){
      case 'lampbook':{
        const names=['도메','다쓰고로','쓰네키치','미네키치','오시나','요시','간타'];
        return device([range('걸이대',7,'번',118),fact(1),fact(2),fact(3)],1,
          ([a,...v])=>[[0,2,3,4,5].indexOf(a),...v],
          ([a])=>each(7,i=>group(peg(i,7,26,268),15,word(0,0,118+i)+rope(0,15,0,40,umber,3)+dot(0,38,5,slate)))+
            (a<0?'':bulb(peg(a,7,26,268),76,0))+word(160,121,a<0?'입갱부와 전표':names[a]),
          ([a,b,d])=>a<0?'':b===3&&d===0?'사람과 등이 함께 나왔다면 당번이 본 두 손은 어땠을까요?':
            '하-'+(118+a)+'번은 '+names[a]+'의 등이에요.',
          '전표 부본에서 일련번호를 찾고 그 등의 임자와 함께 나간 사람을 입갱부에서 대조해요.',
          null,({x})=>[0,clamp(Math.round((x-26)*6/268),0,6)]);
      }
      case 'times':{

        const rows=[measure('마루야마',25,i=>hhmm(630+5*i)),measure('후루이',25,i=>hhmm(630+5*i)),...L.labels.map((_,i)=>fact(i))];
        // A single labelled timeline for each witness. Both the touch scale
        // and the alternative list edit the same five-minute mark.
        const x=i=>peg(i,25,29,262);
        return {
          rows,image:a=>paperPlate()+each(2,j=>{
            const y=22+j*93,t=a[j];
            return rect(5,y-16,310,87,j?'#e9d6ac':'#f8e9c6','none',4)+
              word(160,y,rows[j][0]+'   '+(t<0?'—':rows[j][1][t]),t<0?umber:teal)+
              rope(x(0),y+29,x(24),y+29,umber)+each(25,i=>rope(x(i),y+(i%6?24:18),x(i),y+(i%6?34:39),umber))+
              each(5,i=>word(x(6*i),y+55,hhmm(630+i*30)))+pin(t,x(t),y+29);
          }),
          point:({start,x})=>[start.y<96?0:1,clamp(Math.round((x-29)*24/262),0,24)],
          read:([a,b])=>short([a,b],(m,p)=>'두 기록 사이 '+Math.abs(m-p)*5+'분'+(m>=p?' · 사건 순서를 확인해요.':'')),
          note:'마루야마는 채취부터 발견까지, 후루이는 반장의 목격부터 보고까지예요. 대기실은 사무소에 들어요. 증언이 없는 시간은 모르는 채로 두세요.',
          finish:v=>v.includes(-1)?L.labels.map(()=>-1):v.slice(2),
          consistent:([a,b])=>a===7&&b>=19&&b<=22,
          restore:was=>[-1,-1,...was]
        };
      }
      case 'oil':{
        const owner=[-1,-1,0,1,2,3,4],names=['도메','다쓰고로','쓰네키치','미네키치','오시나','요시','간타'];
        // Old drafts used 0/45/90/135/180 degrees. Keep their saved trial
        // positions readable, and the original hand values for submission.
        const old=s.locks?.[L.id]?.wp3Case;
        const tests=['심지 내림','기름 소진','옆으로 쓰러짐'];
        if(old?.k==='oil'&&(old.at?.[1]>2||old.prev?.[1]>2))tests.push('기름 소진 · 135°','기름 소진 · 180°');
        return device([range('등 번호',7,'번',118),axis('꺼진 까닭',tests),fact(2)],2,
          ([a,b,d])=>[owner[a],b===2?2:b===0?1:0,d],
          ([a,b])=>{
            return each(3,i=>{
              const x=centre(i,3),y=i===2?46:39,angle=i===2?90:0,chosen=i===(b>2?1:b);
              const tank=rect(-13,-12,26,30,'#f6dc9f','none',2)+rect(-15,15,30,6,slate,ink,1);
              const wick=rope(0,14,0,i===0?12:1,ink,3)+rope(-16,i===0?12:1,-6,i===0?12:1,umber,4);
              const fuel=i===1?'':i===2?rect(2,-11,10,25,blue,'none',1):rect(-12,7,24,7,blue,'none',1);
              return (chosen?rect(x-49,5,98,92,'#f8e9c6',teal,6):'')+rope(x-32,63,x+32,63,umber,2)+
                bulb(x,y,angle)+group(x,y,tank+fuel+wick,angle)+word(x,81,['심지 내림','기름 소진','넘어짐'][i]);
            });
          },
          ([a,b])=>(a<0?'':names[a]+'의 등. ')+(b<0?'':b===0?'심지 손잡이가 내려가요.':b===2?'기름이 한쪽으로 쏠려요.':'흔들어도 조용해요.'),
          '반장의 작업 명부와 번호판을 대조해요. 그 상태에서 등을 흔들면 소리가 날까요?',
          null,({x})=>[1,region(x,3)]);
      }
      case 'dispatch':{
        const clock=(x,j,start)=>dot(x,49,40,paper,umber)+each(12,i=>group(x,49,rope(0,-39,0,i%3?-33:-29,ink,i%3?1:3),30*i))+
          (j<0?'':group(x,49,rope(0,5,0,-30,copper,4),30*(j+start))+dot(x,49,4));
        return device([range('시침',6,'시',10),range('분침',12,'분',0,5),fact(0),fact(1),fact(2),fact(4)],2,
        ([h,m,a,b,d,e])=>[a,b,d,h===3&&m===1?1:h===1&&m===0?0:h===3&&m===8?2:-1,e],
        ([h,m])=>clock(62,h,10)+clock(258,m,0)+word(160,51,short([h,m],(a,b)=>hhmm(600+60*a+5*b))||'시 · 분'),
        ([h,m])=>short([h,m],(a,b)=>{
          const elapsed=a*60+5*b;
          if(!s.flags?.got_stocknote&&!s.flags?.got_jiki)return '발화 뒤 '+elapsed+'분';
          const gap=elapsed-180;
          return gap===0?'대량 매도가 그친 때예요.':'매도가 멎은 때보다 '+Math.abs(gap)+'분 '+(gap<0?'빨라요.':'늦어요.');
        }),'거래소 소식과 전화, 기사 도착 중 감독이 기다리던 일을 기록에서 찾아요.',null,
        ({x,y,start})=>{
          const minute=start.x>=160,dx=x-(minute?258:62),dy=y-49;
          if(Math.hypot(dx,dy)<9)return null;
          const tick=(Math.round(6*Math.atan2(dx,-dy)/Math.PI)+12)%12;
          if(minute)return [1,tick];
          const hour=(tick+2)%12;
          return [0,hour<=5?hour:hour<9?5:0];
        });
      }
      case 'type':{
        const text='HIGUCHI',code=['HA HI FU HO SHI','KU GU KO KI KA','TSU KI CHI SHI TE'].map(v=>v.split(' '));
        const halves=([a,b])=>[text.slice(0,a+1),text.slice(a+1,b+1),text.slice(b+1)];
        const letters=(x,i)=>code[i].indexOf(x);
        return device([range('첫 경계',6,'자 뒤',1),range('둘째 경계',6,'자 뒤',1)],2,
          a=>halves(a).map(letters),
          ([a,b])=>each(7,i=>tag(31+43*i,49,text[i],false,34))+scan(52+a*43,a,74)+scan(52+b*43,b,74),
          a=>short(a,(u,v)=>u>=v?'종이띠가 겹쳐요.':halves(a).join(' / ')),
          '활자 둘이나 셋이 한 소리예요. 타자기의 대조표에서 세 토막이 모두 읽히는지 살펴요.',
          null,({x,start})=>[start.y<50?0:1,clamp(Math.round((x-52)/43),0,5)]);
      }
      case 'vase':return device([range('목 안지름',15,' cm',8,2),range('몸통 폭',15,' cm',8,2),fact(0),fact(1),fact(2)],2,
        ([a,b,d,e,g])=>[d,e,g,a<=4?1:0],
        ([a,b])=>{
          const u=8+Math.max(0,a)*2,v=8+Math.max(0,b)*2;
          return group(160,8,line('M-'+u+' 1h'+2*u+'v18C'+v+' 36 '+v+' 69 12 82h-24C-'+v+' 69 -'+v+' 36 -'+u+' 19Z',umber,2,slate)+
            rope(-u,6,u,6,light,3)+rope(-v,47,v,47,light,3))+word(50,19,'안지름')+word(271,57,'바깥 폭');
        },a=>short(a.slice(0,2),(x,y)=>x>=y?'목이 몸통만큼 넓어요. 어느 자리에 줄자를 댔나요?':'목이 몸통보다 '+(y-x)*2+' cm 좁아요.'),
        s.flags?.['vase.meas']?'줄자에 남은 두 눈금은 목 안쪽 16 cm, 몸통의 가장 넓은 곳 32 cm예요. 높이 74 cm는 세로 길이예요.':'몸통은 둘레가 아니라 가장 넓은 폭을 재요. 목은 안쪽에 줄자를 대요.',([a,b])=>a===4&&b===12);
      case 'windRose':return device([measure('손방',8,i=>45*i+'°'),fact(1),fact(2),fact(3)],1,
        ([a,...b])=>[[1,3,5,7].indexOf(a),...b],
        ([a])=>rose(160,72,45*a,a,48)+word(160,14,'북')+word(160,133,'남')+word(90,72,'서')+word(230,72,'동'),
        ([a])=>a<0?'':'북쪽에서 '+45*a+'° 돌렸어요.','북쪽에서 시작해 한 바퀴를 여덟 방위로 나눠요.',
        null,({x,y})=>[0,(8+Math.round(Math.atan2(x-160,72-y)*4/Math.PI))%8]);
      case 'shadowMap':return device([range('방위각',21,'°',100),range('수평 거리',16,' m',18,0.2),fact(0),fact(1)],2,
        a=>a.slice(2),([a,b])=>rose(65,49,100+a,a,36)+rope(125,21,125,79,umber,4)+rope(125,79,292,79,umber)+
          (b<0?'':rope(125,21,217+5*b,79,teal,3)+target(217+5*b,79)),
        ([a,b])=>[a<0?'북쪽에서 시계 방향':(100+a)+'°',b<0?'땅 위 거리':(18+.2*b).toFixed(1)+' m'].join(' · '),
        s.flags?.['b.jizo']?'바위 밑에서 맞은편 언덕을 재니 북쪽부터 시계 방향으로 109°, 땅 위로는 20.4 m였어요.':'줄자는 땅 위에 놓고 나침반은 북쪽에서 읽어요.',
        ([a,b])=>a===9&&b===12);
      case 'keys':return device([axis('대롱 단면',['납작','속이 참','속이 빔']),range('날의 홈',6,'개')],2,
        ([a,b])=>[a===0?0:a===1?2:b===1?1:b===3?3:-1],
        ([a,b])=>dot(53,51,37,night,ink)+dot(53,51,23,shade,gold)+dot(53,51,7,ink)+
          each(3,i=>group(53,51,rect(-4,-30,8,13,shade,shade),120*i))+
          (a<0?'':a===0?rect(111,44,48,14,gold,ink):dot(136,51,22,gold,ink)+(a===2?dot(136,51,10,paper,ink):dot(136,51,10,umber)))+
          rect(172,36,99,27,gold,ink)+dot(281,49,21,gold)+dot(281,49,12,paper)+each(Math.max(0,b),i=>rect(181+i*16,35,7,14,paper,umber,0)),
        a=>short(a,(x,y)=>x===0?'날이 납작해 핀 앞에서 멈춰요.':x===1?'대롱 속 쇠와 핀이 맞닿아요.':y===1||y===3?'핀은 지나가요. 날의 홈 '+y+'개를 고리와 견줘요.':'꾸러미에 이 모양의 대롱과 홈이 함께 있나요?'),
        '왼쪽의 핀과 바깥 고리를 따로 보세요. 오른쪽 두 눈금으로 열쇠의 속과 날을 바꿔 끼울 수 있어요.');
      case 'opening':return device([range('틈의 폭',8,' cm',5,5),range('틈의 높이',10,' cm',15,5),fact(2)],2,
        ([a,b,d])=>[b>=a?1:2,a<4?1:0,d],
        ([a,b])=>each(6,i=>rect(81+41*(i%2),4+31*Math.floor(i/2),39,29,'#775036',umber,1))+
          (a<0||b<0?'':rect(83,94-0.65*(15+b*5),0.8*(5+a*5),0.65*(15+b*5),night,gold,1))+
          each(2,i=>rect(153,15+56*i,25,7,gold,ink))+rope(193,15,193,76,umber)+word(247,20,'1.9 m')+word(247,75,'0.3 m'),
        a=>short(a.slice(0,2),(u,v)=>(5+u*5)+' × '+(15+5*v)+' cm · 빗장 사이 160 cm'),
        '빠진 판의 가로와 세로를 그대로 옮겨요. 구멍으로 팔만 넣어도 빗장이 모두 풀리는지 생각해요.',([a,b])=>a===2&&b===5);
      case 'scrape':return device([axis('흠의 위치',['꼭대기','머리','금박','목','줄기','밑동','없음']),range('어두운 층',4,'겹'),fact(2)],2,
        ([a,b,p])=>[a===5?0:1,b===0?0:1,p],
        ([a,b])=>group(160,9,line('M-20 0H20L32 17 13 35 10 80H-10L-13 35-32 17Z',blue,2,'#dff0de')+
          rope(-12,37,12,37,gold,7)+each(Math.max(0,b),i=>dot(0,12+i*7,7,teal,blue))+
          (a<0||a===6?'':rope(-16,3+15*a,16,15*a,copper,3)))+word(54,43,'옆빛')+line('M85 24L221 40 85 53Z',gold,1,'#f5ce693d'),
        ([a,b])=>b<0?'':b?'빛 가운데 어두운 층이 '+b+'겹 보여요.':'빛이 끊기지 않고 유리를 통과해요.',
        '어두운 층은 속이 비어 빛이 끊긴 자리예요. 겉에 생긴 흠은 따로 보고, 문을 사이에 둔 종소리도 떠올려요.');
      case 'cores':return device([range('견본 속 빈 곳',5,'칸'),range('주문품 속 빈 곳',5,'칸'),fact(2)],2,
        ([a,b,d])=>[+(a>0),+(b>0),d],
        a=>each(2,i=>group(80+160*i,7,rect(-11,27,22,53,'#a9cdca',umber,3)+dot(0,29,27,'#abd4d0',teal)+
          rope(-19,47,19,47,gold,5)+(a[i]<0?'':each(a[i],j=>rect(-10,11+j*9,20,8,night,paper,0))))),
        a=>short(a.slice(0,2),(x,y)=>x&&y?'두 모형 모두 안에 공간이 있어요.':x||y?'한쪽에만 공간이 있어요.':'두 모형 모두 속이 찼어요.'),
        '빈 곳이 없으면 0칸이에요. 비워 둔 크기는 자유예요. 주문한 모양과 쓰다가 생긴 흔적을 구별해요.');
      case 'castle':{
        const gates=[[39,61],[125,61],[204,61],[281,61]];
        return device([range('귀환 시각',12,'시',12),fact(0)],1,
          ([a,b])=>[b,a===10?1:0],
          ([a,b])=>rect(8,6,304,104,a>=6?night:'#9da98a',umber)+each(3,i=>rect(21+74*i,25,53,49,shade,ink))+
            rect(194,27,72,52,umber,ink)+each(3,i=>rect(198+i*23,18,13,16,umber,ink))+line('M279 24V92H310',light,4)+
            link([145,92],gates[b],light)+blocks(4,b,['정문','틈','계단','절벽'],121)+
            (a<0?'':dot(35+21*a,15,8,a>=6?paper:gold)),
          ([a,b])=>a<0?'':(a===0?'정오':(a<6?'오후 ':'밤 ')+a+'시')+(b<0?'':' · '+opts(0)[b]+'에서 출발'),
          '후작이 돌아올 시각을 기준으로 삼아요. 정오는 12시, 자정 직전은 23시예요. 마당에서 끝나는 길과 창까지 닿는 길을 가려요.',null,({x})=>[1,region(x,4)]);
      }
      case 'ticket':{
        const cuts=[['Lyon','Est','Nord','Austerlitz','Montparnasse'],['Marseille','Metz','Cannes','Nice','Brest']];
        const lookup=(i,n,d,station)=>cuts[i].findIndex((v,j)=>v.length===n+1&&+/[gyjpq]/.test(v)===d&&(!i||[0,1,0,0,4][j]===station));
        const paper=(x,n,b)=>group(x,3,rect(0,0,147,90,'#efe3cc',umber,4)+
          (n<0?'':each(n+1,i=>rect(9+11*i,23,10,32,night,shade)))+rope(8,56,140,56,umber)+
          (b===1?line('M25 51q0 21 -9 11',blue,3):''),0);
        return device([range('역명 폭',12,'자',1),range('행선지 폭',10,'자',1),axis('역명 꼬리 획',['없음','남음']),axis('행선지 꼬리 획',['없음','남음'])],2,
          ([a,b,d,e])=>[lookup(0,a,d),lookup(1,b,e,lookup(0,a,d))],
          ([a,b,d,e])=>paper(9,a,d)+paper(164,b,e)+word(85,80,'역')+word(237,80,'행선지'),
          ([a,b,d,e])=>short([a,b],(x,y)=>'역명 '+(x+1)+'자 · 행선지 '+(y+1)+'자'+(d<0||e<0?'':lookup(0,a,d)<0?' · 역명과 맞는 획을 찾아요.':lookup(1,b,e,lookup(0,a,d))<0?' · 이 역의 노선과 견줘요.':'')),
          '아래로 길게 내려오는 획을 세요. 역명은 Lyon, Est, Nord, Austerlitz, Montparnasse예요. 목적지는 Marseille, Metz, Cannes, Nice, Brest예요.');
      }
      case 'affidavit':return device([measure('조각 회전',4,i=>i*90+'°'),range('명단의 가로획',4,'개'),fact(0),fact(1)],2,
        ([a,b,c,d])=>[c,d,a===3?0:1,b===0?1:0],
        ([a,b])=>line('M51 8H155V91H21V41L37 37 33 26 45 24Z',umber,2,paper)+
          each(4,i=>rope(57,24+15*i,138,24+15*i,teal))+
          (a<0?'':group(36,24,line('M-15 -16H15L9 0 -3 2 1 13 -15 17Z',copper,2,shade),90*(a-3)))+
          rect(187,6,113,86,'#e8eacb',teal)+
          (b>0?rope(243,22,243,78,teal,3)+each(b,i=>rope(226,34+i*13,260,34+i*13,teal,3)):''),
        ([a,b])=>b<0?'':'명단에 비친 가로획 '+b+'개','왼쪽 위 모서리의 들쭉날쭉한 결을 이어요. 오른쪽에는 견본이 아닌 명단 자체에 비친 가로획만 표시해요.');
      case 'filter':return device([axis('유리',['맑음','푸른빛','노란빛','붉은빛']),range('추의 높이',6,'단',1),fact(1,'시야가 달라진 원인'),fact(3)],2,
        ([a,b,c,d])=>[a===2?0:2,c,b===4?0:3,d],
        ([a,b])=>dot(69,49,42,[paper,'#80a4b5',gold,'#bd6d59'][a]||paper,umber)+
          each(3,i=>dot(44+i*25,46,12,(i===2?['#9a372a','#533945','#7e3526','#ca674c']:['#d8bb73','#779493',gold,'#c96848'])[a]||'#bea884'))+
          rope(200,74,305,74,ink,3)+(b<0?'':rope(250,2,250,14+b*12,umber)+dot(250,14+b*12,12,slate))+word(146,85,'끈'),
        ([a,b])=>b<0?'':b===4?'추의 밑면이 끈에 걸쳐요.':b<4?'끈 위에 틈이 남아요.':'추가 끈 아래로 지나갔어요.',
        '유리 색을 바꿔 접시 위에서 눈에 띄는 것을 찾아요. 오른쪽은 습기에 따라 늘어지는 머리카락에 달린 추예요.');
      case 'helm':return device([axis('별 투구',['가죽 갑옷','연두 끈','진홍 끈']),measure('소매 회전',5,i=>i*45+'°'),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,b===2?0:3,d],
        ([a,b])=>each(3,i=>group(51+94*i,45,rect(-21,-15,42,49,[umber,teal,copper][i],ink,5)+dot(0,-24,15,slate)+
          (i===a?word(0,-24,'✦',light):'')+group(0,6,rect(-7,-46,14,44,shade,ink,3),i<=a||b<0?0:b*45)))+
          rope(286,8,286,90,ink,5)+dot(281,50,5,gold),
        ([a,b])=>short([a,b],(i,d)=>'소매 '+(2-i)+'벌 · '+45*d+'°'+(i===2?' · 문 쪽 소매가 움직이지 않아요.':d===2?' · 소매 끝이 문에 닿아요.':' · 문까지 틈이 남아요.')),
        '투구의 드림 끈과 갑옷을 짝지어요. 그림이 겹쳐 보인 눈높이는 키와 달라요. 수첩에 적힌 차이도 반영해요.',
        ([a])=>a===0);
      case 'octave':return device([range('같은 시간의 진동',7,'회',1),axis('울림이 모인 곳',['등 뒤','왼쪽','정면','오른쪽']),fact(0)],2,
        ([a,b,c])=>[c,a===3?0:2,b===3?0:2],
        ([a,b])=>each(2,j=>{const n=j?a+1:2;return each(n,i=>line('M15 '+(24+j*49)+'m'+i*186/n+' 0q'+46.5/n+' -27 '+93/n+' 0t'+93/n+' 0',j?copper:teal,2))})+
          dot(258,47,22,shade,ink)+line('M253 25L258 19L263 25',ink,2,shade)+(b<0?'':ripple([258,229,258,287][b],[69,47,22,47][b],2,true)),
        ([a])=>a<0?'':'원래 진동 2회, 새 진동 '+(a+1)+'회','같은 시간에 진동이 두 배면 한 옥타브 높아요. 위쪽이 건반이에요. 앉은 사람을 기준으로 들린 쪽을 짚어요.');
      case 'heel':return device([range('장화 안쪽 길이',14,' cm',15),axis('발가락 방향',['위','오른쪽','아래','왼쪽']),fact(0),fact(1),fact(2)],2,
        a=>a.slice(2),([a,b])=>group(106,47,rect(-17,-37,34,74,umber,ink,13)+rect(-13,13,26,18,shade))+
          (b<0?'':group(217,48,rect(-13,-26,26,51,teal,ink,12)+dot(0,-24,11,paper),90*b))+
          (a<0?'':rope(135,10,135,10+(a+15)*2.8,copper,4)),
        ([a,b])=>b<0?'':b===2?'발가락이 접힌 뒤축을 향해요.':'뒤축 안의 눌린 자리를 확인해요.',
        '왼쪽 장화의 앞코는 위, 접힌 뒤축은 아래예요. 오른쪽 발의 흰 점이 발가락이에요. 눌린 곳을 견줘요.',([a,b])=>a===5&&b===2);
      case 'pins':return device([axis('암전 직전',['햇빛','전등','무대 암전']),axis('이튿날 낮',['햇빛','전등','무대 암전']),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,a===1?0:1,d],
        a=>each(2,i=>group(81+i*158,44,rect(-73,-38,146,80,a[i]===2?night:a[i]===1?'#e4b56c':paper,umber,4)+each(2,j=>
          group(j?30:-30,0,line('M0 -23L19 0 0 23 -19 0Z',ink,2,a[i]<0?shade:a[i]===2?slate:j||a[i]===1?'#8b242e':'#7b8f41')+rope(-6,-6,0,-14,light,3))))),
        a=>short(a.slice(0,2),(x,y)=>x===y?'같은 조명이에요.':x===2||y===2?'어둠 속에선 색을 읽을 수 없어요.':'같은 핀의 색을 양쪽에서 견줘요.'),
        '각 쌍에서 왼쪽은 알렉산드라이트, 오른쪽은 루비예요. 핀 하나가 빛에 따라 초대장의 어떤 대답으로 읽히는지 살펴요.',([a,b])=>a!==b&&b===0);
      // 14.5 — the date order, not the order the envelopes were handed over,
      // determines which prediction belongs to the eve of the ceremony.
      case 'mainPost':{
        const seals=['가','나','다'],dates=['5/9','5/4','5/6'];
        const named=['첫 편지','그다음','식 전날'];
        const order=a=>a.slice(0,3);
        return {
          rows:[...named.map(v=>axis(v,seals)),fact(0,'공통 소인')],
          image:a=>paperPlate()+each(3,i=>{
            const x=centre(i,3);
            return rect(x-45,7,90,50,'#a23b31',ink,4)+line('M'+(x-45)+' 10l45 33 45 -33',gold)+
              dot(x,31,15,parchment,ink)+word(x,31,seals[i])+
              (order(a).includes(i)?dot(x+34,47,6,light,umber):'')+
              word(x,74,named[i])+tag(x,101,a[i]<0?'—':seals[a[i]]+' · '+dates[a[i]],a[i]>=0,94);
          })+word(160,134,'사본과 같은 우체국')+initials(opts(0),a[3],166),
          point:({x,y,start,at})=>{
            if(start.y>123)return [3,region(x,3)];
            const j=region(start.x,3),o=order(at);
            if(start.y>60){
              const to=region(x,3);
              return o[j]>=0&&o[to]>=0&&to!==j?[[j,o[to]],[to,o[j]]]:null;
            }
            const to=y>60&&y<=123?region(x,3):o.indexOf(-1);
            const slot=to<0?0:to,old=o.indexOf(j);
            if(old===slot||old>=0&&(to<0||o[slot]<0))return null;
            return old<0? [slot,j]:[[old,o[slot]],[slot,j]];
          },
          read:a=>new Set(order(a).filter(i=>i>=0)).size<order(a).filter(i=>i>=0).length?'같은 편지가 두 자리에 놓였어요.':
            order(a).includes(-1)?'봉투를 짚으면 소인 날짜가 보여요.':'아랫줄에서 두 봉투를 끌어 자리를 바꿀 수 있어요.',
          note:'정란의 사본은 마리야보다 앞서 부친 편지예요. 마리야의 봉투만 늘어놓고, 소인은 네 통 모두 견주어요.',
          finish:([a,b,d,s])=>[s,[2,1,0][d]??-1],
          consistent:([a,b,d])=>a===1&&b===2&&d===0,
          restore:([s,d])=>[-1,-1,[2,1,0][d]??-1,s]
        };
      }
      // 14.7 — the testimony describes a single night. The old evidence
      // record already stores twelve-hour dial digits, without a meridiem.
      case 'mainWatch':{
        const clockPoint=(i,r)=>[106+r*Math.sin(i*Math.PI/6),96-r*Math.cos(i*Math.PI/6)];
        const hours=scale(12,i=>(i||12)+'시'),mins=scale(12,i=>i*5+'분');
        const two=n=>String(n).padStart(2,'0');
        return {
          rows:[axis('시침',hours),axis('분침',mins)],
          image:([h,m])=>paperPlate()+dot(106,96,92,umber,ink)+dot(106,96,87,paper,gold)+dot(106,96,53,parchment,shade)+
            each(12,i=>word(...clockPoint(i,73),i*5,copper)+word(...clockPoint(i,40),i||12,teal))+
            (h<0?'':rope(106,96,...clockPoint(h,28),teal,5))+
            (m<0?'':rope(106,96,...clockPoint(m,59),copper,3))+gear(106,96,6)+
            word(258,29,'밤')+word(258,62,'안쪽 시침',teal)+tag(258,91,hours[h]||'—',false,85)+
            word(258,125,'바깥 분침',copper)+tag(258,155,mins[m]||'—',false,85),
          point:({x,y,start})=>{
            if(start.x>201||Math.hypot(x-106,y-96)<10)return null;
            const ring=+(Math.hypot(start.x-106,start.y-96)>53);
            return [ring,(12+Math.round(Math.atan2(x-106,96-y)*6/Math.PI))%12];
          },
          read:([h,m])=>'밤 '+(hours[h]||'—시')+' '+(mins[m]||'—분'),
          note:'밤에 들은 종소리와 잠든 때를 구별하세요. 안쪽은 한 시간, 바깥쪽은 5분씩 움직여요.',
          finish:([h,m])=>h<0||m<0?[-1,-1,-1,-1]:[...(two(h||12)+two(m*5))].map(Number),
          restore:([a,b,d,e])=>{
            const h=10*a+b,m=10*d+e;
            return [a>=0&&b>=0&&h>=1&&h<=12?h%12:-1,d>=0&&e>=0&&m%5===0?m/5:-1];
          }
        };
      }
      // 14.19 — assigning one name also moves the other. Keep the two
      // historical identity slots in the record for saves and the ending.
      case 'mainPair':{
        const names=opts(0),place=['아랫목','명수대'];
        return {
          rows:[fact(0,'아랫목에 있던 사람'),fact(2,'두 사람의 관계'),fact(3,'네 사람을 죽인 자')],
          image:([a,b,d])=>paperPlate()+
            each(2,i=>tag(80+i*160,22,names[i],false,119)+word(80+i*160,58,place[i])+
              tag(80+i*160,87,a<0?'—':names[a^i],a>=0,117))+
            initials(opts(2),b,128)+initials(opts(3),d,171),
          point:({x,y,start,at})=>{
            const j=region(start.x,2);
            if(start.y<45)return [0,j^(y>44?region(x,2):0)];
            if(start.y<105)return [0,at[0]<0?j:1-at[0]];
            return start.y<150?[1,region(x,2)]:[2,region(x,3)];
          },
          read:([a])=>a<0?'이름을 짚으면 아랫목에 놓여요.':'아랫목은 '+names[a]+', 명수대는 '+names[1-a],
          note:'위의 이름을 자리로 끌거나 놓인 이름을 짚어 서로 바꾸세요. 아래 두 줄은 두 사람의 관계와 네 죽음의 범인이에요.',
          finish:([a,b,d])=>[a,a<0?-1:opts(1).indexOf(names[1-a]),b,d],
          restore:([a,e,b,d])=>[a>=0&&e>=0&&opts(1)[e]!==names[a]?a:-1,b,d]
        };
      }
      case 'blade':return device([axis('거울 속 위치',['왼쪽','가운데','오른쪽']),range('칼끝에서',8,'치'),fact(1,'등 뒤에서 뻗은 손')],2,
        ([a,b,c])=>[[1,2,0][a],c,b<5?0:1],
        ([a,b,c])=>rect(8,5,134,90,'#b9ded9',umber,6)+word(75,18,'거울')+
          face(75,37)+rect(32,55,86,33,teal,ink,9)+each(3,i=>mark(45+30*i,64,i===a))+
          (c<0?'':rope(c===0?21:129,90,c===0?45:105,64,copper,4))+
          line('M160 42L179 31H277V54H179Z',slate,2,'#fff7e5')+rect(276,23,10,37,umber)+
          (b<0?'':rect(160,39,16*b,6,copper,copper))+each(8,i=>rope(160+16*i,61,160+16*i,71))+
          word(175,84,'칼끝')+word(271,84,'자루'),
        ([a,b,c])=>a<0?'거울에 비친 어깨를 짚으세요.':b<0?'비수에 피가 묻은 길이를 재세요.':c<0?'팔을 엇갈리지 않고 뻗는다면?':'피 묻은 길이 '+b+'치, 기록한 손은 '+opts(1)[c],
        '의사가 짚은 쪽과 마주 본 거울 속 어깨를 구별하세요. 한 눈금은 한 치예요. 뒤에 선 사람은 팔을 엇갈리지 않았다고 가정해요.',
        ([a,b])=>b===1,({x})=>x<150?[0,clamp(Math.round((x-45)/30),0,2)]:[1,clamp(Math.round((x-160)/16),0,7)]);
      case 'pursuit':{
        const point=i=>i<0?null:i<=8?[42+104*(2*i)/17,26]:[146,26+5*(2*i-17)];
        return device([range('출발점에서',17,' m',0,2),fact(1),fact(2)],1,
          ([a,b,d])=>[a===0?0:a<=8?1:2,b,d],
          ([a,b,d])=>line('M42 103V26H146V96',slate,13)+rect(57,44,71,54,shade,ink)+
            word(94,69,'집')+word(24,106,'가')+word(23,26,'나')+word(152,11,'다')+word(149,115,'라')+
            word(232,31,'순사 3 m/s')+word(232,57,'나 6 m/s')+word(232,83,'나 → 다 17 m')+word(232,111,'다 → 라 14 m')+
            (a<0?'':target(...point(a)))+(b<0?'':dot([23,92,93][b],[72,10,43][b],5,teal))+
            (d<0?'':pin(d,[43,146,146][d],[78,96,26][d])),
          ([a])=>a<0?'‘나’에서 출발해요.':'내가 '+(a*2)+' m를 갈 동안 순사는 '+a+' m를 달려요.',
          '‘나’에서 출발해 ‘다’를 돌아요. 함께 출발한 순사가 ‘나’에 닿는 순간까지 멈추지 않고 달립니다.',
          ([a])=>a*2===5*6,({x,y})=>[0,nearest(scale(16,point),x,y).i]);
      }
      case 'project':return device([range('그때 방 안',5,'명'),range('빛을 벗어난 수',5,'명'),fact(2)],2,
        ([a,b,d])=>[a-b-1,b>0?1:0,d],
        ([a,b])=>rect(8,4,304,89,night,slate,4)+rect(76,10,229,77,light,gold,2)+
          each(Math.max(0,a),i=>group(i<b?22+(i%2)*28:100+52*(i-Math.max(b,0)),28+(i<b&&i>=2?26:0),face(0,0,i<b?slate:ink))),
        a=>a[0]<0?'남수와 은몽이 말한 인물을 함께 세어 보세요.':a[1]<0?'커튼에 비치지 않는 사람은 몇 명인가요?':short(a.slice(0,2),(x,y)=>y>x?'방 안의 인원보다 많아요.':'커튼에 남은 형체 '+(x-y)+'개'),
        '밝은 부분이 커튼이에요. 남수의 시선은 정원에서 현관으로 이동합니다. 불이 켜지기 전과 후를 나눠 보세요.',([a,b])=>a===3&&b<=a);
      case 'passage':{
        const events=['기상','군상','점심','춤','서재','대화','정문','잠듦'];
        const board=device([fact(0,'구멍 위'),fact(1,'시선 끝'),...events.map(v=>axis(v,['빼기','표시']))],2,
          ([a,b,...v])=>[a,b,[3,5,8].indexOf(v.reduce((p,n)=>p+n,0))],
          a=>each(8,i=>tag(41+i%4*79,25+Math.floor(i/4)*46,events[i],a[i+2]===1,74)),
          a=>a[0]<0||a[1]<0?'평면도와 베개 위 구멍을 견주세요.':a[2]<0?'위쪽에서 편지의 장면을 고르세요.':'선택한 장면 '+a.slice(2).filter(Boolean).length+'개',
          '편지의 순서대로 줄였어요. 한 장면을 표시하면 나머지는 빈칸으로 남아요. 다시 짚으면 표시를 지워요.',
          a=>a.slice(2).every((v,i)=>!!v===[0,5,7].includes(i)),
          ({x,y,at})=>{const j=2+region(y,2,102)*4+region(x,4);return [j,at[j]===1?0:1]});
        return board;
      }
      case 'sweep':return device([axis('자국의 본',['발가락','손과 무릎','구둣발']),axis('선의 시작',['창','벽','문']),axis('선의 끝',['방 가운데','창','구멍'])],2,
        ([a,b,d])=>[a===1?1:0,b===2&&d===2?1:0],
        ([a,b,d])=>rect(6,3,307,90,'#c29c6d',umber)+each(98,i=>dot(12+(37*i)%293,9+(i*23)%78,1,paper,shade))+
          link([[147,12],[157,85],[24,49]][b],[[157,48],[147,12],[287,48]][d],paper)+
          dot(287,48,9,night)+dot(24,49,8,parchment,ink)+word(24,23,'문')+word(146,18,'창')+word(155,80,'벽')+
          (a<0?'':each(4,i=>dot(246+16*i,69+6*(i%2),a===1?6:3,teal)))+word(260,20,'구멍'),
        ([a,b,d])=>a<0?'첫 눈금에서 눌린 자국을 고르세요.':short([b,d],()=>b===0&&d===1?'시작과 끝이 한자리예요.':'선 사이에도 발 모양이 남아 있나요?'),
        '그림에서 양 끝을 이으세요. 선을 긋기 어렵다면 아래 눈금을 쓰세요.',
        null,({x,y,start})=>{
          const from=[[147,12],[157,85],[24,49]],to=[[157,48],[147,12],[287,48]];
          // A trace has no arrow. Normalise a reverse stroke to the same record.
          if(start.x>225||start.x>83&&start.x<219&&start.y>29&&start.y<65)
            return [[1,nearest(from,x,y).i],[2,nearest(to,start.x,start.y).i]];
          return [[1,nearest(from,start.x,start.y).i],[2,nearest(to,x,y).i]];
        });
      case 'drop':return device([range('계단에서 차례',3,'번째',1),range('들창 높이',3,'층',1),fact(1),fact(2)],2,
        ([a,b,c,d])=>[2-a,c,d],
        ([a,b])=>each(3,i=>each(3,j=>rect(18+i*72,6+j*30,67,26,i===a&&2-j===b?light:slate,umber)))+
          word(262,16,'계단부터')+rope(257,90,257,28,umber,4)+each(5,i=>dot(232+i*13,39+i%2*9,13,teal,ink))+
          (a<0||b<0?'':rope(52+72*a,80-30*b,276,90,copper,3)),
        ([a,b])=>short([a,b],(x,y)=>'복도에서 '+['남수의 방','응접실','수집실'][x]+', '+(y+1)+'층'),
        '왼쪽부터 계단에 가까운 방이에요. 위층에서 아래로 내려가며 창을 맞추세요. 봉투를 던졌을 때와 도착한 때는 달라요.',a=>a[1]===1,
        ({x,y})=>[[0,region(x,3,216)],[1,2-region(y,3,92)]]);
      case 'sill':{
        // A draft from 196 used sill height, fingertip position, blade side
        // and the direction people looked. Let that trial finish as saved.
        if(s.locks?.dagger?.wp3Case?.at?.length===4)return device([range('마당에서 창대까지',11,' m',1,.1),axis('손끝',['창밖','커튼','의자','탁자']),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,b>=2?0:1,d],
        ([a,b])=>rect(9,5,302,91,night,ink)+rope(113,92,113,70-Math.max(a,0)*4,shade,15)+
          rect(145,8,14,79,copper,umber)+rect(216,25,9,58,shade,gold)+rect(215,56,43,7,shade)+face(36,47)+
          (b<0?'':rope(45,65,[89,148,215,285][b],42,light,5)),
        ([a,b])=>b<0?'':b<2?'손끝과 등판 사이에 틈이 남아요.':'팔이 천을 통과했어요.',
        '치수는 정원 바닥을 기준으로 읽어요. 커튼을 그대로 두고 손을 뻗었어요.',([a,b])=>a===5&&b===1);
        // The cut is physically on the back. Use that observation once as
        // the origin. Compare the same horizontal scale in both directions.
        const cm=v=>48+v*20;
        return device([range('창에서 등판까지',12,' cm',0,10),range('팔 길이',12,' cm',0,10),fact(2,'그때 사람들의 시선')],2,
          ([a,b,d])=>[0,b>=a?0:1,d],
          ([a,b])=>rect(7,4,306,90,night,ink)+rope(48,11,48,88,shade,5)+
            each(12,i=>rope(cm(i),30,cm(i),37,parchment))+word(26,27,'창',light)+
            (a<0?'':rope(48,16,cm(a),16,parchment,3)+rect(cm(a),8,7,68,umber,light)+rect(cm(a),62,33,6,umber,gold)+
              dot(cm(a),45,5,copper,light))+
            rect(60,23,7,61,'#87302c',copper)+rect(70,23,7,61,'#87302c',copper)+
            face(27,50)+ (b<0?'':rope(48,45,cm(b),45,light,6)+dot(cm(b),45,5,gold))+
            word(169,79,'창에서 시작 · 한 칸 10 cm',parchment),
          a=>short(a.slice(0,2),(x,y)=>x>y?'손끝에서 등판까지 '+((x-y)*10)+' cm가 남아요.':x===y?'손끝이 등판에 닿아요.':'손끝이 등판을 지나쳐요.'),
          '등판 뒷면의 칼자국을 기준으로 재세요. 창을 넘어 온몸을 기울이지 않고 팔만 뻗었을 때를 견줘요.',
          ([a,b])=>a===9&&b===7,
          ({x,start})=>[start.y<34?0:1,clamp(Math.round((x-48)/20),0,11)]);
      }
      case 'locket':{
        const portrait=(x,z,color)=>'<g transform="translate('+x+' 49) scale('+z+')"><ellipse cy="-8" rx="19" ry="23" fill="none" stroke="'+color+'" stroke-width="2"/>'+
          each(2,i=>dot(i?7:-7,-11,2,color,color))+rope(-4,3,4,3,color)+each(5,i=>dot(4*i,14+5*i,3,color,color))+'</g>';
        return device([measure('가로 이동',11,i=>(i-5)*4+'칸'),range('배율',5,'%',60,10),range('촬영 후',8,'년',5,5)],2,
          ([a,b,d])=>[a===6&&b===2?0:1,d>=3?0:1],
          ([a,b])=>word(52,18,'명함판')+word(234,18,'시계')+dot(160,49,43,parchment,gold)+portrait(164,.8,umber)+
            portrait(a<0?276:140+a*4,b<0?1:.6+b*.1,teal),
          ([a,b])=>short([a,b],(x,y)=>x!==6?'두 눈의 중심이 양옆으로 어긋나요.':y!==2?'눈 사이 간격과 땋은 머리 길이를 견주세요.':'두 눈과 머리 끝이 포개져요. 찍은 때도 짚으세요.'),
          '가로 이동은 첫 눈금, 크기는 다음 눈금이에요. 세 번째 줄에서 사진 뒷면의 시기와 가장 가까운 값을 고르세요.',
          a=>a[2]===5,({x})=>[0,Math.abs(x-164)<=6?6:clamp(Math.round((x-140)/4),0,10)]);
      }
      case 'lip':return device([axis('얼굴 방향',['창 쪽','아래쪽','계단 쪽','위쪽']),axis('앉은 방석',['창 쪽','계단 쪽']),fact(1,'방석 주인')],2,
        ([a,b,d])=>[b,d],
        ([a,b])=>word(34,49,'계단')+each(4,i=>rect(62+i*10,26,8,46,slate))+rect(152,26,51,46,umber)+word(290,49,'창')+
          each(2,i=>group(i?127:226,49,dot(0,0,16,i===b?light:paper,umber)+
            group(0,0,rope(11,-5,19,0,copper,4)+rope(19,0,11,5,copper,4),i===b&&a>=0?90*a:i?0:180)))+
          (b<0?'':rope(67,50,b?106:206,50,teal,2)),
        ([a,b])=>b<0?'원은 방석, 화살촉은 얼굴 방향이에요.':a<0?'얼굴이 향하는 쪽으로 미세요.':a===2?'계단 쪽으로 입이 향해요.':'입술의 옆이나 뒤가 보여요.',
        '두 사람은 술상 양편에 마주 앉았어요. 계단에서 누구의 입술이 보일까요?',
        a=>a[0]===2,({x,y,start})=>{
          const seat=+(start.x<174),dx=x-start.x,dy=y-start.y;
          return Math.hypot(dx,dy)<10?[1,seat]:[[1,seat],[0,Math.abs(dx)>=Math.abs(dy)?(dx>0?0:2):(dy>0?1:3)]];
        });
      case 'fulcrum':return device([range('받침 끝',10,'번째',1),range('발 위치',10,'번째',1)],2,
        ([a,b])=>[+(b>a&&b>=7)],
        ([a,b])=>rect(10,74,300,20,blue)+rect(8,45,18+30*Math.max(0,a),48,umber)+
          each(2,i=>rect([11,69][i],12,[49,55][i],34,slate,ink,8))+group(198,40,rect(-24,-8,132,14,slate,ink,6),a>=0&&b>a&&b>=7?7:0)+
          (a<0?'':line('M'+(22+a*30)+' 46l-9 19h18Z',gold,3,light))+(b<0?'':line('M'+(18+30*b)+' 3v23m-6 -6l6 6 6 -6',copper,3))+
          rope(16,74,304,74,shade,1)+each(10,i=>rope(10+i*30,53,10+i*30,69,paper,1))+line('M204 50h96v21H204Z',paper,1,'none')+word(94,84,'육지',paper)+word(269,84,'강',paper),
        a=>short(a,(x,y)=>y>x?'받침 밖으로 '+(y-x)+'칸 나가요.':'발밑을 흙이 받치고 있어요.'),
        '하얗게 두른 곳은 흙이 사라진 자리예요. 왼쪽부터 세어 마지막 받침을 놓고 그 위의 돌을 시험하세요.',
        ([a,b])=>a===6&&b>a,({x,y})=>[y>43?0:1,clamp(Math.round((x-18)/30),0,9)]);
      case 'taxi':{
        // Keep the old five-coordinate draft if the user has started it.
        // New boards use the completed signal proof without re-entering it.
        if(s.locks?.swap?.wp3Case?.at?.length===5)return device([range('정지 신호 시작',4,'초',-40,40),range('다시 출발',4,'초',-40,40),fact(0),fact(1),fact(2)],2,
        a=>a.slice(2),
        ([a,b,d])=>line('M8 70H310M159 3V95',slate,34)+guide(140,28,a===b)+cart(49,70)+
          (d<0?'':cart([245,80,160][d],d===2?32:70))+word(227,21,'표지 전환'),
        a=>short(a.slice(0,2),(x,y)=>'경찰차가 멈춘 시간 '+(y-x)*40+'초'),
        '택시가 지나고 남북 신호가 멎은 순간이 0초예요. 표지의 한 주기 전체가 아니라 경찰차가 선 구간을 옮겨요.',
        ([a,b])=>a===1&&b-a===1);
        const cars=['둘째 택시','경찰차','전차'];
        return {
          rows:[fact(0,'오상억이 탄 차'),fact(1,'그 차의 운전수'),fact(2,'명수대의 여인')],
          image:([a,b,d])=>paperPlate()+word(57,17,'첫 택시')+word(228,17,'신호가 멎은 동안')+
            line('M43 54H286',slate,30)+cart(44,54)+
            (a<0?'':link([44,54],[123+76*a,54],gold))+
            each(3,i=>group(123+76*i,54,rect(-25,-11,50,22,[teal,blue,umber][i],ink,5)+
              each(i===2?3:2,j=>rect(-18+13*j,-7,10,13,parchment,ink,1))))+
            (a<0?face(44,30):face(123+76*a,30))+
            each(3,i=>tag(123+76*i,89,cars[i],i===a,74))+
            each(2,i=>tag(80+i*160,128,['뺨에 자국','낯선 운전수'][i],i===b,140))+
            each(2,i=>tag(80+i*160,171,['은몽','옷이 같은 타인'][i],i===d,140)),
          point:({x,y,start})=>start.y<108?x<84?null:[0,clamp(Math.round((x-123)/76),0,2)]:[start.y<149?1:2,region(x,2)],
          read:([a,b,d])=>a<0?'첫 택시에서 옮겨 탈 차를 짚으세요.':b<0?'임경부가 현관에서 본 운전수는?':d<0?'첫 차의 여인은 어디서 내렸나요?':'첫 택시에서 '+cars[a]+' 쪽으로 옮겼어요.',
          note:'먼저 구한 신호 시간 동안 두 차의 승객을 추적하세요. 가운데 줄은 운전수, 맨 아래는 명수대로 간 여인이에요.',
          finish:a=>a.slice(),restore:a=>a.slice()
        };
      }
      case 'panama':{
        const pts=scale(8,i=>[158+88*Math.sin(i*Math.PI/4),51-38*Math.cos(i*Math.PI/4)]);
        return device([measure('첫 자국',8,i=>45*i+'도'),measure('맞은편',8,i=>45*i+'도'),fact(1,'유서의 권리'),fact(2,'홍서방을 쏜 이')],2,
          ([a,b,...v])=>[+(a%4===2),...v],
          ([a,b])=>'<ellipse cx="158" cy="51" rx="90" ry="38" fill="#ebc772" stroke="#67432f"/><ellipse cx="158" cy="51" rx="58" ry="23" fill="#c38b43"/>'+
            word(40,18,'앞')+word(40,83,'뒤')+each(8,i=>mark(...pts[i],a===i||b===i))+link(pts[a],pts[b],ink),
          ([a,b])=>short([a,b],(x,y)=>Math.abs(x-y)===4?'두 점을 이은 선이 중심을 지나요.':'두 점을 잇자 중심에서 비껴나요.'),
          '위가 모자 앞이에요. 두 자국을 이으면 중심을 지날까요? 집 외에 어떤 권리가 적혔나요?',
          ([a,b])=>Math.abs(a-b)===4,
          ({x,y,start,at})=>{const u=nearest(pts,start.x,start.y).i,v=nearest(pts,x,y).i;return u!==v?[[0,u],[1,v]]:[at[0]<0||at[1]>=0?0:1,v]});
      }
      case 'coach':return device([range('문에서 몇째 줄',5,'번째',1),axis('좌석',['창가','통로'])],2,
        ([a,b])=>[a===4?b:2],
        ([a,b])=>rect(6,4,308,91,night)+rect(7,61,11,29,light)+
          each(5,i=>word(67+52*i,76,(i+1)+'',light)+each(2,j=>rect(48+52*i,12+24*j,37,18,teal,shade,4)+rope(44+52*i,10,44+52*i,58,shade,3)))+
          (a<0||b<0?'':rope(13,77,67+52*a,20+24*b,light,3)+target(67+52*a,20+24*b)),
        a=>a[0]<0||a[1]<0?'위는 창가, 아래는 통로 쪽이에요.':a[0]<4?'문에 선 사람의 눈이 신문 위로 마주쳐요.':a[1]?'유리창과 신문 구멍이 한 줄에 놓여요.':'등받이가 겹쳐서 유리창이 가려져요.',
        '왼쪽 아래의 밝은 문으로 승객이 들어와요. 신문을 내리지 않고도 얼굴을 볼 수 있는지 시험하세요.',null,
        ({x,y})=>[[0,clamp(Math.round((x-67)/52),0,4)],[1,y<32?0:1]]);
      case 'cord':return device([range('자 왼쪽',7,'칸'),range('자 오른쪽',7,'칸')],2,
        ([a,b])=>[+(a===b)],
        ([a,b])=>rect(7,4,306,92,night)+each(19,i=>rope(57+i*11,90,57+i*11,44+(i%3),i%2?gold:shade,5))+
          each(7,i=>rope(24,15+10*i,36,15+10*i,light,2)+rope(283,15+10*i,296,15+10*i,light,2))+
          pin(a,32,75-a*10)+pin(b,288,75-b*10)+(a<0||b<0?'':rope(32,75-a*10,288,75-b*10,'#f4f5da',3)),
        ([a,b])=>short([a,b],(x,y)=>'자 양 끝의 높이 차이는 '+Math.abs(x-y)+'눈금이에요.'),
        '자의 양 끝을 올에 대세요. 당겨져 끊긴 실도 길이가 고를까요?',([a,b])=>a===3&&b===3,
        ({x,y,start})=>[start.x<160?0:1,clamp(Math.round((75-y)/10),0,6)]);
      case 'mat':return device([axis('손의 방향',['머리맡','문','발치','반닫이']),range('들어 올린 폭',5,'칸')],2,
        ([a,b])=>[a===2?0:a===3?1:2],
        ([a,b])=>rect(20,8,249,86,shade,ink)+each(15,i=>rope(21+i*16,9,21+i*16,92,umber,1))+
          rect(79,20,65,61,paper,umber,5)+dot(93,50,14,slate)+
          (a<0?'':rope(128,46,[63,133,240,138][a],[40,6,73,93][a],copper,5))+
          (b<0?line('M253 93h15V78Z',umber,1,parchment):line('M268 93h-'+(20*b)+'l'+20*b+' -'+(20*b)+'Z',umber,1,parchment))+
          rope(205,64,239,64,ink,2)+word(291,47,'등잔')+word(146,17,'문')+word(154,82,'반닫이'),
        ([a,b])=>short([a,b],(x,y)=>x===2&&20*y>30?'모서리 아래에 손이 들어가요.':'손끝 너머의 가장자리를 살펴요.'),
        '발치에 등잔이 있어요. 손끝이 닿은 짚자리를 들어 보세요.',a=>a[1]>=2,
        ({x,y,start,at})=>start.x>205&&start.y>46&&(start.x-x>9||at[0]>=0&&start.x>248&&start.y>68)?[1,clamp(Math.round((268-x)/20),0,4)]:[0,nearest([[63,40],[133,6],[240,73],[138,93]],x,y).i]);
      case 'guests':{
        const invitations=['가필','여행사 봉투','표 없이 옴','원래 청'];
        return device([range('원래 부탁',7,'장'),...L.labels.map(x=>axis(x,invitations))],1,
          ([n,...a])=>a.map(x=>[2,2,1,0][x]),
          ([n,...a])=>each(4,i=>group(39+i*80,52,
            rect(-34,-32,68,55,paper,umber,3)+word(0,-11,['고세','부부','도이','단고'][i])+
            (a[i]<0?'':word(0,10,['가필','봉투','없음','원문'][a[i]],teal))+
            (a[i]===1?line('M-29 25l29 18 29 -18',umber):'')))+
            each(Math.max(n,0),i=>rect(29+i*45,108,32,18,teal,ink,2)),
          ([n,...a])=>n<0?'':'가필 '+a.filter(x=>x===0).length+'곳, 봉투 '+a.filter(x=>x===1).length+'묶음',
          '원래 청과 봉투의 문구가 달라요. 다마오가 부른 사람에게도 여행사 표가 갔는지 확인해요.',
          ([n,...a])=>n===2&&a[0]===0&&a[1]===1&&a[2]===1);
      }
      case 'hooks':return device([range('고리',10,'개',6),range('마지막 목격',7,'시',18),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,b===5?1:b<5?0:2,d],
        ([a,b])=>rect(6,6,200,84,umber,ink)+each(Math.max(0,a+6),i=>group(22+i%5*40,20+Math.floor(i/5)*27,
          line('M-7 -4V2q4 11 12 0',a<0?umber:light,3)))+rose(258,50,180+30*b,b,35),
        ([a,b])=>short([a,b],(x,y)=>'한밤까지 '+(6-y)+'시간'),
        '고리 수는 열쇠가 걸려 있었던 자국으로 세요. 저녁 시각은 24시간제로 옮겨요.',a=>a[0]===6);
      case 'dust':return device([axis('먼저 닿은 것',['걸레','방울']),range('방울이 닿은 줄',7,'번째',1),fact(1)],2,
        ([a,b,c])=>[a,c,a===0?1:0],
        ([a,b])=>rect(13,6,294,87,slate)+each(7,i=>rope(35+i*41,6,35+i*41,93,shade,1))+dot(158,56,18,'none',gold)+
          (a<0||a===1&&b<0?'':each(6,i=>{
            const y=27+i*9,x=35+41*b;
            return a===0?rope(19,y,301,y,paper,2):
              (x-24>19?rope(19,y,x-24,y,paper,2):'')+(x+24<301?rope(x+24,y,301,y,paper,2):'');
          }))+
          (b<0?'':group(35+41*b,49,dot(0,-11,9,'none',gold)+dot(0,7,16,gold)+rope(-10,12,10,12,umber,3))),
        ([a,b])=>short([a,b],(x,y)=>y!==3?'방울이 동그란 자국과 어긋나요.':x?'닦인 결 사이에 빈 자리가 생겨요.':'방울 양쪽의 결이 이어져요.'),
        '금빛 원은 먼지에서 뜬 자국이에요. 세로줄은 왼쪽부터 세세요.',a=>a[1]===3);
      case 'tray':return device([range('야에가 나갈 때',11,'부'),range('발견했을 때',11,'부'),axis('흰 가루',['컵 안','쟁반 위','주전자']),fact(0)],2,
        ([a,b,c,d])=>[d,+(a===b),+(c===1)],
        a=>each(2,i=>group(i*155+13,1,rect(7,84,130,11,ink,umber,4)+rect(27,9,59,74,paper,slate,5)+
          (a[i]<0?'':rect(29,81-7*a[i],55,7*a[i],'#6b9399','none'))+each(11,j=>rope(26,81-7*j,35,81-7*j,ink,1))+
          (i&&a[2]>=0?each(12,j=>dot([45,101,8][a[2]]+j*1.8,[59,87,66][a[2]]-j%3,2,'white',shade)):''))),
        a=>short(a.slice(0,2),(x,y)=>x<y?'물 높이가 '+(y-x)+'부 올랐어요.':'물 높이 차이 '+(x-y)+'부'),
        '같은 컵을 두 시점에 그렸어요. 스탠드를 마지막으로 본 사람과 컵에 남은 양을 비교해요.',([a,b])=>a===8&&b===8);
      case 'shortcut':{
        const path=device([range('골짜기에서 신사',21,'분',5),range('머문 시간',11,'분'),range('시계 보정',9,'분'),fact(0),fact(1)],3,
        ([a,b,c,d,e])=>[d,e,10+5+a+b+18<=40+c?1:0],
        ([a,b,c])=>each(3,i=>word([42,160,275][i],17,['골짜기','신사','뒷문'][i]))+rope(22,43,299,43,umber)+
          rect(22,37,40,12,umber)+(a<0?'':rect(62,37,4*(a+5),12,teal))+
          (b<0||a<0?'':rect(62+4*(a+5),37,4*b,12,copper)+rect(62+4*(a+5+b),37,72,12,slate))+
          (c<0?'':target(22+(40+c)*4,43)),
        a=>short(a.slice(0,3),(x,y,z)=>'걸린 시간 '+(33+x+y)+'분, 허용 시간 '+(40+z)+'분'),
        '화장터에서 골짜기까지 10분, 신사에서 뒷문까지 18분이에요. 출발은 6시 6분, 도착 시계는 6시 46분이었어요.',
        ([a,b,c])=>a===3&&b===5&&c===4);
        // Only carry the verified walk across. An existing trial takes priority in bindPlan.
        if(s.flags?.route_open){
          const prior=path.restore;
          path.restore=was=>[3,5,...prior(was).slice(2)];
          path.note='고세와 확인한 두 시간을 옮겼어요. '+path.note;
        }
        return path;
      }
      case 'hall':return device([range('시야 왼쪽 끝',7,'칸'),range('시야 오른쪽 끝',7,'칸'),fact(1),fact(2)],2,
        ([a,b,c,d])=>[a===0&&b===6?0:a>1?1:b<4?2:3,c,d],
        ([a,b])=>rect(9,7,302,82,slate)+each(7,i=>rect(22+40*i,16,34,26,i===0||i===6?light:paper,umber))+
          (a<0||b<0?'':line('M160 83L'+(39+40*a)+' 21H'+(39+40*b)+'Z',gold,2,'#f6d5695e'))+dot(160,83,5,light),
        ([a,b])=>short([a,b],(x,y)=>x>y?'시야의 양끝이 뒤바뀌었어요.':'시야에서 벗어나는 칸 '+(6-y+x)+'곳'),
        '복도 양쪽 끝의 금빛은 계단이에요. 문 앞에 앉은 눈으로 계단과 나머지 방문을 훑어요.',
        null,({x,start})=>[start.x<160?0:1,clamp(Math.round((x-39)/40),0,6)]);
      case 'admit':return device([range('옮겨 온 밤',10,'일',15),range('눈뜬 아침',10,'일',15),range('두드린 벽 너머',6,'호',4),fact(1)],3,
        ([a,b,c,d])=>[b-a===1?2:1,d,[1,3,4].indexOf(c)],
        ([a,b,c])=>each(6,i=>tag(centre(i,6),27,String(4+i),i===c,45))+
          (c>=0?rope(centre(2,6),48,centre(c,6),48,teal,3):''),
        a=>short(a.slice(0,2),(x,y)=>y<=x?'밤이 지나면 일지의 날짜가 바뀌어요.':'날짜 간격 '+(y-x)+'일'),
        '일지의 첫 줄은 밤이고 다음 줄은 아침이에요. 칸막이와 벽의 방향은 다릅니다.',([a,b])=>a===4&&b===5);
      case 'ash':return device([range('구멍 깊이',11,'치',5),range('구멍 지름',10,'푼',29),range('재 속 금실',5,'올')],3,
        ([a,b,c])=>[+(c===0),+(a+5===10&&b+29===33)],
        ([a,b])=>word(44,31,'단면')+rect(83,4,220,51,umber,ink,6)+
          (a<0||b<0?'':rect(83,28-(b+29)/2,(a+5)*14,b+29,parchment,shade,4)),
        a=>short(a.slice(0,2),(x,y)=>'깊이 '+(x+5)+'치, 지름 '+((y+29)/10).toFixed(1)+'치'),
        '한 자는 열 치, 한 치는 열 푼이에요. 재에 남은 금실도 따로 살펴요.');
      case 'register':{
        const record=device([range('사라진 번호',14,'호',410),range('냉장 칸',9,'번',1),fact(1),fact(2),fact(3)],2,
        ([a,b,...v])=>[a===4?1:0,...v],
        ([a,b])=>each(9,i=>rect(10+i%3*46,6+Math.floor(i/3)*30,41,26,i===b?teal:shade,ink,3)+
          rope(22+i%3*46,17+Math.floor(i/3)*30,39+i%3*46,17+Math.floor(i/3)*30,ink,2))+
          rect(166,9,142,79,paper,umber)+word(237,29,'제본선')+word(237,61,(a<0?'—':410+a)+' / '+(b<0?'—':1+b)),
        a=>short(a.slice(0,2),()=>s.flags?.reizou_open?'앞서 확인한 냉장 기록과 비교하세요.':'제본선에 남은 획을 번호와 대조해요.'),
        '새 장부에 실린 번호와 떨어져 나간 줄을 구별하세요. 냉장 칸은 왼쪽 위부터 번호순이에요.',a=>a[1]===6,
        ({x,y})=>x<155?[1,region(y,3,96)*3+region(x,3,152)]:[0,pos((x-165)*2,14)]);
        if(s.flags?.reizou_open){
          const prior=record.restore;
          record.restore=was=>[4,6,...prior(was).slice(2)];
          record.note='열어 본 냉장 칸과 시체 번호를 옮겼어요. '+record.note;
        }
        return record;
      }
    }
  }
  const scale=(n,fn)=>Array.from({length:n},(_,j)=>fn(j));
  const hhmm=t=>[Math.floor(t/60)%24,t%60].map(n=>String(n).padStart(2,'0')).join(':');
  const wall=(x,y,w,h)=>rect(x,y,w,h,'#e7cf9e',umber,5)+rect(x+4,y+4,w-8,h-8,'none',shade,3);
  const mark=(x,y,on)=>on?target(x,y):dot(x,y,5,paper,umber);
  const link=(from,to,col=blue)=>!from||!to?'':rope(...from,...to,col,3)+target(...to);
  const atRow=(x,y,items,cols,dy=46)=>clamp(Math.floor(y/dy),0,Math.ceil(items/cols)-1)*cols+region(x,cols);
  const ruler=(n,j,y)=>rope(17,y,303,y,umber,2)+each(n,i=>{
    const x=17+i*286/(n-1);return rope(x,y-6,x,y+6,i===j?copper:ink,1.5)+(i===j?target(x,y):'');
  });
  const notch=(x,n)=>clamp(Math.round((x-17)*(n-1)/286),0,n-1);
  // Specific evidence needed to draw a comparison, never a count of props.
  // An alternate observation or a previously entered mark remains usable.
  function missing(c,L){
    const k=plans[key(c,L)]?.[2],s=c.st,seen=s.seen||{},f=s.flags||{};
    const recent=s.locks?.[L.id];
    if(recent?.wp3Case||recent?.hand?.some(Boolean)||recent?.draft?.some(Boolean))return '';
    const any=(...ids)=>ids.some(id=>seen[id]);
    const current=fineStudies[key(c,L)];
    if(current&&!seen[current[6]]&&!f[current[6]])return current[7];
    switch(k){
      case 'sampling':return !seen.orsat&&'시료를 뽑은 간격이 남은 분석지를 먼저 살펴요.';
      case 'walker':return !(seen.dust||f.measured)&&'인형이 지나간 자리의 먼지를 살펴요.';
      case 'highWater':return !clear(s,'tide')?'물때 메모를 먼저 살펴요.':
        !(f.jutt||s.phase==='flood'||s.phase==='dark')&&'굴 안이 아직 고요해요. 막힌 구석에서 물이 들기 시작하는 순간을 살펴요.';
      case 'panes':return !(f.tap&&f.sun)&&'연결문을 두드리고 창에서 아침 빛을 들여요.';
      case 'bars':return !(f.tap&&f.feel)&&'창살의 울림과 손끝의 감촉을 현장에서 견줘요.';
      case 'wreath':return !any('genkan','fountain','rose','bark','gate')&&'검시 카드와 견줄 저택의 장식을 하나 살펴요.';
      case 'ballroom':return !seen.prog?'악단이 남긴 연주 순서를 살펴보세요.':!clear(s,'card')?'벽난로 선반의 춤 카드를 확인하세요.':!f.bolt&&'서쪽 발코니 문에서 빗장이 풀린 때를 확인하세요.';
      case 'wind':return !seen.clerk?'옥상의 점원에게 풍선의 상태를 물어보세요.':!seen.map&&'옥상 전망 안내에서 거리와 방향을 확인하세요.';
      case 'bolts':return !any('ojindoor','renketsu','akiko')&&'방문이나 연결문의 잠금쇠를 살피거나 아키코의 증언을 들어요.';
      case 'visitor':return !any('slippers','rack','kesho')&&'신발이 놓인 자리나 경대에 남은 물건을 먼저 살펴요.';
      case 'garden':return !any('fp1','fp2','fp3')&&'젖은 흙에 남은 자국을 먼저 살펴요.';
      case 'coffee':return !any('pikacup','kayocup')&&'잔 가장자리에 흠이 있는지 식탁에서 먼저 살펴요.';
      case 'summer':return !clear(s,'timetable')&&'정류장에서 이번 달 시각표를 확인해요.';
      case 'corridor':return !any('d七','d六','plate7','plate6','clock')&&'문에 달린 표지나 복도의 시계를 확인해요.';
      default:return false;
    }
  }
  function experiment(c,L,k){
    const s=c.st, seen=s.seen||{},f=s.flags||{},has=id=>clear(s,id);
    if(fineStudies[key(c,L)])return instrument(L,k,s);
    const options=i=>L.slotOptions?.[i]||L.options||[],row=(name,choices)=>[name,choices];
    const question=(name,i)=>row(name,options(i)),id=a=>a.slice(),calc=(i,f)=>a=>a.map((v,j)=>j===i&&v>=0?f(v):v);
    const route=(i,points,x,y)=>[i,nearest(points,x,y).i];
    const top=(arr,value,y=25)=>initials(arr,value,y);
    switch(k){
      case 'sampling':
      case 'walker':{
        const rack=k==='sampling',code=key(c,L),axes=G.Recon187.info(code)[3];
        const rows=axes.map(([name,min,max],i)=>row(name,scale(max-min+1,j=>{
          const n=min+j;
          return rack?i===0?hhmm(630+n):n+(i===1?'분':'병'):i===0?n*5+' cm':n+'걸음';
        })));
        const actual=a=>axes.map(([,min,,fallback],i)=>a[i]>=0?min+a[i]:fallback);
        const view=a=>G.Recon187.study(code,actual(a),s);
        const digits=(n,len)=>String(n).padStart(len,'0').split('').map(Number);
        const time=([offset,interval,count])=>630+offset+interval*(count-1);
        return {
          rows,
          image:a=>rect(0,0,320,192,night,'none')+group(0,14,view(a).art),
          read:a=>a.some(j=>j<0)?rows.filter((_,i)=>a[i]<0).map(([name])=>name).join(' · ')+' 미기록':
            rack?'첫 병 '+hhmm(630+actual(a)[0])+' → 마지막 병 '+hhmm(time(actual(a))):view(a).text,
          note:view([]).notes.join(' '),
          point:({x,y,start,at})=>{
            const [a,b,d]=actual(at);
            if(rack){
              const span=Math.max(48,a+(d-1)*b+2);
              if(start.y<67)return [0,clamp(Math.round((x-18)*span/284),0,20)];
              if(start.y<118)return [1,clamp(Math.round((x-18-284*a/span)*span/284)-1,0,14)];
              return [2,region(x,6)];
            }
            if(start.y>128)return [0,clamp(Math.round((x-79)/11.5),0,19)];
            const stride=a*5*Math.min(.56,270/Math.max(400,a*b*5));
            return [1,clamp(Math.abs(x-start.x)>10?Math.round((x-24)/stride):b+(x<24+b*stride?-1:1),0,20)];
          },
          finish:a=>{
            if(a.some(v=>v<0))return Array(L.labels.length).fill(-1);
            const raw=actual(a);
            return rack?[...hhmm(time(raw)).replace(':','')].map(Number):digits(raw[1],2);
          },
          consistent:a=>{
            const [first,step,count]=actual(a);
            // The marks are evidence, not a second numeric password. Check
            // physical correspondence only on an explicit submission.
            return rack?count===4&&[8,16,24].every((t,i)=>first+i*step===t):first*5*step===400;
          },
          restore:(v,z)=>{
            const old=z.trial187?.values;
            return axes.map(([,min,,fallback],i)=>old&&old[i]!==fallback?old[i]-min:-1);
          }
        };
      }
      case 'railLamp':{
        const pegs=[[36,51],[201,59],[110,59],[273,38]],halts=[[50,143],[150,143],[265,143]];
        return {
          rows:[question('등을 건 곳',0),question('안은 이의 등불',1),row('쇳소리',scale(9,i=>options(2)[Math.floor(i/3)]+' · '+['시작','중간','끝'][i%3])),question('철문 앞',3),question('문과 나 사이',4)],
          point:({x,y})=>y<105?route(0,pegs,x,y):[2,region(x,9)],
          image:([a,b,d])=>{
            const lamp=pegs[a],car=d<0?null:[29+d*32.5,143];
            return rect(0,0,320,192,night,'none')+each(8,i=>rect(12+41*i,12,10,92,'#63472f',umber))+
              rope(6,100,314,100,shade,4)+line('M105 53H207L197 88H115Z',ink,2,slate)+
              each(2,i=>gear(128+i*58,93,7))+face(36,49)+
              (b===0?'<circle cx="64" cy="66" r="27" fill="#ffd777" opacity=".32"/>'+dot(64,66,6,light,gold):
                b===1?rect(58,57,12,18,slate,gold,3):'')+
              (lamp?'<circle cx="'+lamp[0]+'" cy="'+lamp[1]+'" r="33" fill="#ffd777" opacity=".24"/>':'')+
              each(4,i=>mark(...pegs[i],i===a)+word(pegs[i][0],18,['손','앞','뒤','기둥'][i],paper))+
              rope(15,143,306,143,shade,3)+each(3,i=>word(halts[i][0],172,['굽이','입구','막장'][i],paper))+
              each(9,i=>rope(29+i*32.5,136,29+i*32.5,150,slate,2))+
              (car?group(...car,rect(-18,-10,36,17,slate,gold)+
                (a===1||a===2?dot(a===1?17:-17,-12,9-d*.87,light,gold):'')):'')+
              (a===0||a===3?dot(a===0?24:117,125,8,light,gold):'');
          },
          read:([a,b,d])=>a<0||d<0?'':(a===0||a===3?'불빛은 그대로예요.':d<3?'탄차에 큰 불빛이 보여요.':d<6?'탄차의 불빛이 작아져요.':'점처럼 작은 불빛이에요.')+
            (b===0?' 곁에도 불이 켜졌어요.':b===1?' 곁의 등은 가렸어요.':''),
          finish:calc(2,v=>Math.floor(v/3)),restore:calc(2,v=>3*v+1)
        };
      }
      case 'underfloor':{

        const places=[['꽃병','선반','벽장','천장'],['마루','유리문','천장','뒷문'],['마루','격자문','변소','덧문'],['거실','현관','툇마루','변소']];
        const path=[[3,0,1,2],[1,3,0,2],[2,0,3,1],[3,2,1,0]];
        const pos=(j,a)=>a<0?null:[centre(path[j].indexOf(a),4),24+46*j];
        return {
          rows:[question('숨은 곳',0),question('가게 출구',1),question('옆집 입구',2),question('지난 방',3),row('깡통',['그대로','챙김']),row('손가방',['그대로','챙김']),question('이튿날',5),question('시킨 사람',6)],
          image:a=>wall(1,1,318,89)+wall(1,96,318,94)+each(3,j=>link(pos(j,a[j]),pos(j+1,a[j+1])))+
            each(4,j=>top(path[j].map(i=>places[j][i]),path[j].indexOf(a[j]),24+46*j)),
          point:({x,y})=>{
            const j=region(y,4,192);
            return [j,path[j][region(x,4)]];
          },
          read:a=>a.slice(0,4).map((i,j)=>i<0?'…':j===1?'가게 '+places[j][i]:j===2?'옆집 '+places[j][i]:places[j][i]).join(' → '),
          finish:a=>[...a.slice(0,4),a[4]<0||a[5]<0?-1:[3,0,1,2][a[4]+2*a[5]],...a.slice(6)],
          restore:a=>[...a.slice(0,4),...([[1,0],[0,1],[1,1],[0,0]][a[4]]||[-1,-1]),...a.slice(5)]
        };
      }
      case 'highWater':{
        const depths=scale(31,j=>(j/10).toFixed(1)+' m'),times=scale(22,j=>hhmm(1320+10*j));
        const levels=[30,23,4],minutes=[3,11,13,21];
        const y=j=>139-j*4,places=[[96,114],[193,97],[280,49]];
        return {
          rows:[row('최고 수위',depths),row('버틸 곳',['들어온 굴','바위 단','가는 틈']),row('바닥이 드러날 때',times)],
          image:([a,b,d])=>{
            const flood=a>=0?y(a):139;
            const chamber='M57 83H101L166 19H205L263 43L268 47H312V55H280V119H152V139H57Z';
            const x=[87,188,260][b],base=[139,119,119][b],head=b===2?51:b===0?85:Math.min(base-64,Math.max(20,flood-10));
            return rect(0,0,320,192,night,'none')+line(chamber,shade,2,'#ad936a')+
              '<defs><clipPath id="w3-cave"><path d="'+chamber+'"/></clipPath></defs><g clip-path="url(#w3-cave)">'+
              rect(56,flood,260,140-flood,'#376f79','none')+each(10,i=>line('M'+(49+i*28)+' '+flood+'q7 -4 14 0t14 0','#bde3dc',2))+
              (b<0?'':group(x,head,dot(0,5,5,light,ink)+line(b===2?'M0 10V38M-11 30L0 17L16 2M-7 63L0 38L8 63':b===0?'M0 10V33M-11 29L0 16L10 29M-8 52L0 33L9 52':a>21?'M0 10V37M-15 12L0 18L15 12M-8 58L0 37L9 55':'M0 10V38M-12 29L0 16L12 29M-7 63L0 38L8 63',ink,4)))+'</g>'+
              each(31,i=>rope(41-(i%5?3:9),y(i),44,y(i),parchment,1)+(i%10?'':word(19,y(i),String(i/10),parchment)))+
              (a<0?'':target(44,flood))+
              each(3,i=>tag([105,204,277][i],[126,128,26][i],['입구','단','틈'][i],b===i,54))+
              rope(15,161,305,161,shade)+each(22,i=>rope(17+i*286/21,157,17+i*286/21,i%6?165:169,gold,1.5))+
              (d<0?'':target(17+d*286/21,161))+word(39,180,'22:00',paper)+word(180,180,'00:00',paper)+word(285,180,'01:30',paper);
          },
          point:({x,y,start})=>start.y>=145?[2,notch(x,22)]:start.x<64?[0,clamp(Math.round((139-y)/4),0,30)]:route(1,places,x,y),
          read:([a,b,d])=>{
            const air=a<0?'':(a===30?'공기층 없음':'남은 공기층 '+depths[30-a]);
            const feet=b<0||a<0?'':b===2?'틈에 어깨가 걸린다':b===0?(a>=14?'굴이 잠긴다':'입구에 물길이 난다'):a>21?'단 위에서도 발이 뜬다':a<=5?'단이 드러난다':'단에 발이 닿는다';
            return [air,feet,d<0?'':(d>=12?'이튿날 ':'')+times[d]].filter(Boolean).join(' · ');
          },
          note:'8월 4일 만조는 오후 7시. 오늘은 9일이고 하루에 50분씩 늦어져요. 만조 40분 전부터 40분 뒤까지 물이 들어요. 밤 10시 30분에 바닥이 잠기고 10시 50분에 기포가 멎었어요. 빠지는 데도 같은 시간이 걸려요. 단은 0.5 m, 입구는 1.4 m, 틈은 2.3 m, 천장은 3 m예요. 키는 1.6 m예요.',
          finish:([a,b,d])=>[levels.indexOf(a),b,minutes.indexOf(d)],
          restore:([a,b,d])=>[levels[a]??-1,b,minutes[d]??-1]
        };
      }
      case 'panes':{
        const pos=(j,i)=>i<0?null:[40+80*(i%2)+160*j,61+51*Math.floor(i/2)];
        const sound=[1,4],light=[3,4];
        // New inspections take one position. Keep a split, unfinished
        // two-board save editable until its owner picks a common position.
        const old=s.locks?.[L.id]?.wp3Case?.at;
        const split=old?.length===2&&old[0]!==old[1];
        return {
          rows:split?[question('두드린 판',0),question('비춘 판',0)]:[question('두 흔적을 견줄 판',0)],
          point:({x,y})=>{
            const i=atRow(x%160*2,y-36,6,2,51);
            return split?[[0,i],[1,i]]:[0,i];
          },
          image:a=>rect(0,0,320,192,night,'none')+each(2,j=>
            word(80+160*j,18,j?'옆빛':'반향',paper)+each(6,i=>{
              const on=i===a[split?j:0],detail=(j?light:sound).includes(i);
              return group(...pos(j,i),rect(-37,-24,74,47,'#72503b',on?gold:shade)+rect(-30,-17,60,33,'#573a2d',umber)+
                line('M-27 6q11 -6 22 0t27 -2','#a6754b',1)+
                (on?(j?line('M-29 16V-16H30',detail?'#fff5c2':'#926845',4):
                  each(detail?3:1,r=>dot(0,0,4+5*r,'none','#ffda87'))):''));
            })),
          read:([a,b=a])=>[a<0?'':sound.includes(a)?'가볍게 울린다':'소리가 무겁다',b<0?'':light.includes(b)?'실금에 빛이 든다':'빛이 막힌다'].filter(Boolean).join(' · '),
          finish:([a,b=a])=>[a===b?a:-1],
          restore:([a],z)=>{
            if(!split)return [a<0&&z.model186?z.model186[0]:a];
            if(a>=0||!z.model186)return [a,a];
            const [tile,mode]=z.model186;
            return mode?[a,tile]:tile?[tile,a]:[a,a];
          }
        };
      }
      case 'bars':{
        const shafts=[65,160,255],pins=[38,151];
        return {
          rows:[question('굴에서 본 창살',0),question('줄을 댈 끝',1)],
          image:([a,b])=>rect(0,0,320,192,night,'none')+each(2,i=>rect(4,i?162:4,312,26,shade,umber))+
            word(103,17,'위',ink)+word(214,175,'아래',ink)+
            each(3,j=>group(shafts[j],0,rect(-10,14,20,159,slate,ink,4)+rope(-4,16,-4,172,shade)+
              each(2,i=>mark(0,pins[i],j===a&&i===b))+
              (a===j?each(j?3:1,i=>dot(0,95,15+7*i,'none',light)):'')+
              (b===1?each(6,i=>dot(i*4-11,163+i%2*9,2,'#b56539',umber)):'')))+
            (a<0||b<0?'':group(shafts[a],pins[b],rect(-46,-5,82,10,'#bfc3b9',ink)+each(11,i=>rope(-44+i*5,-4,-40+i*5,4,slate,1)),a===2?18:-18)),
          point:({x,y})=>y>57&&y<135?[0,region(x,3)]:[[0,region(x,3)],[1,y<96?0:1]],
          read:([a,b])=>[a<0?'':a?'쨍한 울림':'둔한 소리',b<0?'':b?'손톱에 녹이 묻는다':'백악에 깊이 박혔다'].filter(Boolean).join(' · '),
          finish:id,restore:id
        };
      }
      case 'wreath':{
        const points=[[39,163],[111,163],[189,163],[266,163],[261,69]];
        const ring=(x,y,r,n,col,count=4)=>group(x,y,dot(0,0,r,'none',umber)+each(count*n,i=>
          group(0,0,line('M0 -'+(r-8)+'q-9 -6 0 -14q8 8 0 14Z',ink,1,col),(i+.5)*90/n)));
        return {
          rows:[question('비교할 곳',0),row('고리 한 구간의 잎',scale(10,j=>j+1+'장'))],
          point:({x,y})=>y<142&&x<201?[1,clamp(Math.round(Math.atan2(Math.max(0,x-90),Math.max(0,72-y))*20/Math.PI)-1,0,9)]:route(0,points,x,y),
          image:([a,b])=>wall(3,3,185,136)+
            line('M90 14V48M118 72H151',umber)+dot(90,72,53,'none',umber)+
            (b<0?'':ring(90,72,52,b+1,teal))+
            (has('kenshi')?group(90,72,each(7,j=>group(0,0,rope(0,-63,0,-57,copper,3),(j+.5)*90/7))):'')+
            word(90,72,b<0?'—':(b+1)*4+'장')+
            tag(261,67,'장미창',a===4,96)+top(['철문','분수','큰 문','정자'],a,164),
          read:([a,b])=>[a>=0?options(0)[a]:'',b<0?'':(b+1)+'장 × 4 = '+(b+1)*4+'장'].filter(Boolean).join(' · '),
          note:has('kenshi')?'검시 카드에서 또렷한 부분을 바깥 테두리에 옮겼어요.':'',
          finish:calc(1,v=>options(1).indexOf(String(4*(v+1)))),restore:calc(1,v=>Number(options(1)[v])/4-1)
        };
      }
      case 'ballroom':{
        const players=[[155,113],[47,113],[277,113]],doors=[[66,96],[250,96]],band=[165,93];
        const hasProgram=!!seen.prog,card=has('card'),bolt=f.bolt;
        return {
          rows:[row('엇박이 난 때',hasProgram?sounds:sounds.map((_,i)=>(i+1)+'번 곡')),row('부인',['홀에서 춤','발코니','복도 쪽']),row('광대의 출구',['발코니','동쪽 문'])],
          image:([a,b,d])=>wall(1,1,318,189)+each(6,i=>{
            const x=centre(i,6);
            return rect(x-25,5,50,50,i===a?blue:paper,umber,4)+word(x,21,hasProgram?sounds[i]:(i+1)+'번',i===a?paper:ink)+
              (card&&[0,3,5].includes(i)?line('M'+(x-9)+' 39l7 6 11 -14',i===a?light:teal,3):rope(x-9,40,x+9,40,shade,1));
          })+rect(86,59,148,127,'#d3b078',umber)+
            each(6,j=>each(5,i=>rect(88+29*i,61+j*20,28,20,(j+i)%2?'#d7b77d':'#e4c993','none',0)))+
            each(2,j=>group(j?234:86,100,rope(0,-39,0,-13,ink,4)+rope(0,16,0,85,ink,4)+
              line(j?'M0 -13L20 -23M0 16L20 26':(bolt&&a>=0&&a<4?'M0 -13V16':'M0 -13L-20 -23M0 16L-20 26'),umber,3)))+
            tag(45,71,'발코니',d===0,78)+tag(278,71,'동쪽',d===1,67)+
            word(165,72,'악단')+each(3,i=>gear(142+i*23,93,5))+
            (d<0?'':link(band,d===0&&bolt&&a>=0&&a<4?[98,96]:doors[d],copper))+
            (b<0?'':face(...players[b],blue))+
            each(3,i=>tag(players[i][0],166,['춤','발코니','복도'][i],b===i,72))+
            (d<0?'':group(d===0&&bolt&&a>=0&&a<4?98:doors[d][0],99,dot(0,3,8,copper)+line('M-10 -2L0 -12L10 -2Z',ink,1,copper))),
          point:({x,y,start})=>{
            if(start.y<59)return [0,region(x,6)];
            if(start.y<109)return x<107||x>215?route(2,doors,x,y):null;
            return route(1,players,x,y);
          },
          read:([a,b,d])=>{
            if(a<0)return card?'악보 아래의 표시는 부인의 필적이에요.':'춤 카드의 필적은 아직 확인하지 못했어요.';
            return [(hasProgram?options(0)[a]:(a+1)+'번 곡'),card?([0,3,5].includes(a)?'연필 표시 있음':'연필 표시 없음'):'카드 미확인',
              bolt?(a<4?'빗장 걸림':'빗장 풀림'):'빗장 미확인'].join(' · ');
          },
          note:'윗줄에서 곡을 짚고 악단에서 문까지 선을 그으세요. 아랫줄은 부인의 자리예요.',
          finish:id,restore:id
        };
      }
      case 'wind':{
        const hours=[1,5,10],sites=[[56,54],[51,102],[53,154],[268,149]];
        const bearing=[[110,29],[214,137]];
        return {
          rows:[row('깃발 방향',['서북','동남']),row('남은 부력',scale(10,i=>i+1+'시간')),question('도착 범위',2)],
          image:([a,b,d])=>wall(2,2,316,188)+
            rope(106,25,216,136,shade,3)+link([161,81],bearing[a],blue)+
            group(161,67,'<ellipse rx="19" ry="25" fill="#9f4435" stroke="#502c20"/>'+line('M-10 -18Q-20 -4 -8 13',shade,2)+
              line('M-8 20L-4 37H4L9 20',umber,2)+rect(-6,35,12,7,umber))+
            each(4,i=>tag(...sites[i],['자하문','파주','개성','한강'][i],d===i,78))+
            word(108,14,'서북')+word(240,113,'동남')+
            ruler(10,b,179)+(b>=0&&seen.clerk?tag(257,29,6*(b+1)+' km',false,90):''),
          point:({x,y,start})=>{
            if(start.y>=164)return [1,notch(x,10)];
            if(start.x<=90||start.x>=248)return route(2,sites,x,y);
            if(Math.hypot(x-161,y-77)<36)return null;
            return [0,x+y<241?0:1];
          },
          read:([a,b])=>a<0?'깃발이 나부끼는 쪽으로 풍선을 끌어 보세요.':b<0?'아래 시간 눈금에서 남은 시간을 짚으세요.':(b+1)+'시간'+(seen.clerk?' × 시속 6 km = '+6*(b+1)+' km':' · 풍속 미확인'),
          note:seen.map?'서북쪽 자하문까지 5 km, 홍제리까지 7 km. 파주는 30 km, 개성은 60 km예요. 동남쪽 한강 건너까지는 6 km예요.':'',
          finish:calc(1,v=>hours.indexOf(v+1)),restore:calc(1,v=>hours[v]-1)
        };
      }
      case 'bolts':{
        const room=[[51,147],[132,147],[207,147],[279,147]];
        return {
          rows:[row('새벽에 잠글 때',['안쪽 돌림쇠','바깥 열쇠']),row('아침 전에 열 때',['안쪽 돌림쇠','바깥 열쇠']),question('숨은 곳',2)],
          image:a=>wall(1,1,318,191)+each(2,i=>{
            const x=i?240:80;
            return group(x,0,word(0,21,i?'열 때':'잠글 때')+rect(-7,35,14,68,umber,ink)+
              rect(-26,48,52,9,slate,ink)+dot(-28,54,13,shade,umber)+
              group(-28,54,rope(-10,0,10,0,ink,4),a[i]===0?90:0)+
              dot(33,48,9,'none',umber)+line('M33 57V69h8m-8 -6h8',umber,4)+
              tag(-37,94,'안',a[i]===0,52)+tag(37,94,'밖',a[i]===1,52));
          })+rope(10,118,310,118,umber)+top(['침대','옷장','연결문','창'],a[2],151),
          point:({x,y})=>y>=119?[2,region(x,4)]:[region(x,2),region(x%160,2,160)],
          read:a=>seen.ojindoor?a.slice(0,2).map(j=>j<0?'—':j?'찰칵':'소리 없음').join(' → '):'잠금 장치를 살펴보면 소리도 비교할 수 있어요.',
          finish:id,restore:id
        };
      }
      case 'visitor':{
        const pair=(x,y)=>group(x,y,each(2,j=>group((j?1:-1)*11,0,rect(-9,-21,18,43,'#835137',ink,8)+line('M-9 0Q0 -8 9 0',shade,3))));
        const knife=group(267,90,line('M-32 -8H12L25 0L12 6H-32Z',ink,1,slate)+rect(-31,-8,26,14,ink,shade)+rope(-24,-7,-24,6,parchment,4),-20);
        return {
          rows:[question('신발이 있던 곳',0),question('칼이 있던 곳',1),question('두 사람',2)],
          image:a=>wall(1,1,318,190)+rect(12,60,295,64,'#ae8757',umber)+
            (a[0]<0?'':link([52,93],[centre(a[0],3),40]))+
            (a[1]<0?'':link([267,90],[centre(a[1],3),154],copper))+
            (seen.slippers?pair(52,91):word(51,94,'신발'))+(seen.kesho?knife:word(265,94,'칼집'))+
            word(160,93,'문턱')+top(['변소','맨발','구두'],a[0],28)+top(['장식장','주방','오진 방'],a[1],164),
          point:({x,y,start})=>[start.y<59?0:start.y>132?1:start.x<160?0:1,region(x,3)],
          read:a=>a[0]>=0&&a[1]>=0?'책을 놓고 문으로 간 사람의 등을 상상해요.':'신발은 위쪽, 칼은 아래쪽에 이어요.',
          finish:id,restore:id
        };
      }
      case 'garden':{
        const go=[[162,85],[44,85],[269,85]],back=[[258,166],[42,166],[148,166]],exit=back[0];
        const sole=(x,y,big,angle)=>group(x,y,line('M-7 4Q-14 -24 0 -24T7 4Z',ink,1,big?umber:teal)+rect(-6,7,12,11,big?umber:teal,ink,3)+each(3,i=>rope(-5,-16+5*i,5,-16+5*i,shade,1)),angle);
        const tread=(start,end,dir,colour)=>{
          if(!end||!start)return '';
          const [x,y]=start,[u,v]=end,h=(u-x)*.5+dir*15,k=(v-y)*.5;
          const curve=t=>[x+2*t*(1-t)*h+t*t*(u-x),y+2*t*(1-t)*k+t*t*(v-y)];
          return line('M'+x+' '+y+'q'+h+' '+k+' '+(u-x)+' '+(v-y),colour,1)+
            each(6,i=>group(...curve((i+1)/7),'<ellipse cx="'+(i%2?3:-3)+'" cy="0" rx="2.2" ry="4.5" fill="'+colour+'"/>',Math.atan2(v-y,u-x)*180/Math.PI-90));
        };
        return {
          rows:[question('먼저 찍힌 신',0),question('돌아선 곳',1),question('돌아온 곳',2)],
          image:([a,b,d])=>wall(2,1,316,189)+tag(62,29,'실내화',a===0,96)+tag(255,29,'구두',a===1,92)+
            (a<0?sole(139,32,false,8)+sole(176,32,true,8):sole(153,35,a===1,22)+sole(170,27,a===0,65))+
            rect(7,56,306,127,'#c3b686',umber,4)+
            each(22,i=>dot(14+i*13.4,62+(i*37)%114,1+i%3,'#bdac7c','#ab9a71'))+
            each(3,i=>line('M'+(94+i*9)+' 97l9 -26 9 26h-6l6 10h-18l6 -10Z',blue,1,teal))+
            tread(exit,go[b],1,teal)+tread(go[b],back[d],-1,copper)+
            each(3,i=>tag(...go[i],['소나무','쪽문','안채'][i],i===b,73)+tag(...back[i],['식당','주방','안채'][i],i===d,73)),
          point:({x,y})=>y<62?[0,region(x,2)]:y<134?route(1,go,x,y):route(2,back,x,y),
          read:([a,b,d])=>[a<0?'':options(0)[a],b<0?'':options(1)[b],d<0?'':options(2)[d]].filter(Boolean).join(' → '),
          note:seen.fp2?'앞코 하나가 뒤꿈치에 눌렸어요. 위의 본을 거꾸로 포개면 눌리는 쪽도 바뀌어요.':'',
          finish:id,restore:id
        };
      }
      case 'coffee':{
        const parts=['없음','하나','둘','셋'];
        const cup=(x,y,a,b)=>group(x,y,line('M31 -5Q58 -21 48 10Q46 15 31 12',umber,7)+
          dot(0,0,42,parchment,umber)+dot(0,0,34,'#6c402b',shade)+dot(-7,4,16,'#885935','#855334')+
          each(Math.max(0,a),j=>group(0,0,line('M-7 -44L0 -33L7 -44Z',umber,1,'#b88d58'),-26-29*j))+
          each(Math.max(0,b),j=>group(0,0,line('M-4 -44L0 -37L4 -44Z',umber,1,'#b88d58'),26+29*j)));
        return {
          rows:[row('큰 흠',parts),row('작은 흠',parts),question('평소 자리',1),question('잔을 옮긴 손',2)],
          point:({x,y})=>y>145?[3,region(x,3)]:x>204?[2,y<74?0:1]:[x>99?1:0,region(y-3,4,136)],
          image:([a,b,d,e])=>wall(2,1,316,190)+rect(6,4,196,135,'#b88d58',umber,4)+
            (d<0?'':link([115,73],[248,d?106:36]))+cup(100,73,a,b)+
            each(2,j=>each(4,z=>tag(j?175:32,20+z*34,z===0?'없음':String(z),[a,b][j]===z,50)))+
            word(99,17,'큰 · 작은')+
            tag(257,36,'피카이치',d===0,107)+tag(257,106,'가요코',d===1,96)+
            top(['피카이치','야에','가요코'],e,166),
          read:([a,b,d,e])=>a<0||b<0?'왼쪽은 큰 흠, 오른쪽은 작은 흠이에요.':('큰 흠 '+parts[a]+' · 작은 흠 '+parts[b]+(d>=0&&e>=0?' · 맞은편은 '+options(1)[1-d]:'')),
          finish:([a,b,d,e])=>[a===b&&(a===1||a===2)?a-1:-1,d,e],
          restore:([a,b,d])=>[a<0?-1:a+1,a<0?-1:a+1,b,d]
        };
      }
      case 'summer':{
        const minutes=[10,12,15,20,24,30,45,60,80];
        const heard=has('alibi-list');
        // Place each statement at the claimed time, not at the service
        // eventually taken. A correct direction alone isn't a timetable.
        const service=[[3,4],[1,2],[1,2]],claim=[2,0,2];
        const available=[80,30,0],pairs=[[0,1],[0],[2],[]];
        const span=i=>minutes[i],who=i=>available.flatMap((t,j)=>t>=span(i)?[j]:[]);
        return {
          rows:[...prows.map(([name,town])=>row(name+' · '+town+'마치행',timing)),row('샛길 왕복',minutes.map(n=>n+'분'))],
          image:a=>rect(0,0,320,192,night,'none')+
            each(5,i=>rope(83+i*52,31,83+i*52,140,slate,1)+word(83+i*52,16,timing[i],parchment))+
            each(3,j=>{
              const y=46+j*40;
              return word(32,y,prows[j][0],paper)+rope(62,y,310,y,shade,1)+
                each(2,i=>dot(83+52*service[j][i],y,6,paper,shade))+
                (a[j]<0?'':target(83+52*a[j],y));
            })+rect(0,146,320,46,parchment,'none')+ruler(minutes.length,a[3],158)+
            word(160,180,a[3]<0?'샛길 왕복':span(a[3])+'분'),
          point:({x,y,start})=>start.y>=144?[3,notch(x,minutes.length)]:[clamp(Math.round((start.y-46)/40),0,2),clamp(Math.round((x-83)/52),0,4)],
          read:a=>{
            const marked=service.filter((r,i)=>a[i]>=0),count=service.filter((r,i)=>r.includes(a[i])).length;
            return (marked.length?'표식 '+marked.length+'개 중 흰 점과 겹친 곳 '+count+'개':'아래 눈금은 샛길 왕복 시간입니다.')+
              (a[3]<0?'':' · 왕복 '+span(a[3])+'분');
          },
          note:heard?'단고는 F마치행, 미야케와 모로이는 N마치행을 탔다고 했어요. 정류장 시각표와 각자가 말한 시각을 대조해요.':'',
          finish:a=>[...service.map((r,i)=>a[i]<0?-1:r.includes(a[i])?0:1),a[3]<0?-1:pairs.findIndex(p=>String(p)===String(who(a[3])))],
          // Pre-Phase45 used yes/no boxes with optional bus positions. Keep
          // those binary marks as a review, never invent a witness time.
          restore:(v,z)=>[...service.map((r,i)=>{
            const bus=z.wp3Trial?.bus?.[i];
            return Number.isInteger(bus)&&(r.includes(bus)?0:1)===v[i]?bus:-1;
          }),-1],
          consistent:a=>a.every((v,i)=>i===3?span(v)===24:v===claim[i])
        };
      }
      case 'corridor':{
        const rooms=[3,4,5,6,7,12,11,10,9,8],labeled=[5,6,8,12],width=60;
        const placed=i=>[40+(i%5)*width,i<5?27:113];
        return {
          rows:[row('목소리가 난 방',rooms.map(v=>v+'호실')),row('문을 여는 쪽',['방 안','복도','양쪽','없음']),row('깬 뒤 약',scale(8,j=>j+1+'시간'))],
          point:({x,y})=>y>144?[2,notch(x,8)]:y>49&&y<91?[1,region(x,4)]:route(0,rooms.map((_,i)=>placed(i)),x,y),
          image:([a,b,d])=>wall(2,2,316,140)+each(10,i=>tag(...placed(i),rooms[i],a===i,53))+
            (a<0?'':link([280,27],placed(a),copper))+top(['안쪽','복도','양쪽','없음'],b,69)+
            ruler(8,d,153)+word(160,179,d<0?'지나간 시간':d+1+'시간'),
          read:([a,b,d])=>a<0?'북쪽 줄을 위에 놓았어요.':rooms[a]+'호실'+(seen.clock&&d>=0?' · 시계에서 거슬러 가면 '+hhmm((1440+364-60*(d+1))%1440):''),
          finish:a=>[labeled.indexOf(rooms[a[0]]),a[1],a[2]>=3&&a[2]<=5?a[2]-3:-1],
          restore:([a,b,d])=>[rooms.indexOf(labeled[a]),b,d<0?-1:d+3]
        };
      }
      case 'dates':{
        const pages=['10월 19일','10월 20일','11월 19일','11월 20일'];
        const which=[0,1,3];
        return {
          rows:[row('오늘',pages),row('목소리가 울린 날',pages)],
          point:({x,y})=>[region(y,2,192),region(x,4)],
          image:([a,b])=>wall(1,1,318,190)+each(2,j=>
            word(160,18+j*95,j?'목소리':'오늘')+each(4,i=>{
              const on=[a,b][j]===i;
              return group(40+80*i,62+95*j,rect(-35,-29,70,58,on?blue:paper,ink,3)+
                each(3,r=>dot(-16+r*16,-26,2,umber,ink))+word(0,-10,i<2?'10월':'11월',on?paper:ink)+word(0,12,i%2?'20일':'19일',on?paper:ink));
            })),
          read:([a,b])=>a<0||b<0?'같은 날의 기억인지 나란히 놓아요.':(a===b?'같은 아침':a<b?'목소리가 더 뒤다':([0,1,31,32][a]-[0,1,31,32][b])+'일 전의 목소리'),
          finish:([a,b])=>[which.indexOf(a),a<0||b<0?-1:a===b?0:a-b===2?1:-1],
          restore:([a,b])=>[which[a]??-1,a<0||b<0?-1:which[a]-2*b]
        };
      }
    }
  }

  function bindPlan(root,c,L,state,action,plan){
    const [title,question,k,tip,retry,win]=plan;
    const {rows,image,point,read,finish,restore,consistent,note}=experiment(c,L,k);
    const {present,part}=G.WavePuzzles;
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const opt=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    const clean=arr=>rows.map((r,i)=>Number.isInteger(arr?.[i])&&arr[i]>=0&&arr[i]<r[1].length?arr[i]:-1);
    const kept=state.hand||state.draft,was=L.labels.map((_,i)=>opt(i).indexOf(kept?.[i]));
    const loaded=state.wp3Case?.k===k?state.wp3Case:null;
    let a=clean(loaded?.at||restore(was,state)),ptr=null,dead=false;
    // A submission saved by an earlier version can be reviewed and confirmed
    // without manufacturing measurements that were not in the save.
    const old=!loaded&&was.some(v=>v>=0);
    let original=old?was.slice():null;
    const trail=[];
    if(loaded?.prev)trail.push({at:clean(loaded.prev),legacy:loaded.previousRecord});
    const snapshot=()=>({at:a.slice(),legacy:original?.slice()});
    const reset=o=>{a=o.at.slice();original=o.legacy||null};
    const values=()=>{
      const indices=original||finish(a);
      return L.labels.map((_,i)=>opt(i)[indices[i]]??null);
    };
    const missKey=()=>JSON.stringify([k,a,original]);
    const active=()=>!dead&&G.Play.cur===c&&root.isConnected;
    const complete=()=>original?original.every(x=>x>=0):a.every(x=>x>=0);
    const undo=document.createElement('button');
    undo.type='button';undo.className='btn wp-undo';undo.textContent='되돌리기';action.before(undo);
    action.textContent='추리 확인';
    root.dataset.model=board.dataset.model=k;
    root.classList.add('wp-replay');
    q('.wp-question').textContent=question;
    const blocked=missing(c,L);
    function paint(preview=false){
      G.WavePuzzles.artwork(svg,image(a));
      svg.setAttribute('aria-label',title+' · '+rows.map(([name,list],i)=>name+' '+(list[a[i]]||'미정')).join(' · '));
      // Updating the note above the drawing mid-gesture moves the scale
      // under the finger, particularly when it used to be empty.
      if(!preview)readout.textContent=read(a).replaceAll(' · ', ', ');
    }
    function feedback(){
      // Compare the player's last two observations only, including after
      // reopening. Never identify which field is correct or incorrect.
      const last=trail[trail.length-1]?.at;
      const i=Math.max(0,a.findIndex((n,i)=>n>=0&&n!==last?.[i]));
      const [name,list]=rows[i];
      const was=last&&last[i]>=0?list[last[i]]+' → ':'';
      const checks=followups[key(c,L)];
      const response=checks?checks[+(i>0||a[i]%2===1)]:retry;
      return (a[i]>=0?name+' / '+was+list[a[i]]+'. ':'')+response;
    }
    function redraw(){
      const repeated=state.wp3Miss===missKey();
      action.disabled=!!blocked||!complete()||repeated;
      undo.disabled=!!blocked||!trail.length;
      board.hidden=!!blocked;
      notice.classList.toggle('wp-miss',!blocked&&repeated);notice.textContent=blocked||(repeated?feedback():tip);
      if(!blocked){
        paint();
        const oldValues=original&&a.includes(-1)?'<div class="wp-old">이전 기록 / '+esc(values().map(x=>x||'—').join(', '))+'</div>':'';
        present(tool,oldValues+rows.map(([name,list],i)=>part(i,name,list[a[i]],list,'place',a[i])).join('')+
          (note?'<details class="wp-part wp-source" data-part="note"><summary>현장 메모</summary><p>'+esc(note)+'</p></details>':''));
      }
      G.Typeset?.apply(root);
    }
    function save(){
      const v=values();
      state.hand=v;state.draft=v.slice();
      if(original)delete state.wp3Case;
      else state.wp3Case={k,at:a.slice(),prev:trail[trail.length-1]?.at,previousRecord:trail[trail.length-1]?.legacy};
      delete state.cross;
      G.Save.persist();G.FX?.tick?.();redraw();
    }
    function put(start,ds,preview=false){
      reset(start);
      if(!Array.isArray(ds))return;
      for(const [i,j] of Array.isArray(ds[0])?ds:[ds]){
        if(Number.isInteger(j)&&rows[i]?.[1][j]!=null){
          if(k==='passage'&&i>=2&&a[2]<0)a.fill(0,2);
          a[i]=j;
        }
      }
      if(preview){paint(true);return}
      if(a.every((v,i)=>v===start.at[i])){paint();return}
      original=null;
      trail.push(start);if(trail.length>36)trail.shift();
      save();
    }
    undo.onclick=()=>{if(active()&&!ptr&&trail.length){reset(trail.pop());save()}};
    tool.onclick=e=>{
      if(!active()||ptr||blocked)return;
      const btn=e.target.closest('[data-wp]');
      if(btn){
        const [,i,j]=btn.dataset.wp.split(':');
        // A picked value is visible on its heading. Keep the next scale and
        // field note within reach even on the long list of tide markings.
        const detail=btn.closest('details');
        if(detail){
          if(detail.contains(document.activeElement))detail.querySelector('summary')?.focus({preventScroll:true});
          detail.open=false;
        }
        put(snapshot(),[+i,+j]);
        if(detail&&e.isTrusted)tool.querySelector('[data-part="place:'+i+'"] summary')?.scrollIntoView({block:'nearest'});
      }
    };
    G.WavePuzzles.anchor(svg,()=>ptr);
    const xy=e=>G.WavePuzzles.spot(svg,e,ptr);
    function cancel(e){
      if(!ptr||(e?.pointerId!=null&&e.pointerId!==ptr.id))return;
      reset(ptr.before);ptr=null;paint();
    }
    svg.onpointerdown=e=>{
      if(!active()||blocked||ptr||e.button!==0||e.isPrimary===false)return;
      ptr=G.WavePuzzles.begin(svg,e,snapshot());
    };
    function drag(e,release){
      if(e.pointerId!==ptr?.id||!active())return;
      const {start,before}=ptr,{x,y}=xy(e);
      if(x<0||x>320||y<0||y>192){if(release)cancel();else{reset(before);paint(true)}return}
      const result=point({start,x,y,at:before.at});
      if(release)ptr=null;
      put(before,result,!release);
    }
    svg.onpointermove=e=>drag(e,false);svg.onpointerup=e=>drag(e,true);
    svg.onpointercancel=svg.onlostpointercapture=cancel;
    const keydown=e=>{if(ptr&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cancel()}};
    window.addEventListener('keydown',keydown,true);
    window.addEventListener('resize',cancel);window.addEventListener('blur',cancel);
    function dispose(){
      cancel();dead=true;
      window.removeEventListener('keydown',keydown,true);window.removeEventListener('resize',cancel);window.removeEventListener('blur',cancel);
    }
    redraw();
    return {
      dispose,
      read:()=>!blocked&&!ptr&&complete()?values():null,
      check:()=>active()&&!ptr&&!action.disabled&&complete(),
      consistent(){
        if(values().some(x=>x==null))return false;
        if(!original)return !consistent||consistent(a);
        if(k==='summer'&&clear(c.st,'alibi-list')&&Array.isArray(state.wp3Trial?.bus))
          return state.wp3Trial.bus.every((x,i)=>x==null||x===[2,0,2][i]);
        return true;
      },
      reject(){
        state.wp3Miss=missKey();action.disabled=true;
        notice.textContent=feedback();
        notice.classList.add('wp-miss');
        G.Typeset?.apply(root);notice.scrollIntoView({block:'nearest'});
      },
      win(){
        dispose();delete state.wp3Case;delete state.wp3Trial;delete state.wp3Previous;delete state.wp3Miss;
        delete state.model186;delete state.trial187;delete state.priorHand190;
        board.inert=true;tool.inert=true;undo.disabled=true;
        notice.classList.remove('wp-miss');notice.textContent=win;
        if(!still())svg.animate?.([{opacity:.5},{opacity:1}],{duration:360});
        G.Typeset?.apply(root);return still()?0:720;
      }
    };
  }
  // The first difference between two submissions is public information.
  // Changing a true/false answer in the lock data cannot change this response.
  const followups={
    '03.1.report':['부본에 적힌 회차와 일련번호가 모두 같은가요?','당번이 본 두 손과 함께 찍힌 출갱 시각을 견줘요.'],
    '03.2.statement':['등을 건 채 탄차가 멀어지면 어느 빛이 작아지나요?','철문 앞에 선 사람과 그 앞길의 그림자는 같은가요?'],
    '03.3.lastSample':['첫 병은 기록을 쓴 때와 시료를 뽑은 때 중 어디에 놓았나요?','마지막으로 적은 줄에서 멈추면 기구 안의 시료는 언제 뽑은 게 될까요?'],
    '03.4.alibi':['표에 찍은 시각은 마지막으로 살아 있던 때와 발견 사이에 들어가나요?','순사가 감시하기 전과 후의 행방을 따로 짚어요. 목격이 없는 시간도 있어요.'],
    '03.5.lamp121':['번호판과 명부의 이름이 같나요? 한쪽에만 검댕이 앉은 까닭도 짚어 봐요.','그렇게 꺼진 등도 흔들면 같은 소리가 날까요? 어두운 곳에 들어갈 땐 무엇을 들었나요?'],
    '03.9.motive':['그 시각에 매도는 시작됐나요, 끝났나요?','가스를 재고 관을 잇던 사람을 막으면 어떤 일이 늦춰질까요?'],
    '03.8.argument':['탄차와 함께 작아지던 것은 사람의 모습이었나요?','문에 선 자리에서 등불이 꺼진 순간까지 짐이 가려 준 곳을 보세요.'],
    '07.4.item':['협박자가 부른 이름과 실제로 사라진 물건이 같은지 보세요.','마지막으로 손에 있던 때와 편지가 부쳐진 때를 나눠요.'],
    '07.5.sand':['상처까지 가는 길에 구경꾼의 시선이 먼저 닿나요?','모래를 만졌던 무리 중 누구의 손만 보이지 않았나요?'],
    '07.0.call':['두 눈금을 모두 첫 글자부터 셌나요?','활자 하나만 남거나 대조표에 없는 소리가 생기나요?'],
    '07.3.out':['줄자를 댄 곳이 목 안쪽과 몸통의 가장 넓은 곳인가요?','돈을 치른 날과 맡긴 짐을 찾아간 날을 구별해요.'],
    '07.7.cipher':['동쪽과 남쪽을 나침반의 어디에 놓았나요?','발견한 수기에서 창 아래 사내와 계보를 보낸 사람이 어떻게 이어지나요?'],
    '07.10.kami':['나침반은 북쪽부터 시계 방향으로 읽었나요?','바위 아래부터 잰 거리와 돌상의 발밑을 확인해요.'],
    '07.12.tide':['기포가 멎은 순간, 공기가 새던 틈은 수면의 위일까요, 아래일까요?','만조 뒤에도 물이 들어와요. 빠지기 시작한 때부터 바닥이 드러날 때까지도 셌나요?'],
    '07.6.night':['소년이 말한 문 이름을 두 집에서 같은 뜻으로 쓸 수 있나요?','소년의 키로 넘은 것과 업혀서 나간 것을 나눠요.'],
    '07.8.house':['섬을 돌아본 순서와 그림 속 윤곽이 맞나요?','지팡이로 낸 소리는 같은 곳에서 매번 났나요?'],
    '07.9.report':['담 밖에서 이름을 들은 때와 얼굴을 본 때를 구분해요.','기와를 깬 자리에 남은 것과 지고 간 것을 나눠요.'],
    '07.11.uchi':['움직이지 않은 물건에서 시각에 따라 달라지는 부분은 어디인가요?','먼저 길을 낸 이와 지금 따라 들어간 이를 구분해요.'],
    '07.12.rokudo':['지나온 순서를 거꾸로 읽어도 표지가 마주 보고 있나요?','지나온 갈림길에서 다시 돌아올 근거가 있나요?'],
    '12.0.exit':['누가 묶인 채 수화기를 떨어뜨릴 수 있었나요?','다가오는 자갈 소리와 배를 매 둔 곳이 같은 쪽인가요?'],
    '12.1.panel':['한쪽 흔적만으로 판이 빠진다고 단정할 수 있을까요?','빛이 드는 틈과 울림이 가벼운 자리가 겹치나요?'],
    '12.3.search':['수색표에서 손에 들었던 것과 안까지 연 것을 구분해요.','편지에 적힌 손길과 수색표의 빈틈이 함께 설명되나요?'],
    '12.4.fourth':['칼을 들었던 밤과 물건을 남긴 두 밤을 나눠 봐요.','속봉 틈에 낀 실과 채광창 너머에서 본 옷을 견줘요.'],
    '12.8.bar':['다른 창살에도 같은 소리가 나나요? 위와 아래는 어디가 무른가요?','손톱에 묻은 것과 멀리 퍼지지 않은 소리가 한곳에 겹치나요?'],
    '12.8.letter':['서명에 적힌 이름을 가리고 두 글자의 끝만 견줘요.','돈을 보낼 때마다 그 글씨를 본 사람은 무얼 눈치챌까요?'],
    '12.9.where':['두 서재의 조명은 같았나요? 심문 기록과 맞춰요.','말한 것과 후작이 되물은 것, 끝내 못 들은 말을 나눠요.'],
    '12.12.real':['안경을 벗기기 전과 뒤에 빛이 달라진 곳을 짚어요.','이름과 서명은 같아도 빛에 비친 종이까지 같았나요?'],
    '13.4.doll':['열쇠 고리의 보풀과 마지막 발자국을 이어 봐요.','등판 안에서 본 부품만으로 소리와 칼질까지 재현할 수 있나요?'],
    '13.7.clock':['끈을 당긴 힘은 어디서 왔나요? 동자가 움직일 때를 떠올려요.','시계에 걸린 끈과 두 사람의 옷에 남은 끈을 견줘요.'],
    '13.11.kuss':['문 위의 점은 바늘 두 개예요. 점을 빼도 어떤 글자가 이어지나요?','처음 한 글자와 끝에서 되풀이된 자음을 명판과 견줘요.'],
    '13.11.final':['스위치가 작동할 수 있었나요? 그 밤 각자 있던 곳도 짚어요.','유산을 받을 이름과 건판에서 지운 이름이 같은가요?'],
    '14.4.face':['수배 메모에 적힌 두 사람의 인상과 겹치는 부분이 없나요?','얼굴을 바꿔도 체경에 비친 평소 소지품이 남아 있지 않나요?'],
    '14.5.env':['봉투의 글자는 소인이 찍힌 날짜순인가요? 사본도 같은 국인이 찍혔나요?','마지막 소인의 날짜와 예식 날짜를 나란히 놓아 보세요.'],
    '14.5.white':['명부의 연필 칸과 식장에서 들린 외침이 같은 광경을 말하나요?','입고 나간 길과 벗어 숨겼을 자리를 각각 지울 수 있나요?'],
    '14.8.eye':['열쇠로 들어간 사람이라면 누가 문을 다시 잠갔나요?','한곳에서만 보았다면 다른 장소의 일은 어떻게 편지에 썼을까요?'],
    '14.11.wire':['명함과 압지에 적힌 이름은 각각 누구를 가리키나요?','전보를 받는 이가 사는 곳과 교장이 사는 곳을 나누어 보세요.'],
    '14.12.guest':['처음 보는 손님에게도 의리와 우정을 따졌을까요?','전보가 밝힌 교장의 이력과 문 앞에서 본 손님의 인상을 가려 보세요.'],
    '14.13.pil':['딸이 본 것은 자기 앞에서 입을 움직인 사람의 말뿐이에요.','두 사람이 나간 뒤의 행적도 보고와 필담에서 다른가요?'],
    '14.14.who':['사진이 찍혔을 때의 나이로도 그 사람일 수 있을까요?','얼굴의 닮은 점과 붓의 버릇은 서로 다른 단서예요.'],
    '14.17.och':['상대의 이름을 지우고 묻던 시각을 열차 시각과 견줘 보세요.','압수한 물건과 주재소 회답에 적힌 가족관계를 따로 확인해 보세요.'],
    '14.19.final':['두 사람의 자리를 바꾸면 흉터와 점자를 짚은 손이 모두 맞나요?','편지에 서명한 사람과 네 사람이 죽은 뒤 이득을 얻은 사람을 따로 보세요.'],
    '18.3.hide':['소리가 들린 때마다 열쇠가 어느 쪽에 있었을까요?','침대를 보는 시야와 문 뒤쪽의 틈을 가려 보세요.'],
    '18.6.kazari':['없어져도 일어난 일을 그대로 재현할 수 있는 물건인가요?','눈에 띄는 위치에 일부러 남겨도 실제 쓰임과 맞나요?'],
    '18.8.scene':['낯선 신을 벗은 자리에 무엇이 비어 있는지 보세요.','책을 내려놓은 사람이 그 자리에서 등을 보인 까닭은 무엇일까요?'],
    '18.9.path':['겹친 자국에서 아래쪽 앞코의 흙이 어느 쪽으로 밀렸나요?','나간 발과 되돌아온 발이 같은 방향을 향할까요?'],
    '18.9.ch4':['도움을 청하려면 그 자리에서 누구에게 먼저 닿았을까요?','도망친 방향을 거꾸로 따라가면 편이 될 사람이 있나요?'],
    '18.10.ch5a':['그 말이 예전 다툼보다 가벼웠을까요?','같은 사람이 지켜볼 때마다 그만큼 화를 냈나요?'],
    '18.12.bellmean':['처음 의심받은 이에게 이 물건이 꼭 필요했나요?','누구의 믿음이 굳어져야 다음 행동을 미리 짐작할 수 있었나요?'],
    '18.12.final':['싸움이 일어난 밤과 조용하던 밤에 누가 함께 있었나요?','효과가 나타난 뒤에도 스스로 남길 수 있는 흔적인가요?'],
    '19.3.mirror':['각모의 땀 자국과 시곗줄에서 가장 닳은 구멍을 대조해 보세요.','오늘 처음 입은 옷에도 오래된 접힌 선이 저절로 맞을까요?'],
    '19.5.morning':['목소리를 빼고 제문에 적힌 이름부터 읽어요.','부르는 사람의 입장으로 읽으면 ‘나’는 어디에 있나요?'],
    '19.6.field':['눈을 감고 모래에 손을 댔을 때 소리도 함께 남았나요?','이마가 닿은 높이를 떠올린 뒤 눈앞과 기억 속 장소를 나눠요.'],
    '19.7.dozo':['초와 성냥갑에서 같은 사람의 지문이 나왔나요?','경상의 붓 자국 너비를 확인하고 센고로의 말을 다시 살펴보세요.'],
    '19.9.name':['호외에 나온 청년의 병실 번호와 내 방을 견줘 보세요.','채석장에서 부른 호칭과 엽서에 적힌 가족 관계가 맞나요?']
  };
  function objection(c,L,hand,previous,tier){
    const checks=followups[key(c,L)];
    if(!checks||!Array.isArray(hand)||!hand.length)return '';
    const change=previous&&hand.findIndex((word,i)=>previous[i]!==word);
    const i=change!=null&&change>=0?change:0;
    const part=String(hand[i]??'');
    const choices=L.slotOptions?.[i]||L.options||[];
    const later=i>0||choices.indexOf(part)%2===1;
    const lead='기록 / '+part+'. ';
    if(tier===4)return lead+(i===0?'첫 근거부터 다시 대조해요.':'수정한 진술과 앞뒤 기록을 견줘요.');
    if(tier===3)return lead+(later?'시간순으로 읽어도 같은 판단인가요?':'이 진술은 누가 직접 확인했나요?');
    return lead+checks[+later];
  }
  return {page,html,bind,missing,objection};
})();
