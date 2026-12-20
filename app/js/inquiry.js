// 선택 추리. 본편의 flags, seen, lock.need에는 쓰지 않는다.
window.G = window.G || {};
G.Inquiry = (() => {
  const links = {
    '01': [
      [
        'pin pout',
        '창가의 두 발자국은 어떻게 다른가?',
        '창으로 향한 짧은 걸음과 담으로 멀어지는 긴 보폭. 돌아가는 쪽에만 핏방울이 따른다.',
      ],
      [
        'bush steps',
        '흙에서 끊긴 발자국이 길에 없는 이유는?',
        '덤불 안의 흙은 무르지만 자갈은 단단하다. 빈 구간도 경로의 일부일 수 있다.',
        'bush.open',
      ],
      [
        'astra0 pin',
        '작은 구멍이 전부 장화의 징 자국일까?',
        '수레가 남긴 구멍은 바퀴가 한 바퀴 돌 때마다 반복된다. 창 아래에서는 발의 윤곽부터 찾자.',
        '@astra0',
      ],
      [
        'astra1 pout',
        '붉은 흔적을 모두 같은 경로에 넣어도 될까?',
        '물뿌리개 아래의 녹물은 제외한다. 창에서 멀어지는 발자국 옆 얼룩만 따로 따라가자.',
        '@astra1',
      ],
    ],
    '02': [
      [
        'ms ink',
        '탁자 위 원고는 방금 쓰던 종이일까?',
        '원고는 비서가 정서한 묶음이다. 고인이 쓰던 낱장이 어디 있는지는 아직 설명되지 않는다.',
      ],
    ],
    '03': [
      [
        'log rack',
        '사람이 돌아왔는지 어떤 두 기록으로 확인할까?',
        '장부에는 사람이, 걸이대에는 등이 돌아온다. 같은 번호를 두 곳에서 대조해야 한다.',
      ],
    ],
    '04': [
      [
        'wcase ccase',
        '유리 너머의 형체가 전시물인지 어떻게 가릴까?',
        '벽장에는 내 얼굴도 비친다. 사방이 유리인 중앙 진열장은 위치를 바꿔 반사와 실물을 가릴 수 있다.',
      ],
    ],
    '05': [
      [
        'sketchP placard',
        '신문 속 이름을 내가 만난 사람과 잇는 근거는?',
        '벽보의 맨더슨은 배에서 직접 그린 인물이다. 눈으로 확인한 얼굴과 신문의 주장을 구분하자.',
      ],
    ],
    '06': [
      [
        'range window',
        '부엌에 들어온 아침의 빛과 온도는 어땠나?',
        '밖은 안개로 어둡고 주전자도 미지근했다. 막 불을 붙인 부엌에서 바깥을 분간하기 어려웠다.',
      ],
    ],
    '07': [
      [
        'tw crumple',
        '같은 일곱 글자를 오늘 처음 쳤을까?',
        '기계에 남은 글자는 어제 버린 편지에도 찍혔다. 한 번의 실수로 보기 어렵다.',
      ],
    ],
    '08': [
      [
        'benchB tree',
        '그늘에 숨어 쪽지를 지켜볼 수 있는 자리는?',
        '가로등 끝의 벤치가 지난주 숨어 있던 은행나무와 가깝다. 쪽지를 두는 자리와 보는 자리를 구별하자.',
      ],
    ],
    '09': [
      [
        'rail sproot',
        '중앙계단의 구조를 가장 오래 봐 온 사람은?',
        '난간에서 보이는 계단은 홀로 이어진다. 서른 해를 일한 집사에게 밤에 이 길을 쓴 사람을 물어보자.',
      ],
    ],
    10: [
      [
        'window list',
        '안개 속 점멸이 정상인지 어떻게 비교할까?',
        '창에서는 불빛의 간격을, 등대표에서는 정해진 주기를 확인할 수 있다. 탑의 모습보다 간격이 중요하다.',
      ],
    ],
    11: [
      [
        'kido gate',
        '길에서 집 안까지 두 문 중 어느 쪽을 시험해야 할까?',
        '쪽문에는 소리를 낼 장치가 없다. 격자문은 여는 방법을 바꿔 시험해 보자.',
      ],
      [
        'gate musume',
        '옆집에서 들리지 않으면 아무도 안 들어왔을까?',
        '같은 문도 들어 올려 열면 조용하다. 이웃이 못 들었다는 사실은 아무도 오지 않았다는 증명이 아니다.',
        'quiet',
      ],
    ],
    12: [
      [
        'table fchair',
        '식사가 도중에 끊겼다는 두 흔적은?',
        '미지근한 수프가 남은 식탁 옆에 잘린 끈이 감긴 의자가 넘어져 있다. 식사와 소동을 같은 시간대에 놓아 보자.',
      ],
    ],
    13: [
      [
        'rose fountain',
        '원형 표시와 밟는 장치를 대조할 기준은?',
        '창에는 열두 칸, 분수에는 사방의 돌이 있다. 한 방향을 어느 칸에 맞출지 먼저 정해야 한다.',
      ],
    ],
    14: [
      [
        'band prog',
        '연주 시각을 좁힐 악기와 문서는?',
        '무대의 캐스터네츠는 순서표에서 한 곡에만 적혀 있다. 시각 대신 악기 소리로 목격담을 대조할 수 있다.',
      ],
    ],
    15: [
      [
        'ticket watch',
        '노인이 가진 물건으로 날짜와 시각을 나눈다면?',
        '차표는 날짜와 방향을, 시계는 시각을 준다. 표에 찍힌 날짜가 곧 사건 날짜인지는 별개다.',
      ],
    ],
    16: [
      [
        'empties waitress',
        '이미 마신 커피에 걸린 시간은?',
        '빈 잔의 수와 한 잔에 걸린다는 시간을 함께 놓아 보자. 막 받은 잔은 세지 않는다.',
      ],
      [
        'clock empties waitress',
        '아케치가 들어온 시각에서 첫 잔까지 거슬러 가려면?',
        '아케치가 들어온 시각에서 다 마신 잔의 시간만큼 거슬러 가 보자. 그때 보인 빛은 창가의 기억에서 확인하자.',
      ],
    ],
    17: [
      [
        'card ashtray',
        '방문객이 가져온 물건과 원래 방에 있던 물건은?',
        '명함은 접수처에 내밀었지만 성냥갑은 비치품이다. 두 물건을 모두 손님의 소지품으로 볼 수 없다.',
      ],
    ],
    18: [
      [
        'post torii',
        '버스에서 내린 뒤 저택까지 바로 도착할까?',
        '표지의 시각은 정류장 기준이다. 도리이에서 저택까지 산길을 걷는 시간도 따로 넣어야 한다.',
      ],
    ],
    19: [
      [
        'grille westwall',
        '목소리가 유리창 너머에서 들렸을까?',
        '창에는 내 그림자가 비친다. 두드림과 목소리가 들린 쪽은 창 없는 서쪽 벽이다.',
      ],
    ],
  };
  function rules(c) {
    const first = G.ROOM_INDEX[c.themeId]?.[0];
    const focus=G.Casebook?.data(c)?.focus;
    // Keep earlier discoveries readable without proposing unrelated combinations.
    const old=first===c.n?links[c.themeId.slice(0,2)]||[]:G.Casebook?.rules(c)||[];
    const kept=old.filter(([k])=>c.st.deductions?.[k]&&k!==focus?.ids);
    return focus?[[focus.ids,focus.q,focus.h],...kept]:kept;
  }
  function available(st, condition) {
    if (!condition) return true;
    return condition.startsWith('@') ? !!st.astra?.[condition.slice(1)]?.done : !!st.flags[condition];
  }
  function match(c, keys) {
    return rules(c).find(([ids]) => ids.split(' ').sort().join(' ') === [...new Set(keys)].sort().join(' '));
  }
  function compare(picked, answer) {
    if (picked.length < 3 || !Array.isArray(answer) || picked.length !== answer.length)
      return '기록을 대조하고 다시 판단해 보자.';
    const misses = picked.reduce((n, x, i) => n + Number(x !== answer[i]), 0);
    if (misses <= Math.floor(picked.length / 3)) return '가설이 거의 맞는다. 남은 모순을 찾아보자.';
    return misses <= picked.length / 2
      ? '절반 이상이 맞는다. 연결 순서를 다시 보자.'
      : '가설의 출발점부터 다시 살펴보자.';
  }
  function entries(c) {
    const byId = new Map();
    const save=G.Save.theme(c.themeId);
    for (const e of save.journal || []) {
      if (!e.k) continue;
      if (e.n !== c.n && !(G.Post?.isCase(c) && c.n === 3 && e.k === '2:slip:')) continue;
      // Generated IDs may contain a theme prefix. Only the last part is
      // the phase, while field notes use the shorter room:id format.
      const parts=e.k.split(':');
      const id=parts.length>2?parts.slice(1,-1).join(':'):parts[1];
      // Keep legacy journal-only saves. A replay with its own seen set
      // must not inherit cards or pinned text from a previous playthrough.
      const state=save.states?.[e.n];
      if(state?.seen&&!state.seen[id]&&!state.astra?.[id]?.seen)continue;
      if (id) byId.set(id, e);
    }
    return [...byId];
  }
  const readingKey=(c,ids)=>JSON.stringify([c.themeId,c.n,ids]);
  function canRead(c,ids) {
    return c.themeId==='00-tutorial'||!!G.Shop?.adFree?.(c.themeId)||
      !!G.Save.data?.interpretations?.[readingKey(c,ids)];
  }
  let waiting=false;
  function requestReading(c,ids){
    if(waiting||G.Play.cur!==c||!c.st.deductions?.[ids])return;
    if(canRead(c,ids))return open(c,ids,true);
    waiting=true;
    const save=G.Save.data;
    let settled=false;
    const finish=(ok,closed)=>{
      if(settled)return;
      settled=true;waiting=false;
      if(closed||save!==G.Save.data)return;
      if(ok===true){
        (save.interpretations ||= {})[readingKey(c,ids)]=true;
        G.Save.persist();
      }
      if(G.Play.cur===c)open(c,ids,ok===true);
    };
    G.UI.hide();
    try{Promise.resolve(G.Shop.showAd('interpretation',finish,c.themeId)).catch(()=>finish(false));}
    catch{finish(false);}
  }
  // The album is a view of the player's journal, never of the room's answer list.
  // A card is an earned record, never the list a lock expects. Reuse the
  // photograph only in its own room. Prop ids can repeat in the same book.
  function collected(c){
    const saved=G.Save.theme(c.themeId);
    return (G.Cards?.list(c.themeId)||[]).filter(card=>{
      // Legacy cards with no source or no per-room save remain readable.
      // Phase conditions may no longer hold after the player moves in time.
      const seen=saved.states?.[card.n]?.seen;
      if(!seen)return true;
      const src=G.ROOMS?.[c.themeId]?.[card.n]?.cards?.find(x=>x.id===card.id);
      return !src?.at||!!seen[src.at];
    });
  }
  function cards(c,rows){
    const esc=G.UI.esc,found=new Set(rows.map(([id])=>id));
    const list=collected(c).reverse();
    list.sort((a,b)=>(b.n===c.n)-(a.n===c.n));
    return list.map(card=>{
      const source=card.n===c.n&&c.stage.cards?.find(x=>x.id===card.id)?.at;
      const here=source&&found.has(source);
      const record=here?rows.find(([id])=>id===source)[1]:null;
      return '<details class="journal-card"'+(here?' data-source="'+esc(source)+'"':'')+'>'+
        '<summary>'+esc(card.title)+(card.place?'<small>'+esc(card.place)+'</small>':'')+'</summary>'+
        '<div class="journal-leaf"><article><p>'+esc(card.text)+'</p>'+
        (record?.text&&record.text!==card.text?'<details><summary>'+esc(record.name)+'</summary><p>'+esc(record.text)+'</p></details>':'')+
        '</article></div></details>';
    }).join('');
  }
  function bindCards(body){
    const c=G.Play.cur;
    for(const el of body.querySelectorAll('.journal-card[data-source]')){
      el.ontoggle=()=>{
        if(!el.open||!el.isConnected||G.Play.cur!==c||el.querySelector('img'))return;
        const src=G.Space.evidencePhoto?.(el.dataset.source);
        if(!src)return;
        const img=document.createElement('img');img.alt='';img.src=src;
        el.querySelector('.journal-leaf').prepend(img);
      };
    }
  }
  const boardPositions=new WeakMap();
  // Numbered lists can be wider than a page even though each number fits.
  // Add optional breaks only after the printed separator. No extra text,
  // no breaks inside numbers or words, and no changes to the saved note.
  function typesetPhoto(root){
    G.UI.glue?.(root);
    for(const p of root.querySelectorAll('article p, .xp-original')){
      if(!/\d·\d/.test(p.textContent))continue;
      const walk=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
      const parts=[];
      for(let n=walk.nextNode();n;n=walk.nextNode()){
        if(!n.parentElement.closest('.ko-strip,.ko-unit')&&/\d·\d/.test(n.data))parts.push(n);
      }
      for(const node of parts){
        const out=document.createDocumentFragment();
        let start=0;
        for(const match of node.data.matchAll(/\d·(?=\d)/g)){
          const end=match.index+2;
          out.append(node.data.slice(start,end),document.createElement('wbr'));
          start=end;
        }
        out.append(node.data.slice(start));
        node.replaceWith(out);
      }
    }
  }
  // An optional reading tool, never a selection in the answer sheet.
  // Keep both pages inside the same dialog so the board position, the
  // original photograph and any puzzle underneath survive a comparison.
  function photoStudy(dlg,c,records,id,close,label){
    const first=records.get(id);
    const help=G.Experience?.observe?.(c,id,first);
    if(!help)return;
    const paper=dlg.querySelector('.ev-paper'),article=paper.querySelector('article');
    const el=(tag,cls,txt)=>{
      const node=document.createElement(tag);
      if(cls)node.className=cls;
      if(txt)node.textContent=txt;
      return node;
    };
    const button=(txt,cls,fn)=>{
      const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b;
    };
    if(help.question&&!help.defer)article.prepend(el('p','xp-observe',help.question));
    // Restrict both selectors to the current reading, including after a
    // restart or a change of room while an older dialog is being dismissed.
    const known=key=>records.has(key)&&
      (c.st.seen?.[key]||c.st.astra?.[key]?.seen)&&records.get(key)?.text;
    const others=[...records.keys()].reverse().filter(key=>key!==id&&known(key));
    if(!others.length)return;
    const allowed=key=>G.Play.cur===c&&dlg.isConnected&&G.Experience.level(c)===help.tier&&
      known(key)&&known(id)&&entries(c).some(([name,e])=>name===key&&e===records.get(key));
    const exit=paper.querySelector('.ev-x');
    const open=button('기록 비교','xp-start',()=>pick());
    const footer=el('div','xp-foot');
    paper.classList.add('xp-source');
    exit.replaceWith(footer);footer.append(open,exit);
    const restore=()=>{
      dlg.replaceChildren(paper);dlg.setAttribute('aria-label',first.name);
      open.focus({preventScroll:true});
    };
    function show(content,title,action){
      const reader=el('div','xp-wave'),head=el('h3','',title);
      head.tabIndex=-1;
      const foot=el('div','xp-foot');
      foot.append(action,button('사진 보드로','xp-end',close));
      reader.append(head,content,foot);
      dlg.setAttribute('aria-label',title);
      dlg.replaceChildren(reader);typesetPhoto(reader);
      head.focus({preventScroll:true});
    }
    function pick(){
      if(!allowed(id))return close();
      const list=el('div','xp-others');
      for(const key of others){
        if(!known(key))continue;
        const b=button(label(key),'',()=>compareWith(key));
        list.append(b);
      }
      show(list,'함께 읽을 기록',button('돌아가기','',restore));
    }
    function compareWith(key){
      if(!allowed(id)||!allowed(key))return close();
      const read=el('div','xp-review');
      const pair=el('div','xp-spread');
      for(const ref of [id,key]){
        const record=records.get(ref);
        const note=el('div','xp-leaf');
        note.append(el('h4','',label(ref)));
        if(record===first&&help.axis)note.append(el('p','xp-observe',help.axis));
        if(record===first&&help.question)note.append(el('p','xp-observe',help.question));
        note.append(el('p','xp-original',record.text));pair.append(note);
      }
      read.append(pair);
      show(read,'기록 비교',button('다시 고르기','',pick));
    }
  }
  function board(body,rows,review){
    const state=G.Play.cur.st,esc=G.UI.esc;
    const sheet=body.querySelector('[data-sheet=notes]');
    const records=new Map(rows),order=[...records.keys()].reverse();
    // Distinguish repeated names by the number already on the open photo.
    // Use this board's earned records only, never the list of scene props.
    const counts=new Map();
    for(const {name} of records.values())counts.set(name,(counts.get(name)||0)+1);
    const number=id=>String(order.indexOf(id)+1).padStart(2,'0');
    function label(id){
      const name=records.get(id).name;
      return counts.get(name)>1?name+' 〔'+number(id)+'〕':name;
    }
    const pages=Math.ceil(order.length/6);
    const last=boardPositions.get(state);
    let page=last?.first===order[0]?Math.min(last.page,pages-1):0;
    sheet.classList.add('ev-board');
    const gallery=document.createElement('div');gallery.className='ev-gallery';
    sheet.querySelector('.inq-leaves').replaceWith(gallery);
    const frame=sheet.querySelector('.inq-pages');
    frame.hidden=pages<=1;
    const [prev,next]=frame.querySelectorAll('button');
    const dlg=document.createElement('dialog');dlg.className='ev-detail journal-view';
    sheet.appendChild(dlg);
    function photo(id){
      const src=G.Space.evidencePhoto?.(id);
      return src?'<img alt="" src="'+src+'">':'<span class="ev-fallback">조사 기록</span>';
    }
    function card(id){
      const name=esc(label(id));
      const mode=review?' aria-pressed="'+review.has(id)+'"':' aria-haspopup="dialog"';
      return '<button class="ev-print" type="button" data-print="'+esc(id)+'"'+mode+'>'+photo(id)+'<span>'+name+'</span></button>';
    }
    function render(){
      boardPositions.set(state,{first:order[0],page});
      gallery.innerHTML=order.slice(page*6,page*6+6).map(card).join('');
      frame.querySelector('output').textContent=(page+1)+' / '+pages;
      prev.disabled=page===0;next.disabled=page===pages-1;
      for(const el of gallery.querySelectorAll('[data-print]'))el.onclick=()=>{
        const id=el.dataset.print;
        if(!review)return detail(id);
        review.toggle(id);
        el.setAttribute('aria-pressed',String(review.has(id)));
      };
      G.UI.glue?.(gallery);
      gallery.scrollTop=0;
    }
    function detail(id){
      const item=records.get(id),c=G.Play.cur;
      const linked=collected(c).filter(card=>card.n===c.n&&
        c.stage.cards?.some(x=>x.id===card.id&&x.at===id));
      dlg.setAttribute('aria-label',item.name);
      dlg.innerHTML='<div class="ev-paper"><small>조사 기록　'+number(id)+'</small><h3>'+esc(item.name)+'</h3>'+photo(id)+
        '<article><p>'+esc(item.text)+'</p>'+linked.map(card=>'<details><summary>'+esc(card.title)+'</summary><p>'+esc(card.text)+'</p></details>').join('')+
        '</article><button type="button" class="ev-x" autofocus>사진 보드로</button></div>';
      if(!review)photoStudy(dlg,c,records,id,closePhoto,label);
      dlg.querySelector('.ev-x').onclick=closePhoto;
      dlg.onclick=e=>{if(e.target===dlg)closePhoto();};
      dlg.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();closePhoto()}};
      if(dlg.showModal)dlg.showModal();
      else dlg.setAttribute('open','');
      // Measure sentence groups at the actual dialog width.
      typesetPhoto(dlg);
      dlg.scrollTop=0;
    }
    function closePhoto(){if(dlg.close)dlg.close();else dlg.removeAttribute('open')}
    prev.onclick=()=>{if(page>0){page--;render();}};
    next.onclick=()=>{if(page+1<pages){page++;render();}};
    let origin;
    gallery.addEventListener('pointerdown',e=>{origin=e.isPrimary?{id:e.pointerId,x:e.clientX,y:e.clientY}:null});
    gallery.addEventListener('pointercancel',()=>origin=null);
    gallery.addEventListener('pointerup',e=>{
      if(!origin||origin.id!==e.pointerId)return;
      const dx=e.clientX-origin.x,dy=e.clientY-origin.y;origin=null;
      if(Math.abs(dx)<43||Math.abs(dx)<Math.abs(dy)*1.7)return;
      const suppress=ev=>{ev.preventDefault();ev.stopImmediatePropagation()};
      gallery.addEventListener('click',suppress,{capture:true,once:true});
      setTimeout(()=>gallery.removeEventListener('click',suppress,true),220);
      (dx<0?next:prev).click();
    });
    render();
  }


  // Temporary comparison belongs to this sheet alone. Old saved pins are
  // read-only bookmarks. A replay starts with a clean board and clean verdict.
  function open(c = G.Play.cur, discovery = null, expanded=false, feedback='', draft=null) {
    if (!c || c !== G.Play.cur) return;
    if (G.Post?.isCase(c)) return G.Post.notes(c);
    const t=G.Themes.get(c.themeId),save=G.Save.theme(c.themeId),st=c.st,esc=G.UI.esc;
    const target=G.Casebook?.data(c)?.focus;
    const facts=st.deductions||{},rows=entries(c),present=new Set(rows.map(([id])=>id));
    const recorded=ids=>ids.split(' ').every(id=>present.has(id));
    const list=rules(c).filter(([ids])=>recorded(ids));
    const pending=list.filter(([ids])=>!facts[ids]);
    const latest=list.find(([ids])=>ids===discovery&&facts[ids])||list.find(([ids])=>facts[ids]);
    const ready=!!pending.length,review=ready&&Array.isArray(draft);
    const size=ready?pending[0][0].split(' ').length:0;
    const selected=new Set(review?draft.filter(id=>present.has(id)):[]);
    const done=t.rooms.filter(r=>save.cleared[r.n]).length;
    const collection=cards(c,rows);
    const previous=rows.filter(([id])=>st.pinned?.includes(id));
    function insight(id){
      const link=list.find(([key])=>key===id);
      if(!link||!facts[id])return '';
      if(canRead(c,id))return '<details'+(expanded&&id===discovery?' open':'')+'><summary>탐정의 해석</summary><p>'+esc(link[2])+'</p></details>';
      return '<button type="button" class="inq-reward" aria-label="광고를 끝까지 보고 탐정의 해석 열기" data-reading="'+esc(id)+'"><svg aria-hidden="true" width="32" height="20" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path fill="currentColor" d="M5 5.5v9l6-4.5z"/><text x="12" y="14" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="currentColor">AD</text></svg>탐정의 해석</button>';
    }
    const goals=list.filter(link=>link!==latest&&facts[link[0]])
      .map(([id,q])=>'<div><b>✓ '+esc(q)+'</b>'+insight(id)+'</div>').join('');
    const summary=t.title+' · '+done+'/'+t.rooms.length+' 공간 해결';
    const traces=Object.values(st.astra||{}).filter(o=>o.seen||o.done);
    const archive='<details class="inq-archive"><summary>사건 진행과 의문</summary><small>'+esc(summary)+'</small><h4>'+esc(c.stage.title)+'</h4>'+
      (G.Casebook?.seal(c)||'')+(G.Casebook?.panel(c,list)||'')+G.Breakthrough.notebook(c)+goals+(G.Casebook?.prior(c)||'')+
      (traces.length?'<p>흔적 '+traces.filter(o=>o.done).length+' / '+traces.length+'개 확인</p>':'')+
      (previous.length?'<details><summary>예전에 표시한 기록</summary>'+previous.map(([,e])=>'<h4>'+esc(e.name)+'</h4><p>'+esc(e.text)+'</p>').join('')+'</details>':'')+
      '</details>';
    const tabs='<nav class="inq-nav"><button type="button" data-page="notes">사진 보드</button>'+
      (collection?'<button type="button" data-page="cards">단서 카드</button>':'')+
      '<button type="button" data-page="results">추리 결과</button></nav>';
    const question=review?'<p class="inq-focus">'+esc(pending[0][1])+'</p>':rows.length?'':'<p>현장에서 물건이나 사람을 조사하면 기록이 생겨요.</p>';
    const count=()=>'사진 선택 '+selected.size+' / '+size;
    const heading='<div class="inq-heading"'+(question?'':' hidden')+'>'+question+
      (review?'<output class="inq-count" aria-live="polite">'+count()+'</output>':'')+
      '<p class="inq-msg" role="status">'+esc(feedback)+'</p></div>';
    const result=latest?'<div class="bt-discovery" role="status"><strong>'+(discovery?'✓ 근거 연결 성공':'✓ 연결한 근거')+'</strong><p>'+
      esc(latest[0]===target?.ids?target.f:latest[1])+'</p>'+insight(latest[0])+'</div>':
      ready?'<p>사진 보드에서 근거를 연결할 수 있어요.</p>':'';
    const start=()=>open(c,null,false,'',[]);
    const closeReview=()=>open(c);
    const actions=review?[{label:'결론 검토',primary:true,keep:true,onClick:connect},{label:'사진 보드로',onClick:closeReview}]:
      [...(ready?[{label:'근거 연결',primary:true,onClick:start}]:[]),G.Hands?.returnAction?.(c)||{label:'계속 조사'}];
    let message,status;
    G.UI.modal({
      title:review?'근거 연결':'추리 수첩',cls:'journal'+(review?' journal-review':''),
      html:'<section class="inq-sheet">'+(review?'':tabs)+
        '<div data-sheet="notes">'+heading+'<div class="inq-leaves"></div>'+
        '<div class="inq-pages" hidden><button type="button">‹ 이전</button><output aria-live="polite"></output><button type="button">다음 ›</button></div></div>'+
        (review?'':(collection?'<div data-sheet="cards" class="journal-cards" hidden>'+collection+'</div>':'')+
          '<div data-sheet="results" hidden>'+result+'<div class="inq-tools"></div>'+archive+'</div>')+'</section>',
      actions,back:review?closeReview:null,
      after(body){
        message=body.querySelector('.inq-msg');status=body.querySelector('.inq-count');
        for(const btn of body.querySelectorAll('[data-reading]'))btn.onclick=()=>requestReading(c,btn.dataset.reading);
        G.Casebook?.bind(c,body,list);
        const tools=body.querySelector('.inq-tools');
        if(tools)for(const el of body.querySelectorAll('[data-study],[data-ask]'))tools.append(el);
        const nav=body.querySelector('.inq-nav');
        if(nav){
          const primary=body.closest('#modal').querySelector('#modal-actions .primary');
          const show=page=>{
            for(const el of nav.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el.dataset.page===page));
            for(const el of body.querySelectorAll('[data-sheet]'))el.hidden=el.dataset.sheet!==page;
            if(primary)primary.hidden=page!=='notes';
            body.scrollTop=0;
          };
          for(const el of nav.querySelectorAll('button'))el.onclick=()=>show(el.dataset.page);
          show(discovery?'results':'notes');
          bindCards(body);
        }
        if(rows.length&&body.querySelector('[data-sheet=notes]'))board(body,rows,review?{has:id=>selected.has(id),toggle}:null);
      },
    });
    function toggle(id){
      if(!present.has(id))return;
      if(selected.has(id))selected.delete(id);
      else if(selected.size===size)return tell('다른 사진을 고르려면 선택한 사진을 다시 누르세요.');
      else selected.add(id);
      status.textContent=count();message.textContent='';
    }
    function tell(s) {
      if(!message)return;
      message.textContent=s;
      message.scrollIntoView({block:'nearest'});
    }
    function connect() {
      if(G.Play.cur!==c)return;
      if(selected.size!==size)return tell('함께 볼 사진 '+size+'장을 골라 주세요.');
      if(!target)return commit();
      const options=[target.yes,target.no];
      if(Math.random()<0.5)options.reverse();
      const evidence=rows.filter(([id])=>selected.has(id)).map(([id,r])=>{
        const src=G.Space.evidencePhoto?.(id);
        return '<details><summary>'+(src?'<img class="verdict-photo" alt="" src="'+src+'">':'')+esc(r.name)+'</summary><p>'+esc(r.text)+'</p></details>';
      }).join('');
      const back=()=>open(c,null,false,'',[...selected]);
      G.UI.modal({title:'결론 검토',cls:'verdict',back,
        html:'<section class="inq-sheet"><p class="inq-focus">'+esc(target.q)+'</p>'+evidence+'<p class="inq-msg" role="status"></p></section>',
        actions:[...options.map(label=>({label,keep:true,onClick:()=>{
          if(G.Play.cur!==c)return;
          if(match(c,selected)?.[0]!==target.ids||label!==target.yes){
            open(c,null,false,'이 가설로는 설명되지 않는 부분이 있어요. 선택한 사진을 다시 누르면 바꿀 수 있어요.',[...selected]);
            return;
          }
          commit();
        }})),{label:'기록 다시 고르기',onClick:back}]
      });
    }
    function commit(){
      const link=match(c,selected);
      const fresh=new Set(entries(c).map(([id])=>id));
      if(!link||![...selected].every(id=>fresh.has(id)))return open(c);
      const [ids,,,condition]=link;
      if(!available(st,condition))return open(c,null,false,'현장에서 아직 확인할 부분이 있어요.',[...selected]);
      if(!st.deductions?.[ids]){
        (st.deductions ||= {})[ids]=true;
        G.Direction?.cue(c,'deduce');
        G.Casebook?.celebrate(c,ids);
        G.Save.persist();
        G.FX?.found?.();
      }
      open(c,ids);
    }
  }
  // Older puzzle renderers still reserve a slot for pinned records.
  function pinned(){return ''}
  return { canRead, open, compare, pinned, entries, rules, match, available, board, cards, bindCards };
})();
