// Wave 3. Measurements and prior observations are inputs. Only Locks has
// the verdict. Moving an object previews a hypothesis, release commits it.
window.G=window.G||{};
G.Wave3Puzzles=(()=>{
  const pages={
    '03.6.bait':['깨진 탄벽','탄괴가 어디에서 떨어졌을까요?','coal',
      '탄괴를 옮겨 깨진 면을 포개세요.','깨진 모서리의 굴곡을 비교해요. 사라진 물건을 들고 나갈 길도 있었나요?','떨어진 자리와 남은 물건을 함께 기록했다.'],
    '03.7.inside':['그을린 막장','불길과 균열 중 무엇이 먼저였을까요?','lamp',
      '등불로 갱도를 훑고 천장을 벌려요.','불이 지난 뒤 바위가 갈라졌다면 안쪽까지 같은 빛깔일까요? 바닥의 쇠붙이도 살펴요.','탄벽과 바닥에 남은 흔적이 한곳에서 만났다.'],
    '07.2.entry':['마루 밑','문을 열지 않고 안방에 닿을 길이 있을까요?','floor',
      '입구를 짚고 마루 밑에서 방까지 그리세요.','판자나 철망을 그대로 두고도 그 길을 지날 수 있나요? 양쪽 집의 바닥을 비교해요.','방으로 이어지는 길이 드러났다.'],
    '07.12.tide':['밀물의 끝','밀물이 들면 어디에서 버틸까요?','tide',
      '수면을 올리고 사람을 옮겨요.','물이 드는 높이와 발이 닿는 높이는 달라요. 물때를 계산할 때 날짜도 넘겼나요?','수면 위 남은 틈과 물때가 맞물렸다.'],
    '12.2.climber':['멈춘 발소리','난간이 조용해진 곳은 어디일까요?','stair',
      '난간을 따라 발을 옮기고 문틈을 짚어요.','꺾이는 곳마다 층이 바뀌었나요? 문이 내는 소리도 살펴요.','난간의 떨림과 문틈의 소리가 이어졌다.'],
    '12.11.stopper':['금박 마개','마개가 갈라진다면 어디일까요?','stopper',
      '이음새를 짚고 옆으로 돌려요.','돌아간 부분과 손톱으로 훑은 부분이 같은가요? 갈라진 선 위의 공간도 살펴요.','손끝에 걸린 경계가 마개의 속을 설명한다.'],
    '13.2.knights':['계단의 기사','갑옷을 옮기면 무엇이 가려질까요?','armor',
      '두 기사를 밀고 깃대 사이를 살펴요.','깃발의 글자를 가리고도 두 기사를 그 자리에 놓을 이유가 있나요?','계단에서 보이던 그림이 달라졌다.'],
    '13.8.arrow':['유리의 기포','빛과 활시위는 어디에서 만날까요?','focus',
      '창을 올려 빛이 닿는 자리를 살펴요.','유리와 주석 잔이 어긋나면 빛은 어디로 갈까요? 분수의 물안개도 떠올려요.','빛이 닿는 자리와 그날의 물안개가 겹쳤다.'],
    '14.1.clown':['댄스 카드','광대와 공작부인의 시간은 겹칠까요?','dance',
      '악보를 훑고 아래 홀에 위치를 짚어요.','예약한 곡과 실제로 춤춘 곡을 구분해요. 발코니의 빗장은 언제 풀렸나요?','악보와 카드의 빈자리가 같은 순간을 가리킨다.'],
    '14.14.shot':['두 시선','증인이 말한 자리에서 벼랑까지 닿을까요?','ray',
      '두 출발점에서 벼랑으로 선을 그리세요.','같은 곳을 향해도 출발점에 따라 중간에 만나는 바위가 달라져요.','서로 다른 두 시선이 증언을 갈랐다.'],
    '18.4.ch2':['주방의 시선','사람들이 보지 못한 순간은 언제였을까요?','vessel',
      '그릇을 옮기고 아래쪽 시선을 돌려요.','약을 옮겨 담기 전후의 그릇과 구경꾼이 등을 돌린 곳을 나눠 봐요.','그릇을 옮긴 순서와 사람들의 시선이 이어졌다.'],
    '18.11.ch5b':['여름 시각표','말한 시간에 탈 수 있는 버스가 있었을까요?','bus',
      '진술을 시각표에 대고 차편을 견줘요.','간판에 적힌 출발지와 도착지를 구별해요. 그 차에 탔다는 증언도 있었나요?','세 진술을 같은 시각표 위에 놓았다.'],
    '19.8.reizou':['뜯긴 장부','어느 서랍의 기록이 찢겼을까요?','ledger',
      '장부를 훑고 위 번호를 서랍에 이어요.','시체 번호와 냉장 칸 번호는 다른 줄에 있어요. 제본선에 남은 획도 살펴요.','떨어져 있던 장부와 서랍의 기록이 이어졌다.'],
    '19.10.loop':['진자의 끝','종소리 뒤의 나는 어디에서 눈을 뜰까요?','loop',
      '바늘을 돌리고 눈을 뜬 자리를 짚어요.','아침의 먼지와 이마의 흔적이 같은 곳에서 생겼을까요? 처음 들은 종도 떠올려요.','끝에서 들은 종이 처음의 기억에 닿았다.']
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
  function gate(k,s){
    const f=s.flags||{},seen=(...ids)=>ids.some(id=>s.seen?.[id]);
    const has=id=>s.inv?.includes(id)||f['got_'+id];
    switch(k){
      case 'coal':return !(seen('body','scar')||f['slab.moved'])&&'탄벽과 그 옆에 떨어진 덩어리를 살펴요.';
      case 'lamp':return !(f['crack.lit']||f.z3)&&'먼저 등불로 막장 안쪽을 비춰요.';
      case 'floor':return !seen('kamado','wire1','hatch','kg','ceil','genkan','akari','front','amado')&&'집 둘레의 문과 바닥을 먼저 살펴요.';
      case 'tide':return !has('tide')&&'가져온 물때 메모를 확인해요.';
      case 'stair':return !f.rail&&'난간에 손을 대고 떨림을 느껴요.';
      case 'stopper':return !has('hstopper')&&!f.opened&&'담뱃잎 사이를 살펴요.';
      case 'armor':return !(f.moved||f.face||seen('anatomy','kn_l','kn_l2','kn_r'))&&'회랑의 갑옷과 그림을 먼저 살펴요.';
      case 'focus':return !seen('win')&&!f.sash6&&!has('mistnote')&&'오르내리창의 유리를 먼저 살펴요.';
      case 'dance':return !seen('prog')&&!has('card')&&'무도회의 순서표나 춤 카드를 먼저 확인해요.';
      case 'ray':return !(f.aim1||f.aim2)&&'증언에 나온 자리에 서서 벼랑을 살펴요.';
      case 'vessel':return !(f['observed:ch2']||seen('yomisugi','yakan','konro'))&&'주방의 물건과 형사의 보고를 대조해요.';
      case 'bus':return !has('timetable')&&'정류장에서 이번 달 시각표를 확인해요.';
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
  const tideLevel=[20,55,153],sounds=['9:30','9:42','9:54','10:06','10:18','10:30'];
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
    coal:['없는 물건','탄괴의 출처','남은 위치'],lamp:['뼈의 위치','갈라진 때','물방울','쇳소리'],
    tide:['물 높이','버틸 곳','빠지는 때'],floor:['입구','이어진 곳','거쳐 간 곳'],
    stair:['멈춘 층','몸집'],stopper:['종류','이음새','내용물'],armor:['갑옷의 역할','목적지'],
    focus:['발사 원인','창을 맞춘 이','분수를 밟은 이'],dance:['광대의 곡','공작부인','광대의 문'],
    ray:['숲에서','오상억 자리에서'],vessel:['그릇','넣은 때','사람들의 시선'],
    bus:['단고','미야케','모로이','샛길로 다녀온 사람'],ledger:['장부 번호','냉장 칸'],
    loop:['다음 종','눈을 뜬 자리','다친 곳','기억']
  };
  const entryPins=[[23,36],[104,35],[194,35],[276,35],[194,111],[121,111],[272,111],[154,14],[50,111]];
  const lower=[[50,153],[126,154],[285,150],[199,151]];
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
            return rect(x-25,y-13,50,26,night,'none')+word(x,y,['탄벽','천반','외부'][i],light);
          });
      }
      case 'lamp':{
        const x=m.x??159,zone=region(x,3),y=m.y??123;
        const lit=[f.z1,f.z2,f.z3][zone];
        return rect(0,0,320,192,night,'none')+each(4,i=>rect(13+i*95,47,10,97,umber,shade))+
          line('M0 11H320V49L278 43L255 53L212 37L176 43L139 35L113 53L54 42L0 46Z',ink,1,slate)+
          (f['crack.lit']?line('M130 6l19 7l-2 7l14 13l-5 15M147 19l24 -6l18 4',b===1?light:ink,b<0?3:6):'')+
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
      case 'tide':{
        const y=m.water??tideLevel[a]??126;
        const x=[48,189,283][b]??159;
        const py=b===1?clamp(y-8,24,107):b===2?46:109;
        return rect(0,0,320,192,night,'none')+
          line('M0 87H51L168 12H216L278 43L280 50H317V70H286V140H96V158H0Z',slate,2,'#dec39b')+
          line('M4 158H96V140H286V70H317M6 87H51L168 12H216L278 43L280 50H317',umber,5)+
          '<g opacity=".71">'+rect(0,y,320,192-y,'#488d93','none')+'</g>'+
          each(4,j=>rope(9,158-j*44,24,158-j*44,parchment,2))+
          each(10,j=>line('M'+(32*j)+' '+y+'q8 -5 16 0q8 5 16 0','#c2e1d3',3))+
          (b<0?'':face(x,py,copper))+target(36,y)+
          tag(49,178,'굴 입구',b===0,86)+tag(162,178,'단',b===1,46)+tag(266,178,'틈',b===2,58);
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
      case 'dance':{
        const hasCard=clear(s,'card');
        const prog=seen.prog;
        const x=pos(6,a,160);
        return rect(6,8,308,84,paper,umber)+
          each(5,i=>rope(9,28+i*5,311,28+i*5,shade,.8))+
          each(6,i=>{
            const p=centre(i,6);
            const clock=prog?sounds[i]:i+1;
            const tick=hasCard?[0,3,5].includes(i):false;
            return dot(p-4,42,4,ink)+line('M'+p+' 42v-19l7 3',ink)+
              word(p,63,clock)+(tick?line('M'+(p-9)+' 78l6 7l13 -11',teal,3):line('M'+(p-7)+' 82h14',shade,2));
          })+
          (a<0?'':rect(x-25,9,50,82,'none',copper,3)+target(x,23))+
          rect(7,105,305,80,shade,umber,4)+rect(91,111,138,68,paper,umber)+
          tag(47,150,'발코니',d===0,74)+tag(273,150,'쌍문',d===1,69)+
          (f.bolt&&a>=0&&a<4?rect(29,116,41,7,blue):'')+
          (d>=0?rope(d===0?47:273,123,116,147,copper,3):'')+
          face(123,130,copper)+(b>=0&&b!==2?face(b===0?190:43,b===0?129:114):'')+
          (b===2?word(187,137,'부재'):'');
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
      case 'bus':{
        const claim=clear(s,'alibi-list');
        return rect(0,0,320,192,night,'none')+
          each(5,i=>rope(83+i*52,36,83+i*52,172,slate,1)+word(83+i*52,18,timing[i],parchment))+
          each(3,j=>{
            const y=53+j*49,u=m.bus?.[j],p=prows[j];
            const track=j===0?[3,4]:[1,2];
            return rope(70,y,304,y,shade,1)+
              word(33,y,p[0],parchment)+
              (claim?each(2,i=>dot(83+52*track[i],y,6,parchment,shade))+
                (u==null?'':line('M'+(83+[2,0,2][j]*52)+' '+(y-16)+'v32',gold,3)):'')+
              (u==null?'':target(83+52*u,y));
          })+word(160,179,claim?'원은 차편 · 세로선은 진술':'시간 대조',light);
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
        const ang=m.turn??[15,30,45,182][a]??0,minutes=[30,0,30,4][a]??0;
        return dot(88,95,78,umber)+dot(88,95,73,paper)+each(12,j=>group(88,95,rope(0,-68,0,-58,ink,2),30*j))+
          group(88,95,rope(0,0,0,-46,copper,6),ang)+group(88,95,rope(0,0,0,-60,ink,3),6*minutes)+
          gear(88,95,9)+rect(182,11,123,169,'#c6b18d',ink)+rect(198,25,82,31,paper,umber)+
          word(239,41,'침대')+rect(207,76,72,52,'none',umber,4)+word(243,88,'바닥')+
          tag(242,159,'복도',b===2)+
          (b>=0?target([285,243,286][b],[44,111,151][b]):'')+
          (d===1?line('M188 76l11 -12M188 83l14 -16',copper,3):'');
      }
    }
  }
  function bind(root,c,L,state,action){
    const [title,question,k,tip,retry,finish]=page(c,L);
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const options=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    const initial=state.hand||state.draft;
    const clean=a=>L.labels.map((_,i)=>options(i).includes(a?.[i])?a[i]:null);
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
    function cycle(i,d=1){
      const j=index()[i],n=options(i).length;
      let seed=i+1;
      for(const ch of key(c,L))seed=(seed*31+ch.charCodeAt(0))%65521;
      pick(i,(j<0?seed:j+d+n)%n);
      // The same draft can be completed with either touch or a keyboard.
      if(k==='coal'&&i===1)delete m.coal;
      if(k==='stair'&&!i)delete m.steps;
      if(k==='tide'&&!i)delete m.water;
      if(k==='loop'&&!i)delete m.turn;
      if(k==='stopper'&&i===1)delete m.turn;
      if(k==='lamp'&&!i&&index()[0]<3)m.x=centre(index()[0],3);
      if(k==='ray'&&m.lines)m.lines[i]=null;
      if(k==='bus'&&i<3)m.row=i;
    }
    const height=()=>clamp(Math.round((154-(m.sash??154))/41),0,3);
    const lift=j=>{m.sash=154-clamp(j,0,3)*41};
    function alter(id,d=1){
      const [op,t]=id.split(':'),i=Number(t);
      if(op==='slot')cycle(i,d);
      if(op==='sash')lift((height()+1)%4);
      if(op==='light'){m.x=centre(((m.zone??-1)+1)%3,3);m.zone=region(m.x,3);m.y=111}
      if(op==='rail'){m.steps=((m.steps||0)+12)%84;pick(0,Math.ceil(m.steps/24))}
      if(op==='folio')m.folio=((m.folio??0)+1)%folio.length;
      if(op==='bus'){const j=m.row||0;m.bus=m.bus||[null,null,null];m.bus[j]=((m.bus[j]??-1)+1)%5}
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
            if(y<53){if(drag)pick(1,x>sx?0:1);else cycle(1)}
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
        case 'tide':
          if(sy>162||sx>156)pick(1,x<103?0:x<221?1:2);
          else {m.water=clamp(Math.round(y),18,156);pick(0,y<36?0:y>141?2:1)}
          break;
        case 'stair':
          if(sx>238)cycle(1);
          else{
            m.steps=clamp(Math.round(((x-17)*3+(145-y)*1.8)/12.24),0,72);
            pick(0,Math.ceil(m.steps/24));
          }
          break;
        case 'stopper':
          if(!drag&&x>102&&x<206&&y<76)cycle(2);
          else {pick(1,sy<58?2:sy>125?1:0);m.turn=clamp(Math.round(x-sx),-49,49)}
          break;
        case 'armor':
          if(!drag)cycle(0);
          else pick(0,y>126?2:x>99&&x<221?1:y<54?0:3);
          break;
        case 'focus':
          if(sx<146){
            if(drag){m.sash=clamp(y,31,154)}
            else lift((height()+1)%4);
          }else cycle(0);
          break;
        case 'dance':
          if(sy<97)pick(0,region(x,6));
          else if(sx<85||sx>235)pick(2,sx<85?0:1);
          else pick(1,x<85?1:y>165?2:0);
          break;
        case 'ray':{
          const j=sy>83?1:0;
          if(!drag){cycle(j);break}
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
            if(drag)pick(1,x>=176?2:y>74?1:0);else cycle(1);
          }
          break;
        case 'bus':{
          const j=clamp(Math.round((sy-53)/49),0,2);
          m.row=j;m.bus=m.bus||[null,null,null];
          m.bus[j]=clamp(Math.round((x-83)/52),0,4);
          break;
        }
        case 'ledger':
          if(sy>=62&&sy<=124){m.folio=region(x,5);break}
          if(sy<62)pick(0,region(sx,4));else pick(1,region(sx,4));
          if(y>124)pick(1,region(x,4));else if(sy>124&&y<62)pick(0,region(x,4));
          break;
        case 'loop':
          if(sx<174){
            const deg=(Math.atan2(y-95,x-88)*180/Math.PI+450)%360;
            m.turn=deg;
            const circular=t=>Math.min(Math.abs(deg-t),360-Math.abs(deg-t));
            const score=[15,30,45,182].map(circular);
            pick(0,score.indexOf(Math.min(...score)));
          }else if(sx<203)cycle(2);
          else pick(1,y<69?0:y<133?1:2);
          break;
      }
    }
    const captions=labels;
    const slot=i=>button('slot:'+i,'<span>'+esc(captions[k]?.[i]||L.labels[i])+'</span><b>'+esc(v[i]||'—')+'</b>','wp-slot','aria-label="'+esc((captions[k]?.[i]||L.labels[i])+' · '+(v[i]||'미정')+' · 눌러 바꾸기')+'"');
    function reading(){
      const [a,b,d]=index(),s=c.st;
      switch(k){
        case 'coal':return b<0?'':!s.seen?.scar?'깨진 단면을 아직 보지 못했어요.':'탄벽과 탄괴의 모서리를 대조해요.';
        case 'lamp':return m.zone!=null&&!s.flags?.['z'+(m.zone+1)]?'이 구간은 아직 비추지 않았어요.':'';
        case 'floor':return a<0?'':v[0]+(d>=0?' → '+v[2]:'');
        case 'tide':{
          if(a<0)return '';
          const y=m.water??tideLevel[a];
          return y<24?'꼭대기까지 물이 찼어요.':y<72?'단에 서도 머리가 잠겨요.':y<141?'단에서도 물에 발이 잠겨요.':'단 위는 말라 있어요.';
        }
        case 'stair':return m.steps==null?'':m.steps+'단 · '+Math.floor(m.steps/12)+'구간을 지났어요.';
        case 'stopper':return m.turn==null?'':Math.abs(m.turn)<10?'두 부분을 포갰어요.':'이 선에서 분리한 모양이에요.';
        case 'armor':return a===1?'그림을 가린 높이를 계단에서 견줘요.':a===2?'사람이 지날 폭을 견줘요.':'';
        case 'focus':return m.sash==null?'':'창 높이 '+['0.2','0.4','0.6','0.8'][height()]+' m';
        case 'dance':return a<0?'':!clear(s,'card')?'춤 카드를 입수하면 필적도 겹쳐 보여요.':!s.seen?.prog?'악단의 순서표와 대조해요.':v[0]+' · '+sounds[a];
        case 'ray':return m.unseen!=null?'그 자리에 먼저 서서 시야를 확인해요.':'';
        case 'vessel':return b<0?'':b===2?'옮긴 뒤 남는 자국을 생각해요.':'약을 옮기기 전의 주방이에요.';
        case 'bus':{
          if(m.row==null||m.bus?.[m.row]==null)return '';
          const j=m.row;
          return prows[j][0]+' · '+timing[m.bus[j]]+' · '+prows[j][1]+'마치행';
        }
        case 'ledger':return m.folio==null?'':'장부 '+folio[m.folio][0]+'호 · 냉장 '+folio[m.folio][1]+'번';
        case 'loop':return a<0?'':'가장 가까운 종소리 · '+v[0];
        default:return '';
      }
    }
    function controls(){
      const focus=tool.contains(document.activeElement)?document.activeElement.dataset.wp:null;
      const extra={focus:['sash','창 높이 바꾸기'],stair:['rail','층계참까지 가기'],lamp:['light','다음 구간 비추기'],bus:['bus','다음 차편 대조'],ledger:['folio','다음 기록 대조']};
      const aux=extra[k];
      tool.innerHTML=v.map((_,i)=>slot(i)).join('')+(aux?button(aux[0]+':0',aux[1],'wp-extra'):'');
      readout.textContent=reading();
      if(focus)tool.querySelector('[data-wp="'+focus+'"]')?.focus({preventScroll:true});
    }
    function draw(){
      svg.innerHTML=paint(k,index(),v,m,c.st);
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
      if(stop){
        if(k==='loop'&&start.x<174)m.turn=[15,30,45,182][index()[0]];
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
        case 'coal':return b===0?'천장에서 내려왔다면 머리 위와 발치에 어떤 흔적이 남을까요?':retry;
        case 'lamp':return a<3?'그 자리에서 등불로 확인한 것과 막장 끝의 쇳소리를 비교해요.':retry;
        case 'tide':return a===0?'꼭대기까지 물이 차도 공기가 남을까요? 물이 빠지는 때도 따져요.':retry;
        case 'floor':return '‘'+v[0]+'’에서 ‘'+v[2]+'’까지 막힌 곳이 없는지 양쪽에서 따라가세요.';
        case 'stair':return '‘'+v[0]+'’까지의 계단 수와 난간이 떨린 횟수를 나란히 세세요.';
        case 'stopper':return '‘'+v[1]+'’에서 열었다면 금박과 안쪽 공간은 어느 부분에 남을까요?';
        case 'armor':return a===2?'길을 막는 게 목적이라면 두 깃대가 어느 쪽을 향해도 같을까요?':retry;
        case 'focus':return a===0?'창을 누가 움직였는지와 지상에서 누가 움직였는지는 별개의 질문이에요.':retry;
        case 'dance':return '‘'+v[0]+'’에 적힌 이름은 예약일까요, 춤춘 기록일까요? 문도 확인해요.';
        case 'ray':return v[0]===v[1]?'서로 다른 출발점에서 같은 결론에 닿았나요? 중간에 만나는 바위를 따져요.':retry;
        case 'bus':return m.row!=null?prows[m.row][0]+'의 말과 차편을 비교해요. 정류장과 폭포의 거리도 따져요.':retry;
        case 'vessel':return '‘'+v[1]+'’에는 어느 그릇에 약이 있었을까요? 그때 주방을 본 사람도 따져요.';
        case 'ledger':return '‘'+v[0]+'’이 이미 장부에 있는지 살피고 찢긴 흔적과 칸 번호를 비교해요.';
        case 'loop':return '‘'+v[0]+'’의 종소리가 들린다면 아침과 무엇이 달라질까요? 몸의 흔적도 확인해요.';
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
        dispose();delete state.wp3Trial;delete state.wp3Previous;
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
