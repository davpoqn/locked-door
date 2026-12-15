// Optional mystery unlocked by distinct completed books. No purchases, hints
// consumed or changes to the main game's unlocks, tutorial, lapel or score.
window.G=window.G||{};
G.FrontRow=(()=>{
  const art=G.FrontArt, books=()=>G.CATALOG.filter(t=>!t.tutorial&&!t.legacy);
  const cuts=n=>[Math.min(3,n),Math.min(n,n===11?6:Math.max(3,Math.floor(n/2))),n];
  const num=(x,cap,d=0)=>Number.isInteger(x)&&x>=0&&x<=cap?x:d;
  const titles=['책에 숨은 극장','두 사람의 인사','꽃을 건넨 쪽','엉터리 탐정'];
  const hints=[
    [],
    ['사진 속 두 소매의 흠을 비교해 보자.','등잔 하나를 가려 보자. 어느 쪽 그림자가 남을까?','옆으로 밀 때와 앞뒤로 밀 때, 모자 높이가 달라지는 쪽은?'],
    ['사진을 한 장씩 넘겨 손과 꽃의 움직임을 나눠 보자.','꽃과 손 사이에 실낱같은 빛이 샌다.','인형에 직접 끼운 물건은 그림자에 몇 번 나타날까?'],
    ['실에 감겼던 종이에도 붉은 잉크가 묻었다.','표의 찢긴 면과 가느다란 선이 함께 이어지는지 보자.','작업 사진에 있는 그림을 기억해 두자. 아버지는 언제 그렸을까?'],
  ];
  const esc=x=>G.UI.esc(String(x));
  const snd=name=>G.Sound?.play?.(name);
  function piano(){
    // Played through the game's effects bus. Muting, focus loss and volume all
    // follow the main audio engine. The highest partials decay first.
    const bus=G.Sound?.foleyBus?.();
    if(!bus)return;
    const {ctx,out}=bus,now=ctx.currentTime;
    for(const [ratio,level,duration] of [[1,.068,2],[2.002,.021,1],[3.009,.012,.62],[5.04,.005,.27]]){
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=293.665*ratio;
      g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(level,now+.012);
      g.gain.exponentialRampToValueAtTime(.00001,now+duration);
      o.connect(g);g.connect(out);o.onended=()=>{o.disconnect();g.disconnect()};
      o.start(now);o.stop(now+duration+.02);
    }
  }
  const code=t=>t.id.slice(0,2);
  const storedTime=t=>{
    const s=G.Save.data.themes?.[t.id];
    return Number(s?.solved?.at)||Math.max(0,...t.rooms.map(r=>Number(s?.cleared?.[r.n]?.at)||0))||Infinity;
  };
  // Retain IDs in other editions, never render their illustrations or count them
  // toward a new milestone. On import, order unknown dates by catalogue order.
  function collect(){
    const data=G.Save?.data;
    if(!data||!G.Themes?.solved||!art?.pieces)return;
    const all=books();
    let state=data.frontRow;
    if(!state||state.v!==1||!Array.isArray(state.order))state={v:1,order:[]};
    const before=JSON.stringify(state);
    const unique=new Set(state.order.filter(id=>typeof id==='string'&&/^\d\d-/.test(id)));
    for(const t of all.filter(t=>!unique.has(t.id)&&G.Themes.solved(t.id)).sort((a,b)=>storedTime(a)-storedTime(b)))unique.add(t.id);
    if(!unique.size)return;
    state.order=[...unique];
    const list=state.order.map(id=>all.find(t=>t.id===id)).filter(t=>t&&art.pieces[code(t)]);
    if(!list.length)return;
    const thresholds=cuts(all.length);
    state.reached=Math.max(num(state.reached,3),thresholds.filter(n=>n<=list.length).length);
    state.done=Math.min(num(state.done,3),state.reached);
    if(before!==JSON.stringify(state)||data.frontRow!==state){data.frontRow=state;G.Save.persist()}
    return {state,list,thresholds,total:all.length};
  }
  // Rail n has a different spread. With puppet at depth 18, the magnification
  // follows from similar triangles. Either lantern can project either actor.
  function project(cell){
    const row=Math.floor(cell/5),z=[30,42,54][row],x=(cell%5-2)*(z-18)*2/3;
    return [-x*18/(z-18),20*z/(z-18)];
  }
  const aligned=cells=>cells.map(project).sort((a,b)=>a[0]-b[0]).every(([x,h],i)=>x===(i?24:-24)&&h===(i?30:50));
  function flowers(path,slot){
    const dx=(slot-2)*5;
    return path===0?[[-11+dx,24,1.45],[31.7+dx,14.5,.9]]:
      path===1?[[-9+dx,24,1.45]]:[[33+dx,14.5,.9]];
  }
  const flowerMatch=(path,slot,beat)=>flowers(path,slot).length===1&&flowers(path,slot)[0][0]===33&&beat===2;
  const ticketMatch=(stub,flipped)=>stub===1&&!flipped;
  let live=null;
  function close(){live?.dismiss()}
  function attach(el,t,drop=false){
    if(!el)return;
    el.querySelector('.fr-leaf')?.remove();
    const progress=collect();
    if(!progress||t&&!progress.list.some(b=>b.id===t.id))return;
    const {state,list}=progress;
    const current=t||list[list.length-1],p=art.pieces[code(current)];
    const b=document.createElement('button');
    b.type='button';b.className='fr-leaf'+(drop?' fr-earned':'');
    const refresh=()=>{
      b.innerHTML=G.ICON(current.icon)+'<span><strong>'+esc(t?p[0]:'맨 앞줄')+'</strong> · '+
        (state.reached>state.done?(state.done+1)+'막 열기':state.done===3?'다시 보기':'책 장식 '+list.length+'개')+'</span><i aria-hidden="true">›</i>';
      b.setAttribute('aria-label','서재 외전 맨 앞줄 · '+b.textContent);
    };
    refresh();
    b.onclick=()=>open(current.id,b,refresh);
    if(t)el.prepend(b);
    else el.querySelector('header').after(b);
  }
  function open(id,opener,refresh){
    if(live)return;
    const snapshot=collect();
    if(!snapshot)return;
    const {state:s,list,thresholds,total}=snapshot;
    const drawings=()=>s.done<2?0:s.reached===3?18:Math.max(0,Math.floor((list.length-thresholds[1])*9/(total-thresholds[1]-1)))*2;
    let night=0;
    const cues=()=>G.Save.data.frontRow===s;
    const save=()=>{if(cues())G.Save.persist()};
    let item=Math.max(0,list.findIndex(t=>t.id===id)),raised=false;
    let page=s.done===3?3:s.done<s.reached?s.done+1:0;
    let panel=s.done===3?'final':page===3&&['joined','photo','recall','cord'].includes(s.panel)?s.panel:'play';
    let hint=0,text='',photo=-1;
    let lamps=[num(s.lamps?.[0],14,1),num(s.lamps?.[1],14,8)],select=0,shade=-1;
    let rail=num(s.rail,2),slot=num(s.slot,4,1),beat=num(s.beat,2);
    let stub=num(s.stub,2),turned=s.turned!==false,drawing=num(s.drawing,5),surprise=0;
    let drag=null,timer=null,slide=null,bow=false,lift=false;
    const dialog=document.createElement('dialog');
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const $=q=>dialog.querySelector(q);
    dialog.className='fr-theatre';dialog.setAttribute('aria-label','서재 외전 · 맨 앞줄');
    dialog.innerHTML=`<header><span>서재 외전</span><strong>맨 앞줄</strong><button type="button" data-fr="close" aria-label="서재 외전 닫기">×</button></header>
      <div class="fr-panes"><section class="fr-left"><nav aria-label="극장 장면"></nav>
        <div class="fr-frame"></div><div class="fr-cap"></div></section>
        <section class="fr-board"><div class="fr-controls"></div>
        <div class="fr-line" role="status"></div><div class="fr-foot"></div></section></div>`;
    function cancel(){
      clearTimeout(timer);timer=null;drag=null;slide=null;bow=false;lift=false;
    }
    function dismiss(){
      if(live?.dialog!==dialog)return;
      cancel();live=null;
      if(dialog.open&&dialog.close)dialog.close();
      dialog.remove();
      if(opener?.isConnected){refresh?.();opener.focus({preventScroll:true})}
    }
    live={dialog,dismiss};
    const token=t=>G.ICON(t.icon).replace('<svg ','<svg width="48" height="48" color="#e3ba76" ');
    const stamps=list.map(token);
    const button=(cmd,label,opt='')=>`<button type="button" data-fr="${cmd}" ${opt}>${label}</button>`;
    const pressed=b=>`aria-pressed="${!!b}"`;
    const row=(k,labels,n)=>'<div class="fr-options">'+labels.map((v,i)=>button(k+i,v,pressed(i===n))).join('')+'</div>';
    const prevNext=(label,prefix)=>'<div class="fr-options fr-step">'+button(prefix+'-','‹','aria-label="이전"')+'<b>'+label+'</b>'+button(prefix+'+','›','aria-label="다음"')+'</div>';
    const female=G.Avatar?.sex?.()==='f';
    const span=t=>'<p>'+t+'</p>';
    const script=(speaker,line)=>'<blockquote><b>'+speaker+'</b> “'+line+'”</blockquote>';
    const persist=()=>{
      if(page===3&&s.done<3)s.panel=panel;
      Object.assign(s,{lamps:lamps.slice(),rail,slot,beat,stub,turned,drawing});save();
    };
    function paint(){
      const frame=$('.fr-frame');
      let label,content;
      if(panel==='sketchbook'){
        content=art.souvenir(night);label='제본사의 그림 · '+(night+2)+'번째 밤';
      }else if(!page){
        const t=list[item],piece=art.pieces[code(t)];
        content=`<div class="fr-ad"><b>오늘 저녁 여덟 시</b><strong>큰 탐정과 작은 탐정</strong><small>출연 한 명</small>${art.stage({tokens:stamps,raised:true,label:'두 탐정이 모자를 벗는 공연 광고'})}</div>`;
        label=esc(t.title)+' · '+esc(piece[0]);
      }else if(page===1){
        const final=panel==='reward';
        const actors=lamps.map(project).filter((_,i)=>i!==shade||final);
        content=art.stage({actors,target:!final,raised:final||bow,guests:final?art.guests:'',tokens:stamps,
          label:final?'하나의 인형이 두 그림자로 인사한다':'연한 인화지의 두 그림자와 움직이는 짙은 그림자'});
        label=final?'두 사람의 인사 · 해결':'출연 한 명　·　사진 속 인사';
      }else if(page===2){
        const final=panel==='reward',film=photo>=0;
        const set=film||final?[[33,14.5,photo===4?.44:.9]]:flowers(rail,slot);
        const showFlower=film?photo>=4:final||lift||(!timer&&!bow);
        content=art.stage({raised:film?[0,.3,.8,1,1,1][photo]:final||bow,flowers:showFlower?set:[],tokens:stamps,
          guests:final?art.cord+art.guests:'',label:film?'연속사진 '+(photo+1)+'번째 장면':final?'종이꽃의 실이 앞줄까지 이어져 있다':'인사하는 두 탐정과 종이꽃'});
        label=film?['인사하기 전','인형이 몸을 기울인다','두 모자가 올라간다','손이 멈춘다','꽃이 피어난다','손과 꽃 사이에 남은 빛'][photo]:final?'꽃을 건넨 쪽 · 해결':'제본사의 연속사진';
      }else if(panel==='final'){
        content=surprise?art.stage({guests:art.guests,raised:true,tokens:stamps,flowers:[[33,14.5,.9]],extra:`<g transform="translate(290 160) scale(1.45)" color="#341917">${G.ICON(list[(surprise-1)%list.length].icon).replace('<svg ','<svg width="48" height="48" ')}</g>`}):art.finale();
        label=surprise?esc(art.pieces[code(list[(surprise-1)%list.length])][0])+' · 한 번 더':'첫 무대 · 맨 앞줄';
      }else if(panel==='photo'){
        content=art.work();label='두 번째 공연 전 · 수선하는 손';
      }else if(panel==='recall'){
        content=art.stage({tokens:stamps,flowers:[[33,14.5,.9]],guests:art.cord,raised:true});label='두 번째 밤의 관객표';
      }else if(panel==='cord'){
        content=art.stage({tokens:stamps,flowers:[[33,14.5,.9]],guests:art.cord,raised:true});label='열아홉 밤의 그림자극';
      }else{
        content=art.tickets(stub,turned,panel==='joined');label=panel==='joined'?'이어진 관객표':'수선띠와 찢어진 관객표';
      }
      frame.innerHTML=content;
      $('.fr-cap').innerHTML=label;
    }
    function navigate(dest){
      cancel();photo=-1;shade=-1;hint=0;text='';raised=false;surprise=0;
      page=dest;panel=page===3&&s.done<3&&['joined','photo','recall','cord'].includes(s.panel)?s.panel:'play';draw();
    }
    function complete(){
      if(s.done===page-1)s.done=page;
      panel=page===3?'final':'reward';text='';persist();snd(page===3?'page':'flip');
      if(page===3)piano();
    }
    function talk(msg){
      text=msg;$('.fr-line').textContent=text;
    }
    function lampHTML(){
      return `<div class="fr-options fr-switch">${button('lamp0','등잔 하나',pressed(!select))}${button('lamp1','등잔 둘',pressed(select))}${button('shade',shade===select?'가림막 열기':'불 가리기',pressed(shade===select))}</div>
        <div class="fr-rail" role="group" aria-label="등잔 받침">${Array.from({length:15},(_,i)=>{
          const n=lamps.indexOf(i);
          const lamp=n>=0?`<span class="fr-lamp ${lamps[select]===i?'active':''} ${shade===n?'dim':''}">${G.ICON('lamp')}<i>${n===0?'Ⅰ':'Ⅱ'}</i></span>`:'<span class="fr-hole"></span>';
          return button('cell'+i,lamp,`aria-label="${Math.floor(i/5)+1}줄 ${i%5+1}칸${n>=0?' · 등잔 '+(n+1):'으로 이동'}"`);
        }).join('')}</div>`;
    }
    function draw(){
      if(!cues())return dismiss();
      dialog.dataset.scene=photo>=0?'film':panel==='play'?String(page):panel;
      const focus=document.activeElement?.dataset?.fr;
      const upcoming=Math.min(s.reached,s.done+1);
      const pageList=['장식 '+list.length+'개','1막','2막','3막'].slice(0,upcoming+1);
      $('nav').innerHTML=pageList.map((label,i)=>button('part'+i,label,pressed(page===i))).join('');
      paint();
      let main='',action='',primary='',guide='';
      const reward=panel==='reward';
      const title=page?titles[page]:titles[0];
      if(panel==='sketchbook'){
        main=prevNext('그림 '+(night+1)+' / '+drawings(),'night')+script('아버지',art.guesses[night][0]);
        guide='표 뒷면에 연필로 그린 엉뚱한 짐작들.';
        action='part0';primary='책 장식으로';
      }else if(!page){
        const book=list[item],p=art.pieces[code(book)];
        const next=s.reached<3?thresholds[s.reached]:null;
        main=(list.length>1?prevNext(esc(book.title)+'　'+(item+1)+' / '+list.length,'item'):'')+
          button('turn',art.item(code(book),raised),'class="fr-piece" aria-label="종이 장식 움직이기" '+pressed(raised));
        guide=raised?p[1]:'종이 장식을 살짝 눌러 보자.';
        action=upcoming?'part'+upcoming:'close';
        primary=upcoming?upcoming+'막 펼치기':'기록으로';
        if(next)main+='<small>극장에 장식을 '+next+'개 모으면 '+(s.reached+1)+'막이 열립니다.</small>';
      }else if(reward){
        main=page===1?span('제본사가 딸을 위해 꾸민 책장 극장. 종이 인형 하나가 두 탐정의 인사를 해냈다.')+
          script('아이','한 번 더! 이번엔 내가 인사할래.'):
          span('꽃판에 묶인 실이 맨 앞줄 의자로 이어졌다. 아이가 살짝 당겼다.')+script('아버지','모자에 꽃씨가 들었군!')+script('아이','틀렸어. 내일은 아빠가 거기 앉아.');
        guide=page===1?'제본사의 작업복에도 공연 광고와 같은 음표가 있었다.':'실 한가운데를 낡은 종이띠로 고쳐 묶었다.';
        action=upcoming>page?'part'+(page+1):'close';
        primary=upcoming>page?'다음 막':'기록으로';
      }else if(page===1){
        main=span('옅은 사진 위에 두 그림자를 맞춰 보자.')+lampHTML();
        guide='등잔을 끌거나 고른 뒤, 빈 홈을 누르세요.';
        action='salute';primary='인사시키기';
      }else if(page===2){
        if(photo>=0){
          main=prevNext('연속사진　'+(photo+1)+' / 6','film')+span(photo<4?'사진을 넘기며 손과 모자를 살펴보자.':female?'손이 멎었는데, 꽃은 아직 움직여.':'잠깐. 저 꽃은 언제 손에 쥔 거지?');
          guide='앞뒤로 밀어 사진의 순서를 살펴보세요.';action='filmOff';primary='무대로';
        }else{
          main=button('film','연속사진 살펴보기　›','class="fr-film"')+
            '<small>꽃판<span>을 꽂을 자리</span></small>'+row('rail',['인형 손','가까운 등','먼 등'],rail)+
            '<small><span>꽃줄의 </span>위치</small>'+row('slot',['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'],slot)+
            '<small><span>실을 당기는 </span>때</small>'+row('beat',['인사 전','인사 중','인사 뒤'],beat);
          guide='사진 속 인사와 꽃을 함께 재현해 보자.';action='rehearse';primary='막 올리기';
        }
      }else if(panel==='joined'){
        main=span('종이를 뒤집으니 음표 아래로 글이 이어진다.')+script('제본사','두 번째 공연 전. 꽃줄을 안으로 옮겼다. 아이 손에 자꾸 쓸린다.');
        action='photo';primary='작업 사진 비추기';
      }else if(panel==='photo'){
        main=span('오른 소매에 흰 실 세 땀. 아버지가 꽃줄을 고치고 있다.');
        guide='손 옆에 놓인 그림을 기억해 두자.';action='recall';primary='그날의 그림 찾기';
      }else if(panel==='recall'){
        main=span('아버지가 공연 전에 이미 그려 두었던 오답은?')+
          '<div class="fr-sketches">'+Array.from({length:6},(_,i)=>button('drawing'+i,art.sketch(i),pressed(i===drawing)+' aria-label="'+['모자','달걀','달','나무','음표','등불'][i]+'"')).join('')+'</div>'+
          button('photo','작업 사진 다시 보기','class="fr-film"');
        action='prove';primary='나란히 놓기';
      }else if(panel==='cord'){
        main=span('공연 전에 이미 오답을 그려 뒀다. 두 번째 밤부터 열여덟 번, 아버지는 알고도 틀렸다.')+
          script('아이','아빠, 아직도 몰라?')+script('아버지','내일 한 번만 더 보면, 그땐 꼭 알겠는데.');
        action='finish';primary='실 당기기';
      }else if(panel==='final'){
        main=span('첫 연주회 날, 우체국 서랍에서 되찾은 악보를 펼쳤다.')+
          script('아버지','떨리면 맨 앞줄을 보렴. 아빠가 앉아 있을게.')+
          span('흰 실 세 땀. 아버지가 또 엉뚱한 그림을 들었다. 첫 음이 울리기 전 소녀는 웃었다.');
        guide='맨 앞줄 · 완결';action='again';primary='한 번 더';
      }else{
        main=span('꽃줄을 감싼 수선띠다. 어느 표에서 떼어 냈을까?')+
          row('stub',['표 Ⅰ','표 Ⅱ','표 Ⅲ'],stub)+button('rotate','표 돌리기　↻','class="fr-film"');
        guide='찢긴 가장자리와 잉크를 맞춰 보자.';action='join';primary='이어 붙이기';
      }
      $('.fr-controls').innerHTML='<h2>'+title+'</h2>'+main;
      talk(text||guide);
      const help=page>0&&((panel==='play'&&photo<0)||panel==='recall');
      $('.fr-foot').innerHTML=(help?button('help','힌트'):'')+
        (!page&&panel==='play'&&drawings()?button('sketchbook','그림 봉투'):'')+
        (reward||panel==='final'?button('replay','다시 풀기'):'')+
        button(action,primary,'class="fr-main"');
      if(focus)($('[data-fr="'+focus+'"]')||$('.fr-main'))?.focus({preventScroll:true});
    }
    function move(cell){
      const here=lamps.indexOf(cell);
      if(here>=0)select=here;
      else lamps[select]=cell;
      shade=-1;text='';persist();snd('tap');
    }
    function animate(result){
      const wait=reduced?50:530;
      bow=true;lift=page===2&&beat<2;paint();snd('tap');
      timer=setTimeout(()=>{
        if(live?.dialog!==dialog)return;
        if(page===2){lift=true;if(beat===2)snd('flip');paint()}
        timer=setTimeout(()=>{
          if(live?.dialog!==dialog)return;
          timer=null;bow=lift=false;result();draw();
        },wait);
      },wait);
    }
    function act(cmd){
      if(!cues()||cmd==='close')return dismiss();
      if(cmd.startsWith('part')){
        const dest=+cmd.slice(4);
        if(dest<=Math.min(s.reached,s.done+1))navigate(dest);
        return;
      }
      if(timer)return;
      if(cmd==='help'){talk(hints[page][panel==='recall'?2:Math.min(hint++,page===3?1:2)]);return}
      text='';
      const n=Number(cmd.slice(-1));
      if(cmd==='replay'){
        if(page===1){lamps=[1,8];select=0}
        if(page===2){rail=beat=0;slot=1}
        if(page===3){stub=drawing=0;turned=true}
        persist();navigate(page);return;
      }
      if(cmd==='sketchbook'&&drawings()>0){night=0;panel='sketchbook';snd('page')}
      else if(cmd.startsWith('night')&&drawings()>0){night=(night+(cmd.endsWith('+')?1:-1)+drawings())%drawings();snd('flip')}
      else if(cmd==='turn'){
        raised=!raised;snd('rustle');
        const piece=art.pieces[code(list[item])],g=$('.fr-piece [data-moving]');
        if(!g)return draw();
        g.setAttribute('transform',piece[raised?5:4]);
        $('.fr-piece').setAttribute('aria-pressed',String(raised));
        talk(raised?piece[1]:'종이 장식을 살짝 눌러 보자.');return;
      }
      else if(cmd.startsWith('item')){item=(item+(cmd.endsWith('+')?1:-1)+list.length)%list.length;raised=false;snd('flip')}
      else if(cmd.startsWith('lamp')){select=n;shade=-1}
      else if(cmd.startsWith('cell'))move(+cmd.slice(4));
      else if(cmd==='shade'){shade=shade===select?-1:select;snd('click')}
      else if(cmd==='salute'){
        if(shade>=0){talk('한 사람만 인사한다. 가림막을 다시 살펴보자.');return}
        return animate(()=>{
          if(aligned(lamps))complete();
          else{
            const [a,b]=lamps.map(project);
            text=a[0]===b[0]?'모자를 두 겹 쓴 것처럼 겹쳤다.':a[1]===b[1]?'모자 둘이 나란히 같은 높이에서 들렸다.':'인사는 한 번. 사진을 겹치니 소매의 흠이 어긋난다.';
          }
        });
      }else if(cmd==='film'){photo=0;snd('flip')}
      else if(cmd==='filmOff')photo=-1;
      else if(cmd.startsWith('film')){photo=(photo+(cmd.endsWith('+')?1:5))%6;snd('tick')}
      else if(cmd.startsWith('rail'))rail=n;
      else if(cmd.startsWith('slot'))slot=n;
      else if(cmd.startsWith('beat'))beat=n;
      else if(cmd==='rehearse'){
        return animate(()=>{
          if(flowerMatch(rail,slot,beat))complete();
          else text=rail===0?'어라, 꽃까지 둘이 됐다.':beat===0?'모자를 벗기도 전에 꽃이 피었다.':beat===1?'꽃이 모자와 함께 움직인다.':'사진을 대니 꽃과 손 사이에 빛이 다르게 샌다.';
        });
      }else if(cmd.startsWith('stub'))stub=n;
      else if(cmd==='rotate')turned=!turned;
      else if(cmd==='join'){
        if(ticketMatch(stub,turned)){panel='joined';snd('rustle')}
        else text=turned?'잉크가 바깥을 향했다. 종이는 벌어진다.':'톱니 틈으로 빛이 샌다. 두 선이 엇갈렸다.';
      }else if(cmd==='photo'||cmd==='recall'){panel=cmd;snd('page')}
      else if(cmd.startsWith('drawing'))drawing=n;
      else if(cmd==='prove'){
        if(drawing===1){panel='cord';snd('flip')}
        else text='표 뒤의 그림과 작업대의 그림이 다르다.';
      }else if(cmd==='finish')complete();
      else if(cmd==='again'){surprise=surprise%list.length+1;snd('rustle')}
      persist();draw();
    }
    dialog.onclick=e=>{
      const b=e.target.closest('[data-fr]');
      if(b)act(b.dataset.fr);
    };
    dialog.onpointerdown=e=>{
      if(timer||!e.isPrimary)return;
      const b=e.target.closest('[data-fr^="cell"]');
      if(b){
        const cell=+b.dataset.fr.slice(4),index=lamps.indexOf(cell);
        if(index<0)return;
        drag={from:cell,index,pointer:e.pointerId};
        b.setPointerCapture(e.pointerId);
      }else if(e.target.closest('.fr-frame')&&photo>=0)slide=e.clientX;
    };
    dialog.onpointermove=e=>{
      if(!drag||drag.pointer!==e.pointerId)return;
      const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-fr^="cell"]');
      if(!cell)return;
      const i=+cell.dataset.fr.slice(4);
      if(i===lamps[1-drag.index])return;
      const sample=lamps.slice();sample[drag.index]=i;
      const saved=lamps;lamps=sample;paint();lamps=saved;
      $('.fr-drop')?.classList.remove('fr-drop');cell.classList.add('fr-drop');
    };
    dialog.onpointerup=e=>{
      if(drag&&drag.pointer===e.pointerId){
        const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-fr^="cell"]');
        // Mobile Safari/Chromium may suppress the synthetic click after pointer
        // capture on a nested SVG. A stationary release still picks this lamp.
        if(cell){
          select=drag.index;move(+cell.dataset.fr.slice(4));drag=null;draw();
        }else{drag=null;$('.fr-drop')?.classList.remove('fr-drop');paint()}
      }
      if(slide!=null&&Math.abs(e.clientX-slide)>32)act(e.clientX<slide?'film+':'film-');
      slide=null;
    };
    dialog.onpointercancel=()=>{slide=null;drag=null;$('.fr-drop')?.classList.remove('fr-drop');paint()};
    dialog.onkeydown=e=>{
      e.stopPropagation();
      if(e.key==='Escape'){e.preventDefault();dismiss()}
      else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        const d=e.key==='ArrowRight'?'+':'-';
        if(photo>=0)act('film'+d);
        else if(!page)act((panel==='sketchbook'?'night':'item')+d);
      }
    };
    dialog.oncancel=e=>{e.preventDefault();dismiss()};
    dialog.onclose=dismiss;
    document.body.appendChild(dialog);
    draw();
    if(dialog.showModal)dialog.showModal();
    else{dialog.setAttribute('open','');$('.fr-main').focus({preventScroll:true})}
  }
  return {collect,attach,open,close,cuts,project,aligned,flowerMatch,ticketMatch};
})();
