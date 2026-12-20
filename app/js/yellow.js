// The page belongs to a particular lock, not to the whole book. Answers,
// consequences and attempts stay with G.Locks and the normal save pipeline.
window.G=window.G||{};
G.Yellow=(()=>{
  const pages={
    '1.route':['정원 약도','범인은 어디서 기다렸다가 어느 길로 달아났을까요?','garden'],
    '2.card':['별채의 저녁','창으로 들어올 수 있었던 때는 언제일까요?','film'],
    '3.gap':['증언 대조','자정 전 마틸드를 아무도 보지 못한 시간은 언제부터 언제까지일까요?'],
    '4.sort':['흔적 감정','방에 남은 흔적은 각각 언제 생겼을까요?','stamps'],
    '4.height':['손 높이','같은 자세로 벽을 짚었을 때 손자국의 주인은 키가 몇 cm일까요?'],
    '5.jacq':['사라진 물건','누가 권총과 꾸러미를 각각 가져갔고, 꾸러미는 언제 사라졌을까요?','record'],
    '6.larsan6':['여섯 진술','라르상의 주장 중 물가의 흔적으로 입증할 수 있는 말은 무엇일까요?','stamps'],
    '7.inn':['여관의 밤','울음소리에 누가 움직였고 문지기 부부는 밖에서 무엇을 들었을까요?','record'],
    '8.route8':['시간표','어느 길과 열차를 따르면 저녁 8시의 손님과 거짓말한 사람을 가려낼 수 있을까요?'],
    '9.gal':['갤러리','누가 어디서 모습을 바꿨고, 무엇을 찾으러 돌아와 어떤 자국을 남겼을까요?'],
    '10.yard':['안뜰','그가 사라진 길과 총탄의 행방을 짚으면 칼을 쥔 손과 창에 비친 얼굴은 누구일까요?'],
    '10.final':['봉인 편지','세 번이나 사라진 수법을 밝히고 법정에서 언제 누구를 지목할까요?','record']
  };
  function page(c,L){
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
    const abort=()=>{
      if(!start)return;
      start=null;cancel();blockClick=true;
    };
    node.onpointerdown=e=>{
      if(e.isPrimary===false||e.button!==0||start)return;
      blockClick=false;
      const at=e.target.closest('button');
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
      if(old.moved){
        blockClick=true;
        finish(e,old,e.clientX-old.x,e.clientY-old.y);
      }else cancel();
    };
    node.onpointercancel=abort;
    node.onlostpointercapture=abort;
    node.addEventListener('click',e=>{
      if(e.detail&&blockClick){e.stopImmediatePropagation();e.preventDefault();blockClick=false}
    },true);
    node.addEventListener('keydown',e=>{if(e.key==='Escape'&&start){e.preventDefault();e.stopPropagation();abort()}});
    window.addEventListener('blur',abort);
    window.addEventListener('resize',abort);
    return {active:()=>!!start,dispose(){abort();window.removeEventListener('blur',abort);window.removeEventListener('resize',abort)}};
  }
  function garden(board,c,L,change){
    const positions={'덤불':[82,87],'떡갈나무':[16,59],'자갈길':[49,79],'현관문':[82,56],
      '현관 창':[49,47],'노란방 창':[82,23],'산울타리':[49,17],'정문 쪽':[16,88],'연못 쪽':[16,13]};
    const point=id=>positions[id].map(x=>x*3);
    board.classList.add('yr-map');
    board.innerHTML='<svg viewBox="0 0 320 300" preserveAspectRatio="none" aria-hidden="true">'+
      (G.Field185?.garden(c)||'')+'</svg><svg viewBox="0 0 300 300" preserveAspectRatio="none" class="yr-ink" aria-hidden="true"></svg>'+
      L.options.map(x=>'<button type="button" data-node="'+esc(x)+'" style="left:'+positions[x][0]+'%;top:'+positions[x][1]+'%">'+esc(x)+'</button>').join('');
    const ink=board.querySelector('.yr-ink'),pins=Array.from(board.querySelectorAll('button'));
    let hand=[],trail=[],moving=-1;
    function show(a){
      pins.forEach(b=>{
        const n=a.indexOf(b.dataset.node);
        b.setAttribute('aria-pressed',String(n>=0));
        b.setAttribute('aria-label',b.dataset.node+(n>=0?' · '+(n+1)+'번째':''));
        b.dataset.order=n<0?'':String(n+1);
      });
      ink.innerHTML=a.slice(1).map((id,k)=>{
        const [x,y]=point(a[k]),[u,v]=point(id),d=Math.hypot(u-x,v-y),angle=Math.atan2(v-y,u-x)*180/Math.PI+90;
        const count=Math.max(2,Math.round(d/13));
        const track='M'+x+' '+y+'L'+u+' '+v;
        return '<g style="--step:'+k+'">'+line(track,paper,6)+line(track,green,2)+
          Array.from({length:count},(_,i)=>{
            const f=(i+.5)/count;
            return '<g transform="translate('+(x+(u-x)*f)+' '+(y+(v-y)*f)+') rotate('+angle+') translate('+(i%2?5:-5)+' 0)">'+
              '<path d="M-2 0Q-4 -6 0 -6Q4 -6 2 0ZM-2 2H2V5H-2Z" fill="'+green+'" stroke="'+paper+'" stroke-width=".7"/></g>';
          }).join('')+'</g>';
      }).join('');
    }
    const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-node]')?.dataset.node;
    const append=x=>{
      if(!x||trail.includes(x)||trail.length>=L.labels.length)return;
      trail.push(x);show(trail);
    };
    const pad=a=>a.concat(Array(L.labels.length-a.length).fill(null));
    board.onclick=e=>{
      const x=e.target.closest('button')?.dataset.node;
      if(!x)return;
      const at=hand.indexOf(x);
      if(at>=0)change(pad(hand.slice(0,at)));
      else if(hand.length<L.labels.length)change(pad([...hand,x]));
      else change(pad([...hand.slice(0,-1),x]));
    };
    const events=gesture(board,b=>{
      const x=b.dataset.node,at=hand.indexOf(x);
      moving=at>=0&&(at!==hand.length-1||hand.length===L.labels.length)?at:-1;
      trail=hand.slice();
      if(moving<0)append(x);
      return true;
    },e=>{
      if(moving<0)append(hit(e));
      else{
        const x=hit(e);
        trail=hand.slice();
        if(x){
          const i=hand.indexOf(x);
          if(i>=0)trail[i]=hand[moving];
          trail[moving]=x;
        }
        show(trail);
      }
    },e=>{
      const b=board.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom||(moving>=0&&!hit(e)))return show(hand);
      if(moving<0)append(hit(e));
      change(pad(trail));
    },()=>show(hand));
    return {...events,render(a){hand=a.filter(Boolean);show(hand)}};
  }
  const filmQuestions=[pages['2.card'][1],'별채 안에서는 발에 무엇을 신고 있었을까요?',
    '세면실에서 장화와 꾸러미를 언제 다시 챙겼을까요?','그가 떠난 뒤 안에서 걸쇠를 건 사람은 누구일까요?'];
  const filmChecks=[
    '그 시각에 창이 열려 있었을까요? 자크가 오간 두 시각을 견줘 보세요.',
    '그 차림으로 타일을 밟으면 무엇이 닿을까요? 바닥의 흔적과 비교해 보세요.',
    '장화를 먼저 집어 드는 경우와 나중에 집어 드는 경우를 바꿔 보세요.',
    '그 사람은 그때 어느 쪽에 있었을까요? 덧문 안쪽에 손이 닿는지도 살펴보세요.'
  ];
  const shortClaims=['두 사람이 물가에서 만났다.','범인은 자전거를 타고 달아났다.','손수건의 핏방울은 코피다.',
    '장화에 돌을 묶어 가라앉혔다.','구두 자국과 다르작의 발이 같다.','달아난 사람은 다르작이다.'];
  const headings={
    jacq:['권총을 꺼낸 사람','꾸러미를 가져간 사람','가져간 날'],
    inn:['울음소리를 낸 이','소리를 듣고 나간 이','문지기 부부가 나간 이유','부부가 들은 총성'],
    final:['노란 방에서','갤러리에서','안뜰 끝에서','법정에서 밝힐 이름','지목할 시각']
  };
  // A strip advances only when explicitly checked. Earlier frames are real
  // submitted findings. Future frames never preview even an old saved guess.
  function frames(board,L,kind,c,change){
    const strip=kind==='film',list=kind==='stamps';
    let hand,step;
    const opts=i=>L.slotOptions?.[i]||L.options;
    const claims=L.id==='larsan6'&&c.st.inv?.includes('claims');
    const label=i=>strip?['창문','신발','장화','걸쇠'][i]:claims?shortClaims[i]:headings[L.id]?.[i]||L.labels[i];
    board.classList.add('yr-'+kind);
    board.innerHTML=L.labels.map((_,i)=>'<button type="button" data-frame="'+i+'"><span></span>'+(strip?'<i></i>':'')+'<b></b></button>').join('');
    const buttons=Array.from(board.querySelectorAll('button'));
    const advance=(b,d)=>{
      const i=+b.dataset.frame;
      if(b.disabled||(strip&&i!==step))return;
      const row=opts(i),at=row.indexOf(hand[i]),next=hand.slice();
      next[i]=row[((at<0&&d<0?0:at)+d+row.length)%row.length];
      change(next);
    };
    board.onclick=e=>{
      const b=e.target.closest('button');
      if(b)advance(b,1);
    };
    board.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();
        advance(e.target,e.key==='ArrowRight'?1:-1);
      }
    };
    const reset=()=>buttons.forEach(b=>b.style.removeProperty('--pull'));
    const events=gesture(board,()=>true,(e,s,x)=>{
      s.at.style.setProperty('--pull',Math.max(-12,Math.min(12,x*.25))+'px');
    },(e,s,x,y)=>{
      reset();
      const box=board.getBoundingClientRect();
      if(e.clientX>=box.left-12&&e.clientX<=box.right+12&&Math.abs(x)>Math.max(14,Math.abs(y)))advance(s.at,x<0?1:-1);
    },reset);
    function render(a,i){
      step=i;hand=a;
      buttons.forEach((b,j)=>{
        const waiting=strip&&j>i,done=strip&&j<i,value=waiting?null:a[j];
        b.disabled=strip&&i!==j;
        b.classList.toggle('checked',done);
        b.classList.toggle('current',strip&&i===j);
        b.style.setProperty('--frame',j);
        b.querySelector('span').textContent=label(j);
        if(strip)b.querySelector('i').innerHTML=waiting?'<em>'+(j+1)+'</em>':picture(j,value);
        b.querySelector('b').textContent=value||(waiting?'—':strip?'넘기기':'선택');
        b.setAttribute('aria-label',label(j)+' · '+(value||'빈칸')+(done?' · 검증 완료':waiting?' · 다음 장면':' · 눌러 바꾸기'));
      });
    }
    return {...events,render};
  }

  function bind(root,c,L,state,action,validate,miss){
    const [title,prompt,kind]=page(c,L),film=kind==='film',map=kind==='garden';
    const options=i=>L.slotOptions?.[i]||L.options;
    const initial=state.hand||state.draft;
    let hand=L.labels.map((_,i)=>options(i).includes(initial?.[i])?initial[i]:null);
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
    undo.classList.add('btn');
    action.before(undo);
    const normal=map?'다섯 곳을 그어 잇거나 차례로 눌러요.':film?'밝은 칸을 밀거나 눌러 장면을 바꿔요.':
      kind==='stamps'?'각 줄을 눌러 도장을 바꿔요.':'각 칸을 밀거나 눌러 기록을 바꿔요.';
    const showTip=(s,bad=false)=>{
      guide.textContent=s;guide.classList.toggle('yr-miss',bad);
      G.Typeset?.apply(root);
    };
    const save=()=>{
      state.hand=hand.slice();state.draft=hand.slice();
      if(film)state.filmChecked=step;
      G.Save.persist();
    };
    const apparatus=map?garden(board,c,L,change):frames(board,L,kind,c,change);
    function render(){
      question.textContent=film?filmQuestions[step]:prompt;
      apparatus.render(hand,step);
      action.disabled=film?!hand[step]:hand.includes(null);
      action.textContent=film?'이 장면 확인':map?'다르작에게 말하기':'추리 확인';
      undo.disabled=film?!hand[step]&&!history.length:map?!hand[0]:!history.length&&!hand.some(Boolean);
      showTip(normal);
    }
    function change(next){
      if(dead||hand.every((x,i)=>next[i]===x))return;
      if(!map){
        history.push(hand);
        if(history.length>32)history.shift();
      }
      hand=next;save();render();G.FX?.tick?.();
    }
    undo.onclick=()=>{
      if(dead||apparatus.active())return;
      if(history.length)hand=history.pop();
      else hand[film?step:hand.map(Boolean).lastIndexOf(true)]=null;
      save();render();G.FX?.tick?.();
      if(film)board.querySelector('.current')?.focus({preventScroll:true});
    };
    render();
    const dispose=()=>{if(!dead){dead=true;apparatus.dispose()}};
    function check(){
      if(dead||action.disabled||apparatus.active())return false;
      if(!film||step===hand.length-1)return true;
      if(!validate(step,hand[step])){
        miss([step,hand[step]]);reject();return false;
      }
      step++;history.length=0;save();render();
      G.FX?.tick?.();
      board.querySelector('.current')?.focus({preventScroll:true});
      return false;
    }
    function reject(){
      const text=film?filmChecks[step]:G.RetryLines?.[c.themeId.slice(0,2)+'.'+c.n+'.'+L.id];
      const tip=typeof text==='function'?text(c,hand.slice()):text;
      showTip(tip||'이대로라면 현장의 흔적도 같은 모습일까요?',true);
      if(!still()){
        const target=film?board.querySelector('.current i'):map?board.querySelector('.yr-ink'):board;
        target?.animate?.([{opacity:1},{opacity:.5},{opacity:1}],{duration:340});
      }
      guide.scrollIntoView?.({block:'nearest'});
    }
    function win(){
      dispose();delete state.filmChecked;
      board.inert=true;undo.disabled=true;
      if(film)apparatus.render(hand,hand.length);
      showTip(film?'네 장면이 한 저녁으로 이어졌다.':map?'흩어진 자국이 한 사람의 길로 이어졌다.':'현장과 기록이 맞아떨어졌다.');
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

