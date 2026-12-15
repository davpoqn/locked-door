// The work surface is deliberately answer-blind. The engine owns all validation.
window.G=window.G||{};
G.Workbench=(()=>{
  const titles={
  "01.2.card": "별채의 저녁",
  "01.9.gal": "복도와 교차점",
  "01.10.yard": "안뜰의 빛",
  "02.3.third": "열쇠와 서류",
  "02.4.chrono": "혼인 기록",
  "03.5.lamp121": "사라진 갱내등",
  "03.8.argument": "어둠 속의 증언",
  "04.3.up": "벽장 위의 틈",
  "04.11.planted": "남겨진 물건",
  "05.4.returned": "귀가 기록",
  "05.8.balcony": "발코니의 시야",
  "05.11.manuscript": "원고의 모순",
  "06.4.win": "창가의 풍경",
  "06.10.dark": "불이 꺼진 집",
  "06.11.door": "문 앞의 두 주장",
  "07.5.sand": "모래 위의 흔적",
  "07.6.night": "그날 밤의 행적",
  "07.8.house": "사방등의 불빛",
  "08.5.gaku": "네 밤의 잠자리",
  "08.6.night6": "천장 밑의 밤",
  "09.2.ada1": "복도의 증언",
  "09.8.two": "첫날 밤의 두 문",
  "10.3.memo": "등실 바닥의 흔적",
  "10.8.truth": "등탑의 순간",
  "11.1.genkan1": "현관에서 본 것",
  "11.7.sosaku7": "하숙집의 기록",
  "12.1.room1": "잠긴 침실",
  "12.3.search": "수색표와 편지",
  "12.6.order": "안락의자의 기억",
  "12.12.verdict": "특별 상자",
  "13.2.knights": "기사의 표식",
  "13.5.arcade": "갑옷 회랑",
  "13.10.concert": "연주회의 순서",
  "14.5.env": "붉은 봉투",
  "14.8.eye": "시야의 빈틈",
  "14.10.dagger": "의자의 흔적",
  "14.13.pil": "두 가지 증언",
  "14.14.shot": "두 자리의 시야",
  "14.16.partner": "동행의 기록",
  "14.17.och": "열차에서 본 것",
  "15.0.where": "객실과 정차역",
  "15.7.fruit": "식물도감",
  "15.8.flowers": "물통과 꽃",
  "16.7.nikai": "이층의 진술",
  "16.9.accuse": "격자 너머",
  "16.9.verdict": "고발 메모",
  "17.3.up": "계단 위와 아래",
  "17.5.route": "신문 여백의 가설",
  "17.7.plan": "도쿄 행선지",
  "18.5.tamao": "목격담의 대조",
  "18.8.ch4a": "인물의 연결",
  "19.3.mirror": "거울에 비친 모습",
  "19.8.reizou": "냉장 서랍의 기록",
  "19.9.date": "두 신문의 날짜",
  "19.10.loop": "마지막 고리"
};
  const key=(c,l)=>c?.themeId?.slice(0,2)+'.'+c?.n+'.'+l.id;
  const title=(c,l)=>titles[key(c,l)];
  // Folded questions orient the player, even when the first sentence is scenery.
  // The complete text, including any exceptions and figures, remains one tap away.
  const foldQuestions={
    "12.7.height": "강물에서 고문실 채광창까지 몇 m인가?",
    "02.5.telegram": "종이와 가루는 어떻게 전해졌나?",
    "03.1.report": "그녀와 갱내등의 행방은?",
    "05.8.balcony": "두 사람이 본 것과 창에 남은 흔적으로 누군가 나간 길을 짚는다.",
    "06.9.window": "모틀레이크가 11번지에 머물 수 있던 시간은?",
    "07.4.item": "그 물건은 매번 어디 있었나?",
    "07.6.night": "그날 밤 아이의 행적은?",
    "08.4.pack": "엔도처럼 옷을 다시 쌓는다.",
    "11.3.niwa": "정원의 흔적과 목격담은 어떻게 이어지나?",
    "11.8.memo8": "기록표에서 두 사람의 반응 시간을 비교한다.",
    "13.6.sounds": "두 소리와 쓰러진 까닭은?",
    "14.1.clown": "광대가 나타났을 때 무슨 일이 있었나?",
    "19.8.autopsy": "그날 밤 기록을 복원한다."
  };

  // Keep a readable, verbatim question in view. The full text and every
  // illustration remain mounted when the record is closed.
  function digest(prompt){
    const copy=prompt.cloneNode(true);
    copy.querySelectorAll('br').forEach(br=>br.replaceWith('\n'));
    const source=copy.textContent.replace(/([.?!。]["”’]?)(?=[가-힣])/g,'$1 ').trim();
    const sentences=source.replace(/([.?!。])\s+/g,'$1\n').split(/\n+/).map(s=>s.trim()).filter(Boolean);
    const candidates=sentences.filter(s=>s.length>=9&&s.length<=63);
    const compact=source.length<=59?source:
      candidates.find(s=>s.endsWith('?'))||candidates.find(s=>/보자|적는다|놓는다|놓자|맞춘다|고르자|짚는다|잇는다/.test(s))||
      candidates.find(s=>s.includes(prompt.querySelector('b,strong')?.textContent||'\n'))||candidates[0]||source;
    return {source,compact};
  }
  function splitDials(body){
    if(!body?.ownerDocument||!body.querySelector('.lock-row'))return;
    const paper=document.createElement('div'),entry=document.createElement('div');
    paper.className='dial-paper';entry.className='dial-entry';
    const first=body.firstElementChild;
    for(const child of Array.from(body.children)){
      if(child===first||child.matches('[data-desk-pins]'))paper.append(child);
      else entry.append(child);
    }
    body.append(paper,entry);body.scrollTop=0;
    const {source,compact}=digest(first);
    if(source!==compact){
      const btn=document.createElement('button');
      btn.className='dial-question';btn.type='button';btn.setAttribute('aria-expanded','false');
      const short=document.createElement('span');
      short.className='wb-summary';short.textContent=compact;
      btn.append(short);paper.prepend(btn);
      btn.onclick=()=>{
        const full=paper.classList.toggle('read-full');
        btn.setAttribute('aria-expanded',String(full));
        btn.replaceChildren(full?'문제 접기':short);
        btn.scrollIntoView({block:'nearest'});
      };
    }
  }
  // A large list of parallel reels makes both the labels and spinning area
  // unusable on a phone. Keep one full-size wheel and a live index of all
  // entries. Do not remove or replace the original keyboards or undo state.
  function dialIndex(body,slots,inputs,values){
    if(!body?.ownerDocument||inputs.length<3||!slots?.classList?.contains('dials'))return;
    const list=document.createElement('div');
    list.className='dial-index';list.setAttribute('role','group');
    list.setAttribute('aria-label','바꿀 칸 선택');
    const pages=[],numbers=[];
    let active=-1;
    function select(i,focus=false){
      if(!inputs[i]||inputs.some(el=>el.classList.contains('drag')))return;
      active=i;
      inputs.forEach((input,j)=>{
        input.hidden=i!==j;
        pages[j].setAttribute('aria-pressed',String(i===j));
      });
      if(focus){
        inputs[i].focus({preventScroll:true});
        inputs[i].scrollIntoView({block:'nearest',inline:'nearest'});
      }
    }
    for(const el of Array.from(slots.children)){
      if(el.matches('.lock-divider')){list.append(el);continue}
      const i=inputs.indexOf(el);
      if(i<0)continue;
      const b=document.createElement('button'),value=document.createElement('b');
      b.type='button';b.dataset.dialIndex=i;
      b.append(el.getAttribute('aria-label'),value);
      b.onclick=()=>select(i,true);
      list.append(b);pages.push(b);numbers.push(value);
    }
    slots.before(list);
    const row=slots.closest('.lock-row');
    row.classList.add('indexed-row');
    if(inputs.some(el=>Array.from(el.querySelectorAll('.dial-reel b')).some(b=>b.textContent.length>11))){
      row.classList.add('long-reel');
    }
    select(Math.max(0,values.indexOf(null)));
    return {select,update(i,value){
      numbers[i].textContent=value||'—';
      pages[i].classList.toggle('dial-blank',!value);
      pages[i].setAttribute('aria-label',inputs[i].getAttribute('aria-label')+' · '+(value||'빈칸'));
    },current:()=>inputs[active]};
  }
  function pairModel(work,mode,c,L){
    const lab=work.querySelector('.i186');
    if(!lab||['study','rail','shadow'].includes(mode))return;
    const k=G.Instruments186.key(c,L);
    // Compare the live draft without submitting it. Each side keeps its own
    // gesture target and instructions. Never rebuild or reset either model.
    const views={'01.1.route':['약도','보폭 대조'],'11.4.drawer':['바퀴','탁본 뜨기'],
      '09.0.plan':['문패 배치','복도 대조'],'19.5.genko':['원고 배열','이음새 대조']}[k];
    const top=work.querySelector('.fw-top'),field=work.querySelector('.fw-field');
    if(views){
      work.classList.add('wb-comparison');
      const compare=document.createElement('button'),label=top.querySelector('b');
      compare.type='button';compare.className='desk-compare';
      compare.setAttribute('aria-controls','wb-compare-model');
      lab.id='wb-compare-model';top.append(compare);
      const show=(opened,focus)=>{
        work.classList.toggle('comparing',opened);
        field.hidden=opened;lab.hidden=!opened;
        label.textContent=views[+opened];
        compare.textContent=opened?'‹ '+views[0]:views[1]+' ›';
        compare.setAttribute('aria-expanded',String(opened));
        compare.setAttribute('aria-label',opened?views[0]+' 돌아가기':views[1]+' 열기');
        if(focus){
          compare.focus({preventScroll:true});
          work.querySelector('.wb-tray').scrollTop=0;
          top.scrollIntoView({block:'nearest',inline:'nearest'});
        }
      };
      compare.onclick=()=>show(lab.hidden,true);
      show(false,false);
      return;
    }
    const btn=document.createElement('button');
    btn.type='button';btn.className='desk-switch';
    top.append(btn);
    work.classList.add('paired-desk');
    function show(manual,focus){
      work.classList.toggle('manual-input',manual);
      lab.hidden=manual;field.hidden=!manual;
      btn.textContent=manual?'장치 보기':'직접 기록';
      btn.setAttribute('aria-label',manual?'장치 보기':'직접 기록 · 같은 기록을 입력표에서 수정하기');
      if(!focus)return;
      btn.focus({preventScroll:true});
      top.closest('.wb-tray').scrollTop=0;
      top.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    btn.onclick=()=>show(!lab.hidden,true);
    work.showRecord=()=>show(true,true);
    show(false,false);
  }
  function mount(body,c,L,mode){
    const work=body.querySelector('.fw-work');
    if(!work?.ownerDocument||!work.querySelector('.fw-field'))return;
    work.dataset.tool=mode;
    const leaf=document.createElement('div'),tray=document.createElement('div');
    leaf.className='wb-file';tray.className='wb-tray';
    const top=work.querySelector('.fw-top'),msg=body.querySelector('.lock-msg');
    for(const child of Array.from(body.children)){
      if(child===work)break;
      leaf.append(child);
    }
    for(const child of Array.from(work.children)){
      if(child===top||child.matches('.fw-field,.fw-foot,.fw-tip,.i186,.f-lab,.wb-record'))tray.append(child);
      else leaf.append(child);
    }
    const extras=document.createElement('div');extras.className='wb-content';
    extras.append(...leaf.childNodes);
    const fold=document.createElement('button');
    fold.type='button';fold.className='wb-fold';fold.textContent='조사 기록 펼치기';
    fold.setAttribute('aria-expanded','false');
    const heading=document.createElement('span');
    heading.className='wb-summary';heading.textContent='조사 기록 펼치기';
    fold.onclick=()=>{
      const on=leaf.classList.toggle('open');
      fold.setAttribute('aria-expanded',String(on));
      fold.replaceChildren(on?'기록 접기':heading);
      fold.setAttribute('aria-label',on?'기록 접기':'조사 기록 펼치기 · '+heading.textContent);
    };
    leaf.append(fold,extras);
    if(extras.querySelector('svg,.ve-reference,.ve-print,img,table'))leaf.classList.add('has-art');
    if(leaf.classList.contains('has-art'))work.classList.add('wb-illustrated');
    tray.append(msg);work.append(leaf,tray);work.classList.add('wb-open');
    if(mode==='rebuild'&&tray.querySelector('.wb-record')){
      // A restored answer belongs to the record page, never beside the live
      // model's own submit button. Keep long feedback after the instrument.
      const confirm=body.closest('#modal')?.querySelector('#modal-actions .primary');
      if(confirm)confirm.hidden=true;
      msg.before(tray.querySelector('.fw-tip'));
      // Short landscape phones have space for the guide beside the model.
      // Move the original nodes so the record, tab stops and live readout
      // stay unique and no inputs are rebuilt during rotation.
      const field=tray.querySelector('.r187'),guide=field.querySelector('.r187-instruction');
      const narrow=window.matchMedia('(orientation:landscape) and (min-width:510px) and (max-width:699px) and (max-height:440px)');
      work.layoutTrial=()=>{
        if(narrow.matches===(top.parentNode===work))return;
        const keyFocus=top.contains(document.activeElement)?document.activeElement:null;
        if(narrow.matches){leaf.before(top);leaf.prepend(guide)}
        else{tray.prepend(top);field.prepend(guide)}
        keyFocus?.focus({preventScroll:true});
        tray.scrollTop=0;
      };
      work.layoutTrial();
    }
    pairModel(work,mode,c,L);
    const tower=tray.querySelector('.f-lab');
    if(tower){leaf.append(tower);work.classList.add('wb-tower')}
    const prompt=extras.querySelector('p');
    if(prompt){
      const {source,compact}=digest(prompt);
      const question=foldQuestions[key(c,L)];
      if(question)leaf.classList.add('desk-brief');
      else if(source.length<=59&&extras.children.length===2&&extras.lastElementChild.matches('[data-desk-pins]'))leaf.classList.add('brief-question');
      if(source.length>=95&&compact!==source&&!leaf.classList.contains('has-art'))leaf.classList.add('extended-question');
      // Only whole sentences are used for the folded heading. The original
      // markup, diagrams and pinned notes stay in the expandable record.
      // The manuscript's question follows a quoted statement on one line.
      heading.textContent=question||(mode==='timeline'&&L.id==='genko'?
        source.match(/([^.?!]+\?)[”"]?$/)?.[1].trim()||compact:compact);
      fold.replaceChildren(heading);
      fold.setAttribute('aria-label','조사 기록 펼치기 · '+heading.textContent);
    }
    if(title(c,L))top.querySelector('b').textContent=title(c,L);
    // The clue column in landscape has room for the instructions. Keep the
    // working surface free for the calendar, rails, pages and drawing area.
    if((['trail','clock','calendar','panel','timeline','link','strike','signal','stamp','press','splice','wheel','thread'].includes(mode)||mode==='place'&&L.id==='plan'||mode==='cipher'&&L.id!=='drawer')&&!work.classList.contains('paired-desk')){
      const guide=document.createElement('div');
      guide.className='wb-instructions';work.classList.add('side-guide');
      guide.append(top,tray.querySelector('.fw-tip'));tray.before(guide);
    }
    body.scrollTop=0;
    // The outer scroll and both independent panes must all reset on re-open.
    const field=work.querySelector('.fw-field');
    const topOfTray=()=>{if(tray.scrollHeight>tray.clientHeight+12)tray.scrollTop=0};
    requestAnimationFrame(()=>{if(work.isConnected){topOfTray();leaf.scrollTop=0}});
    const removeMiss=()=>{
      const tip=work.querySelector('.fw-tip');
      if(tip?.classList.contains('wb-miss'))tip.classList.remove('wb-miss');
    };
    // Wheel turns, undo and drag releases don't necessarily fire a click.
    // Do not clear the note during a cancelled gesture.
    const tip=work.querySelector('.fw-tip');
    if(tip && typeof MutationObserver!=='undefined'){
      const observer=new MutationObserver(()=>{
        if(!tip.querySelector('.wb-trial'))removeMiss();
      });
      observer.observe(tip,{childList:true});
    }
  }
  const moving=()=>!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  // Field sketches are computed entirely from the submitted gesture. Never
  // indicate a 'bad' stop, a correct position or a score. Coordinates and
  // angles are numbers only; all handwritten text goes through textContent.
  function sketch(mode,hand,opt){
    const path=d=>'<path d="'+d+'"/>';
    const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
    const rotate=(x,deg,d)=>'<path transform="rotate('+deg+' '+x+' 15)" d="'+d+'"/>';
    const clock=(x,h,m)=>dot(x,15,12)+dot(x,15,1)+
      rotate(x,30*h+m/2,'M'+x+' 15v-6')+rotate(x,6*m,'M'+x+' 15v-10');
    let ink='';
    if(mode==='clock'){
      const twin=hand.length===6||String(hand[0]).includes('시');
      const size=twin?hand.length/2:hand.length;
      for(let i=0;i<hand.length;i+=size){
        const t=hand.slice(i,i+size).join('').replace(/[^0-9]/g,'');
        ink+=clock(twin?(i?45:15):30,Number(t.slice(0,-2)),Number(t.slice(-2)));
      }
    }else if(mode==='compass'){
      hand.forEach((v,i)=>{
        const x=10+i*20;
        ink+=dot(x,15,9)+rotate(x,45*opt(i).indexOf(v),'M'+x+' 21V9m-3 4 3-4 3 4');
      });
    }else if(mode==='signal'){
      hand.forEach((v,i)=>{
        const n=v==='연타'?5:parseInt(v,10);
        for(let j=0;j<n;j++)ink+=path('M'+(i*20+10+(j-(n-1)/2)*3)+' 9v12');
      });
    }else if(mode==='route'){
      const positions=[[49,26],[11,19],[30,22],[50,17],[26,13],[42,7],[20,7],[11,26],[10,4]];
      const points=hand.map((v,i)=>positions[opt(i).indexOf(v)]).filter(Boolean);
      if(points.length)ink=path('M'+points.join(' L'))+points.map(([x,y])=>dot(x,y,2)).join('');
    }else if(mode==='switches'||mode==='tracks'||mode==='trail'){
      const dots=hand.map((v,i)=>{
        const choices=opt(i),x=6+i*48/Math.max(1,hand.length-1);
        const y=5+20*choices.indexOf(v)/Math.max(1,choices.length-1);
        if(mode==='switches')ink+=path('M'+x+' 3v24');
        return [x,y];
      });
      if(mode!=='switches')ink+=path('M'+dots.join(' L'));
      ink+=dots.map(([x,y])=>dot(x,y,2.3)).join('');
    }
    if(!ink)return '';
    return '<svg width="60" height="30" viewBox="0 0 60 30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ink+'</svg>';
  }
  function echo(note,mode,hand,opt,before,labels){
    if(!note?.ownerDocument||!hand?.length)return;
    const doc=note.ownerDocument;
    const slip=doc.createElement('span');
    slip.className='wb-trial';
    slip.style.cssText='display:block;text-align:left;line-height:1.5;word-break:keep-all;text-wrap:pretty';
    const art=sketch(mode,hand,opt);
    if(art){
      const fig=doc.createElement('span');
      fig.style.cssText='display:block;float:left;margin:3px 8px 0 0;line-height:0';
      fig.innerHTML=art;
      slip.append(fig);
    }
    const heading=doc.createElement('b');
    heading.textContent='가설 보류　';
    slip.append(heading,note.textContent);
    note.replaceChildren(slip);
    G.Typeset?.apply?.(slip);
    if(moving())slip.animate?.([{opacity:.45,transform:'translateY(-2px)'},{opacity:1,transform:'none'}],{duration:160});
    if(!before||before.length!==hand.length)return;
    // The comparison is opt-in and only shows the player's edits. Every
    // change uses the same ink and order, even for a totally different guess.
    const changes=hand.map((v,i)=>before[i]===v?null:i).filter(i=>i!==null);
    if(!changes.length)return;
    const toggle=doc.createElement('button');
    toggle.className='wb-help';toggle.type='button';toggle.textContent='바꾼 곳 보기';
    toggle.style.cssText='min-height:40px;text-decoration:underline;background:none;color:inherit;box-shadow:none;border:none';
    toggle.setAttribute('aria-expanded','false');
    const list=doc.createElement('span');
    list.hidden=true;
    for(const i of changes){
      const row=doc.createElement('span');
      row.style.cssText='display:block;text-align:left;border-top:1px dashed #936d5355;margin:.2em 0;padding:.25em 0;word-break:keep-all';
      const lab=doc.createElement('small');
      lab.style.cssText='display:block;color:inherit;font-size:.94em';
      lab.textContent=(i+1)+' · '+labels[i];
      row.append(lab,before[i]+' → '+hand[i]);list.append(row);
    }
    toggle.onclick=()=>{
      list.hidden=!list.hidden;
      toggle.textContent=list.hidden?'바꾼 곳 보기':'비교 접기';
      toggle.setAttribute('aria-expanded',String(!list.hidden));
    };
    note.append(toggle,list);
    if(changes.length<=2&&G.Experience?.level(G.Play?.cur)===1)toggle.click();
  }
  function retry(body,tip,times,mode,hand,opt,before,labels){
    tip.classList.add('wb-miss');
    echo(tip,mode,hand,opt,before,labels);
    const field=body.querySelector('.fw-field');
    if(field&&moving()){
      // A single mechanical rebound, never a shake on a particular answer.
      const layer=field.querySelector('.fw-threads,.fw-face,.st-plate,.wb-film')||field;
      layer.animate?.([{opacity:1},{opacity:.73},{opacity:1}],{duration:235});
    }
    if(times>=3&&G.Play?.hint){
      const help=document.createElement('button');
      help.type='button';help.className='wb-help';help.textContent='힌트 보기';
      help.onclick=()=>G.Play.hint();tip.append(' ',help);
    }
    // Never drag the player back up a long board on every small correction.
    // When the question is out of view, anchor a copy of the short response
    // below the board instead; it is cleared on the next save by Fieldwork.
    const region=tip.closest('.wb-tray,.wb-instructions'),frame=body.getBoundingClientRect();
    const edge=Math.max(region?.getBoundingClientRect().top??0,frame.top);
    const msg=body.querySelector('.lock-msg');
    if(msg&&tip.getBoundingClientRect().bottom<=edge){
      msg.className='lock-msg bad';
      msg.append(...tip.childNodes);
      if(msg.getBoundingClientRect().top>=frame.bottom)msg.scrollIntoView?.({block:'nearest',inline:'nearest'});
    }else if(times===1)tip.scrollIntoView?.({block:'nearest',inline:'nearest'});
  }
  function render({mode,field,opt,v,active,labels,btn,esc,draw,set,layout,tip,bindSlots,tabs}){
    const options=opt(active),value=v[active],idx=options.indexOf(value);
    const commit=j=>{if(j>=0&&j<options.length){set(active,options[j]);draw()}};
    const show=html=>{layout(html);bindSlots()};
    const number=i=>('0'+(i+1)).slice(-2);
    const header=()=>'<div class="wb-question"><em>'+number(active)+'</em> '+esc(labels[active])+'</div>';
    if(mode==='splice'){
      // Film gate. The dial under the glass and the two transport keys move the
      // same strip. Nothing is recorded until the player presses the splice lever.
      tip('필름을 밀어 이어 붙이세요.');
      let j=Math.max(0,idx);
      show(tabs()+header()+'<div class="wb-film">'+btn('‹','data-prev aria-label="앞 장면"')+
        '<output></output>'+btn('›','data-next aria-label="뒤 장면"')+'</div>'+
        '<input class="wb-shuttle" aria-label="필름 위치" type="range" step="1" min="0" max="'+(options.length-1)+'" value="'+j+'">'+
        btn('이어 붙이기','data-splice','fw-set'));
      const scroll=field.querySelector('.wb-shuttle'),out=field.querySelector('output');
      const seek=k=>{
        j=(k+options.length)%options.length;scroll.value=j;
        out.innerHTML='<small>'+number(j)+' / '+number(options.length-1)+'</small>'+esc(options[j]);
        scroll.setAttribute('aria-valuetext',options[j]);
      };
      seek(j);
      scroll.oninput=()=>seek(+scroll.value);
      field.querySelector('[data-prev]').onclick=()=>seek(j-1);
      field.querySelector('[data-next]').onclick=()=>seek(j+1);
      field.querySelector('[data-splice]').onclick=()=>commit(j);
      let grab;
      out.onpointerdown=e=>{if(!e.isPrimary)return;grab=[e.clientX,j,e.pointerId];out.setPointerCapture(e.pointerId)};
      out.onpointermove=e=>{if(grab?.[2]===e.pointerId)seek(grab[1]+Math.round((grab[0]-e.clientX)/54))};
      out.onpointerup=()=>{grab=null};
      out.onpointercancel=()=>{if(grab)seek(grab[1]);grab=null};
      return;
    }
    if(mode==='press'){
      tip('기록을 골라 도장을 찍으세요. 덧찍으면 바뀝니다.');
      show('<div class="wb-ledger">'+labels.map((lab,i)=>btn('<small>'+number(i)+'</small><span>'+esc(lab)+'</span><b>'+esc(v[i]??'미결')+'</b>','data-slot="'+i+'"',i===active?'now':v[i]?'ink':'')).join('')+'</div><div class="wb-stamps">'+options.map((x,j)=>btn(esc(x),'data-seal="'+j+'"',j===idx?'ink':'')).join('')+'</div>');
      field.querySelectorAll('[data-seal]').forEach(b=>b.onclick=()=>{
        commit(+b.dataset.seal);
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches)field.querySelectorAll('.wb-ledger b')[active]?.animate?.([{opacity:0,transform:'scale(1.34) rotate(-9deg)'},{opacity:1,transform:'scale(1) rotate(-3deg)'}],{duration:190});
      });
      return;
    }
    if(mode!=='thread')return false;
    tip('기록을 고르고 쪽지를 누르거나 실로 이으세요.');
    show('<div class="wb-board">'+tabs()+'<div class="wb-strings">'+
      '<svg aria-hidden="true"><line/></svg><button type="button" class="wb-pin" aria-label="실을 끌어 연결"></button></div><div class="wb-stack">'+
      options.map((x,j)=>btn(esc(x),'data-tie="'+j+'"',j===idx?'ink':'')).join('')+'</div></div>');
    const pin=field.querySelector('.wb-pin'),wire=field.querySelector('line'),candidates=field.querySelectorAll('[data-tie]');
    candidates.forEach(node=>node.onclick=()=>commit(+node.dataset.tie));
    // The line lives in an oversized overflow-visible svg between the banks.
    let drag=null;
    const clean=()=>{drag=null;wire.style.display='none';candidates.forEach(x=>x.classList.remove('taking'))};
    pin.onclick=()=>candidates[0]?.focus({preventScroll:true});
    pin.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      const r=pin.getBoundingClientRect(),svg=wire.ownerSVGElement.getBoundingClientRect();
      drag={id:e.pointerId,x:svg.left,y:svg.top};
      wire.setAttribute('x1',r.left+r.width/2-svg.left);wire.setAttribute('y1',r.top+r.height/2-svg.top);
      pin.setPointerCapture(e.pointerId);
    };
    const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-tie]');
    pin.onpointermove=e=>{
      if(e.pointerId!==drag?.id)return;
      wire.style.display='block';wire.setAttribute('x2',e.clientX-drag.x);wire.setAttribute('y2',e.clientY-drag.y);
      const target=hit(e);candidates.forEach(x=>x.classList.toggle('taking',x===target));
    };
    pin.onpointerup=e=>{if(drag?.id===e.pointerId){const node=hit(e);clean();if(node&&field.contains(node))commit(+node.dataset.tie)}};
    pin.onpointercancel=pin.onlostpointercapture=clean;
  }
  return {title,mount,retry,render,echo,splitDials,dialIndex};
})();
