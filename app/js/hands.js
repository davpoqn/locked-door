// The field journal is a record. Selecting evidence is an optional, separate task.
window.G=window.G||{};
G.Hands=(()=>{
  function notes(){
    const c=G.Play.cur;
    if(!c)return;
    if(G.Post.isCase(c))return G.Post.notes(c);
    if(!c.metric)return G.Memo.show();
    const esc=G.UI.esc, entries=G.Inquiry.entries(c);
    if(entries.length>1)return G.Inquiry.open(c);
    const [id,r]=entries[0]||[];
    const img=id&&G.Space.evidencePhoto?.(id);
    G.UI.modal({title:'추리 수첩',cls:'recall',
      html:r?'<div class="recall-file">'+(img?'<img alt="" src="'+img+'">':'')+'<article><h4>'+esc(r.name)+'</h4><p>'+esc(r.text||'')+'</p></article></div>':'<p>살펴본 물건이 이곳에 기록됩니다.</p>',
      actions:[returnAction(c)||{label:'계속 조사',primary:true}]});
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
    const markPins=()=>{
      const count=document.querySelector('#modal-body [data-desk-pins] details')?.querySelectorAll('p').length||0;
      if(count)button.dataset.pinned=count;
      else delete button.dataset.pinned;
      button.setAttribute('aria-label',count?'추리 수첩 열기 · 고정한 기록 '+count+'개':'추리 수첩 열기');
    };
    button.onclick=()=>unfold();
    pen.before(button);
    active={c,prop,desk,button,markPins};
    if(desk)markPins();
    document.getElementById('modal').classList.add('has-hand');
  }
  function fold(resume=true){
    if(!sheet)return false;
    const {root,changed,scrolls}=sheet;
    sheet=null;
    root.querySelector('.ev-detail[open]')?.close?.();
    root.close?.();root.remove();
    if(!resume||!active||active.c!==G.Play.cur)return true;
    if(changed){
      const pins=document.querySelector('#modal-body [data-desk-pins]');
      if(pins){
        const wasOpen=pins.querySelector('details')?.open;
        pins.innerHTML=G.Inquiry.pinned(active.c);
        if(wasOpen&&pins.firstElementChild)pins.firstElementChild.open=true;
        G.UI.glue(pins);
        active.markPins();
      }
    }
    for(const [el,x,y] of scrolls)if(el.isConnected){el.scrollLeft=x;el.scrollTop=y}
    active.button.focus({preventScroll:true});
    return true;
  }
  function detach(){
    fold(false);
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
    const rows=G.Inquiry.entries(c).filter(([id])=>st.seen?.[id]||st.astra?.[id]?.seen);
    const records=new Set(rows.map(([id])=>id));
    const selected=new Set((st.pinned||[]).filter(id=>records.has(id)));
    const cards=G.Cards.list(c.themeId).filter(card=>card.n===c.n).slice().reverse();
    const root=document.createElement('dialog');
    root.className='hand-sheet';
    root.setAttribute('aria-label','추리 수첩');
    const scrolls=Array.from(document.querySelectorAll('#modal-body,.wb-tray,.wb-file,.fw-field,.modal-actions,.wb-instructions,.wb-content,.dial-paper,.dial-entry'))
      .map(el=>[el,el.scrollLeft,el.scrollTop]);
    sheet={root,scrolls};
    const tabs=[['notes','사진 보드']];
    if(cards.length)tabs.push(['cards','단서 카드']);
    if(st.inv.length)tabs.push(['items','가방']);
    const back=!desk&&returnAction(c,prop);
    root.innerHTML='<header><button type="button" data-return>'+(desk?'‹ 문제로':'‹ 돌아가기')+'</button><strong tabindex="-1" autofocus>'+esc(G.Space.nameOf(prop))+'</strong></header>'+
      (tabs.length>1?'<nav>'+tabs.map(([id,title])=>'<button type="button" data-tab="'+id+'">'+title+'</button>').join('')+'</nav>':'')+
      '<section data-sheet="notes"><div class="inq-heading"><span>조사 기록 '+rows.length+'개</span><button type="button" data-pins aria-controls="held-records" aria-expanded="false"></button></div>'+
      '<div id="held-records" hidden></div>'+
      (rows.length?'<div class="inq-leaves"></div><div class="inq-pages" hidden><button type="button">‹ 이전</button><output aria-live="polite"></output><button type="button">다음 ›</button></div>':'<p>직접 살펴본 기록이 이곳에 남아요.</p>')+'</section>'+
      '<section data-sheet="cards" hidden>'+cards.map(card=>'<details><summary>'+esc(card.title)+'</summary><p>'+esc(card.text)+'</p></details>').join('')+'</section>'+
      '<section data-sheet="items" hidden><p role="status"></p>'+st.inv.map((id,i)=>{
        const it=G.Play.item(id);
        return '<details><summary>'+esc(it.name)+'</summary><div>'+(it.look||it.desc||'')+'</div>'+
          (desk?'':'<button type="button" data-try="'+i+'">여기에 대 보기</button>')+'</details>';
      }).join('')+'</section>'+
      (back?'<button type="button" data-resume>'+back.label+'</button>':'');
    const toggle=root.querySelector('[data-pins]'),held=root.querySelector('#held-records');
    const showPins=open=>{
      toggle.setAttribute('aria-expanded',String(open));held.hidden=!open;
      toggle.textContent='고정 '+selected.size+'개 '+(open?'접기':'보기');
    };
    toggle.onclick=()=>showPins(held.hidden);
    const pinCount=()=>{
      // Only the rows already shown by this board are eligible for review.
      toggle.hidden=!selected.size;
      held.innerHTML=rows.filter(([id])=>selected.has(id)).map(([,r])=>
        '<article><b>'+esc(r.name)+'</b><p>'+esc(r.text||'')+'</p></article>').join('');
      G.UI.glue(held);showPins(!!selected.size&&!held.hidden);
    };
    pinCount();
    if(rows.length)G.Inquiry.board(root,rows,selected,null,esc,pins=>{
      if(c!==G.Play.cur||sheet?.root!==root)return;
      st.pinned=pins;G.Save.persist();sheet.changed=true;pinCount();
    });
    function showTab(id){
      for(const btn of root.querySelectorAll('[data-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.tab===id));
      for(const el of root.querySelectorAll('[data-sheet]'))el.hidden=el.dataset.sheet!==id;
    }
    for(const b of root.querySelectorAll('[data-tab]'))b.onclick=()=>showTab(b.dataset.tab);
    showTab(tabs.some(([id])=>id===initial)?initial:'notes');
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
  }
  return {notes,attach,detach,fold,toggleBag,returnAction,get attached(){return !!active}};
})();
