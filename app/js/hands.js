// The field journal is a record. Selecting evidence is an optional, separate task.
window.G=window.G||{};
G.Hands=(()=>{
  // A short question, independent of the discovered entries and of L.answer.
  // Keep the full testimony, rules, notes and illustrations in their original nodes.
  const questions={
    '02.1.gryce1':'총을 쏜 자리에서 무슨 일이 있었나?',
    '02.2.night':'문단속 전후에 일곱 사건이 어떤 순서로 일어났나?',
    '02.3.third':'열쇠와 꼬인 띠는 어떻게 화격자에 들어갔나?',
    '02.4.chrono':'명함과 혼인 증명서는 누구의 이야기인가?',
    '02.4.glue':'띠 A부터 D까지 어느 장의 몇째 자리인가?',
    '02.5.telegram':'고백서와 가루는 어떻게 한나에게 전해졌나?',
    '02.6.paper':'고백서의 묶음과 괘선은 각각 몇 번째인가?',
    '02.7.final':'보고서에 적힌 여섯 가지 일은 실제로 누가 했나?',
    '04.0.note':'진열실에서 마주 본 여인의 얼굴은 어땠나?',
    '04.1.concl':'편지의 주인과 그날 밤 행적은 무엇인가?',
    '04.2.where':'그는 어느 소설을 흉내 내 어디서 엿보았나?',
    '04.3.up':'옷장 위 소리와 천장판의 틈을 어떻게 설명할 수 있나?',
    '04.4.peep':'그는 어디서 무엇을 보고 알아냈나?',
    '04.5.trail':'두 방을 엿본 흔적은 어디까지 이어지나?',
    '04.6.plan':'어디를 지키고 침실을 어디로 옮겨야 안전할까?',
    '04.7.pier':'벤치에 남은 흔적으로 그날의 일을 복원할 수 있나?',
    '04.8.owner':'단추와 시체는 각각 어디서 왔나?',
    '04.9.means':'로쿠로는 이름과 필적을 어떻게 알았나?',
    '04.10.iken':'천장과 창에서 본 일을 종합하면 무슨 일이 있었나?',
    '04.11.days':'단추가 옮겨지기까지 최소 며칠이 걸렸나?',
    '04.11.map':'각 증거와 같은 수법이 쓰인 작품은 무엇인가?',
    '04.11.planted':'누가 언제 단추를 천장 위에 놓았나?',
    '04.12.accuse':'주소와 목격담이 가리키는 사람은 누구인가?',
    '04.12.excl':'방문 기록과 무관한 두 곳은 어디인가?',
    '04.12.henso':'부인의 특징은 저마다 무엇을 가렸나?',
    '04.13.last':'직접 확인한 사실과 보고서의 설명은 어떻게 다른가?',
    '08.0.note0':'화살표와 쪽지를 따라가면 무엇을 알 수 있나?',
    '08.1.sabo':'어느 판을 어떻게 젖혀야 할까?',
    '08.2.walk':'빠지는 판은 어떤 간격과 순서로 놓였나?',
    '08.3.knot3':'옹이구멍과 베개 곁 물건은 어떻게 놓였나?',
    '08.4.pack':'옷가지 네 벌을 어떤 순서로 쌓았나?',
    '08.5.gaku':'나흘 동안 옹이구멍 아래에서 무엇이 달라졌나?',
    '08.6.night6':'그 밤에 빠뜨린 일이 또 있을까?',
    '08.7.gossip':'엔도의 방에서 실제로 확인된 사실은 무엇인가?',
    '08.8.akechi8':'자명종과 병은 그날 밤의 무엇을 말해 주나?',
    '08.9.last':'아케치의 의심은 어디서 시작됐나?',
    '11.1.genkan1':'정오부터 네 시까지 누가 어디로 들어올 수 있었나?',
    '11.2.okuzashiki':'병풍과 방석에 흔적이 남을 때 무슨 일이 있었나?',
    '11.3.niwa':'발자국과 화분의 변화로 본 정원의 출입은?',
    '11.4.drawer':'어떤 세 글자를 맞추면 고리가 풀릴까?',
    '11.4.saito4':'사이토는 은닉처를 어떻게 알았고 무엇을 두려워했나?',
    '11.5.ishigaki5':'검안과 수색에서 확인된 단서는 무엇인가?',
    '11.6.shokai':'꾸러미에 처음 들어 있던 돈은 얼마였나?',
    '11.7.sosaku7':'수색 결과와 하숙집의 증언은 어떻게 맞물리나?',
    '11.8.memo8':'두 사람의 반응 시간은 어떻게 달랐나?',
    '11.9.chosho9':'후키야가 병풍을 직접 볼 수 있던 때는 언제인가?',
    '11.9.wana':'병풍이 들어온 때와 진술의 모순을 어떻게 확인할까?',
    '16.1.when':'격자가 닫힌 시각과 그때 안방 불빛은?',
    '16.2.row':'창가에서 왼쪽부터 어떤 순서인가?',
    '16.3.shoji':'격자를 닫은 뒤 누가 이 문을 지났나?',
    '16.4.report':'스위치의 지문과 평소 쓰던 사람은 일치하나?',
    '16.5.uraguchi':'뒷문과 발자국으로 어디까지 알 수 있나?',
    '16.6.routes':'여덟 시 무렵 어느 길로 빠져나갈 수 있었나?',
    '16.7.nikai':'이층 창과 지붕에서 보고 들은 것은?',
    '16.8.doors':'서쪽부터 세어 두 가게의 뒷문은 몇째인가?',
    '16.8.roji':'들어온 곳부터 떠난 곳까지 어떤 길을 거쳤나?',
    '16.9.accuse':'옷감과 지문을 함께 보면 어떤 설명이 가능한가?',
    '16.9.memory':'그 밤 고바야시가 입은 옷은 어떤 모습이었나?',
    '16.9.verdict':'처음의 고발에서 무엇을 고쳐야 하나?',
    '16.10.talk':'이유 없이 대답이 늦어진 말은 몇 번인가?',
    '16.10.final':'격자가 닫힌 그 밤 무슨 일이 있었나?'
  };
  const inWave=c=>/^(02|04|08|11|16)-/.test(c?.themeId||'');
  function prepareQuestion(modal,c,prop){
    if(!inWave(c)||!prop?.lock||modal.classList.contains('wave-lab'))return;
    const title=questions[c.themeId.slice(0,2)+'.'+c.n+'.'+prop.lock.id];
    if(!title)return;
    const paper=modal.querySelector('.wb-file,.dial-paper');
    if(!paper)return;
    const work=paper.closest('.wb-open'),tray=work?.querySelector('.wb-tray');
    const full=paper.querySelector('.wb-content')||paper;
    const text=full.querySelector(':scope>p');
    if(!text)return;
    modal.classList.add('reading-desk');
    // The old short-prompt exception hides its fold when there are no pins.
    // These pages always use a question, including an empty notebook.
    paper.classList.remove('brief-question');
    const fold=paper.querySelector('.wb-fold,.dial-question')||document.createElement('button');
    const dial=!work;
    if(!fold.parentNode){fold.className='dial-question';fold.type='button';paper.prepend(fold)}
    const heading=document.createElement('span');
    heading.className='wb-summary';heading.textContent=title;
    text.id='case-question-full';text.classList.add('question-full');
    fold.setAttribute('aria-controls',text.id);
    const expand=open=>{
      paper.classList.toggle(dial?'read-full':'open',open);
      fold.setAttribute('aria-expanded',String(open));
      fold.setAttribute('aria-label',open?'원문 접기':'원문 펼치기 · '+title);
      fold.replaceChildren(open?'원문 접기':heading);
      paper.scrollTop=0;
      if(full!==paper)full.scrollTop=0;
    };
    fold.onclick=()=>expand(fold.getAttribute('aria-expanded')!=='true');
    expand(false);
    G.Typeset?.apply(heading);
    G.Typeset?.apply(text);
    if(!tray)return;
    // Keep the original controls, listeners and live error messages in the
    // same workbench. Paired models own the controls in their tray.
    if(!work.classList.contains('side-guide')&&!work.classList.contains('paired-desk')&&
        !work.classList.contains('wb-comparison')&&work.dataset.tool!=='rebuild'){
      const top=tray.querySelector(':scope>.fw-top'),tip=tray.querySelector(':scope>.fw-tip');
      if(top&&tip){
        const side=document.createElement('div');side.className='wb-instructions';
        side.append(top,tip);tray.before(side);work.classList.add('side-guide');
      }
    }
    const tip=work.querySelector('.fw-tip');
    if(tip)G.Typeset?.apply(tip);
    // A sketch and its legend need a single reading surface. Separate
    // scrollers on a short phone left just a sliver of the street visible.
    const legend=work.querySelector(':scope>.wb-instructions');
    if(legend&&work.classList.contains('wb-illustrated')&&work.dataset.tool==='timeline'){
      const spread=document.createElement('div');spread.className='case-spread';
      paper.before(spread);spread.append(paper,legend);
    }
    // On low screens leave the model and controls together. Put its original
    // instructions under the question, retaining the live node (skill level,
    // wrong-answer feedback, ARIA) and restoring its place on rotation.
    const guide=work.querySelector('.r187-instruction,.i186-help');
    const model=work.querySelector('.r187,.i186');
    if(guide&&model&&!work.classList.contains('wb-comparison')&&window.matchMedia){
      G.Typeset?.apply(guide);
      const landscape=matchMedia('(orientation:landscape) and (min-width:510px)');
      const arrange=()=>{
        if(!guide.isConnected)return;
        if(landscape.matches){
          if(fold.nextElementSibling!==guide)fold.after(guide);
        }else if(!model.contains(guide))model.prepend(guide);
      };
      const trial=work.layoutTrial;
      if(trial)work.layoutTrial=()=>{trial();arrange()};
      arrange();
      if(landscape.addEventListener){
        landscape.addEventListener('change',arrange);
        active.stopGuide=()=>landscape.removeEventListener('change',arrange);
      }else{
        landscape.addListener(arrange);
        active.stopGuide=()=>landscape.removeListener(arrange);
      }
    }
  }
  function bindLocation(){
    const title=document.getElementById('play-title'),place=document.getElementById('place-name');
    if(!title||!place)return;
    const refresh=()=>{
      const c=G.Play?.cur,enabled=inWave(c)&&c.metric;
      title.parentElement.classList.toggle('case-place',!!enabled);
      place.classList.toggle('case-place',!!enabled);
      let badge=title.parentElement.querySelector('.case-name');
      if(!enabled){badge?.remove();return}
      if(!badge){badge=document.createElement('strong');badge.className='case-name';title.before(badge)}
      badge.textContent=c.stage.place||c.stage.title||title.textContent;G.Typeset?.apply(badge);
      G.Typeset?.apply(place);
    };
    const observer=new MutationObserver(refresh);
    observer.observe(title,{childList:true});
    observer.observe(place,{childList:true});
    refresh();
  }
  if(typeof document!=='undefined'&&typeof MutationObserver==='function'){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindLocation,{once:true});
    else bindLocation();
  }
  function notes(){
    const c=G.Play.cur;
    if(!c)return;
    if(G.Post.isCase(c))return G.Post.notes(c);
    if(!c.metric)return G.Memo.show();
    return G.Inquiry.open(c);
  }

  // A separate sheet keeps the active object, item actions, camera, and
  // listeners on the live puzzle. Never derive records from the lock's needs.
  let active=null, sheet=null;
  const recent=new WeakMap();
  function attach(focus,desk){
    const c=G.Play?.cur;
    if(!c?.metric||G.Post?.isCase(c)||c.themeId===G.Tutorial?.id)return;
    const prop=c.stage.props?.find(p=>p===focus || (desk&&p._id===focus._id&&p.lock===focus.lock));
    const pen=document.getElementById('modal-pen');
    if(!prop||!pen)return;
    if(desk)recent.set(c,{prop,classic:desk.classic,phase:c.st.phase});
    const button=document.createElement('button');
    button.type='button';button.className='hand-open';button.textContent='수첩';
    button.setAttribute('aria-label','추리 수첩 열기');button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>unfold();
    pen.before(button);
    active={c,prop,desk,button};
    document.getElementById('modal').classList.add('has-hand');
    // G.UI attaches the notebook before the device is mounted in after().
    if(desk&&inWave(c))Promise.resolve().then(()=>{
      if(active?.button===button&&c===G.Play.cur&&button.isConnected)prepareQuestion(document.getElementById('modal'),c,prop);
    });
  }
  function fold(resume=true){
    if(!sheet)return false;
    const {root,scrolls}=sheet;
    if(active&&resume&&inWave(active.c)){
      const tab=root.querySelector('[data-sheet]:not([hidden])');
      active.reading={tab:tab?.dataset.sheet,y:tab?.scrollTop||0,
        gallery:tab?.querySelector('.ev-gallery')?.scrollTop||0,
        opened:Array.from(tab?.querySelectorAll('details')||[]).map(el=>el.open)};
    }
    sheet=null;
    root.querySelector('.ev-detail[open]')?.close?.();
    root.close?.();root.remove();
    if(!resume||!active||active.c!==G.Play.cur)return true;
    for(const [el,x,y] of scrolls)if(el.isConnected){el.scrollLeft=x;el.scrollTop=y}
    active.button.focus({preventScroll:true});
    return true;
  }
  function detach(){
    fold(false);
    active?.stopGuide?.();
    if(active)document.getElementById('modal')?.classList.remove('reading-desk');
    active?.button.remove();
    active=null;
  }
  function toggleBag(){
    if(!active)return false;
    if(!fold())unfold('items');
    return true;
  }
  function priorDesk(c,prop){
    const last=recent.get(c),p=last?.prop;
    if(!p||p===prop||last.phase!==c.st.phase||!c.stage.props.includes(p))return;
    if((p.if&&!G.Play.cond(p.if))||!G.Play.lockReady(p)||!G.Space.canInspect(p))return;
    return last;
  }
  function returnAction(c,prop){
    const last=priorDesk(c,prop);
    if(!last)return;
    const p=last.prop;
    return {label:'이전 장치로 · '+G.UI.esc(G.Space.nameOf(p)),onClick:()=>{
      if(c!==G.Play.cur||priorDesk(c,prop)!==last)return;
      G.Locks.open({id:p._id,_id:p._id,model:p.model,name:G.Space.nameOf(p),lock:p.lock},last.classic);
    }};
  }
  function unfold(initial){
    if(!active||sheet||active.c!==G.Play.cur)return;
    const {c,prop,desk}=active,esc=G.UI.esc,st=c.st;
    const rows=G.Inquiry.entries(c);
    const cards=G.Inquiry.cards(c,rows);
    const root=document.createElement('dialog');
    root.className='hand-sheet';
    if(inWave(c))root.classList.add('case-pages');
    root.setAttribute('aria-label','추리 수첩');
    const scrolls=Array.from(document.querySelectorAll('#modal-body,.wb-tray,.wb-file,.fw-field,.modal-actions,.wb-instructions,.wb-content,.dial-paper,.dial-entry,.case-spread'))
      .map(el=>[el,el.scrollLeft,el.scrollTop]);
    sheet={root,scrolls};
    const tabs=[['notes','사진 보드']];
    if(cards.length)tabs.push(['cards','단서 카드']);
    if(st.inv.length)tabs.push(['items','가방']);
    const back=!desk&&returnAction(c,prop);
    root.innerHTML='<header><button type="button" data-return>'+(desk?'‹ 문제로':'‹ 돌아가기')+'</button><strong tabindex="-1" autofocus>'+esc(G.Space.nameOf(prop))+'</strong></header>'+
      (tabs.length>1?'<nav>'+tabs.map(([id,title])=>'<button type="button" data-tab="'+id+'">'+title+'</button>').join('')+'</nav>':'')+
      '<section data-sheet="notes"><div class="inq-heading" hidden></div>'+
      (rows.length?'<div class="inq-leaves"></div><div class="inq-pages" hidden><button type="button">‹ 이전</button><output aria-live="polite"></output><button type="button">다음 ›</button></div>':'<p>직접 살펴본 기록이 이곳에 남아요.</p>')+'</section>'+
      '<section data-sheet="cards" class="journal-cards" hidden>'+cards+'</section>'+
      '<section data-sheet="items" hidden><p role="status"></p>'+st.inv.map((id,i)=>{
        const it=G.Play.item(id);
        return '<details><summary>'+esc(it.name)+'</summary><div>'+(it.look||it.desc||'')+'</div>'+
          (desk?'':'<button type="button" data-try="'+i+'">여기에 대 보기</button>')+'</details>';
      }).join('')+'</section>'+
      (back?'<button type="button" data-resume>'+back.label+'</button>':'');
    if(rows.length)G.Inquiry.board(root,rows);
    G.Inquiry.bindCards(root);
    function showTab(id){
      for(const btn of root.querySelectorAll('[data-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.tab===id));
      for(const el of root.querySelectorAll('[data-sheet]'))el.hidden=el.dataset.sheet!==id;
    }
    for(const b of root.querySelectorAll('[data-tab]'))b.onclick=()=>showTab(b.dataset.tab);
    const prior=active.reading;
    const target=initial||prior?.tab;
    showTab(tabs.some(([id])=>id===target)?target:'notes');
    const inventory=st.inv.slice();
    for(const b of root.querySelectorAll('[data-try]'))b.onclick=()=>{
      if(c!==G.Play.cur||sheet?.root!==root||desk)return;
      if(!G.Play.tryItem(prop,inventory[b.dataset.try])){
        const msg=root.querySelector('[role=status]');
        msg.textContent='이렇게는 달라지는 게 없다.';
        msg.scrollIntoView({block:'nearest'});
      }
    };
    if(back)root.querySelector('[data-resume]').onclick=()=>{
      if(c!==G.Play.cur||sheet?.root!==root)return;
      G.UI.hide();
      back.onClick();
    };
    root.querySelector('[data-return]').onclick=()=>fold();
    root.oncancel=e=>{e.preventDefault();fold()};
    root.onkeydown=e=>{
      e.stopPropagation();
      if(e.key==='Escape'||e.code==='KeyI'){e.preventDefault();fold()}
    };
    root.onclick=e=>{
      if(e.target!==root)return;
      const b=root.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)fold();
    };
    document.body.append(root);G.UI.glue(root);
    if(root.showModal)root.showModal();else root.setAttribute('open','');
    if(prior&&prior.tab===target){
      const tab=root.querySelector('[data-sheet]:not([hidden])');
      if(tab){
        tab.querySelectorAll('details').forEach((el,i)=>{if(prior.opened[i])el.open=true});
        tab.scrollTop=prior.y;
        const gallery=tab.querySelector('.ev-gallery');
        if(gallery)gallery.scrollTop=prior.gallery;
      }
    }
  }
  return {notes,attach,detach,fold,toggleBag,returnAction,get attached(){return !!active}};
})();
