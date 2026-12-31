// The page belongs to a particular lock, not to the whole book. Answers,
// consequences and attempts stay with G.Locks and the normal save pipeline.
window.G=window.G||{};
G.Yellow=(()=>{
  const pages={
    '1.route':['정원 약도','같은 장화가 멈췄던 곳부터 달아난 쪽까지 다섯 곳을 이으세요.','garden'],
    '2.card':['별채의 저녁','창턱에 진흙이 묻을 수 있던 시간대를 표시하세요.','film'],
    '3.gap':['증언 대조','교수와 딸이 헤어진 시각과 다시 만난 시각을 맞추세요.'],
    '4.sort':['흔적 감정','어느 장면에서 생긴 흔적일까요? 혼자 있던 저녁은 18:05로 표시해요.','stamps'],
    '4.height':['손 높이','손을 짚은 높이와 키의 비율이 같다면, 사내의 키는 몇 cm일까요?'],
    '5.jacq':['사라진 물건','권총과 꾸러미를 가져간 두 사람과 꾸러미가 사라진 날을 짚으세요.','record'],
    '6.larsan6':['여섯 진술','물가에 남은 흔적으로 라르상의 주장이 참인지 가리세요.','stamps'],
    '7.inn':['여관의 밤','누가 누구를 불렀을까요? 문지기 부부가 나간 이유와 들은 총성도 짚으세요.','record'],
    '8.route8':['시간표','어느 길과 열차를 따르면 저녁 8시의 손님과 거짓말한 사람을 가려낼 수 있을까요?'],
    '9.gal':['갤러리','다섯처럼 보였는데 왜 넷만 만났을까요? 변장과 되돌아온 흔적을 이으세요.'],
    '10.yard':['안뜰','그가 사라진 길과 총탄의 행방을 짚으면 칼을 쥔 손과 창에 비친 얼굴은 누구일까요?'],
    '10.final':['봉인 편지','사내는 매번 어떻게 사라졌나요? 약속을 지키며 그의 이름을 밝힐 첫 시각도 짚으세요.','record']
  };
  // Reuse the book's collapsible testimony sheet for long reports. These
  // are still verbal deductions, and count as choices in the review.
  const records={
    '04.1.concl':['판권면의 이름','판권면의 본명과 그 밤의 눈, 마지막 주소를 짚어요.'],
    '04.10.iken':['검사에게 보낼 초고','초고의 가설대로 얼굴과 추락의 흔적을 이어요.'],
    '04.12.accuse':['은신처에서 꺼낸 가설','원의 중심을 짚고 작가와 추락에 관한 의심을 적어요.'],
    '04.13.last':['펜과 연필','어디까지 확인했고 어디부터가 사무카와의 추측일까요?'],
    '08.9.last':['두 사람의 기억','아케치의 첫 의심부터 단추와 숨은 자리까지 짚자. 내가 담배를 멀리한 까닭은?'],
    '11.4.saito4':['사이토의 일기','5월의 화분과 방문객, 그가 두려워한 병은 무엇일까요?'],
    '16.10.final':['고발장에 못 쓴 말','손님 이야기와 그 밤의 행적을 어떻게 설명할까요?']
  };
  const fileKey=(c,L)=>c?.themeId?.slice(0,2)+'.'+c?.n+'.'+L.id;
  function page(c,L){
    const rec=records[fileKey(c,L)];
    if(rec)return [...rec,'record'];
    return c?.themeId==='01-yellow-room'?pages[c.n+'.'+L.id]:null;
  }
  const esc=x=>G.UI.esc(String(x));
  const still=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const line=(d,color='#432f24',w=2)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  const icon=art=>'<svg viewBox="0 0 96 76" aria-hidden="true" fill="#5e402c" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
  const disc=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const turn=(deg,art)=>'<g transform="rotate('+deg+' 48 38)">'+art+'</g>';
  const green='#27534c',red='#933f2b',paper='#ffeec5';
  // Only candidate choices get drawn. No witness portrait, clue photograph
  // or evidence is fetched from the next scene to illustrate a hypothesis.
  function picture(i,v){
    const clock=()=>{
      const key={'5시 전':[120,30],'5시~5시 반':[150,15],'5시 반~6시':[165,15],'6시 뒤':[180,30]}[v];
      let art=disc(48,38,35,'#775937')+disc(48,38,31,paper);
      if(key){
        const [a,b]=key;
        art+=turn(a,'<path d="M48 38V8A30 30 0 0 1 '+(48+30*Math.sin(b*Math.PI/180))+' '+(38-30*Math.cos(b*Math.PI/180))+'Z" fill="#c87b46"/>')+
          turn(a,line('M48 38V12',red,2))+turn(a+b,line('M48 38V12',red,2));
      }
      for(let j=0;j<12;j++)art+=turn(j*30,line('M48 9v4',green,2));
      return art+disc(48,38,3,green);
    };
    const boot='<path fill="'+green+'" d="M26 12H60L57 39Q58 48 73 50Q87 51 86 62H27V42L31 40Z"/>'+
      line('M26 12H60M28 17H58M27 64H86M29 68H43M74 68H82','#5f3921',3)+line('M38 21L37 40M51 31H56M50 36H56M50 41H56',paper,2);
    const foot=v==='양말'?'<path d="M29 8H57L52 40Q55 45 77 49C95 53 85 70 71 67L31 61Q18 59 25 42Z" fill="'+green+'"/>'+
      line('M30 14H55M29 20H54M24 45Q40 45 38 61M73 50Q62 59 68 65',paper,3):v==='나막신'?
      '<path d="M9 56L15 38L36 38Q46 18 63 29L89 48Q83 62 67 61H22Z" fill="#b47b3f" stroke="#61371e" stroke-width="3"/>'+
      line('M23 62v4h12v-4M62 62v4h12v-4M20 44Q33 53 52 46T79 49M16 50Q34 58 71 53'):boot;
    const pack='<g transform="translate(21 24) scale(.7)">'+boot+'</g>';
    const badge=v==='곧바로'?line('M6 17H41L31 7M41 17L31 27',green,4):v==='다친 뒤'?
      '<g transform="rotate(-28 22 20)"><rect x="4" y="13" width="36" height="15" rx="7" fill="#be8e54" stroke="#7b4d25" stroke-width="2"/>'+line('M17 14V26M27 14V26',paper)+line('M22 17V24M19 20H25',red,2)+'</g>':
      v==='이튿날'?disc(25,23,10,'#c8882d')+line('M5 23H46M14 11L10 7M25 9V4M36 11L40 7','#935322',3):'';
    const person='<path d="M15 69Q19 49 35 47L48 58L60 47Q77 50 81 69Z" fill="'+green+'"/>'+disc(48,30,17,'#724d34')+
      (v==='자크'?line('M32 23Q40 6 60 18L70 23Z',green,5):v==='범인'?line('M23 21H73M34 19L37 8H58L61 19',green,5):
      line('M42 24Q42 16 50 18T51 29L48 32M48 38V39',paper,3));
    if(!v)return icon(line('M35 26Q37 11 51 13T56 35L48 42V47M48 58V60',green,5));
    return icon([clock(),foot,pack+badge,person][i]);
  }
  // Drag cancellation is a transaction: a preview never reaches the save.
  // A normal click (including keyboard and assistive tech) is a complete tap.
  function gesture(node,down,move,finish,cancel){
    let start=null,blockClick=false;
    const abort=e=>{
      if(!start||e?.pointerId!=null&&e.pointerId!==start.id)return;
      start=null;cancel();blockClick=true;
    };
    node.onpointerdown=e=>{
      if(e.isPrimary===false||e.button!==0||start)return;
      blockClick=false;
      const at=e.target.closest('button,[data-track]');
      if(!at||at.disabled||!down(at,e))return;
      start={at,id:e.pointerId,x:e.clientX,y:e.clientY};
      at.setPointerCapture?.(e.pointerId);
    };
    node.onpointermove=e=>{
      if(!start||e.pointerId!==start.id)return;
      const x=e.clientX-start.x,y=e.clientY-start.y;
      if(Math.hypot(x,y)<7&&!start.moved)return;
      start.moved=true;
      move(e,start,x,y);
    };
    node.onpointerup=e=>{
      if(!start||e.pointerId!==start.id)return;
      const old=start;start=null;
      if(old.moved||old.at.hasAttribute('data-track')){
        blockClick=true;
        finish(e,old,e.clientX-old.x,e.clientY-old.y);
      }else cancel();
    };
    // Consume only an actual stroke on a fixed board. Otherwise a browser
    // may treat the following tap on Confirm as a request to stop a fling.
    if(node.matches('.yr-map,.yr-film'))node.addEventListener('touchmove',e=>{
      if(start?.moved&&e.cancelable&&e.touches.length===1)e.preventDefault();
    },{passive:false});
    node.onpointercancel=abort;
    node.onlostpointercapture=abort;
    node.addEventListener('click',e=>{
      if((e.detail||e.pointerType)&&blockClick){e.stopImmediatePropagation();e.preventDefault();blockClick=false}
    },true);
    node.addEventListener('keydown',e=>{if(e.key==='Escape'&&start){e.preventDefault();e.stopPropagation();abort()}});
    window.addEventListener('blur',abort);
    window.addEventListener('resize',abort);
    return {active:()=>!!start,dispose(){abort();window.removeEventListener('blur',abort);window.removeEventListener('resize',abort)}};
  }
  function garden(board,c,L,change,editing){
    const positions={'덤불':[82,87],'떡갈나무':[16,59],'자갈길':[49,79],'현관문':[82,56],
      '현관 창':[49,47],'노란방 창':[82,23],'산울타리':[49,17],'정문 쪽':[16,88],'연못 쪽':[16,13]};
    const point=id=>positions[id].map(x=>x*3);
    board.classList.add('yr-map');
    board.innerHTML='<svg viewBox="0 0 320 300" preserveAspectRatio="none" aria-hidden="true">'+
      (G.Field185?.garden(c)||'')+'</svg><svg viewBox="0 0 300 300" preserveAspectRatio="none" class="yr-ink" aria-hidden="true"></svg>'+
      L.options.map(x=>'<button type="button" data-node="'+esc(x)+'" style="left:'+positions[x][0]+'%;top:'+positions[x][1]+'%">'+esc(x)+'</button>').join('');
    const ink=board.querySelector('.yr-ink'),pins=Array.from(board.querySelectorAll('button'));
    let hand=[],trail=[],moving=-1,lift=-1;
    function show(a){
      pins.forEach(b=>{
        const n=a.indexOf(b.dataset.node);
        b.setAttribute('aria-pressed',String(n>=0));
        if(n>=0&&n===lift)b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
        b.setAttribute('aria-label',b.dataset.node+(n>=0?' · '+(n+1)+'번째'+(n===lift?' · 옮기는 중':''):''));
        b.dataset.order=n<0?'':String(n+1);
      });
      ink.innerHTML=a.slice(1).map((id,k)=>{
        const [x,y]=point(a[k]),[u,v]=point(id),d=Math.hypot(u-x,v-y);
        // Bend short strokes into the space between labels. Endpoints, the
        // running thread and the direction chevron all use the same curve.
        const mid=(a,b)=>(a+b)/2;
        const cx=mid(x,u)+(Math.abs(u-x)<62?(x>150?-56:56):0);
        const cy=mid(y,v)+(Math.abs(v-y)<62?(y>150?-58:58):0);
        const count=Math.max(3,Math.round(d/15));
        const track='M'+x+' '+y+' Q'+cx+' '+cy+' '+u+' '+v;
        return '<g style="--step:'+k+'">'+line(track,paper,8)+line(track,green,3)+
          Array.from({length:count},(_,i)=>{
            const f=(i+.5)/count,g=1-f,px=x*g*g+2*cx*f*g+u*f*f,py=y*g*g+2*cy*f*g+v*f*f;
            const angle=Math.atan2((cy-y)*g+(v-cy)*f,(cx-x)*g+(u-cx)*f)*180/Math.PI;
            const arrow=i===Math.floor(count/2);
            return '<g transform="translate('+px+' '+py+') rotate('+angle+')">'+(arrow?
              line('M-4 -6L4 0L-4 6',paper,6)+line('M-4 -6L4 0L-4 6',green,3):
              '<path transform="translate(0 '+(i%2?5:-5)+') rotate(90)" d="M-2 0Q-4 -6 0 -6Q4 -6 2 0ZM-2 2H2V5H-2Z" fill="'+green+'" stroke="'+paper+'" stroke-width=".7"/>')+'</g>';
          }).join('')+'</g>';
      }).join('');
    }
    const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-node]')?.dataset.node;
    const append=x=>{
      if(!x||trail.includes(x)||trail.length>=L.labels.length)return;
      trail.push(x);show(trail);
    };
    const pad=a=>a.concat(Array(L.labels.length-a.length).fill(null));
    // Tapping a pin lifts it without committing an edit. A second tap
    // replaces it, swaps two occupied places, or puts the pin back.
    const place=(from,x)=>{
      const next=hand.slice(),to=hand.indexOf(x);
      if(to>=0)next[to]=hand[from];
      next[from]=x;
      return next;
    };
    const cancelMove=()=>{
      if(lift<0)return false;
      lift=-1;editing(-1);return true;
    };
    board.onkeydown=e=>{
      if(e.key==='Escape'&&!events.active()&&cancelMove()){e.preventDefault();e.stopPropagation()}
    };
    board.onclick=e=>{
      const x=e.target.closest('button')?.dataset.node;
      if(!x||events.active())return;
      const at=hand.indexOf(x);
      if(lift>=0){
        if(lift===at)return cancelMove();
        const next=place(lift,x);lift=-1;
        change(pad(next));return;
      }
      if(at>=0&&(hand.length===L.labels.length||at!==hand.length-1)){
        lift=at;show(hand);editing(at);return;
      }
      if(at>=0)change(pad(hand.slice(0,at)));
      else if(hand.length<L.labels.length)change(pad([...hand,x]));
      else change(pad([...hand.slice(0,-1),x]));
    };
    const events=gesture(board,b=>{
      const x=b.dataset.node,at=hand.indexOf(x);
      moving=lift>=0?lift:at>=0&&(at!==hand.length-1||hand.length===L.labels.length)?at:-1;
      trail=hand.slice();
      if(moving<0)append(x);
      return true;
    },e=>{
      if(moving<0)append(hit(e));
      else{
        const x=hit(e);
        trail=x?place(moving,x):hand.slice();
        show(trail);
      }
    },e=>{
      const b=board.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom||(moving>=0&&!hit(e)))return show(hand);
      if(moving<0)append(hit(e));
      else{
        trail=place(moving,hit(e));
        if(trail.every((x,i)=>hand[i]===x)){cancelMove();return show(hand)}
        lift=-1;
      }
      // The stroke is saved once, but undo peels off just the last pin.
      const via=moving<0?trail.slice(hand.length,-1).map((_,i)=>pad(trail.slice(0,hand.length+i+1))):[];
      change(pad(trail),null,via);
    },()=>show(hand));
    return {...events,cancelMove,render(a){hand=a.filter(Boolean);lift=-1;show(hand)}};
  }
  const filmQuestions=[pages['2.card'][1],'문턱의 무늬는 무엇을 신고 밟은 자국일까요?',
    '바닥에 떨어진 두 핏방울을 보면 장화를 언제 들었을까요?','교수가 확인하기 전에 누가 안쪽 걸쇠를 걸 수 있었을까요?'];
  // The strip records the player's hypotheses. The evidence on the left is
  // copied from the collected statements, never inferred from the answer.
  const edges=['이전','5시','5시 반','6시','이후'];
  const span=(a,b,opts)=>b===a+1?opts[a]:edges[a]+'~'+edges[b];
  const timePairs=opts=>edges.flatMap((_,a)=>edges.slice(a+1).map((_,i)=>[a,a+i+1,span(a,a+i+1,opts)]));
  const stageTips=['시작과 끝을 짚거나 그 사이를 그어요.','신발을 짚어 발끝과 뒤축을 견줘요.',
    '때를 짚고 방울이 끊긴 자리를 견줘요.','사람을 짚고 그때 있던 쪽을 따져요.'];
  function filmReason(step,v){
    return [
      {'5시 전':'교수가 나가기 전에 창턱에 재가 있었나요?','5시~5시 반':'그 뒤에 내린 재라면 진흙을 덮어야 할까요?',
        '6시 뒤':'여섯 시에 닫힌 창이 다시 열린 적이 있나요?'},
      {'징 장화':'딱딱한 징이 박힌 밑창으로도 가는 실밥이 찍힐까요?','나막신':'굽이 닿는 두 곳과 발 가운데의 결을 견줘요.'},
      {'곧바로':'피가 떨어지기 전에 장화를 들면 방울의 가장자리가 어디서 끊길까요?','이튿날':'신발을 여기 둔다면 그날 밖으로 이어진 자국은 무엇으로 찍었을까요?'},
      {'범인':'창밖에서 두 짝을 붙이고 안쪽 빗장을 내릴 수 있을까요?','자크':'교수가 걸쇠를 확인했을 때 자크는 돌아왔나요?'}
    ][step][v]||'필름에 창이 닫혀 있던 때도 들어갔나요? 두 끝을 좁혀 보세요.';
  }
  function hasFilm(c){
    const {inv,flags,seen}=c.st;
    return (inv?.includes('jtale')||flags?.got_jtale)&&seen?.dust&&
      (G.Cards?.list?.(c.themeId)??c.st.cards??[]).some(x=>(x.id||x)==='r2-latch');
  }
  function filmDesk(board,L,state,change){
    const pairs=timePairs(L.slotOptions[0]);
    const index=a=>pairs.find(e=>e[2]===a[0])||[];
    const at=i=>'<button type="button" data-mark="'+i+'" aria-pressed="false"></button>';
    const impression=kind=>{
      const lines=kind===0?Array.from({length:5},(_,j)=>disc(30+j%2*18,13+12*j,4,red)+disc(65-j%2*3,13+12*j,4,red)).join(''):
        kind===1?Array.from({length:8},(_,j)=>line('M31 '+(11+j*7)+' q4 5 8 0t8 0t8 0t8 0',red,2)).join(''):
        kind===2?line('M26 19H70M26 54H70',red,9):'';
      return icon('<rect x="6" y="2" width="84" height="72" fill="#e3bf91" stroke="#976642"/>'+lines);
    };
    let hand,step=-1,start=-1,closed=false;
    board.classList.add('yr-film');
    const draw=(a,pin)=>{
      const v=a[step],j=L.slotOptions[step].indexOf(v);
      const [from=pin,to=pin]=index(a);
      const evidence=board.querySelector('.yr-sample');
      if(step===0){
        // Two exposures belong to the proposed time span. The shutters
        // show only the span the player drew, never a computed answer.
        const labels=[...board.querySelectorAll('[data-mark]')];
        const r=evidence.getBoundingClientRect();
        const tick=labels.map((b,i)=>{
          const p=b.getBoundingClientRect();
          return r.width?(p.left+p.width/2-r.left)*320/r.width:32+i*64;
        });
        const frame=(x,n)=>{
          const inset=n<0?0:14;
          const beam=n<0?'#544c40':['#fff0b0','#f7c071','#d88b5a','#946261','#514967'][n];
          return '<g transform="translate('+x+' 3)">'+
            '<path d="M1 39V4Q29 -3 57 4V39Z" fill="'+beam+'" stroke="#5d432c" stroke-width="3"/>'+
            (n>=0?disc(23+n*3,10+n*5,4,'#fff5cd'):'')+line('M29 4V39M1 17H57M0 40H58',green,2)+
            '<path fill="#80553b" stroke="#493726" stroke-width="2" d="M1 4H'+(28-inset)+'V38H1ZM57 4H'+(30+inset)+'V38H57Z"/>'+
            line('M6 11h'+Math.max(1,17-inset)+'M6 28h'+Math.max(1,17-inset)+'M52 11h-'+Math.max(1,17-inset)+'M52 28h-'+Math.max(1,17-inset),paper,1.5)+'</g>';
        };
        const rail=line('M'+tick[0]+' 57H'+tick[4],green,2)+tick.map(x=>line('M'+x+' 51v12',green,2)).join('');
        const mark=from<0?'':line('M'+tick[from]+' 57H'+tick[to],red,6)+disc(tick[from],57,6,red)+disc(tick[to],57,6,red);
        const caption=v?v.replace(/^이전~/,'5시 전~').replace(/~이후$/,'~6시 뒤'):(pin>=0?edges[pin]+' …':'창문');
        evidence.innerHTML='<svg viewBox="0 0 320 67" preserveAspectRatio="none" aria-hidden="true">'+
          frame(5,from)+frame(257,to)+rail+mark+'</svg><span>'+esc(caption)+'</span>';
        evidence.setAttribute('aria-label','창문 시간선 · '+caption);
      }else if(step===1){
        evidence.innerHTML='<span>문턱'+impression(1)+'</span><span>시험'+impression(j)+'</span>';
      }else if(step===2){
        const half='<path d="M27 37a15 15 0 1 0 0-30" fill="'+red+'"/>';
        const trace=icon(half+disc(49,45,6,red)+line('M27 4V68',green,1));
        const boot=line('M27 4V68',green,1);
        evidence.innerHTML='<span>바닥'+trace+'</span><span>시험'+icon(j===0?disc(27,22,15,red)+disc(49,45,6,red):j===1?half+boot+disc(49,45,6,red):j===2?half+boot:'')+'</span>';
      }else{
        evidence.innerHTML=picture(3,v)+icon('<path fill="#b58954" d="M12 8H84V68H12Z"/>'+line('M48 8V68M16 13V63H41V13ZM55 13V63H80V13Z',paper)+
          line('M32 36H'+(j<0?46:64),green,6)+disc(32,36,5,green))+'<span>'+esc(v||'안쪽')+'</span>';
      }
      board.querySelectorAll('[data-mark]').forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(!step?i===from||i===to:j===i));
        b.classList.toggle('yr-span',!step&&from<i&&i<to);
      });
    };
    const aim=i=>{
      const a=hand.slice();
      if(step===0){
        const p=start<0?state.filmPin:start;
        a[0]=p==null||p===i?null:span(Math.min(i,p),Math.max(i,p),L.slotOptions[0]);
      }else a[step]=L.slotOptions[step][i];
      return a;
    };
    function place(i){
      if(closed||i<0)return;
      const a=aim(i),pin=step===0&&!a[0]?i:null;
      change(a,pin);
    }
    const above=e=>{
      if(step!==0)return Number(document.elementFromPoint(e.clientX,e.clientY)?.closest('.yr-film [data-mark]')?.dataset.mark??-1);
      const bounds=board.querySelector('.yr-marks').getBoundingClientRect();
      const top=board.querySelector('.yr-sample').getBoundingClientRect().top;
      if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<top||e.clientY>bounds.bottom)return -1;
      const distances=[...board.querySelectorAll('[data-mark]')].map(el=>{
        const r=el.getBoundingClientRect();
        return Math.abs(e.clientX-r.left-r.width/2);
      });
      return distances.indexOf(Math.min(...distances));
    };
    const cancel=()=>{start=-1;if(!closed)draw(hand,state.filmPin??-1)};
    const events=gesture(board,(b,e)=>{
      if(closed||step>0&&b.dataset.mark==null)return false;
      start=b.dataset.mark!=null?+b.dataset.mark:above(e);
      return start>=0;
    },e=>{
      const i=above(e);
      if(i>=0)draw(aim(i),i);
      else if(step===0)draw(hand,state.filmPin??-1);
    },(e,gesture)=>{
      const i=above(e);
      if(!gesture.moved)start=-1;
      if(i>=0)place(i);
      else if(step===1&&document.elementFromPoint(e.clientX,e.clientY)?.closest('.yr-sample'))place(start);
      cancel();
    },cancel);
    board.onclick=e=>{
      const b=e.target.closest('[data-mark]');
      if(b&&!events.active())place(+b.dataset.mark);
    };
    return {...events,dispose(){closed=true;events.dispose();board.onclick=null},render(a,i){
      hand=a;
      if(step!==i){
        step=i;
        const frames=['창문','신발','장화','걸쇠'];
        board.innerHTML='<div class="yr-strip">'+frames.map((label,n)=>'<span'+(n===step?' aria-current="step"':'')+'>'+
          (n<step?picture(n,hand[n]):'')+label+'</span>').join('')+'</div>';
        if(i>=4)return;
        const labels=[edges,L.slotOptions[1],['곧바로','다친 뒤','이튿날'],L.slotOptions[3]][i];
        board.insertAdjacentHTML('beforeend','<div class="yr-sample" role="img"></div><div class="yr-marks">'+labels.map((_,n)=>at(n)).join('')+'</div>');
        if(i===0)board.querySelector('.yr-sample').setAttribute('data-track','');
        board.querySelectorAll('[data-mark]').forEach((b,n)=>{
          if(!n)b.classList.add('current');
          b.innerHTML=([1,3].includes(i)?picture(i,labels[n]):'')+'<span>'+esc(labels[n])+'</span>';
        });
      }
      if(step===4)return;
      draw(hand,state.filmPin??-1);
      board.querySelector('.yr-sample').setAttribute('aria-label',['창문 시간선','문턱과 밑창 무늬','장화 가장자리와 핏방울','덧문 안쪽 걸쇠'][i]+' · '+(hand[i]||'미정'));
    }};
  }
  const shortClaims=['돌에서 구두 신은 공범을 만났다.','돌에서 큰길까지 자전거를 탔다.','다친 데가 없고 피는 코피다.',
    '장화에 돌을 묶어 가라앉혔다.','다르작의 구두와 치수도 모양도 같다.','달아난 사람은 다르작이다.'];
  const headings={
    jacq:['권총을 꺼낸 사람','꾸러미를 가져간 사람','가져간 날'],
    inn:['울음소리를 낸 이','소리를 듣고 나간 이','문지기 부부가 나간 이유','부부가 들은 총성'],
    final:['노란 방에서','갤러리에서','안뜰 끝에서','법정에서 밝힐 이름','약속을 지킬 첫 시각']
  };
  function frames(board,L,kind,c,change){
    const list=kind==='stamps';
    let hand;
    const opts=i=>L.slotOptions?.[i]||L.options;
    const claims=L.id==='larsan6'&&c.st.inv?.includes('claims');
    const book=records[fileKey(c,L)];
    const label=i=>claims?shortClaims[i]:book?L.labels[i]:headings[L.id]?.[i]||L.labels[i];
    if(book)board.classList.add('yr-file');
    board.classList.add('yr-'+kind);
    board.innerHTML=L.labels.map((_,i)=>'<button type="button" data-frame="'+i+'"><span></span><b></b></button>').join('');
    const buttons=Array.from(board.querySelectorAll('button'));
    for(const section of L.sections||[]){
      const h=document.createElement('strong');h.className='yr-section';
      h.textContent=section.title;buttons[section.at]?.before(h);
    }
    {
      // Pick the ink once and place it on any matching rows. Claims without
      // a shared scale keep their own list of people or times.
      const palette=document.createElement('div');
      palette.style.cssText='display:flex;flex-wrap:wrap;gap:5px;grid-column:1/-1';
      // In the two observation sheets either tap order is legitimate.
      // A row picked before the ink stays in view, including after a miss.
      let selected=list?0:-1,stamp=null,awaiting=-1;
      const imprint=i=>{
        const next=hand.slice();next[i]=next[i]===stamp?null:stamp;change(next);
      };
      board.prepend(palette);
      function options(){
        const menu=list?opts(0):selected<0?[]:opts(selected);
        palette.hidden=!menu.length;
        palette.replaceChildren();
        menu.forEach((choice,i)=>{
          const chip=document.createElement('button');
          chip.type='button';chip.dataset.ink=i;chip.textContent=choice;
          const active=list?stamp===choice:hand[selected]===choice;
          chip.setAttribute('aria-pressed',String(active));
          chip.style.cssText='display:block;min-height:44px;min-width:44px;flex:1 1 auto;text-align:center;'+(active?'background:#28524d;color:#fff6dd':'');
          palette.append(chip);
        });
      }
      board.onclick=e=>{
        const el=e.target.closest('button');if(!el)return;
        if(el.dataset.ink!=null){
          if(list){
            stamp=opts(0)[+el.dataset.ink];
            if(awaiting>=0){
              const i=awaiting;awaiting=-1;
              board.prepend(palette);
              buttons[i].setAttribute('aria-expanded','false');
              imprint(i);
              buttons[i].focus({preventScroll:true});
              buttons[i].scrollIntoView({block:'nearest'});
              return;
            }
            options();
            palette.children[+el.dataset.ink]?.focus({preventScroll:true});
          }else{
            const next=hand.slice(),at=selected;
            next[at]=opts(at)[+el.dataset.ink];selected=-1;
            change(next);options();buttons[at].setAttribute('aria-expanded','false');
            buttons[at].focus({preventScroll:true});
          }
          return;
        }
        const i=+el.dataset.frame;
        if(!list){
          selected=selected===i?-1:i;
          buttons.forEach((b,j)=>b.setAttribute('aria-expanded',String(j===selected)));
          if(selected>=0)buttons[i].after(palette);
          options();G.Typeset?.apply(board);
          if(selected>=0)palette.scrollIntoView({block:'nearest'});
          return;
        }
        if(stamp==null){
          awaiting=awaiting===i?-1:i;
          buttons.forEach((b,j)=>b.setAttribute('aria-expanded',String(j===awaiting)));
          if(awaiting<0){board.prepend(palette);return}
          buttons[i].after(palette);
          palette.scrollIntoView({block:'nearest'});
          palette.children[0]?.focus({preventScroll:true});
          return;
        }
        imprint(i);
      };
      return {active:()=>false,dispose(){board.onclick=null},render(a){
        hand=a;
        buttons.forEach((b,j)=>{
          b.querySelector('span').textContent=label(j);
          b.querySelector('b').textContent=a[j]||'—';
          if(!list)b.setAttribute('aria-expanded',String(j===selected));
        });
        options();
      }};
    }
  }

  // Refer only to a trace the player really collected. Compare two parts of
  // the submitted account, never its distance from the answer key.
  function compareAccount(c,id,a,i){
    const seen=c.st.seen||{};
    const cards=new Set((G.Cards?.list?.(c.themeId)??c.st.cards??[]).map(x=>x.id||x));
    const has=s=>cards.has(s);
    if(id==='sort'){
      if(a[1]===a[2]&&has('r4-gun'))return '벽과 천장에 같은 시각을 찍었어요. 그때 들린 두 소리가 모두 총성이었나요?';
      if(a[2]!==a[5]&&has('r4-table')&&has('r4-gun'))return '두 시각이 다르다면 협탁이 넘어진 뒤 권총은 어디서 떨어졌을까요?';
      if(a[0]!==a[3]&&seen.bone&&seen.hand)return '벽과 뼈에 남은 손의 모양을 보세요. 두 번 다칠 필요가 있을까요?';
      if(a.includes('22:00'))return '밤 열 시에 방에 들어온 이가 불빛 너머까지 볼 수 있었을까요?';
      return has('r4-collar')?'그때 이마와 목이 모두 보였다면 옷깃에 관한 증언과 맞나요?':'이마와 목을 마지막으로 본 때를 조서에서 대조해요.';
    }
    if(id==='larsan6'){
      if(a[0]===a[1]&&a[1]==='참'&&has('r6-bike'))return '둘이 만난 돌 앞의 발과 바퀴 옆을 걸은 발이 어떻게 이어질까요?';
      if(a[4]!==a[5]&&has('r6-shoe')&&i<4)return '돌로 들어온 자국과 돌에서 떠난 자국을 따로 세어 보세요.';
      if(a[4]===a[5])return '구두를 포갠 결과만으로 그날 그 신발을 신은 사람까지 가릴 수 있나요?';
      if(i===2&&has('r6-blood'))return '코에서 떨어졌다면 핏방울이 발의 어느 쪽을 따라갈까요?';
      if(i===3)return '물속에 무엇이 있는지 직접 확인한 기록과 대조해요.';
      return '젖은 흙에서 바퀴와 발이 같은 속도로 움직일 때를 떠올려요.';
    }
    if(id==='jacq'){
      if(a[1]==='피에르'||a[2]==='23일')return '꾸러미를 찾으러 온 날과 마지막으로 본 날을 구별해요.';
      if(i===0&&has('r5-slipper'))return '서랍과 계단 사이에 이어진 뒤축은 그 사람의 신발과 맞나요?';
      return '그날 현관에 남은 사람과 서명을 받으러 간 사람은 누구였나요?';
    }
    if(id==='inn'){
      if(a[0]===a[1])return '신호를 보낸 이와 그 소리를 듣고 움직인 이가 같은 사람인가요?';
      if(a[2]==='자다 깸'&&a[3]!=='못 들음')return '그 방까지 소리가 닿는지 어떻게 확인할 수 있을까요?';
      if(i<2)return '고양이를 안은 사람과 밖을 보던 사람은 각각 뭘 들었나요?';
      return has('r7-ledger')?'장부의 이니셜과 새벽마다 잡은 짐승 수를 함께 보세요.':'문지기 부부는 어디에서 소리를 들을 수 있었나요?';
    }
    if(id==='final'){
      if(a[4]==='지금 당장')return '먼저 지켜야 하는 약속은 어디서 끝나나요?';
      if(i===4)return '열차에서 내린 뒤에도 얼굴을 바꿀 시간이 남나요?';
      return ['빗장을 걸었을 때도 방 안에 두 사람이 있었을까요?', '다섯 사람이 그대로 달렸다면 부딪친 자리에는 몇 명이 남을까요?',
        '그 길이면 망루에서 보이지 않고 창까지 갈 수 있나요?', '세 현장에 그 이름을 놓으면 두 곳에서 동시에 보인 적이 있나요?'][i];
    }
    return '';
  }
  const resolved={
    sort:'협탁이 넘어지며 권총이 떨어졌다. 비명 뒤의 두 소리 중 총성은 하나였다.',
    jacq:'권총은 서랍 앞 발자국이, 꾸러미는 서명 전표의 빈 시간이 설명한다.',
    larsan6:'구두는 맞았다. 하지만 장갑을 벗은 두 손에는 상처가 없었다.',
    inn:'울음은 신호였다. 올무를 놓으러 나온 부부는 숲에서 총성을 들었다.',
    final:'변장을 마칠 시간이 지났다. 이제 약속을 지키면서 이름을 밝힐 수 있다.'
  };
  // The entry condition is also enforced on direct and restored maps.
  function testimony(c,L){
    const {flags={}}=c.st;
    if(flags.route_open)return '';
    const cards=G.Cards?.list?.(c.themeId)??c.st.cards??[];
    const found=new Set(cards.map(x=>x.id||x));
    if(!L.cards.every(id=>found.has(id)))return '“살펴본 흔적만으로는 담 너머까지 따라갈 수 없겠소.”';
    const proof=flags.bootPair;
    if(!proof)return '“보폭이 다른데, 같은 장화라고 할 수 있겠소?”';
    if(typeof proof==='string'&&proof.includes('-')){
      const [a,b]=proof.split('-');
      if(!['pin','pout'].includes(a)||a===b||!['pin','pout','bush','hedge'].includes(b))
        return '“다른 곳에 찍힌 자국도 대 보셨소?”';
    }
    return '';
  }
  function doorAnswer(board){
    const b=board.querySelector('[data-node="현관문"]');
    if(!b)return;
    b.setAttribute('aria-label','다르작이 열쇠로 현관을 열었다');
    b.classList.add('yr-open-door');
    b.innerHTML='<svg viewBox="0 0 78 51" aria-hidden="true"><path d="M5 50V14Q39 -9 73 14V50Z" fill="#302519" stroke="#eadbaa" stroke-width="3"/>'+
      '<path d="M10 49V15Q39 -2 68 15V49" fill="#ffc561"/>'+
      '<g class="yr-leaf"><path d="M10 50V15Q39 -2 68 15V50Z" fill="#67412b" stroke="#24190f" stroke-width="2"/>'+
      '<path d="M16 45V19H62V45ZM39 19V45" fill="none" stroke="#deae73" stroke-width="2"/>'+
      '<g class="yr-key" stroke="#ffe099" stroke-width="4" fill="none"><path d="M58 33H36m5 0v6m-5 -6v5"/><circle cx="31" cy="33" r="5"/></g></g></svg>';
  }
  function bind(root,c,L,state,action,validate,miss){
    const [title,prompt,kind]=page(c,L),film=kind==='film',map=kind==='garden';
    const options=i=>L.slotOptions?.[i]||L.options;
    const initial=state.hand||state.draft;
    let hand=L.labels.map((_,i)=>options(i).includes(initial?.[i])||film&&!i&&timePairs(options(0)).some(pair=>pair[2]===initial?.[i])?initial[i]:null);
    if(film&&(hand[0]||!Number.isInteger(state.filmPin)||state.filmPin<0||state.filmPin>=edges.length))delete state.filmPin;
    if(map){
      const selected=[...new Set(hand.filter(Boolean))];
      hand=hand.map((_,i)=>selected[i]||null);
    }
    let step=0,dead=false;
    // Never infer an accepted prefix from guesses made in a previous build.
    // Revalidate only the already submitted, contiguous part of this save.
    if(film)while(step<hand.length-1&&step<state.filmChecked&&hand[step]&&validate(step,hand[step]))step++;
    const question=root.querySelector('.yr-question'),guide=root.querySelector('.yr-tip'),board=root.querySelector('.yr-board');
    const history=[],undo=root.querySelector('.yr-undo');
    const missing=map?testimony(c,L):film&&!hasFilm(c)?'자크의 증언과 세면실 바닥, 덧문을 먼저 살펴요.':'';
    if(missing){
      board.hidden=true;undo.hidden=true;action.disabled=true;
      question.textContent=film?'별채의 저녁을 되짚는다.':'다르작이 열쇠를 쥔 채 기다린다.';
      guide.textContent=missing;G.Typeset?.apply(root);
      return {read:()=>null,check:()=>false,dispose(){}};
    }
    const valid=a=>Array.isArray(a)&&a.length===hand.length&&a.every((v,i)=>v==null||options(i).includes(v)||film&&!i&&timePairs(options(0)).some(pair=>pair[2]===v));
    const signature=()=>JSON.stringify(film?[step,hand[step]]:hand);
    if(!film&&valid(state.yrPrevious))history.push(state.yrPrevious.slice());
    const prior=state.yrFilmPrevious;
    if(film&&prior?.step===step&&valid(prior.old)&&prior.old.every((v,i)=>step===i||v===hand[i])&&
      (prior.pin==null||step===0&&Number.isInteger(prior.pin)&&!!edges[prior.pin]))history.push(prior);
    undo.classList.add('btn');
    action.before(undo);
    const pairNames={pin:'벽 밑',pout:'핏자국',bush:'덤불',hedge:'도랑'};
    const pair=map?String(c.st.flags?.bootPair||'').split('-').map(x=>pairNames[x]).filter(Boolean):[];
    const normal=map?'빈 징 자리가 맞아요. 길을 짚거나 그어요.':
      kind==='stamps'?'각 줄을 짚고 도장을 고르세요. 같은 도장은 이어 찍어요.':records[fileKey(c,L)]?'기록을 펼쳐 한 줄씩 적어요.':
      L.id==='inn'?'각 줄을 눌러 울음과 총성을 나눠요.':L.id==='jacq'?'각 줄을 눌러 서랍과 전표를 대조해요.':'각 줄을 눌러 편지를 채워요.';
    const showTip=(s,bad=false)=>{
      guide.textContent=s;guide.classList.toggle('yr-miss',bad);
      G.Typeset?.apply(root);
    };
    const save=()=>{
      state.hand=hand.slice();state.draft=hand.slice();
      if(film){
        state.filmChecked=step;
        if(history.length)state.yrFilmPrevious={...history[history.length-1],step};
        else delete state.yrFilmPrevious;
      }
      if(!film&&history.length)state.yrPrevious=history[history.length-1].slice();
      else delete state.yrPrevious;
      G.Save.persist();
    };
    const apparatus=map?garden(board,c,L,change,n=>{
      if(n<0){render();return}
      action.disabled=true;
      showTip((n+1)+'번을 옮길 곳을 짚어요. 같은 곳은 취소예요.');
    }):film?filmDesk(board,L,state,change):frames(board,L,kind,c,change);
    function render(){
      question.textContent=film?filmQuestions[step]:prompt;
      apparatus.render(hand,step);
      action.disabled=film?!hand[step]:hand.includes(null);
      action.textContent=film?'이 장면 확인':map?'다르작에게 말하기':'추리 확인';
      undo.disabled=film?!hand[step]&&state.filmPin==null&&!history.length:map?!history.length&&!hand[0]:!history.length&&!hand.some(Boolean);
      if(!action.disabled&&state.yrMiss===signature())reject(true);
      else showTip(film?step===0&&state.filmPin!=null?'다른 끝을 짚어 시간을 정해요.':stageTips[step]:
        map?!hand.includes(null)?'두 곳을 짚으면 순서를 바꿀 수 있어요.':normal+' '+hand.filter(Boolean).length+'/'+hand.length:normal);
    }
    function change(next,pin=null,via=[]){
      if(dead||hand.every((x,i)=>next[i]===x)&&(!film||(state.filmPin??null)===pin))return;
      if(film){
        history.push({old:hand.slice(),pin:state.filmPin});
        if(pin==null)delete state.filmPin;
        else state.filmPin=pin;
      }else history.push(hand.slice(),...via);
      if(history.length>32)history.splice(0,history.length-32);
      hand=next;save();render();G.FX?.tick?.();
    }
    undo.onclick=()=>{
      if(dead||apparatus.active()||apparatus.cancelMove?.())return;
      if(film){
        const prev=history.pop();
        if(prev?.pin==null)delete state.filmPin;else state.filmPin=prev.pin;
        if(prev)hand=prev.old;else hand[step]=null;
      }else if(history.length)hand=history.pop();
      else hand[film?step:hand.map(Boolean).lastIndexOf(true)]=null;
      save();render();G.FX?.tick?.();
      if(film)board.querySelector('.current')?.focus({preventScroll:true});
    };
    render();
    const dispose=()=>{if(!dead){dead=true;apparatus.dispose()}};
    function check(){
      if(dead||action.disabled||apparatus.active())return false;
      if(map&&testimony(c,L)||film&&!hasFilm(c))return false;
      if(!film||step===hand.length-1)return true;
      if(!validate(step,hand[step])){
        reject();miss([step,hand[step]]);return false;
      }
      step++;history.length=0;save();render();
      G.FX?.tick?.();
      board.querySelector('.current')?.focus({preventScroll:true});
      return false;
    }
    function reject(restored=false){
      action.disabled=true;state.yrMiss=signature();
      const text=film?filmReason(step,hand[step]):G.RetryLines?.[c.themeId.slice(0,2)+'.'+c.n+'.'+L.id];
      const tip=typeof text==='function'?text(c,hand.slice()):text;
      const index=film?step:history.length?Math.max(0,hand.findIndex((x,i)=>x!==history[history.length-1][i])):0;
      const book=records[fileKey(c,L)];
      const prefix=film?hand[step]:map?hand[0]+' → '+hand[4]:kind==='stamps'?'도장 대조':(book?L.labels[index]:headings[L.id]?.[index]||L.labels[index])+' · '+hand[index];
      const test=film?tip:book?G.WavePuzzles?.objection?.(c,L,hand,history[history.length-1],true)||tip:map?(hand.includes('현관문')?'“열쇠를 쓰지 않고 이 문을 지날 수 있소?”':
        hand.includes('노란방 창')?'“그 창의 쇠창살을 넘어설 틈이 있었소?”':
        hand.includes('산울타리')&&hand.indexOf('자갈길')>hand.indexOf('산울타리')?'“도랑을 지난 뒤에도 피가 자갈 쪽으로 이어졌소?”':
        hand[4]==='정문 쪽'?'“도랑에서 미끄러진 발끝은 정문을 향했소?”':
        hand[0]==='떡갈나무'?'“나무 밑에도 흙이 깊이 다져진 자리가 있소?”':
        '“돌아오는 발과 나가는 발을 구별할 핏방울은 어디서 시작됐소?”'):
        compareAccount(c,L.id,hand,index)||tip;
      showTip(prefix+' · '+(test||'현장에 같은 흔적을 남길 수 있을까요?'),true);
      if(restored)return;
      if(!still()){
        const target=film?board.querySelector('.yr-sample'):map?board.querySelector('.yr-ink'):board;
        target?.animate?.([{opacity:1},{opacity:.5},{opacity:1}],{duration:340});
      }
      guide.scrollIntoView?.({block:'nearest'});
    }
    function win(){
      dispose();delete state.filmPin;delete state.filmChecked;delete state.yrPrevious;delete state.yrMiss;delete state.yrFilmPrevious;
      board.inert=true;undo.disabled=true;
      if(film)apparatus.render(hand,hand.length);
      if(map)doorAnswer(board);
      const proof=pair.length===2?pair.join('과 '):'두 자국';
      showTip(records[fileKey(c,L)]?'그때의 진술을 기록했다.':film?'범인이 떠난 뒤에도 안에 누군가 있었다. 덧문은 안에서 잠겼다.':
        map?'“'+proof+'에 같은 징이 비었군.” 다르작이 열쇠를 돌렸다.':resolved[L.id]||'현장과 기록이 맞아떨어졌다.');
      board.classList.add('yr-replay');
      board.scrollIntoView?.({block:'nearest'});
      return still()?0:map||film?1600:550;
    }
    return {read:()=>hand.includes(null)?null:hand.slice(),check,reject,dispose,win};
  }
  function html(){
    return '<section class="yr-sheet"><div class="yr-copy"><p class="yr-question" aria-live="polite"></p>'+
      '<p class="yr-tip" role="status"></p><button type="button" class="yr-undo">되돌리기</button></div>'+
      '<div class="yr-board"></div></section><p class="lock-msg" role="status"></p>';
  }
  return {page,html,bind};
})();

