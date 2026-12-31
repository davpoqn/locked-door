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
    '12.2.climber':['멈춘 발소리','난간이 조용해진 곳은 어디일까요?','stair',
      '난간을 따라 발을 옮기고 문틈을 짚어요.','꺾이는 곳마다 층이 바뀌었나요? 문이 내는 소리도 살펴요.','난간의 떨림과 문틈의 소리가 이어졌다.'],
    '12.11.stopper':['금박 마개','마개가 갈라진다면 어디일까요?','stopper',
      '이음새를 짚고 옆으로 돌려요.','돌아간 부분과 손톱으로 훑은 부분이 같은가요? 갈라진 선 위의 공간도 살펴요.','손끝에 걸린 경계가 마개의 속을 설명한다.'],
    '13.2.knights':['계단의 기사','갑옷을 옮기면 무엇이 가려질까요?','armor',
      '두 기사를 밀고 깃대 사이를 살펴요.','깃발의 글자를 가리고도 두 기사를 그 자리에 놓을 이유가 있나요?','계단에서 보이던 그림이 달라졌다.'],
    '13.8.arrow':['유리의 기포','빛과 활시위는 어디에서 만날까요?','focus',
      '창을 올려 빛이 닿는 자리를 살펴요.','유리와 주석 잔이 어긋나면 빛은 어디로 갈까요? 분수의 물안개도 떠올려요.','빛이 닿는 자리와 그날의 물안개가 겹쳤다.'],
    '14.14.shot':['두 시선','증인이 말한 자리에서 벼랑까지 닿을까요?','ray',
      '두 출발점에서 벼랑으로 선을 그리세요.','같은 곳을 향해도 출발점에 따라 중간에 만나는 바위가 달라져요.','서로 다른 두 시선이 증언을 갈랐다.'],
    '18.4.ch2':['주방의 시선','사람들이 보지 못한 순간은 언제였을까요?','vessel',
      '그릇을 옮기고 아래쪽 시선을 돌려요.','약을 옮겨 담기 전후의 그릇과 구경꾼이 등을 돌린 곳을 나눠 봐요.','그릇을 옮긴 순서와 사람들의 시선이 이어졌다.'],
    '19.8.reizou':['뜯긴 장부','어느 서랍의 기록이 찢겼을까요?','ledger',
      '장부를 훑고 위 번호를 서랍에 이어요.','시체 번호와 냉장 칸 번호는 다른 줄에 있어요. 제본선에 남은 획도 살펴요.','떨어져 있던 장부와 서랍의 기록이 이어졌다.'],
    '19.10.loop':['진자의 끝','종소리 뒤의 나는 어디에서 눈을 뜰까요?','loop',
      '바늘이나 추를 움직여 종을 세어 봐요.','아침의 먼지와 이마의 흔적이 같은 곳에서 생겼을까요? 처음 들은 종도 떠올려요.','끝에서 들은 종이 처음의 기억에 닿았다.']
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
    stair:['멈춘 층','몸집'],stopper:['종류','이음새','내용물'],armor:['갑옷의 역할','목적지'],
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
          each(4,i=>word(23+72*i,179-i*43,(i+1)+'층'))+
          rect(249,16,60,154,'#704538',ink)+rect(255,24,48,136,parchment)+
          rect(260,24,b===0?12:29,136,umber,ink)+gear(275,94,4)+
          (b<0?'':face(b===1?297:276,b===0?79:126,copper))+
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
          initials(['반죽','소동','낮잠'],d,160);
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
      if(op==='rail'){m.steps=((m.steps||0)+12)%84;pick(0,Math.ceil(m.steps/24))}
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
          if(sx>238)pick(1,y<101?0:1);
          else{
            m.steps=clamp(Math.round(((x-17)*3+(145-y)*1.8)/12.24),0,72);
            pick(0,Math.ceil(m.steps/24));
          }
          break;
        case 'stopper':
          if(!drag&&x>102&&x<206&&y<76)pick(2,x<154?0:1);
          else {pick(1,sy<58?2:sy>125?1:0);m.turn=clamp(Math.round(x-sx),-49,49)}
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
          const j=sy>83?1:0;

          const observed=c.st.flags?.[j?'aim2':'aim1'];
          if(!observed){m.unseen=j;break}
          delete m.unseen;
          m.lines=m.lines||[null,null];m.lines[j]=drag?clamp(y,18,135):116;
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
      stair:{0:['첫 계단','24단','48단','72단']},
      stopper:{1:['금박','밑동','머리']},
      armor:{0:['깃대 세우기','위로 모으기','아래로 모으기','바깥쪽']},
      focus:{0:['빛에 걸기','크리보프','숨은 사람','충격']},
      ray:{0:['위쪽','가운데','기슭'],1:['위쪽','가운데','기슭']},
      vessel:{0:['오른쪽','왼쪽'],1:['불 위','불 밖','병으로'],2:['반죽','창가','등 돌리기']},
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
        case 'stair':return m.steps==null?'':m.steps+'단 · '+Math.floor(m.steps/12)+'구간을 지났어요.';
        case 'stopper':return m.turn==null?'':Math.abs(m.turn)<10?'두 부분을 포갰어요.':'이 선에서 분리한 모양이에요.';
        case 'armor':return a===1?'그림을 가린 높이를 계단에서 견줘요.':a===2?'사람이 지날 폭을 견줘요.':'';
        case 'focus':return m.sash==null?'':'창 높이 '+['0.2','0.4','0.6','0.8'][height()]+' m';
        case 'ray':return m.unseen!=null?'그 자리에 먼저 서서 시야를 확인해요.':'';
        case 'vessel':return b<0?'':b===2?'옮긴 뒤 남는 자국을 생각해요.':'약을 옮기기 전의 주방이에요.';
        case 'ledger':return m.folio==null?'':'장부 '+folio[m.folio][0]+'호 · 냉장 '+folio[m.folio][1]+'번';
        case 'loop':return v[0]?v[0]+' · 종 '+strikeLabel[strikes(dialTime(v[0]))]:'종소리 · —';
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
        case 'stair':return '‘'+v[0]+'’까지의 계단 수와 난간이 떨린 횟수를 나란히 세세요.';
        case 'stopper':return '‘'+v[1]+'’에서 열었다면 금박과 안쪽 공간은 어느 부분에 남을까요?';
        case 'armor':return a===2?'길을 막는 게 목적이라면 두 깃대가 어느 쪽을 향해도 같을까요?':retry;
        case 'focus':return a===0&&m.sash!=null&&height()!==2?'지금 높이에서 빛이 닿는 곳은 못 자리와 같은가요?':a===0?'창을 누가 움직였는지와 지상에서 누가 움직였는지는 별개의 질문이에요.':retry;
        case 'ray':return m.lines?.some(y=>y!=null&&Math.abs(y-116)>21)?'선이 바위를 피해도 벼랑 기슭의 사람에게 닿을까요?':v[0]===v[1]?'서로 다른 출발점에서 같은 결론에 닿았나요? 중간에 만나는 바위를 따져요.':retry;
        case 'vessel':return '‘'+v[1]+'’에는 어느 그릇에 약이 있었을까요? 그때 주방을 본 사람도 따져요.';
        case 'ledger':return '‘'+v[0]+'’이 이미 장부에 있는지 살피고 찢긴 흔적과 칸 번호를 비교해요.';
        case 'loop':{
          const t=dialTime(v[0]);
          if(!strikes(t))return '바늘이 여기서 종을 칠까요?';
          if(strikes(t)>1)return '아침에도 '+strikeLabel[strikes(t)]+' 울렸나요?';
          if(t%60)return '문을 닫을 때 들은 종과 같나요?';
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
    '13.4.dial':['인형의 마지막 걸음','인형의 왼발이 문턱에 닿기까지 얼마나 걸어야 할까?','walker',
      '자에서 보폭을 맞추고 마루를 짚어요. 인형 앞을 누르면 전진하고 뒤를 누르면 물러나요.',
      '걸음 수만으로는 문이 잠기지 않아요. 마룻바닥의 간격과 멈춘 발을 함께 견줘요.',
      '먼지 위의 자국과 마지막 발이 문턱에서 만났다.'],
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
    '12.1.panel':['연결문의 여섯 판','두드린 곳에 빛도 새었을까?','panes',
      '왼쪽은 두드리고 오른쪽은 빛을 비춰요. 흔적을 겹칠 판들을 각각 짚어요.',
      '소리는 가벼운데 빛이 들지 않는 판도 있어요. 가로대의 높이를 대조해요.',
      '울림과 실금이 같은 판에서 만났다.'],
    '12.8.bar':['줄과 창살','어느 끝을 갈아야 들키지 않을까?','bars',
      '손잡이로 쇠를 두드린 뒤 줄을 대고 갈 곳을 짚어요.',
      '한쪽은 울리지만 다른 쪽은 비늘이 떨어져요. 손톱에 묻은 것도 떠올려요.',
      '울림과 손끝의 감촉이 만나는 곳에 줄을 댔다.'],
    '13.1.crest':['검시 카드의 고리','관자놀이의 자국과 같은 무늬가 있을까?','wreath',
      '남은 부채꼴에 잎을 맞춰요. 둘레를 복원한 뒤 건물과 대조해요.',
      '부어오른 부분에도 같은 간격으로 잎이 이어진다면 고리 전체는 얼마나 촘촘할까요?',
      '희미했던 고리에 잎의 간격이 돌아왔다.'],
    '14.1.clown':['무도회의 빈자리','광대가 끼어든 순간, 부인과 광대의 길은?','ballroom',
      '악보를 짚고 부인을 놓아요. 광대는 악단에서 출구까지 옮겨요.',
      '이름은 예약이에요. 연필로 표시한 곡과 빗장이 풀린 곡을 견줘요.',
      '예약과 실제 춤을 구분하니 당시 드나들 길이 드러났다.'],
    '14.18.drift':['바람이 옮긴 거리','새는 풍선이 어디까지 갈까?','wind',
      '풍선을 끌어 바람의 방향을 정해요. 남은 시간을 맞춰요. 도착 지점을 짚어요.',
      '가스가 온전히 남았을 때의 광고예요. 꼭지에서 난 소리와 지도의 축척을 대조해요.',
      '바람과 남은 부력으로 내려앉을 범위가 좁혀졌다.'],
    '18.3.hide':['밤사이의 빗장','다마오가 나간 뒤와 아키코가 잠근 뒤, 문은 어느 쪽에서 움직였을까?','bolts',
      '각 순간에 손을 뻗은 쪽을 표시하고 방에서 몸을 숨길 틈을 짚어요.',
      '문마다 열쇠가 필요한 쪽이 달라요. 방에 들어선 사람이 어디까지 볼 수 있었나요?',
      '문을 잠갔다 풀어도 방에 머물 자리가 있었다.'],
    '18.8.scene':['우쓰미의 문턱','손님이 지나온 길과 우쓰미가 등을 보인 까닭은?','visitor',
      '비어 있는 신발 자리와 칼 받침을 물건에 이어요. 마지막으로 둘의 관계를 판단해요.',
      '신발을 두고 간 위치와 칼집의 색을 비교해요. 책을 덮고 문으로 걸어간 사람이 왜 등을 돌렸을까요?',
      '문가의 신발과 씻긴 칼이 저마다 있던 자리로 돌아갔다.'],
    '18.9.path':['흙 위의 두 겹','먼저 찍힌 자국은 어디에서 돌아왔을까?','garden',
      '발자국을 겹친 뒤 목적지와 돌아온 곳을 차례로 짚어요.',
      '겹친 자리에서 눌린 쪽은 어느 신인가요? 돌아오는 줄의 앞코도 살펴요.',
      '겹친 발자국이 서로 다른 발길로 갈라졌다.'],
    '18.10.cup':['만찬의 커피','하얀 앙금이 든 잔은 누구의 몫이었을까?','coffee',
      '검사한 잔의 흠을 큰 것과 작은 것으로 복원해요. 평소 자리와 잔을 옮긴 손도 짚어요.',
      '이 빠진 정도에 따라 대접이 달랐어요. 하녀가 기억한 손놀림은 누구의 것이었나요?',
      '바뀐 자리에서도 컵의 흠과 손버릇은 남아 있었다.'],
    '18.11.ch5b':['정류장의 진술','버스가 다닌 때와 혼자였던 시간은?','summer',
      '각자의 말을 시간표에 찍고 왕복에 걸린 시간을 아래 띠에 맞춰요.',
      '차가 있어도 목적지는 다를 수 있어요. 혼자 있던 시간과 왕복 시간을 견줘요.',
      '차편과 목적지, 샛길로 다녀올 여유가 구분됐다.'],
    '19.2.corridor':['서쪽 벽의 목소리','목소리는 어디에서 벽을 넘어왔을까?','corridor',
      '목소리의 방을 짚고 빗장을 달아요. 깨어난 때부터 기둥시계까지 시간을 재요.',
      '맞은편이라면 사이에 창이 있어요. 손잡이를 당길 수 있었던 쪽도 확인해요.',
      '방의 방향과 빗장이 맞으니 벽 너머가 그려졌다.'],
    '19.9.date':['종이가 기억한 아침','신문을 펼친 오늘과 목소리를 들은 아침은?','dates',
      '각 아침을 달력 한 줄씩에 옮겨요. 신문이 찍힌 날과 읽은 날을 구분해요.',
      '인쇄일 다음 아침과 멈춰 선 일력을 나란히 놓아요. 보자기의 먼지 자국은 어땠나요?',
      '달력과 신문에 서로 다른 아침이 남았다.']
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
    '12.0.placard':['열쇠의 단면','어떤 열쇠라야 안까지 들어갈까?','keys','가운데 핀이 지날 공간을 만들어요. 날의 홈을 벽장에 맞춰요.','날은 맞더라도 대롱 한가운데 쇠가 남지는 않았나요?','열쇠의 속과 날이 함께 맞물렸다.','placard','벽장에 달린 무쇠 자물쇠의 단면을 확인해요.'],
    '12.1.room1':['빗장까지의 거리','팔이 닿는 높이와 몸이 지날 틈은 같을까?','opening','빠진 판의 가로와 세로를 복원해요. 빗장과 선반을 대조해요.','팔 하나를 넣었을 때 위아래 빗장을 모두 풀 수 있나요?','빠진 판의 크기와 지나간 몸집이 맞는다.','panel_open','판을 빼고 안쪽 턱의 폭을 확인해요.'],
    '12.5.sample':['유리의 옆빛','서랍 속 마개에 남은 흔적은 어디까지일까?','scrape','긁힌 높이를 맞추고 빛이 지나간 단면을 옮겨요. 문에 남은 표시도 찾아요.','금빛 부분과 손톱이 걸린 자리는 같은 높이였나요?','손끝으로 읽은 자리와 불빛이 지나간 자리가 구분됐다.','nt','머리맡 탁자 서랍을 열고 마개의 목과 줄기를 살펴요.'],
    '12.6.order':['유리공의 주문장','곤두세워 보면 견본과 주문품의 속은 어떻게 다를까?','cores','견본과 주문품에 깎아 낼 곳을 각각 짚어요. 새 물건에 옮겨질 흔적도 구분해요.','주문한 모양에 견본을 쓰면서 생긴 흠까지 들어갈까요?','겉보기엔 닮았지만 빛은 다르게 지난다.','word','주문 쪽지에 적힌 가공 부위를 먼저 읽어요.'],
    '12.7.route':['사냥꾼의 빈 시간','어느 시각에 어떤 길로 탑까지 닿을까?','castle','돌아온다는 시각에 그림자를 맞춰요. 마당 너머까지 갈 길을 이어요.','마당에 들어가는 일과 탑에 올라서는 일은 달라요.','사냥이 끝난 뒤에도 이어지는 길이 남는다.','bush','덤불에서 들은 귀환 시각을 확인해요.'],
    '12.10.south':['구멍 두 군데','짐표의 역명과 침대차의 행선지는 어디일까?','ticket','두 구멍의 글자 폭과 밑줄 아래로 내려온 획을 복원해요. 노선은 시간표로 대조해요.','폭이 맞아도 역 이름 밑의 잉크 자국까지 이어지나요?','잘린 두 낱말이 한 노선에 실렸다.','measured','편지를 같은 필체의 낱말 위에 대어 폭을 재요.'],
    '12.12.verdict':['투과광 아래 명단','네 근거가 같은 명단을 뒷받침할까?','affidavit','모서리 조각을 돌려 결을 이어요. 빛에 뜬 가로획과 필적을 구별해요.','종이 안쪽에 있어야 할 표시는 잉크와 같은 층에 있나요?','결과 필적이 맞더라도 종이 자체는 따로 남는다.','cassette','강철 상자의 비교 자료와 창가의 종이를 확인해요.'],
    '13.3.first':['은접시와 추','똑같은 빛 속에서 무엇만 달라 보였을까?','filter','색유리를 겹치고 추를 끈까지 내려요. 나머지 증언도 맞춰요.','접시에 남은 과일과 추가 닿은 끈을 따로 시험해요.','시야의 차이와 문이 열린 때가 구분됐다.','latch','걸쇠 시연판에서 습기에 따라 달라지는 곳을 살펴요.'],
    '13.5.arcade':['바뀐 투구','누가 처음 움직였고 문은 무엇에 밀렸을까?','helm','장식과 드림 끈을 맞추고 소매가 미는 방향으로 돌려요. 처음과 끝의 사람도 구분해요.','투구가 바뀐 때와 소매가 움직인 때를 나눠요.','돌아가는 소매가 연달아 문에 닿았다.','moegi','회랑의 연두 끈 갑옷에서 소매가 어디까지 닿는지 살펴요.'],
    '13.6.sounds':['건반의 배음','한 건반에서 다른 높이의 소리가 난 까닭은?','octave','원래 진동과 새 파형을 겹쳐요. 어느 쪽 귀에 모였는지도 표시해요.','옥타브는 진동이 반복되는 횟수의 비예요. 빈틈이 바뀐 곳을 보세요.','한 건반에서 갈라진 두 울림을 구별했다.','clavier','카리용 건반에서 창을 열고 닫았을 때를 비교해요.'],
    '13.9.lawn':['장화의 발끝','누가 작은 장화를 어느 방향으로 신었을까?','heel','장화 길이를 맞추고 접힌 뒤축에 발을 대요. 발길과 주인은 따로 짚어요.','주인의 이름을 지운 뒤에도 뒤축의 주름이 맞나요?','접힌 뒤축이 향하던 쪽으로 걸음이 이어진다.','boots','발코니 아래 원예 장화의 안쪽과 길이를 확인해요.'],
    '13.10.concert':['암전 직전의 핀','불이 꺼지기 직전에 보인 빛은 무엇일까?','pins','핀에 조명을 바꿔 비춰요. 핏빛이 겹치는 때와 암전의 소리를 맞춰요.','핀의 조명을 바꾸면 같은 빛깔이 그대로 남을까요?','조명이 달라지자 보석과 연주가 따로 읽혔다.','pins','왕관 핀을 전등과 햇빛 아래에서 각각 확인해요.'],
    '14.2.wound':['거울 속 어깨','뒤에서 팔을 뻗었다면 날은 어디까지 들어갔을까?','blade','거울 위에 상처를 놓아요. 날의 핏자국을 재고 손을 대조해요.','거울을 거쳐 보인 어깨와 뒤에서 뻗은 팔은 같은 방향인가요?','핏자국의 길이와 몸의 방향이 맞는다.','knife','손수건 안쪽 비수의 날을 살펴요.'],
    '14.3.hide':['다섯 초의 골목','순사의 눈길이 닿기 전에 어디까지 달릴까?','pursuit','내가 달린 거리와 방향을 약도에 옮겨요. 버린 자리와 되나올 곳을 짚어요.','내가 모퉁이를 돈 순간에 순사는 어느 길을 훑고 있나요?','모퉁이 하나를 사이에 두고 시야가 갈린다.','sec_open','순사가 모퉁이를 도는 시간부터 확인해요.'],
    '14.6.night':['커튼에 닿은 빛','사람의 수와 그림자 수는 같았을까?','project','방 안에 사람을 놓고 불빛 밖으로 옮겨요. 다시 불을 켠 이도 기록해요.','벽으로 간 그림자까지 들창에서 보였을까요?','방 안에 있던 사람과 커튼에 남은 형체가 나뉜다.','zone','커튼에 그림자가 닿는 자리를 먼저 찾아요.'],
    '14.7.hole':['천장에 걸린 시선','이 틈으로 어떤 장면이 보일까?','passage','눈금으로 위아래 위치를 맞춰요. 보이는 장면만 편지에 표시해요.','침대를 떠나도 그 틈으로 계속 보일까요? 편지에서 장소가 바뀌는 때를 따라가요.','그 틈으로는 보이지 않는 순간이 남았다.','got_elegy','붉은 봉투의 편지를 먼저 살펴요.'],
    '14.8.trace':['먼지의 결','먼지 위의 흔적은 어떻게 남았을까?','sweep','손과 발의 본을 대고 문에서 구멍까지 선을 이어요. 결이 이어지는지도 보세요.','누른 자리와 쓸어낸 줄이 같은 모양인지 비교해요.','점으로 눌린 자리와 쓸어낸 길이 갈렸다.','lit','회중전등 빛을 바닥 가까이 낮춰요.'],
    '14.9.drop':['은행잎 사이로','떨어진 길을 거슬러 가면 어느 창에 닿을까?','drop','현관에서 올라간 길과 들창의 높이를 맞춰요. 안에 남은 사람과 나온 길을 짚어요.','가지 위를 사람이 밟았다면 잎은 어떤 모양으로 남을까요?','봉투와 사람의 길이 갈라졌다.','sujip','은행가지 사이로 보이는 방부터 살펴요.'],
    '14.10.dagger':['커튼 두 겹','창밖에서 의자까지 손이 닿았을까?','sill','마당을 기준으로 창대를 올려요. 손끝과 칼자국이 멈춘 자리를 찍어요.','방바닥과 정원의 높이가 다르면 손끝은 어디에 멈출까요?','의자에 남은 방향이 창밖의 팔 길이와 갈린다.','measure','들창의 바깥 높이와 손이 닿는 곳을 재요.'],
    '14.12.photo':['타원 안의 얼굴','크기가 다른 사진들의 눈과 땋은 머리는 겹칠까?','locket','사진을 좌우로 옮기고 배율을 바꿔요. 사진관 도장이 찍힌 때도 살펴요.','눈만 맞추면 땋은 머리의 끝도 겹치나요?','시계의 타원 안으로 오래된 얼굴이 들어왔다.','watch','회중시계 뒤에 든 사진과 명함판을 살펴요.'],
    '14.13.eye':['층층대의 눈높이','어느 방석에서 말해야 입술을 읽을 수 있을까?','lip','층층대에서 보일 얼굴을 돌려요. 술상 위에 남은 물건과 주인을 이어요.','어두운 계단에 등이 보여도 입술까지 볼 수 있나요?','손님의 뒷모습과 주인의 말이 구분됐다.','stairs','층층대 맨 위에서 등불과 방석을 살펴요.'],
    '14.14.trapl':['흙 밑의 받침','어디에 체중이 실리면 바위가 기울까?','fulcrum','돌 아래를 덮은 솔가지를 걷고 지지점을 찾아요. 사람의 무게가 실릴 자리를 짚어요.','발을 놓은 곳 아래에 버틸 흙이 얼마나 남았나요?','남은 흙 끝을 축으로 돌이 기운다.','trap0','벼랑의 솔가지 밑을 살펴요.'],
    '14.15.swap':['끊긴 추적','신호 한 번 사이 손님들은 어느 차에 있었을까?','taxi','경찰차가 멈춘 구간을 표시해요. 옮겨 탄 곳과 운전수의 얼굴을 맞춰요.','같은 옷을 같은 사람으로 보면 원래 차에는 누가 남을까요?','신호가 되돌아오기 전 두 차의 행선지가 갈라졌다.','wait_open','차가 멈춰 있었던 신호 길이를 먼저 확인해요.'],
    '14.16.partner':['파나마모의 두 구멍','모자에 남은 두 자국을 지나려면 어느 쪽에서 쏴야 할까?','panama','모자의 테두리에 들어간 점과 나온 점을 이어요. 유언장과 증언도 대조해요.','뒤에서 날아온 탄환으로도 똑같은 선이 그어질까요?','두 구멍을 잇자 모자를 쥔 자세가 드러났다.','hat','모자를 앞뒤로 돌려 구멍의 위치부터 살펴요.'],
    '14.17.seat':['신문 위의 시야','어느 자리라야 들키지 않고 들어오는 얼굴을 볼까?','coach','객실에서 자리를 옮겨 보세요. 등받이와 신문을 넘는 시선을 문에 이어요.','문이 보이는 거리와 얼굴을 숨길 거리가 함께 남나요?','신문 너머로 들어오는 얼굴만 보인다.','corner','좌석과 통로의 높이를 직접 살펴요.'],
    '14.18.cut':['윈치의 끝','남은 올 끝의 결이 어디서 갈릴까?','cord','올의 양 끝에 곧은 자를 걸쳐요. 중간에 튀어나온 올이 있는지 살펴요.','장력이 끊어졌을 때 긴 올과 짧은 올이 서로 어긋날까요?','같은 높이에 멈춘 올 끝이 이어졌다.','winch','윈치의 짧은 줄 끝에서 검은 기름을 닦아내요.'],
    '14.19.yuseo':['등잔 옆 자리','손가락이 마지막으로 스친 곳에 무엇이 남았을까?','mat','손끝이 향한 방향을 짚어요. 들린 모서리를 따라 짚자리를 밀어요.','그 자세로 손이 닿을 범위를 다시 짚어요.','떠 있는 귀퉁이 아래로 종이가 드러났다.','house','안방의 손끝과 방바닥을 살펴요.'],
    '18.1.guests':['여행사의 봉투','부탁한 표와 실제로 온 손님은 몇 명이나 겹칠까?','guests','주문한 표의 장수를 맞춰요. 각 손님에게 가필과 봉투를 나눠 놓아요.','표 없이 온 무리와 봉투를 받았다는 무리를 나눠요.','부탁하지 않은 표와 덧붙인 한 줄이 갈라졌다.','kazuma','가즈마가 직접 보냈다는 표부터 대조해요.'],
    '18.2.ch1':['빈 열쇠 상자','마지막으로 묶음이 있었던 때는 언제였을까?','hooks','벽에 남은 고리 수를 복원하고 마지막 목격 시각을 옮겨요. 종이 출처와 드나든 범위를 짚어요.','고리가 빈 때와 묶음이 걸려 있던 때는 같은가요?','마지막 목격 뒤에 빈 시간이 남는다.','desk','홀 책상 안쪽 열쇠 상자에 남은 고리를 살펴요.'],
    '18.3.bell':['침대 밑의 먼지','방울은 먼지를 닦기 전에 놓였을까?','dust','먼지 위에서 걸레와 방울의 순서를 바꿔요. 자국과 방울이 겹친 곳을 대조해요.','방울이 먼저 있었다면 그 뒤를 가로질러 닦을 수 있었을까요?','방울 둘레로 끊기지 않은 결이 남는다.','dust','침대 밑 방울 주변과 먼지가 닦인 면을 비교해요.'],
    '18.5.tamao':['물컵 두 시점','야에가 나간 뒤 한 모금이라도 줄었을까?','tray','놓아둔 물과 발견한 물의 높이를 각각 맞춰요. 흰 가루의 자리와 스탠드도 살펴요.','컵 안에 남은 양과 쟁반 위에서 보이는 양을 구분해요.','켜 둔 등과 물컵에서 서로 다른 변화가 읽힌다.','tray','머리맡 쟁반의 물컵과 흰 가루 자리를 먼저 확인해요.'],
    '18.7.ch3':['신사 앞의 공백','그 시간 안에 신사를 거쳐 돌아올 수 있었을까?','shortcut','골짜기 위에서 신사까지 재고 머문 시간을 더해요. 쪽지가 사라진 까닭도 짚어요.','도착 시계가 가리킨 때와 실제 도착 시각을 같은 기준으로 비교해요.','신사에서 머문 동안까지 길에 들어맞는다.','route_open','화장터에서 신사를 거쳐 돌아온 시간을 먼저 재요.'],
    '18.8.ch4a':['복도 끝의 시야','앉아서 본 복도에 가려지는 문이 있었을까?','hall','시선의 양 끝을 복도에 놓아요. 그 자리를 믿을 때 층계를 지날 사람을 짚어요.','고함을 들은 귀와 통로를 본 눈은 같은 증거일까요?','시야와 들리는 소리의 경계가 따로 그어졌다.','k3','복도에서 경부가 들은 진술을 확인해요.'],
    '19.4.room6':['간병 일지의 두 줄','입실에서 아침까지 며칠의 간격이 있을까?','admit','두 날짜를 일지에 올리고 방 번호를 나란히 놓아요. 지시한 이를 짚어요.','병원에 온 날도 이 일지에 적혀 있나요?','입실한 밤과 벽을 두드린 아침이 나란히 놓인다.','nisshi','의자 옆 간병 일지의 기록을 먼저 확인해요.'],
    '19.7.statue':['미륵상 속의 빈자리','기록대로라면 재 가운데가 왜 비었을까?','ash','단면의 깊이와 지름을 재요. 재 속에 남은 금실도 헤아려요.','종이와 비단만 태운 재로 그 물건이 다 탔다고 할 수 있을까요?','재 속의 빈 모양과 사적기의 기록이 갈린다.','miroku','불상의 목 아래 빈자리와 재를 살펴요.'],
    '19.8.autopsy':['장부의 잘린 줄','사라진 한 줄을 넣으면 관과 병실은 어떻게 이어질까?','register','제본선 앞에 번호를 맞추고 냉장 칸을 찾으세요. 살아 나간 이와 기록한 사람도 짚어요.','장부의 검인과 실제로 본 몸을 따로 대조해요.','번호와 이름, 병실과 관이 제자리로 돌아간다.','daicho','시체 대장 제본선의 낡은 종이 끝을 살펴요.']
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
        a=>short(a,(x,y)=>x===0?'납작한 날이 앞에서 멈춰요.':x===1?'가운데 쇠와 대롱이 맞닿아요.':'홈 '+y+'개가 바깥 고리로 향해요.'),
        '왼쪽은 자물쇠의 단면이에요. 빈 대롱과 꽉 찬 대롱을 구별한 뒤 꾸러미와 대조해요.');
      case 'opening':return device([range('틈의 폭',8,' cm',5,5),range('틈의 높이',10,' cm',15,5),fact(2)],2,
        ([a,b,d])=>[b>=a?1:2,a<4?1:0,d],
        ([a,b])=>each(6,i=>rect(81+41*(i%2),4+31*Math.floor(i/2),39,29,'#775036',umber,1))+
          (a<0||b<0?'':rect(83,94-0.65*(15+b*5),0.8*(5+a*5),0.65*(15+b*5),night,gold,1))+
          each(2,i=>rect(153,15+56*i,25,7,gold,ink))+rope(193,15,193,76,umber)+word(247,20,'1.9 m')+word(247,75,'0.3 m'),
        a=>short(a.slice(0,2),(u,v)=>'빈 면적 '+((u+1)*5*(15+5*v))+' cm²'),
        '빗장의 높이는 바닥에서 잰 값이에요. 빠진 판의 실제 치수는 연결문에서 쟀어요.',([a,b])=>a===2&&b===5);
      case 'scrape':return device([axis('흠의 위치',['꼭대기','머리','금박','목','줄기','밑동','없음']),range('어두운 층',4,'겹'),fact(2)],2,
        ([a,b,p])=>[a===5?0:1,b===0?0:1,p],
        ([a,b])=>group(160,9,line('M-20 0H20L32 17 13 35 10 80H-10L-13 35-32 17Z',blue,2,'#dff0de')+
          rope(-12,37,12,37,gold,7)+each(Math.max(0,b),i=>dot(0,12+i*7,7,teal,blue))+
          (a<0||a===6?'':rope(-16,3+15*a,16,15*a,copper,3)))+word(54,43,'옆빛')+line('M85 24L221 40 85 53Z',gold,1,'#f5ce693d'),
        ([a,b])=>b<0?'':b?'굴절된 선이 보여요.':'유리를 지나 한 줄로 이어져요.',
        '머리부터 줄기 끝까지 빛을 따라가요. 손톱에 걸린 자리는 높이로 옮겨요.');
      case 'cores':return device([range('견본 속 빈 곳',5,'칸'),range('주문품 속 빈 곳',5,'칸'),fact(2)],2,
        ([a,b,d])=>[+(a>0),+(b>0),d],
        a=>each(2,i=>group(80+160*i,7,rect(-11,27,22,53,'#a9cdca',umber,3)+dot(0,29,27,'#abd4d0',teal)+
          rope(-19,47,19,47,gold,5)+(a[i]<0?'':each(a[i],j=>rect(-10,11+j*9,20,8,night,paper,0))))),
        a=>short(a.slice(0,2),(x,y)=>'비운 곳의 차이 '+Math.abs(y-x)+'칸'),
        '한 칸부터 속을 판 모형이에요. 실제 부피를 잴 필요는 없어요. 견본과 새 물건의 속을 나란히 대조해요.');
      case 'castle':{
        const gates=[[39,61],[125,61],[204,61],[281,61]];
        return device([range('돌아올 때',12,'시',12),fact(0)],1,
          ([a,b])=>[b,a===10?1:0],
          ([a,b])=>rect(8,6,304,104,a>=6?night:'#9da98a',umber)+each(3,i=>rect(21+74*i,25,53,49,shade,ink))+
            rect(194,27,72,52,umber,ink)+each(3,i=>rect(198+i*23,18,13,16,umber,ink))+line('M279 24V92H310',light,4)+
            link([145,92],gates[b],light)+blocks(4,b,['정문','틈','계단','절벽'],121)+
            (a<0?'':dot(35+21*a,15,8,a>=6?paper:gold)),
          ([a,b])=>a<0?'':a>=6?'성벽에 어둠이 내려와요.':'사냥개가 마당을 지나가요.',
          '후작의 발언을 오후 시각으로 바꿔요. 탑까지 이어질 길을 골라요.',null,({x})=>[1,region(x,4)]);
      }
      case 'ticket':{
        const cuts=[['Lyon','Est','Nord','Austerlitz','Montparnasse'],['Marseille','Metz','Cannes','Nice','Brest']];
        const lookup=(i,n,d,station)=>cuts[i].findIndex((v,j)=>v.length===n+1&&+/[gyjpq]/.test(v)===d&&(!i||[0,1,0,0,4][j]===station));
        const paper=(x,n,b)=>group(x,3,rect(0,0,147,90,'#efe3cc',umber,4)+
          (n<0?'':each(n+1,i=>rect(9+11*i,23,10,32,night,shade)))+rope(8,56,140,56,umber)+
          (b===1?line('M25 51q0 21 -9 11',blue,3):''),0);
        return device([range('역명 폭',12,'자',1),range('행선지 폭',10,'자',1),axis('첫 꼬리',['없음','남음']),axis('둘째 꼬리',['없음','남음'])],2,
          ([a,b,d,e])=>[lookup(0,a,d),lookup(1,b,e,lookup(0,a,d))],
          ([a,b,d,e])=>paper(9,a,d)+paper(164,b,e)+word(85,80,'역')+word(237,80,'행선지'),
          ([a,b])=>short([a,b],(a,b)=>'편지에서 지운 글자 '+(a+b+2)+'자'),
          '아래로 길게 내려오는 획을 세요. 역명은 Lyon, Est, Nord, Austerlitz, Montparnasse예요. 목적지는 Marseille, Metz, Cannes, Nice, Brest예요.');
      }
      case 'affidavit':return device([measure('조각 방향',4,i=>i*90+'°'),range('명단의 가로획',4,'개'),fact(0),fact(1)],2,
        ([a,b,c,d])=>[c,d,a===3?0:1,b===0?1:0],
        ([a,b])=>line('M51 8H155V91H21V41L37 37 33 26 45 24Z',umber,2,paper)+
          each(4,i=>rope(57,24+15*i,138,24+15*i,teal))+
          (a<0?'':group(36,24,line('M-15 -16H15L9 0 -3 2 1 13 -15 17Z',copper,2,shade),90*(a-3)))+
          rect(187,6,113,86,'#e8eacb',teal)+
          (b>0?rope(243,22,243,78,teal,3)+each(b,i=>rope(226,34+i*13,260,34+i*13,teal,3)):''),
        ([a,b])=>b<0?'':'명단에 비치는 가로획 '+b+'개','뜯긴 모서리와 창에 비친 명단을 따로 놓아요. 견본의 표지를 옮겨 적지 마세요.');
      case 'filter':return device([axis('유리',['맑음','푸른빛','노란빛','붉은빛']),range('추의 높이',6,'단',1),fact(1),fact(3)],2,
        ([a,b,c,d])=>[a===2?0:2,c,b===4?0:3,d],
        ([a,b])=>dot(69,49,42,a===2?gold:paper,umber)+each(3,i=>dot(44+i*25,46,12,i===2?'#7e3526':a===2?gold:'#d8bb73'))+
          rope(200,74,305,74,ink,3)+(b<0?'':rope(250,2,250,14+b*12,umber)+dot(250,14+b*12,12,slate))+word(146,85,'끈'),
        ([a,b])=>b<0?'':b===4?'추의 밑면이 끈에 걸쳐요.':b<4?'끈 위에 틈이 남아요.':'추가 끈 아래로 지나갔어요.',
        '왼쪽 유리로 접시를 보세요. 오른쪽은 걸쇠 모형에서 습기에 늘어지는 추예요.');
      case 'helm':return device([axis('별 투구',['가죽 갑옷','연두 끈','진홍 끈']),measure('소매 회전',5,i=>i*45+'°'),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,b===2?0:3,d],
        ([a,b])=>each(3,i=>group(51+94*i,45,rect(-21,-15,42,49,[umber,teal,copper][i],ink,5)+dot(0,-24,15,slate)+
          (i===a?word(0,-24,'✦',light):'')+group(0,6,rect(-7,-46,14,44,shade,ink,3),i<=a||b<0?0:b*45)))+
          rope(286,8,286,90,ink,5)+dot(281,50,5,gold),
        ([a,b])=>short([a,b],(i,d)=>'회전한 소매 '+(2-i)+'벌, 각도 '+45*d+'°'),
        '별 장식을 드림 끈과 맞춰요. 문고리에 닿을 때까지 회전판의 소매를 옆으로 펴요.',
        ([a])=>a===0);
      case 'octave':return device([range('같은 시간의 진동',7,'회',1),axis('울림이 모인 곳',['등 뒤','왼쪽','정면','오른쪽']),fact(0)],2,
        ([a,b,c])=>[c,a===3?0:2,b===3?0:2],
        ([a,b])=>each(2,j=>{const n=j?a+1:2;return each(n,i=>line('M15 '+(24+j*49)+'m'+i*186/n+' 0q'+46.5/n+' -27 '+93/n+' 0t'+93/n+' 0',j?copper:teal,2))})+
          dot(258,47,22,shade,ink)+(b<0?'':ripple([258,229,258,287][b],[69,47,22,47][b],2,true)),
        ([a])=>a<0?'':'원래 진동 2회, 새 진동 '+(a+1)+'회','같은 시간에 진동이 두 배면 한 옥타브 높아요. 건반을 향해 앉은 쪽을 기준으로 삼아요.');
      case 'heel':return device([range('안쪽 길이',14,' cm',15),measure('앞코 방향',4,i=>90*i+'°'),fact(0),fact(1),fact(2)],2,
        a=>a.slice(2),([a,b])=>group(106,47,rect(-17,-37,34,74,umber,ink,13)+rect(-13,13,26,18,shade))+
          (b<0?'':group(217,48,rect(-13,-26,26,51,teal,ink,12)+dot(0,-24,11,paper),90*b))+
          (a<0?'':rope(135,10,135,10+(a+15)*2.8,copper,4)),
        ([a,b])=>b<0?'':b===2?'발가락이 접힌 뒤축을 향해요.':'뒤축 안의 눌린 자리를 확인해요.',
        '장화는 위쪽이 앞코예요. 발을 돌려 눌린 뒤축을 발가락 쪽에 맞춰요.',([a,b])=>a===5&&b===2);
      case 'pins':return device([axis('어두워지기 전',['햇빛','전등','무대 암전']),axis('비교할 빛',['햇빛','전등','무대 암전']),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,a===1?0:1,d],
        a=>each(2,i=>group(81+i*158,44,rect(-73,-38,146,80,a[i]===2?night:a[i]===1?'#e4b56c':paper,umber,4)+each(2,j=>
          group(j?30:-30,0,line('M0 -23L19 0 0 23 -19 0Z',ink,2,a[i]<0?shade:a[i]===2?slate:j||a[i]===1?'#8b242e':'#7b8f41')+rope(-6,-6,0,-14,light,3))))),
        a=>short(a.slice(0,2),(x,y)=>x===y?'같은 조명이에요.':'각 핀의 색을 좌우로 대조해요.'),
        '두 장면에 루비와 알렉산드라이트를 나란히 놓았어요. 불이 꺼지기 전과 다음 날의 빛을 비교해요.',([a,b])=>a!==b&&b===0);
      case 'blade':return device([axis('거울 속 위치',['왼쪽','가운데','오른쪽']),range('칼끝에서',8,'치'),fact(1)],2,
        ([a,b,c])=>[[1,2,0][a],c,b<5?0:1],
        ([a,b])=>rect(8,7,136,82,'#b9ded9',umber,6)+group(74,26,face(0,0)+rect(-34,18,68,34,teal,ink,10))+
          (a<0?'':dot(49+a*25,50,6,copper))+line('M164 42L185 31H285V54H185Z',slate,2,'#fff7e5')+rect(282,25,10,34,umber)+
          (b<0?'':rect(164,39,16*b,6,copper,copper))+each(8,i=>rope(164+16*i,63,164+16*i,72)),
        ([a,b])=>b<0?'':'끝에서 '+b+'치까지 닿아요.','왼쪽 칸은 거울에 비친 모습이에요. 오른쪽 칸의 눈금 하나는 한 치예요.',
        ([a,b])=>b===1,({x})=>x<154?[0,clamp(Math.round((x-49)/25),0,2)]:[1,clamp(Math.round((x-164)/16),0,7)]);
      case 'pursuit':{
        const point=i=>i<0?null:i<=8?[42+13*i,26]:[146,26+10*(i-8.5)];
        return device([range('나에서 뛴 거리',17,' m',0,2),fact(1),fact(2)],1,
          ([a,b,d])=>[a===0?0:a<=8?1:2,b,d],
          ([a,b,d])=>line('M42 103V26H146V96',slate,13)+rect(57,44,71,54,shade,ink)+
            word(94,69,'집')+word(24,106,'가')+word(23,26,'나')+word(152,11,'다')+word(149,115,'라')+
            word(235,38,'순사 3 m/s')+word(235,65,'나 6 m/s')+word(235,91,'북쪽 17 m')+
            (a<0?'':target(...point(a)))+(b<0?'':dot([23,92,93][b],[72,10,43][b],5,teal))+
            (d<0?'':pin(d,[43,146,146][d],[78,96,26][d])),
          ([a])=>a<0?'':'나의 이동 '+(a*2)+' m, 같은 동안 순사는 '+a+' m',
          '나에서 다까지 17 m, 다에서 막다른 라까지 14 m예요. 순사가 가에서 나까지 갈 동안 끝까지 뛰어 보세요.',
          ([a])=>a*2===5*6,({x,y})=>[0,nearest(scale(16,point),x,y).i]);
      }
      case 'project':return device([range('그때 방 안',5,'명'),range('커튼 밖으로',5,'명'),fact(2)],2,
        ([a,b,d])=>[a-b-1,b>0?1:0,d],
        ([a,b])=>rect(8,4,304,89,night,slate,4)+rect(76,10,229,77,light,gold,2)+
          each(Math.max(0,a),i=>group(i<b?22+(i%2)*28:100+52*(i-b),28+(i<b&&i>=2?26:0),face(0,0,i<b?slate:ink))),
        a=>short(a.slice(0,2),(x,y)=>y>x?'방 안의 인원보다 많아요.':'커튼에 남은 형체 '+(x-y)+'개'),
        '석고 군상 옆 불빛을 지나는 사람만 커튼에 비쳐요. 나머지는 다른 벽으로 그림자가 가요.',([a,b])=>a===3&&b<=a);
      case 'passage':{
        const events=['눈뜸','군상','식사','춤','서재','이야기','정문','잠듦'];
        const board=device([fact(0,'위층'),fact(1,'아래층'),...events.map(v=>axis(v,['빼기','표시']))],2,
          ([a,b,...v])=>[a,b,[3,5,8].indexOf(v.reduce((p,n)=>p+n,0))],
          a=>each(8,i=>tag(41+i%4*79,25+Math.floor(i/4)*46,events[i],a[i+2]===1,74)),
          a=>a[2]<0?'':'편지에서 표시한 순간 '+a.slice(2).filter(Boolean).length+'곳',
          '편지의 순서대로 줄였어요. 한 장면을 표시하면 나머지는 빈칸으로 남아요. 다시 짚으면 표시를 지워요.',
          a=>a.slice(2).every((v,i)=>!!v===[0,5,7].includes(i)),
          ({x,y,at})=>{const j=2+region(y,2,102)*4+region(x,4);return [j,at[j]===1?0:1]});
        return board;
      }
      case 'sweep':return device([axis('구멍 옆 본',['발가락','손과 무릎','구둣발']),axis('먼지의 시작',['창','벽','문']),axis('먼지의 끝',['방 한가운데','창','구멍'])],2,
        ([a,b,d])=>[a===1?1:0,b===2&&d===2?1:0],
        ([a,b,d])=>rect(7,4,306,91,'#b89260',umber)+each(110,i=>dot(11+(37*i)%295,10+(i*23)%76,1,paper,shade))+
          link([[170,8],[155,84],[25,57]][b],[[154,50],[170,8],[270,45]][d],paper)+dot(270,45,9,night)+
          (a<0?'':each(4,i=>dot(243+17*i,21+8*(i%2),a===1?6:3,teal)))+word(30,26,'문')+word(188,21,'창'),
        ([a,b,d])=>short([b,d],()=>b===d&&d===2?'문과 구멍 사이로 한 줄이 생겨요.':'기둥을 지나 자국이 뻗어요.'),
        '문에서 시작한 흔적이라면 끝까지 같은 폭인지 확인해요. 아래에서 먼지의 끝을 따로 짚을 수 있어요.',
        null,({x,y,start})=>start.x>210?[0,region(x,3)]:[[1,nearest([[170,8],[155,84],[25,57]],start.x,start.y).i],[2,nearest([[154,50],[170,8],[270,45]],x,y).i]]);
      case 'drop':return device([range('계단에서 차례',3,'번째',1),range('들창 높이',3,'층',1),fact(1),fact(2)],2,
        ([a,b,c,d])=>[2-a,c,d],
        ([a,b])=>each(3,i=>each(3,j=>rect(18+i*72,6+j*30,67,26,i===a&&2-j===b?light:slate,umber)))+
          rope(257,90,257,10,umber,4)+each(5,i=>dot(232+i*13,39+i%2*9,13,teal,ink))+
          (a<0||b<0?'':rope(52+72*a,80-30*b,276,90,copper,3)),
        ([a,b])=>short([a,b],(x,y)=>'복도에서 '+['남수의 방','응접실','수집실'][x]+', '+(y+1)+'층'),
        '계단에서 방을 세는 순서는 복도에서 확인했어요. 꺾이지 않은 잎도 잊지 마세요.',a=>a[1]===1,
        ({x,y})=>[[0,region(x,3,216)],[1,2-region(y,3,92)]]);
      case 'sill':return device([range('마당에서 창대까지',11,' m',1,.1),axis('손끝',['창밖','커튼','의자','탁자']),fact(0),fact(2)],2,
        ([a,b,c,d])=>[c,b>=2?0:1,d],
        ([a,b])=>rect(9,5,302,91,night,ink)+rope(113,92,113,70-Math.max(a,0)*4,shade,15)+
          rect(145,8,14,79,copper,umber)+rect(216,25,9,58,shade,gold)+rect(215,56,43,7,shade)+face(36,47)+
          (b<0?'':rope(45,65,[89,148,215,285][b],42,light,5)),
        ([a,b])=>b<0?'':b<2?'손끝과 등판 사이에 틈이 남아요.':'팔이 천을 통과했어요.',
        '치수는 정원 바닥을 기준으로 읽어요. 커튼을 그대로 두고 손을 뻗었어요.',([a,b])=>a===5&&b===1);
      case 'locket':{
        const portrait=(x,z,color)=>'<g transform="translate('+x+' 49) scale('+z+')"><ellipse cy="-8" rx="19" ry="23" fill="none" stroke="'+color+'" stroke-width="2"/>'+
          each(2,i=>dot(i?7:-7,-11,2,color,color))+rope(-4,3,4,3,color)+each(5,i=>dot(4*i,14+5*i,3,color,color))+'</g>';
        return device([measure('가로 이동',11,i=>(i-5)*4+'칸'),range('배율',5,'%',60,10),range('사진의 나이',8,'년',5,5)],2,
          ([a,b,d])=>[a===6&&b===2?0:1,d>=3?0:1],
          ([a,b])=>word(52,18,'명함판')+word(262,18,'시계')+dot(160,49,43,parchment,gold)+portrait(164,.8,umber)+
            portrait(a<0?259:140+a*4,b<0?1:.6+b*.1,teal),
          ([a,b])=>short([a,b],()=> '눈과 땋은 머리 끝을 함께 견줘요.'),
          '그림은 사진의 윤곽 본이에요. 사진을 옮긴 뒤 아래에서 뒷면에 남은 시기를 가장 가까운 눈금에 놓아요.',
          a=>a[2]===5,({x})=>[0,clamp(Math.round((x-140)/4),0,10)]);
      }
      case 'lip':return device([measure('계단에서 본 얼굴',4,i=>i*90+'°'),axis('바라볼 방석',['창 쪽','계단 쪽']),fact(1)],2,
        ([a,b,d])=>[b,d],
        ([a,b])=>word(34,49,'계단')+each(4,i=>rect(62+i*10,26,8,46,slate))+rect(152,26,51,46,umber)+word(290,49,'창')+
          each(2,i=>group(i?127:226,49,dot(0,0,16,i===b?light:paper,umber)+
            group(0,0,rope(11,-5,19,0,copper,4)+rope(19,0,11,5,copper,4),i===b&&a>=0?90*a:i?0:180)))+
          (b<0?'':rope(67,50,b?106:206,50,teal,2)),
        ([a,b])=>short([a,b],(x,y)=>x===2?'계단 쪽으로 입이 향해요.':'입술의 옆이나 뒤가 보여요.'),
        '창을 향하는 방향이 0°예요. 걸어 올라온 사람이 입술을 읽으려면 얼굴이 그쪽을 향해야 해요.',a=>a[0]===2);
      case 'fulcrum':return device([range('남은 흙 끝',10,'칸'),range('디딘 자리',10,'칸')],2,
        ([a,b])=>[+(b>a&&b>=7)],
        ([a,b])=>rect(10,74,300,20,blue)+rect(8,45,18+30*Math.max(0,a),48,umber)+
          each(3,i=>rect([11,69,173][i],i===2?32:12,[49,55,134][i],i===2?14:34,slate,ink,8))+
          (a<0?'':line('M'+(22+a*30)+' 46l-9 19h18Z',gold,3,light))+(b<0?'':line('M'+(18+30*b)+' 3v23m-6 -6l6 6 6 -6',copper,3))+
          rope(16,74,304,74,shade,1)+each(5,i=>rope(177+i*30,53,177+i*30,69,paper,1))+line('M207 50h99v21H207Z',paper,1,'none'),
        a=>short(a,(x,y)=>y>x?'받침 밖으로 '+(y-x)+'칸 나가요.':'발밑을 흙이 받치고 있어요.'),
        '단면에서 돌 밑 한 칸만 흙이 남고 앞쪽이 파였어요. 벼랑 쪽으로 체중을 옮기면 어디가 기울까요?',
        ([a,b])=>a===6&&b>a,({x,y})=>[y>43?0:1,clamp(Math.round((x-18)/30),0,9)]);
      case 'taxi':return device([range('정지 신호 시작',4,'초',-40,40),range('다시 출발',4,'초',-40,40),fact(0),fact(1),fact(2)],2,
        a=>a.slice(2),
        ([a,b,d])=>line('M8 70H310M159 3V95',slate,34)+guide(140,28,a===b)+cart(49,70)+
          (d<0?'':cart([245,80,160][d],d===2?32:70))+word(227,21,'표지 전환'),
        a=>short(a.slice(0,2),(x,y)=>'경찰차가 멈춘 시간 '+(y-x)*40+'초'),
        '택시가 지나고 남북 신호가 멎은 순간이 0초예요. 표지의 한 주기 전체가 아니라 경찰차가 선 구간을 옮겨요.',
        ([a,b])=>a===1&&b-a===1);
      case 'panama':{
        const pts=scale(8,i=>[158+88*Math.sin(i*Math.PI/4),51-38*Math.cos(i*Math.PI/4)]);
        return device([measure('첫 구멍',8,i=>45*i+'°'),measure('반대편 구멍',8,i=>45*i+'°'),fact(1),fact(2)],2,
          ([a,b,...v])=>[+(a%4===2),...v],
          ([a,b])=>'<ellipse cx="158" cy="51" rx="90" ry="38" fill="#ebc772" stroke="#67432f"/><ellipse cx="158" cy="51" rx="58" ry="23" fill="#c38b43"/>'+
            word(30,14,'앞')+word(30,83,'뒤')+each(8,i=>mark(...pts[i],a===i||b===i))+link(pts[a],pts[b],ink),
          ([a,b])=>short([a,b],(x,y)=>'두 점 사이 중심각 '+45*Math.min(Math.abs(x-y),8-Math.abs(x-y))+'°'),
          '위쪽이 모자 앞이에요. 방향이 아니라 두 구멍을 동시에 지나는 직선을 찾아요.',
          ([a,b])=>Math.abs(a-b)===4,
          ({x,y,start,at})=>{const u=nearest(pts,start.x,start.y).i,v=nearest(pts,x,y).i;return u!==v?[[0,u],[1,v]]:[at[0]<0||at[1]>=0?0:1,v]});
      }
      case 'coach':return device([range('도어에서 좌석 줄',5,'번째',1),axis('좌석',['창가','통로'])],2,
        ([a,b])=>[a===4?b:2],
        ([a,b])=>rect(6,4,308,91,night)+rect(7,61,11,29,light)+
          each(5,i=>each(2,j=>rect(48+52*i,12+24*j,37,18,teal,shade,4)+rope(44+52*i,10,44+52*i,58,shade,3)))+
          (a<0||b<0?'':rope(13,77,67+52*a,20+24*b,light,3)+target(67+52*a,20+24*b)),
        a=>short(a,(x,y)=>x<4?'도어 쪽에서 신문 위 얼굴이 보여요.':y?'통로 쪽에서 도어까지 시야가 이어져요.':'높은 등받이가 얼굴을 가려요.'),
        '아래쪽 밝은 문이 삼등실 도어예요. 도어에서 멀어지면서 등받이 너머를 확인해요.',null,
        ({x,y})=>[[0,clamp(Math.round((x-67)/52),0,4)],[1,y<32?0:1]]);
      case 'cord':return device([range('왼쪽 자 높이',7,'눈금'),range('오른쪽 자 높이',7,'눈금')],2,
        ([a,b])=>[+(a===b)],
        ([a,b])=>rect(7,4,306,92,night)+each(19,i=>rope(57+i*11,90,57+i*11,44+(i%3),i%2?gold:shade,5))+
          each(7,i=>rope(24,15+10*i,36,15+10*i,light,2)+rope(283,15+10*i,296,15+10*i,light,2))+
          pin(a,32,75-a*10)+pin(b,288,75-b*10)+(a<0||b<0?'':rope(32,75-a*10,288,75-b*10,'#f4f5da',3)),
        ([a,b])=>short([a,b],(x,y)=>'자 양 끝의 높이 차이는 '+Math.abs(x-y)+'눈금이에요.'),
        '두 자를 올마다 따로 맞추지 말고 자 하나가 올 전체를 지나는 높이를 찾아요.',([a,b])=>a===3&&b===3,
        ({x,y,start})=>[start.x<160?0:1,clamp(Math.round((75-y)/10),0,6)]);
      case 'mat':return device([axis('손의 방향',['머리맡','문','발치','옷장']),range('들어 올린 폭',5,'칸')],2,
        ([a,b])=>[a===2?0:a===3?1:2],
        ([a,b])=>rect(20,8,249,86,shade,ink)+each(15,i=>rope(21+i*16,9,21+i*16,92,umber,1))+
          rect(79,20,65,61,paper,umber,5)+dot(93,50,14,slate)+
          (a<0?'':rope(128,46,[63,133,240,138][a],[40,6,73,93][a],copper,5))+
          (b<0?'':line('M268 93h-'+(20*b)+'l'+20*b+' -'+(20*b)+'Z',umber,1,parchment))+
          rope(205,64,239,64,ink,2)+word(291,47,'등'),
        ([a,b])=>short([a,b],(x,y)=>x===2&&20*y>30?'모서리 아래에 손이 들어가요.':'손끝 너머의 가장자리를 살펴요.'),
        '등잔은 발치에 있어요. 들린 짚 끝은 손끝 가까이에 있어요.',a=>a[1]>=2);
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
      case 'dust':return device([axis('먼저 놓을 것',['걸레','방울']),range('방울이 닿은 줄',7,'번째',1),fact(1)],2,
        ([a,b,c])=>[a,c,a===0?1:0],
        ([a,b])=>rect(13,6,294,87,slate)+each(7,i=>rope(35+i*41,6,35+i*41,93,shade,1))+dot(158,56,18,'none',gold)+
          each(6,i=>rope(30,27+i*9,a===1?119:289,27+i*9,paper,2))+
          (b<0?'':group(35+41*b,49,dot(0,-11,9,'none',gold)+dot(0,7,16,gold)+rope(-10,12,10,12,umber,3)))+
          (a!==1?'':each(6,i=>rope(161,27+i*9,289,27+i*9,paper,2))),
        ([a,b])=>short([a,b],(x,y)=>x?'닦인 결 사이에 빈 자리가 생겨요.':'먼지가 닦인 뒤에도 결이 이어져요.'),
        '본의 한가운데 빈 원이 방울 자리예요. 한쪽으로 닦인 자국 위에 방울과 걸레를 겹쳐요.',a=>a[1]===3);
      case 'tray':return device([range('야에가 나갈 때',11,'부'),range('발견했을 때',11,'부'),axis('흰 가루',['컵 안','쟁반 위','주전자']),fact(0)],2,
        ([a,b,c,d])=>[d,+(a===b),+(c===1)],
        a=>each(2,i=>group(i*155+13,1,rect(7,84,130,11,ink,umber,4)+rect(27,9,59,74,paper,slate,5)+
          (a[i]<0?'':rect(29,81-7*a[i],55,7*a[i],'#6b9399','none'))+each(11,j=>rope(26,81-7*j,35,81-7*j,ink,1))+
          (i&&a[2]>=0?each(12,j=>dot([45,101,8][a[2]]+j*1.8,[59,87,66][a[2]]-j%3,2,'white',shade)):''))),
        a=>short(a.slice(0,2),(x,y)=>x<y?'물 높이가 '+(y-x)+'부 올랐어요.':'물 높이 차이 '+(x-y)+'부'),
        '두 잔의 크기는 같아요. 스탠드를 마지막으로 본 사람과 컵에 남은 양을 비교해요.',([a,b])=>a===8&&b===8);
      case 'shortcut':return device([range('신사까지',21,'분',5),range('머문 시간',11,'분'),range('시계 보정',9,'분'),fact(0),fact(1)],3,
        ([a,b,c,d,e])=>[d,e,10+5+a+b+18<=40+c?1:0],
        ([a,b,c])=>each(3,i=>word([42,160,275][i],17,['골짜기','신사','뒷문'][i]))+rope(22,43,299,43,umber)+
          rect(22,37,40,12,umber)+(a<0?'':rect(62,37,4*(a+5),12,teal))+
          (b<0||a<0?'':rect(62+4*(a+5),37,4*b,12,copper)+rect(62+4*(a+5+b),37,72,12,slate))+
          (c<0?'':target(22+(40+c)*4,43)),
        a=>short(a.slice(0,3),(x,y,z)=>'걸린 시간 '+(33+x+y)+'분, 허용 시간 '+(40+z)+'분'),
        '화장터에서 골짜기까지 10분, 신사에서 뒷문까지 18분이에요. 출발은 6시 6분, 도착 시계는 6시 46분이었어요.',
        ([a,b,c])=>a===3&&b===5&&c===4);
      case 'hall':return device([range('시야 왼쪽 끝',7,'칸'),range('시야 오른쪽 끝',7,'칸'),fact(1),fact(2)],2,
        ([a,b,c,d])=>[a===0&&b===6?0:a>1?1:b<4?2:3,c,d],
        ([a,b])=>rect(9,7,302,82,slate)+each(7,i=>rect(22+40*i,16,34,26,i===0||i===6?light:paper,umber))+
          (a<0||b<0?'':line('M160 83L'+(39+40*a)+' 21H'+(39+40*b)+'Z',gold,2,'#f6d5695e'))+dot(160,83,5,light),
        ([a,b])=>short([a,b],(x,y)=>'시야에서 벗어나는 칸 '+(6-Math.abs(y-x))+'곳'),
        '복도 양쪽 끝의 금빛은 계단이에요. 문 앞에 앉은 눈으로 계단과 나머지 방문을 훑어요.',
        null,({x,start})=>[start.x<160?0:1,clamp(Math.round((x-39)/40),0,6)]);
      case 'admit':return device([range('입실한 밤',10,'일',15),range('눈뜬 아침',10,'일',15),range('부르는 방',6,'호',4),fact(1)],3,
        ([a,b,c,d])=>[b-a===1?2:1,d,[1,3,4].indexOf(c)],
        ([a,b,c])=>each(6,i=>tag(centre(i,6),27,String(4+i),i===c,45))+
          (c>=0?rope(centre(2,6),48,centre(c,6),48,teal,3):''),
        a=>short(a.slice(0,2),(x,y)=>'날짜 간격 '+(y-x)+'일'),
        '일지의 첫 줄은 밤이고 다음 줄은 아침이에요. 칸막이와 벽의 방향은 다릅니다.',([a,b])=>a===4&&b===5);
      case 'ash':return device([range('깊이',11,'치',5),range('지름',10,'푼',29),range('재 속 금실',5,'올')],3,
        ([a,b,c])=>[+(c===0),+(a+5===10&&b+29===33)],
        ([a,b])=>word(44,31,'단면')+rect(83,4,220,51,umber,ink,6)+
          (a<0||b<0?'':rect(83,28-(b+29)/2,(a+5)*14,b+29,parchment,shade,4)),
        a=>short(a.slice(0,2),(x,y)=>'깊이 '+(x+5)+'치, 지름 '+((y+29)/10).toFixed(1)+'치'),
        '한 자는 열 치, 한 치는 열 푼이에요. 재에 남은 금실도 따로 살펴요.');
      case 'register':return device([range('사라진 번호',14,'호',410),range('냉장 칸',9,'번',1),fact(1),fact(2),fact(3)],2,
        ([a,b,...v])=>[a===4?1:0,...v],
        ([a,b])=>each(9,i=>rect(10+i%3*46,6+Math.floor(i/3)*30,41,26,i===b?teal:shade,ink,3)+
          rope(22+i%3*46,17+Math.floor(i/3)*30,39+i%3*46,17+Math.floor(i/3)*30,ink,2))+
          rect(166,9,142,79,paper,umber)+word(237,29,'제본선')+word(237,61,(a<0?'—':410+a)+' / '+(b<0?'—':1+b)),
        a=>short(a.slice(0,2),()=> '제본선에 남은 획을 번호와 대조해요.'),
        '새 장부에 실린 번호와 떨어져 나간 줄을 구별하세요. 냉장 칸은 왼쪽 위부터 번호순이에요.',a=>a[1]===6,
        ({x,y})=>x<155?[1,region(y,3,96)*3+region(x,3,152)]:[0,pos((x-165)*2,14)]);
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
      case 'ballroom':return !(seen.prog||clear(s,'card'))&&'악단의 순서표나 춤 카드를 먼저 확인해요.';
      case 'wind':return !any('clerk','map')&&'바람에 실려 갈 거리를 어림하려면 옥상에서 들은 말이나 지도가 필요해요.';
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
        return {
          rows:[question('두드린 판',0),question('비춘 판',0)],
          point:({x,y})=>[region(x,2),atRow(x%160*2,y-36,6,2,51)],
          image:a=>rect(0,0,320,192,night,'none')+each(2,j=>
            word(80+160*j,18,j?'옆빛':'반향',paper)+each(6,i=>{
              const on=i===a[j],detail=(j?light:sound).includes(i);
              return group(...pos(j,i),rect(-37,-24,74,47,'#72503b',on?gold:shade)+rect(-30,-17,60,33,'#573a2d',umber)+
                line('M-27 6q11 -6 22 0t27 -2','#a6754b',1)+
                (on?(j?line('M-29 16V-16H30',detail?'#fff5c2':'#926845',4):
                  each(detail?3:1,r=>dot(0,0,4+5*r,'none','#ffda87'))):''));
            })),
          read:([a,b])=>[a<0?'':sound.includes(a)?'가볍게 울린다':'소리가 무겁다',b<0?'':light.includes(b)?'실금에 빛이 든다':'빛이 막힌다'].filter(Boolean).join(' · '),
          finish:([a,b])=>[a===b?a:-1],
          restore:([a],z)=>{
            if(a>=0||!z.model186)return [a,a];
            const [tile,mode]=z.model186;
            return mode?[a,tile]:tile?[tile,a]:[a,a];
          }
        };
      }
      case 'bars':{
        const shafts=[65,160,255],pins=[38,151];
        return {
          rows:[question('두드린 창살',0),question('줄을 댈 끝',1)],
          image:([a,b])=>rect(0,0,320,192,night,'none')+each(2,i=>rect(4,i?162:4,312,26,shade,umber))+
            each(3,j=>group(shafts[j],0,rect(-10,14,20,159,slate,ink,4)+rope(-4,16,-4,172,shade)+
              each(2,i=>mark(0,pins[i],j===a&&i===b))+
              (a===j?each(j?3:1,i=>dot(0,95,15+7*i,'none',light)):'')+
              (b===1?each(6,i=>dot(i*4-11,163+i%2*9,2,'#b56539',umber)):'')))+
            (a<0||b<0?'':group(shafts[a],pins[b],rect(-46,-5,82,10,'#bfc3b9',ink)+each(11,i=>rope(-44+i*5,-4,-40+i*5,4,slate,1)),a===2?18:-18)),
          point:({x,y})=>y>57&&y<135?[0,region(x,3)]:[[0,region(x,3)],[1,y<96?0:1]],
          read:([a,b])=>[a<0?'':a?'쨍한 울림':'둔한 소리',b<0?'':b?'녹 비늘':'단단한 백악'].filter(Boolean).join(' · '),
          finish:id,restore:id
        };
      }
      case 'wreath':{
        const points=[[39,163],[111,163],[189,163],[266,163],[261,69]];
        const ring=(x,y,r,n,col,count=4)=>group(x,y,dot(0,0,r,'none',umber)+each(count*n,i=>
          group(0,0,line('M0 -'+(r-8)+'q-9 -6 0 -14q8 8 0 14Z',ink,1,col),(i+.5)*90/n)));
        return {
          rows:[question('비교할 곳',0),row('사분원에 놓을 잎',scale(10,j=>j+1+'장'))],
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
            each(3,i=>tag(players[i][0],166,['춤','바깥','복도'][i],b===i,72))+
            (d<0?'':group(d===0&&bolt&&a>=0&&a<4?98:doors[d][0],99,dot(0,3,8,copper)+line('M-10 -2L0 -12L10 -2Z',ink,1,copper))),
          point:({x,y,start})=>{
            if(start.y<59)return [0,region(x,6)];
            if(start.y<109)
              return route(2,doors,x,y);
            return route(1,players,x,y);
          },
          read:([a,b,d])=>{
            if(a<0)return card?'악보 아래의 표시는 부인의 필적이에요.':'춤 카드의 필적은 아직 확인하지 못했어요.';
            return [(hasProgram?options(0)[a]:(a+1)+'번 곡'),card?([0,3,5].includes(a)?'연필 표시 있음':'연필 표시 없음'):'카드 미확인',
              bolt?(a<4?'빗장 걸림':'빗장 풀림'):'빗장 미확인'].join(' · ');
          },
          note:'윗줄은 악단에서 출발한 광대예요. 아래에는 부인을 놓아요.'+(hasProgram?' 캐스터네츠를 친 곡은 순서표에 적혀 있어요.':''),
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
          point:({x,y,start})=>start.y>=164?[1,notch(x,10)]:start.x>91&&start.x<226?[0,x+y<241?0:1]:route(2,sites,x,y),
          read:([a,b])=>b<0?'':(b+1)+'시간'+(seen.clerk?' × 시속 6 km = '+6*(b+1)+' km':' · 풍속 미확인'),
          note:seen.map?'서북쪽 자하문까지 5 km, 홍제리까지 7 km. 파주는 30 km, 개성은 60 km예요. 동남쪽 한강 건너까지는 6 km예요.':'',
          finish:calc(1,v=>hours.indexOf(v+1)),restore:calc(1,v=>hours[v]-1)
        };
      }
      case 'bolts':{
        const room=[[51,147],[132,147],[207,147],[279,147]];
        return {
          rows:[row('다마오가 나간 뒤',['안쪽 손잡이','바깥 열쇠']),row('아키코가 잠근 뒤',['안쪽 손잡이','바깥 열쇠']),question('숨은 곳',2)],
          image:a=>wall(1,1,318,191)+each(2,i=>{
            const x=i?240:80;
            return group(x,0,word(0,21,i?'아키코 뒤':'다마오 뒤')+rect(-7,35,14,68,umber,ink)+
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
          rows:[...prows.map(([name])=>row(name,timing)),row('왕복 시간',minutes.map(n=>n+'분'))],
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
          read:a=>a[3]<0?'흰 점은 이번 달 차편이에요.':'왕복 '+span(a[3])+'분 · 각자 혼자 있던 시간과 견줘요.',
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
          rows:[row('목소리',rooms.map(v=>v+'호실')),row('빗장',['방 안','복도','양쪽','없음']),row('경과 시간',scale(8,j=>j+1+'시간'))],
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
          rows:[row('신문을 읽은 날',pages),row('목소리의 아침',pages)],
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
    '12.0.exit':['누가 수화기 가까이에 있었는지 의자에서 손을 뻗어 봐요.','자갈 소리가 다가온 쪽과 배를 댄 쪽을 맞춰요.'],
    '12.1.panel':['두드린 자리에서 소리가 유난히 짧았나요?','옆으로 빛을 받은 실금도 같은 줄에 있었나요?'],
    '12.3.search':['수색표에서 실제로 손을 뻗어 본 곳과 지나쳐 본 곳을 나눠요.','겉모양을 바꾸지 않고 물건을 감출 수도 있나요?'],
    '12.4.fourth':['직접 본 얼굴과 나중에 전해 들은 이름을 구별해요.','보따리를 받은 때와 문을 나선 때가 이어지나요?'],
    '12.8.bar':['첫 울림이 끊긴 뒤에도 벽을 타고 소리가 이어졌나요?','양쪽 고정부 중 줄을 밀어 넣을 여유가 있는 곳은 어디였나요?'],
    '12.8.letter':['서명 아래로 흘러가는 획도 영수증과 같은 모양인가요?','봉투가 그 손에서 나왔다면 왜 굳이 이곳으로 던져야 할까요?'],
    '12.9.where':['기둥 저편에서 실제로 들은 지명만 남겨 보세요.','말을 받아 적던 끝에서 다음 소리가 이어졌나요?'],
    '12.12.real':['반사된 빛이 얼굴을 움직인 뒤에도 같은 자리에 남았나요?','종이를 빛에 대었을 때 잉크 아래에서 무엇이 떠올랐나요?'],
    '13.4.doll':['팔이 아니라 걸음이 멈출 때 실이 당겨지는 곳을 보세요.','기계가 할 수 있는 동작을 따질 때 필요한 손가락 수를 세어 봐요.'],
    '13.7.clock':['실 끝을 따라가면 누가 문 안에 남아 있어야 할까요?','시계가 동작한 순간과 그 사람이 방에 들어선 때를 나눠요.'],
    '13.11.kuss':['벽에 남은 철자의 발음과 작품 제목의 뜻을 견줘요.','글자가 놓인 순서가 작품 이름의 뜻과도 이어지나요?'],
    '13.11.final':['경보가 울렸을 시각에 그 자리까지 다녀올 수 있었나요?','경보를 가리는 일이 누구의 오래된 분노와 이어지나요?'],
    '14.4.face':['거울 위쪽의 눈매와 머리 선이 같은 나이로 보이나요?','턱 모양을 바꿨다면 걸음걸이까지 같은 인물로 보일까요?'],
    '14.5.env':['종이가 다른데도 날짜 둘레에서 겹치는 소인 획이 있나요?','그 문장이 사본과 갈라진 대목은 어디인가요?'],
    '14.5.white':['같은 방향으로 고개를 돌린 이가 실제로 본 것은 무엇일까요?','사람이 빠져나갔다면 바깥에서도 지나간 흔적이 남을까요?'],
    '14.8.eye':['방문을 연 흔적과 천장 너머로 본 자리는 다른 문제예요.','그 사람은 편지에서 장소가 바뀔 때마다 함께 갈 수 있었나요?'],
    '14.11.wire':['주소록에서 그 사람의 직함과 살던 도시를 다시 맞춰요.','전보에 적을 질문과 답장이 도착할 곳을 구별해요.'],
    '14.12.guest':['서로 모르는 사이에도 그 옛일을 같은 말투로 꺼냈을까요?','손님의 얼굴에서 조명이 달라져도 남는 표지는 무엇일까요?'],
    '14.13.pil':['문서의 아이를 누구의 말로 알고 있는지 출처를 갈라 봐요.','듣지 못한 사람의 기록에서 입 모양을 볼 수 있었던 말만 남겨요.'],
    '14.14.who':['악단이 연주하는 동안 비었던 자리와 신부의 시선을 이어요.','사진에 찍힌 이와 편지를 실제로 쓴 손을 구별해요.'],
    '14.17.och':['시각을 묻는 말이 열차의 출발 뒤에도 필요했을까요?','품속에 지닌 물건과 상대를 부르는 호칭이 어울리나요?'],
    '14.19.final':['같은 옷차림을 빼고 손끝과 흉터만으로 나눠 보세요.','얼굴이 닮은 까닭과 그 사실을 이용한 사람은 따로 따져요.'],
    '18.3.hide':['소리가 들린 때마다 열쇠가 어느 쪽에 있었을까요?','침대를 보는 시야와 문 뒤쪽의 틈을 가려 보세요.'],
    '18.6.kazari':['없어져도 일어난 일을 그대로 재현할 수 있는 물건인가요?','눈에 띄는 위치에 일부러 남겨도 실제 쓰임과 맞나요?'],
    '18.8.scene':['낯선 신을 벗은 자리에 무엇이 비어 있는지 보세요.','책을 내려놓은 사람이 그 자리에서 등을 보인 까닭은 무엇일까요?'],
    '18.9.path':['겹친 자국에서 아래쪽 앞코의 흙이 어느 쪽으로 밀렸나요?','나간 발과 되돌아온 발이 같은 방향을 향할까요?'],
    '18.9.ch4':['도움을 청하려면 그 자리에서 누구에게 먼저 닿았을까요?','도망친 방향을 거꾸로 따라가면 편이 될 사람이 있나요?'],
    '18.10.ch5a':['그 말이 예전 다툼보다 가벼웠을까요?','같은 사람이 지켜볼 때마다 그만큼 화를 냈나요?'],
    '18.12.bellmean':['처음 의심받은 이에게 이 물건이 꼭 필요했나요?','누구의 믿음이 굳어져야 다음 행동을 미리 짐작할 수 있었나요?'],
    '18.12.final':['싸움이 일어난 밤과 조용하던 밤에 누가 함께 있었나요?','효과가 나타난 뒤에도 스스로 남길 수 있는 흔적인가요?'],
    '19.3.mirror':['각모와 신발 양쪽에 몸이 남긴 눌림이 같은가요?','오늘 처음 입은 옷에도 오래된 접힌 선이 저절로 맞을까요?'],
    '19.5.morning':['목소리를 빼고 제문에 적힌 이름부터 읽어요.','부르는 사람의 입장으로 읽으면 ‘나’는 어디에 있나요?'],
    '19.6.field':['눈을 감고 모래에 손을 댔을 때 소리도 함께 남았나요?','이마가 닿은 높이를 떠올린 뒤 눈앞과 기억 속 장소를 나눠요.'],
    '19.7.dozo':['불빛을 들고 올라오는 동안 계단에서 본 것은 누구였나요?','방에 원래 놓인 것과 다른 이에게 빌려 온 것을 나눠요.'],
    '19.9.name':['호외에 남은 청년의 나이와 두루마리의 연대를 함께 보세요.','마지막으로 적힌 이름을 누가 누구에게 건넸나요?']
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
