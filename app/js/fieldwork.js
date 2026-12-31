// 조사 기록의 결과는 원래 자물쇠 판정기로 보낸다. 이 모듈은 정답을 읽지 않는다.
window.G = window.G || {};
G.Fieldwork = (() => {
  const plan = {
  "01.1.route": "route",
  "02.2.night": "timeline",
  "05.1.road": "timeline",
  "07.1.draw": "timeline",
  "08.4.pack": "timeline",
  "10.2.order": "timeline",
  "16.2.row": "timeline",
  "19.5.genko": "timeline",
  "02.4.glue": "place",
  "09.0.plan": "place",
  "17.8.shelf": "place",
  "01.4.sort": "stamp",
  "01.6.larsan6": "stamp",
  "05.2.habits": "stamp",
  "05.12.reread": "stamp",
  "05.16.final": "stamp",
  "06.5.sorted": "stamp",
  "16.6.routes": "stamp",
  "02.7.final": "link",
  "03.4.alibi": "link",
  "04.11.map": "link",
  "06.6.board": "link",
  "09.9.pages": "link",
  "10.1.roster": "link",
  "03.9.signal": "signal",
  "13.7.compass": "compass",
  "01.3.gap": "clock",
  "03.3.lastSample": "clock",
  "05.0.wire": "clock",
  "05.10.depart": "clock",
  "06.1.rise": "clock",
  "06.9.window": "clock",
  "14.7.when": "clock",
  "18.0.mukae": "clock",
  "15.1.down": "calendar",
  "15.12.down": "calendar",
  "09.6.panel": "panel",
  "12.1.panel": "panel",
  "12.8.bar": "panel",
  "01.4.height": "scale",
  "04.11.days": "scale",
  "12.7.height": "scale",
  "14.3.sec": "scale",
  "14.15.wait": "scale",
  "18.7.route": "scale",
  "05.9.telegram": "code",
  "12.3.maryland": "code",
  "12.6.word": "code",
  "13.6.rose": "code",
  "13.9.holbein": "code",
  "02.6.paper": "ledger",
  "05.6.loan": "ledger",
  "07.0.books": "ledger",
  "07.10.zu": "ledger",
  "07.11.third": "ledger",
  "10.0.log": "eclipse",
  "11.6.shokai": "ledger",
  "13.4.dial": "ledger",
  "14.11.safe": "ledger",
  "16.10.talk": "ledger",
  "17.1.amount": "ledger",
  "07.0.call": "cipher",
  "11.4.drawer": "cipher",
  "17.6.first": "cipher",
  "17.9.jodan": "cipher",
  "01.8.route8": "tracks",
  "03.1.report": "trail",
  "04.5.trail": "tracks",
  "05.3.route": "tracks",
  "06.2.door4": "trail",
  "07.2.entry": "tracks",
  "07.12.tide": "trail",
  "08.2.walk": "tracks",
  "10.4.origin": "tracks",
  "11.3.niwa": "trail",
  "12.2.climber": "trail",
  "12.7.route": "tracks",
  "12.10.south": "tracks",
  "14.3.hide": "tracks",
  "14.7.hole": "tracks",
  "14.15.swap": "trail",
  "14.18.drift": "trail",
  "15.3.route": "tracks",
  "16.5.uraguchi": "trail",
  "16.8.roji": "tracks",
  "17.2.yado": "trail",
  "18.9.path": "tracks",
  "19.2.corridor": "tracks",
  "02.1.gryce1": "strike",
  "02.5.telegram": "wheel",
  "03.2.statement": "strike",
  "04.0.note": "faceprint",
  "04.7.pier": "strike",
  "04.12.henso": "file",
  "06.8.heard": "strike",
  "07.4.item": "wheel",
  "08.0.note0": "wheel",
  "08.7.gossip": "strike",
  "09.1.rebut": "strike",
  "10.5.ledger": "file",
  "11.8.memo8": "strike",
  "13.6.sounds": "wheel",
  "14.1.clown": "file",
  "14.4.face": "faceprint",
  "14.11.wire": "wheel",
  "14.12.photo": "file",
  "14.19.final": "strike",
  "15.8.match": "file",
  "15.12.truth": "strike",
  "16.4.report": "strike",
  "16.9.memory": "cloth",
  "17.6.msg": "wheel",
  "17.7.henso": "cloth",
  "18.1.guests": "strike",
  "18.3.bell": "file",
  "18.8.scene": "file",
  "18.10.cup": "file",
  "19.5.morning": "strike",
  "19.8.autopsy": "file",
  "03.6.bait": "switches",
  "03.7.inside": "shutter",
  "04.6.plan": "shutter",
  "05.5.exit": "switches",
  "06.3.shut": "switches",
  "08.1.sabo": "shutter",
  "08.3.knot3": "switches",
  "09.6.device": "switches",
  "10.6.tsurube": "switches",
  "11.2.okuzashiki": "shutter",
  "12.0.placard": "wheel",
  "12.5.sample": "shutter",
  "12.11.stopper": "switches",
  "13.4.doll": "switches",
  "13.7.clock": "switches",
  "13.8.arrow": "switches",
  "14.8.trace": "shutter",
  "14.9.drop": "switches",
  "14.13.eye": "shutter",
  "15.4.days": "weekday",
  "16.3.shoji": "shutter",
  "16.8.doors": "doors",
  "17.4.count": "wheel",
  "18.3.hide": "switches",
  "18.6.kazari": "wheel",
  "19.4.room6": "switches",
  "19.7.statue": "wheel",
  "01.2.card": "splice",
  "01.9.gal": "thread",
  "01.10.yard": "splice",
  "02.3.third": "thread",
  "02.4.chrono": "splice",
  "03.5.lamp121": "thread",
  "03.8.argument": "strike",
  "04.3.up": "splice",
  "04.11.planted": "press",
  "05.4.returned": "press",
  "05.8.balcony": "splice",
  "05.11.manuscript": "strike",
  "06.4.win": "splice",
  "06.10.dark": "thread",
  "06.11.door": "press",
  "07.5.sand": "thread",
  "07.6.night": "splice",
  "07.8.house": "splice",
  "08.5.gaku": "thread",
  "08.6.night6": "splice",
  "09.2.ada1": "thread",
  "09.8.two": "press",
  "10.3.memo": "thread",
  "10.8.truth": "splice",
  "11.1.genkan1": "press",
  "11.7.sosaku7": "thread",
  "12.1.room1": "thread",
  "12.3.search": "press",
  "12.6.order": "splice",
  "12.12.verdict": "press",
  "13.2.knights": "thread",
  "13.5.arcade": "splice",
  "13.10.concert": "splice",
  "14.5.env": "thread",
  "14.8.eye": "splice",
  "14.10.dagger": "press",
  "14.13.pil": "press",
  "14.14.shot": "press",
  "14.16.partner": "press",
  "14.17.och": "press",
  "15.0.where": "thread",
  "15.7.fruit": "thread",
  "15.8.flowers": "splice",
  "16.7.nikai": "press",
  "16.9.accuse": "splice",
  "16.9.verdict": "strike",
  "17.3.up": "splice",
  "17.5.route": "thread",
  "17.7.plan": "thread",
  "18.5.tamao": "press",
  "18.8.ch4a": "thread",
  "19.3.mirror": "splice",
  "19.8.reizou": "thread",
  "19.9.date": "splice",
  "19.10.loop": "thread"
};
  // A written deposition has no mechanical wheel. Only these specific
  // dossiers use direct transcription, never the lesson or a physical lock.
  const records=new Set([
    '05.13.trap','05.15.who','06.7.denzil','06.12.judge',
    '07.9.report','07.11.uchi','07.12.rokudo','09.4.chester','09.7.reader','09.9.final',
    '12.0.exit','12.4.fourth','12.9.where','12.12.real','13.11.kuss','13.11.final',
    '14.5.white','14.12.guest','14.14.who','15.6.poison','17.9.final',
    '18.9.ch4','18.10.ch5a','18.12.bellmean','18.12.final','19.6.field','19.7.dozo','19.9.name'
  ]);
  const isRecord=(c,l)=>l.type==='choice'&&records.has(c.themeId.slice(0,2)+'.'+c.n+'.'+l.id);
  const modeOf=(c,l)=>c && (G.Recon187?.modeOf(c,l) || G.Studies186?.modeOf(c,l) || plan[c.themeId.slice(0,2)+'.'+c.n+'.'+l.id] || G.Instruments186?.modeOf(c,l) || (isRecord(c,l)?'file':undefined));
  const esc=x=>G.UI.esc(String(x??''));
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const btn=(label,data='',cls='')=>'<button type="button" '+data+' class="'+cls+'">'+label+'</button>';
  const svg=(w,h,s)=>'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+s+'</svg>';
  const dots=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const cue=()=>G.FX?.tick();
  const names={route:'현장 약도',timeline:'시간선',place:'배치도',stamp:'분류 도장',link:'증거 연결판',signal:'신호종',compass:'황동 나침반',clock:'회중시계',calendar:'달력',panel:'비밀 패널',scale:'눈금자',code:'활자 조판',ledger:'계산판',cipher:'암호 경로',trail:'추적선',file:'기록 복원',shutter:'관찰창'};
  // 한 지점에서 다른 지점으로 손가락을 잇는다. 짧은 탭과 키보드도 같은 경로를 쓴다.
  function wire(root,hit,finish,cancel=finish) {
    let start=null, moved=false;
    root.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0 || e.target.closest('input,[data-free]'))return;
      const el=e.target.closest('button,[data-node]');
      if(!el||!root.contains(el))return;
      start={el,x:e.clientX,y:e.clientY,id:e.pointerId};moved=false;
      root.setPointerCapture?.(e.pointerId);
      el.classList.add('taking');
    };
    root.onpointermove=e=>{
      if(!start||start.id!==e.pointerId)return;
      if(!moved&&Math.hypot(start.x-e.clientX,start.y-e.clientY)<6)return;
      if(!moved){moved=true;hit(start.el,'start')}
      const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('button,[data-node]');
      if(target && root.contains(target))hit(target,'drag',start.el);
      const line=root.querySelector('.fw-rubber');
      if(line){
        const b=root.getBoundingClientRect();
        line.setAttribute('x1',start.x-b.left);line.setAttribute('y1',start.y-b.top);
        line.setAttribute('x2',e.clientX-b.left);line.setAttribute('y2',e.clientY-b.top);
        line.style.visibility='visible';
      }
    };
    root.onpointerup=e=>{
      if(!start||start.id!==e.pointerId)return;
      start.el.classList.remove('taking');
      const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('button,[data-node]');
      if(!moved&&el!==start.el){start=null;cancel();return}
      if(!moved)hit(start.el,'tap');
      else if(el&&root.contains(el))hit(el,'drop',start.el);
      start=null;finish();
    };
    root.onpointercancel=root.onlostpointercapture=e=>{
      if(!start||start.id!==e.pointerId)return;
      start.el.classList.remove('taking');start=null;cancel();
    };
    root.onclick=e=>{const b=e.target.closest('button');if(e.detail===0&&b){hit(b,'tap');finish()}};
  }
  const threads='<svg class="fw-threads"><g></g><line class="fw-rubber" visibility="hidden" x1="0" y1="0" x2="0" y2="0"/></svg>';
  function connect(root,groups) {
    const layer=root.querySelector('.fw-threads g');
    if(!layer)return;
    const box=root.getBoundingClientRect();
    const modeSide=el=>root.classList.contains('fw-link')?(el.dataset.slot!=null?el.offsetWidth-5:5):null;
    layer.innerHTML=groups.map(nodes=>{
      let pts=nodes.filter(Boolean).map(el=>{let b=el.getBoundingClientRect();return [b.left-box.left+(modeSide(el)??b.width/2),b.top-box.top+b.height/2]});
      return '<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'"/>'+pts.map(([x,y])=>dots(x,y,4,'#a9472e')).join('');
    }).join('');
  }

  // Keep the two histories separate. The model owns its physical changes.
  // The record page only handles values already transcribed by this player.
  function trialControls(root,field,foot,labels,key,readModel,sameSetup){
    const top=root.querySelector('.fw-top'),meter=top.querySelector('small');
    const undo=foot.querySelector('[data-undo]'),clear=foot.querySelector('[data-clear]');
    const back=field.querySelector('[data-unroll]'),ink=field.querySelector('[data-ink]');
    back.textContent='모형 되돌리기';
    back.setAttribute('aria-label','모형 되돌리기 · 마지막 조작 한 번');
    clear.textContent='기록만 지우기';
    const panel=document.createElement('section'),toggle=document.createElement('button');
    panel.className='wb-record';panel.hidden=true;panel.id='trial-record-'+key;
    panel.setAttribute('aria-label','내 가설 기록');
    const note=document.createElement('p'),rows=document.createElement('dl'),row=document.createElement('div');
    note.setAttribute('role','status');
    rows.tabIndex=0;rows.setAttribute('aria-label','기록한 내용');
    row.append(undo,clear);panel.append(note,rows,row);
    field.before(panel);
    toggle.type='button';toggle.dataset.recordPage='';
    toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-expanded','false');
    const name=document.createElement('span'),relation=document.createElement('span');
    relation.className='wb-relation';relation.setAttribute('role','status');
    toggle.append(name,meter,relation);foot.append(toggle);top.append(foot);
    const primary=root.closest('#modal')?.querySelector('#modal-actions .primary');
    let confirmable=false,hand=[],filled=0,returned=false;
    // Only evidence-bearing settings are part of a record. All other
    // devices still compare the transcription alone.
    function compare(){
      if(!hand.length)return;
      const next=filled?readModel():null;
      const same=next&&hand.every((v,i)=>v===next[i])&&sameSetup();
      const changes=next?hand.filter((v,i)=>v!==next[i]).length:0;
      const settingsOnly=next&&!changes&&!same;
      const status=!filled?'기록 비움':!next?(ink.disabled?'모형 미완성':'조작 중'):settingsOnly?'설정 다름':
        (panel.hidden?'기록과 ':'모형과 ')+(same?'같음':'다름');
      if(relation.textContent!==status)relation.textContent=status;
      relation.hidden=!status;
      toggle.classList.toggle('wb-different',!!settingsOnly||changes>0);
      ink.setAttribute('aria-disabled',String(!!same&&!confirmable||ink.disabled));
      const label=same?(confirmable?'기록 보기':'이미 제출함'):'모형 제출';
      if(ink.textContent!==label)ink.textContent=label;
      ink.setAttribute('aria-label',same?(confirmable?'기록 보기 · 제출 전 기록 검토':'이미 제출함 · 기록과 같음'):
        filled?'모형 제출 · 현재 모형으로 기록을 바꿔 확인':'모형 제출 · 현재 모형을 기록하고 확인');
      if(panel.hidden)return;
      const message=!filled?'모형은 그대로예요.':settingsOnly?'시각은 같아도 모형의 설정이 달라요.':changes?
        (returned?'복원한 기록':'기록')+' → 현재 모형':returned?'기록만 복원했어요.':'';
      note.hidden=!message;
      if(note.textContent!==message)note.textContent=message;
      rows.hidden=!filled;
      rows.replaceChildren();
      if(filled)hand.forEach((value,i)=>{
        const dt=document.createElement('dt'),dd=document.createElement('dd');
        dt.textContent=labels[i]||String(i+1);dd.textContent=value??'—';
        if(next&&value!==next[i]){
          const change=document.createElement('span');
          change.className='wb-next';change.textContent=' → '+(next[i]??'—');
          dd.append(change);
          dd.setAttribute('aria-label','기록 '+(value??'빈칸')+', 현재 모형 '+(next[i]??'빈칸'));
        }
        rows.append(dt,dd);
      });
    }
    // Every device redraws its measurement on release, cancellation and
    // keyboard changes. Never observe the score, the answer or any clues.
    const observer=new MutationObserver(()=>{if(panel.hidden)compare()});
    observer.observe(field.querySelector('.r187-results'),{childList:true});
    function update(values,prior,restored){
      hand=values.slice();filled=values.filter(v=>v!=null).length;
      returned=!panel.hidden&&restored&&!!filled;
      // A fresh record already received its verdict. Manual verification is
      // only needed for a complete record restored without a submission.
      confirmable=restored&&filled===values.length;
      const actionFocused=document.activeElement===undo||document.activeElement===clear;
      const canRestore=prior?.some(x=>x!=null);
      undo.hidden=!canRestore;
      undo.textContent=filled?'이전 기록 복원':'기록 되살리기';
      clear.hidden=!filled;
      row.hidden=clear.hidden&&undo.hidden;
      toggle.hidden=panel.hidden&&!filled&&!canRestore;
      toggle.setAttribute('aria-controls',panel.id);
      toggle.setAttribute('aria-expanded',String(!panel.hidden));
      name.textContent=panel.hidden?'기록 보기':'모형으로';
      meter.hidden=false;
      compare();
      rows.scrollTop=0;
      if(primary){
        primary.disabled=false;
        primary.textContent='기록 제출';
        primary.hidden=panel.hidden||!confirmable;
      }
      if(!panel.hidden&&actionFocused)toggle.focus({preventScroll:true});
    }
    function review(open){
      panel.hidden=!open;field.hidden=open;
      const tray=root.querySelector('.wb-tray');
      if(tray)tray.scrollTop=0;
      toggle.setAttribute('aria-expanded',String(open));
      name.textContent=open?'모형으로':'기록 보기';
      toggle.hidden=!open&&!filled&&undo.hidden;
      if(primary)primary.hidden=!open||!confirmable;
      compare();
      if(open)stop();
      toggle.focus({preventScroll:true});
      top.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    toggle.onclick=()=>review(panel.hidden);
    // The modal has already handled this explicit record submission.
    // Leave its footprint in place so a second tap cannot reach a different
    // command or grade the same record twice.
    function submitted(){
      if(panel.hidden||!confirmable||root.inert)return;
      confirmable=false;
      primary.textContent='이미 제출함';primary.disabled=true;
      if(document.activeElement===primary)toggle.focus({preventScroll:true});
    }
    primary?.addEventListener('click',submitted);
    root.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!panel.hidden){
        e.preventDefault();e.stopPropagation();review(false);
      }
    });
    // Reuse the device's clicks so hold-to-repeat cannot change its limits,
    // write an answer or operate checkboxes. End the repeat before releasing.
    const axes=G.Recon187.info(key)[3];
    let timer=0,pressed=null,swallow=null;
    function stop(){clearTimeout(timer);pressed=null}
    const steps=field.querySelectorAll('[data-less],[data-more],[data-change]');
    for(const b of steps){
      const pair=b.dataset.change?.split(':').map(Number);
      if(pair&&(key==='11.6.shokai'||Math.abs(pair[1])!==1||axes[pair[0]][2]-axes[pair[0]][1]<5))continue;
      function repeat(){
        if(!pressed||pressed.b!==b||b.disabled||!b.isConnected||document.hidden||
          !b.getClientRects().length||!panel.hidden||!b.contains(document.elementFromPoint(pressed.x,pressed.y)))return stop();
        if(pair&&pressed.count>=axes[pair[0]][2]-axes[pair[0]][1])return stop();
        pressed.count++;
        swallow=b;b.click();
        timer=setTimeout(repeat,120);
      }
      b.addEventListener('pointerdown',e=>{
        if(e.button!==0||!e.isPrimary||b.disabled||pressed)return;
        swallow=null;pressed={b,id:e.pointerId,x:e.clientX,y:e.clientY,count:0};
        b.setPointerCapture(e.pointerId);timer=setTimeout(repeat,430);
      });
      b.addEventListener('pointermove',e=>{
        if(pressed?.id!==e.pointerId)return;
        if(Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)>14){swallow=b;stop()}
      });
      for(const event of ['pointerup','pointercancel','lostpointercapture']){
        b.addEventListener(event,e=>{if(pressed?.id===e.pointerId)stop()});
      }
      b.addEventListener('click',e=>{
        if(swallow===b&&e.detail){swallow=null;e.preventDefault();e.stopImmediatePropagation()}
      },true);
    }
    return {update,showSaved(){if(confirmable&&panel.hidden)review(true)},dispose(){
      primary?.removeEventListener('click',submitted);
      observer.disconnect();stop();
    }};
  }

  // A ruler is one transaction, including both handles of the lighthouse.
  // Native range controls fire input while moving (sometimes before touchend).
  // Only the release may invalidate a transcription. No save is needed to
  // roll back, so a cancelled gesture never enters the undo stack.
  function watchRanges(field,paint,changed){
    const inputs=Array.from(field.querySelectorAll('input[type=range]'));
    // The thumb owns its gesture. The rest of the field remains scrollable.
    for(const input of inputs)input.style.touchAction='none';
    const read=()=>inputs.map(input=>input.value);
    let resting=read(),drag=null,multi=false,disposed=false;
    const restore=()=>{
      inputs.forEach((input,i)=>{input.value=resting[i]});
      paint();
    };
    const commit=()=>{
      const next=read();
      if(next.some((x,i)=>x!==resting[i])){
        resting=next;
        changed();
      }
      paint();
    };
    const abort=()=>{
      if(!drag)return;
      drag.cancelled=true;
      restore();
    };
    const release=cancelled=>{
      const prior=drag;
      drag=null;
      if(!prior)return;
      if(cancelled||prior.cancelled||multi||!field.isConnected)restore();
      else commit();
    };
    const begin=e=>{
      if(e.isPrimary===false){
        if(drag){multi=true;abort()}
        return;
      }
      if(e.button!==0)return;
      if(drag)release(true);
      multi=false;
      // Transport keys can move a film independently of its slider.
      if(inputs.includes(e.target)){resting=read();drag={id:e.pointerId}}
    };
    const end=e=>{
      if(drag?.id===e.pointerId)release(e.type!=='pointerup');
    };
    const contact=e=>{
      if(e.touches.length>1&&(drag||inputs.includes(e.target))){multi=true;abort();return}
      // Touch-only WebKit does not deliver pointer events.
      if(!drag&&e.touches.length===1&&inputs.includes(e.target)){resting=read();drag={id:null}}
    };
    const lift=e=>{
      if(e.touches.length)return;
      if(drag)release(e.type==='touchcancel');
      multi=false;
    };
    const input=e=>{
      if(!inputs.includes(e.target))return;
      if(multi||drag?.cancelled)restore();
      else if(drag)paint();
      // Keyboard, screen-reader adjustments and direct change events.
      else commit();
    };
    const key=e=>{
      if(e.key==='Escape'&&drag){
        abort();e.preventDefault();e.stopImmediatePropagation();
      }else if(inputs.includes(e.target)&&/^(Arrow|Page|Home|End)/.test(e.key)){
        if(drag)release(true);
        multi=false;
      }
    };
    const guard=e=>{
      if((drag||multi)&&e.target.closest?.('.fw-work button,#modal-actions button')){
        e.preventDefault();e.stopImmediatePropagation();
      }
    };
    const off=[];
    const listen=(node,events,fn)=>{
      for(const name of events.split(' ')){
        node.addEventListener(name,fn,true);
        off.push(()=>node.removeEventListener(name,fn,true));
      }
    };
    listen(window,'pointerdown',begin);
    listen(window,'pointerup pointercancel lostpointercapture',end);
    listen(window,'touchstart',contact);
    listen(window,'touchend touchcancel',lift);
    listen(window,'resize orientationchange pagehide',abort);
    listen(window,'blur',e=>{if(e.target===window)abort()});
    listen(document,'visibilitychange',abort);
    listen(window,'keydown',key);
    listen(field.closest('#modal')||field,'click',guard);
    listen(field,'input change',input);
    paint();
    return {
      move(value){
        if(disposed||drag||multi)return;
        inputs[0].value=value;commit();
      },
      dispose(){
        if(disposed)return;
        disposed=true;
        off.forEach(remove=>remove());
        release(true);
      }
    };
  }
  function bind(root,L,state,mode,onComplete) {
    let ready=false, revision=0;
    const tools=G.Field185;
    const c=G.Play?.cur,key=(L.t||c?.themeId||'').slice(0,2)+'.'+(L.n??c?.n)+'.'+L.id;
    const coaching=G.Experience?.guide(c,L,mode);
    tools?.prepare(L,key,mode,state);
    const drawer=tools&&key==='11.4.drawer', tower=tools&&key==='10.6.tsurube';
    const N=L.labels.length, opt=i=>L.slotOptions?.[i]||L.options||[], labels=L.labels;
    const fixed=L.type==='choice';
    const paper=mode==='file'&&records.has(key)&&fixed;
    const title=L.measure?.title?L.measure.title:N===2&&L.id==='height'?'채광창 높이':({road:'역에서 해안까지',pack:'옷 더미',row:'거리 배치',genko:'원고 다섯 권',draw:'풍경 재구성',order:'소리의 순서',height:'신장 추정',sort:'두 시각의 흔적'})[L.id]||names[mode]||G.Workbench?.title(G.Play?.cur,L)||G.Studio.names[mode]||'사건 기록';
    const validValue=(i,x)=>x!=null&&(fixed?opt(i).includes(x):L.type==='digits'?/^\d$/.test(x):/^[A-Z]$/.test(x));
    let v=Array.from({length:N},(_,i)=>{
      const x=Array.isArray(state.hand)?state.hand[i]:L.type==='text'?state.letters?.[i]?.toUpperCase():state.draft?.[i];
      return validValue(i,x)?x:null;
    });
    let active=0, tool=0, pressed=0, pendingToken=null, pendingSlot=null;
    const redo=()=>{const j=v.indexOf(null);active=j<0?0:j};
    redo();
    const sectionOf=i=>Math.max(0,(L.sections||[]).filter(s=>s.at<=i).length-1);
    let ledgerPage=sectionOf(active);
    const reference=L.reference?.(G.Play?.cur);
    const table=key==='13.9.holbein'&&G.Instruments186;
    const visual=table&&reference?'<details class="f-notes i186-table"><summary>여백의 치환표 펼치기</summary>'+reference+'</details>':
      reference?'<div class="ve-reference">'+reference+'</div>':G.VisualEvidence?.desk(G.Play?.cur,L.id)||'';
    const instrumentName=G.Recon187?.info(key)?.[0]||G.Studies186?.info(key)?.[0]||G.Instruments186?.info(key)?.[0]||(drawer?'글자 맞춤 자물쇠':tower?'두레박 실험':title);
    root.innerHTML='<div class="fw-top"><b>'+esc(instrumentName)+'</b><small></small></div>'+(mode==='rebuild'?'':visual)+(tools?.notes(c,key)||'')+'<p class="fw-tip" role="status"></p><div class="fw-field"></div><div class="fw-foot"></div>';
    const apparatus=tower?tools.tower(root,state):null;
    const field=root.querySelector('.fw-field'), foot=root.querySelector('.fw-foot');
    const tip=t=>root.querySelector('.fw-tip').textContent=t;
    const progress=()=>{
      const meter=root.querySelector('.fw-top small');
      meter.textContent=mode==='scale'?(v.includes(null)?'':'기록함'):v.filter(x=>x!==null).length+' / '+N;
    };
    // A move can alter several slots or eliminate alternatives. Roll them back together.
    const history=[];
    // Keep the submitted evidence separate from the moving dials. Returning
    // to a prior entry restores its own evidence, even for identical digits.
    let setup=mode==='rebuild'?state.handSetup197??null:null;
    const snapshot=()=>JSON.stringify([v,state.cross||null,setup]);
    let previous=snapshot();
    const rebuild=mode==='rebuild';
    let controls,restoredHand=true;
    // A single reversible transcription survives closing the puzzle. Do not
    // restore an unrelated history after editing in the original input view.
    if(rebuild&&state.priorHand190){
      const {from,to,fromSetup}=state.priorHand190;
      if(JSON.stringify(v)===JSON.stringify(to)&&Array.isArray(from)&&from.length===N&&
        from.some(x=>x!=null)&&from.every((x,i)=>x===null||validValue(i,x))){
        history.push(JSON.stringify([from,state.cross||null,fromSetup??null]));
      }else delete state.priorHand190;
    }
    const priorHand=()=>history.length?JSON.parse(history[history.length-1])[0]:null;
    const save=(restoring=false)=>{
      const current=snapshot();
      const rev=++revision;
      if(ready&&restoring&&!rebuild&&!paper){
        const confirm=root.closest?.('#modal')?.querySelector('#modal-actions .primary');
        if(confirm)confirm.hidden=v.includes(null);
      }
      if(ready && onComplete && current!==previous && !v.includes(null)&&!restoring&&!paper){
        // Finish drawing the final frame before sealing the answer. Intermediate
        // frames of multi-slot gestures, cancelled drags and old desks never submit.
        queueMicrotask(()=>{if(ready&&rev===revision&&root.isConnected&&snapshot()===current)onComplete()});
      }
      if(!restoring&&current!==previous){
        history.push(previous);
        if(history.length>40)history.shift();
      }
      previous=current;
      undo.disabled=!history.length;
      if(rebuild){
        restoredHand=restoring;
        const from=priorHand();
        if(from?.some(x=>x!=null)){
          state.priorHand190={from,to:v.slice()};
          const old=JSON.parse(history[history.length-1])[2];
          if(old)state.priorHand190.fromSetup=old;
        }else delete state.priorHand190;
        if(setup)state.handSetup197=setup;
        else delete state.handSetup197;
      }
      const msg=root.closest('#modal-body')?.querySelector('.lock-msg');
      if(msg){msg.textContent='';msg.className='lock-msg'}
      state.hand=v.slice();
      if(L.type==='text')state.letters=v.map(x=>x??'');
      else state.draft=v.slice();progress();G.Save.persist()};
    const tick=()=>{save();cue()};
    const chip=(i,name,attr='')=>{
      const slot=name??labels[i],compact=['wheel','file','splice','thread','strike'].includes(mode)&&v[i]==null;
      const empty=compact?' aria-label="'+esc(slot)+' · 빈칸"':'';
      return btn('<small>'+esc(slot)+'</small>'+(compact?'<span class="wb-blank" aria-hidden="true">—</span>':esc(v[i]??'—')),'data-slot="'+i+'" '+attr+empty,(i===active?'now ':'')+(v[i]!=null?'ink':''));
    };
    const tabs=()=>'<div class="fw-tabs">'+seq(N,i=>chip(i))+'</div>';
    const next=()=>{for(let j=1;j<=N;j++){const k=(active+j)%N;if(v[k]==null){active=k;return}}active=(active+1)%N};
    const set=(i,val)=>{
      if(L.distinct&&val!=null){const j=v.indexOf(val);if(j!==-1&&j!==i)v[j]=opt(j).includes(v[i])?v[i]:null}
      v[i]=val;active=i;next();
      // The beam plot commits three digits in a single gesture.
      if(mode!=='eclipse'||i===N-1)tick();
    };
    let lines=()=>{},ruler=null;
    // A committed change asks for a new reading only when one was recorded.
    // A shutter has an independent observation position, not a numeric draft.
    const bindRange=(paint,changed=()=>{
      if(v.some(x=>x!==null)){v.fill(null);save()}
    })=>ruler=watchRanges(field,paint,changed);
    const layout=(html)=>{ruler?.dispose();ruler=null;field.innerHTML=html;field.className='fw-field fw-'+mode;field.onpointerdown=field.onpointermove=field.onpointerup=field.onpointercancel=field.onlostpointercapture=field.onclick=null;lines=()=>{}};
    const bindSlots=()=>field.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{active=+b.dataset.slot;draw()});
    function paintPath(){
      const list=[...field.querySelectorAll('[data-node]')];
      list.forEach(b=>{let i=v.indexOf(b.dataset.node);b.classList.toggle('ink',i>=0);b.querySelector('i').textContent=i<0?'':i+1});
      connect(field,[v.map(x=>list.find(b=>b.dataset.node===x))]);progress();
    }
    function route(){
      const garden=tools&&key==='01.1.route'&&N===5;
      tip(garden?'다섯 곳을 이으세요. 중간 점을 끌면 그 자리만 바뀌고, 누르면 그곳부터 지워져요.':'다섯 지점을 잇거나 차례로 누르세요. 다시 누르면 그곳부터 지워져요.');
      const points=[[80,89],[16,66],[49,77],[81,59],[43,48],[74,24],[39,26],[16,90],[12,10]];
      layout(svg(320,300,tools?.garden(c)||'<path d="M298 183L143 145V25H298Z" fill="#cdbb91"/><path d="M0 290L145 228L230 184" stroke="#b5a47f" stroke-width="20" fill="none"/>')+
        opt(0).map((x,i)=>btn('<i></i>'+esc(x),'data-node="'+esc(x)+'" style="left:'+points[i][0]+'%;top:'+points[i][1]+'%"')).join('')+threads);
      lines=paintPath;paintPath();
      let last='',moving=-1;
      wire(field,(b,action)=>{
        const val=b.dataset.node;if(!val)return;
        // Drag a completed interior pin to exchange two stops, or replace just
        // one with an unused landmark. A drag starting at the tail extends it.
        if(garden&&action==='start'){
          const at=v.indexOf(val);
          if(at>=0&&(v[at+1]!=null||!v.includes(null)))moving=at;
        }
        if(moving>=0){
          if(action==='drop'){
            const at=v.indexOf(val);
            if(at!==moving){
              if(at>=0)v[at]=v[moving];
              v[moving]=val;cue();paintPath();
            }
          }
          return;
        }
        if(action==='drop'||(action==='drag'&&val===last))return;
        last=val;const i=v.indexOf(val);
        if(i>=0){if(action==='tap')v.fill(null,i);else if(action==='start')v.fill(null,i+1);else return}
        else if(v.includes(null))v[v.indexOf(null)]=val;
        else return;
        cue();paintPath();
      },()=>{last='';save();draw()},()=>{v=JSON.parse(previous)[0];draw()});
    }
    function timeline(){
      const stack=L.id==='pack', street=L.id==='row', books=L.id==='genko';
      tip(stack?'아래부터 옷을 누르거나 끌어 놓으세요.':street?'가게 주인과 마주 보는 카페 창가에서 헌책방 양옆의 가게를 왼쪽부터 놓으세요.':books&&visual?'원고를 누르거나 왼쪽 칸으로 끌어요.':'조각을 차례로 누르세요. 끌어서 놓거나 서로 바꿀 수도 있어요.');
      const order=Array.from({length:N},(_,i)=>stack?N-i-1:i);
      const tag=x=>books?'<i style="background:'+({'빨간 끈':'#9b301e','검은 끈':'#232021','파란 끈':'#276681','누런 끈':'#d2a344','흰 끈':'#fff'})[x]+'"></i>':'';
      const options=books?opt(0).slice():opt(0).slice().sort((a,b)=>a.localeCompare(b,'ko'));
      layout('<div class="fw-rack '+(stack?'stack':street?'street':books?'books':'')+'">'+order.map(i=>btn('<small>'+esc(labels[i])+'</small>'+tag(v[i])+esc(v[i]||'···'),'data-slot="'+i+'"',i===active?'now':v[i]?'ink':'')).join('')+'</div><div class="fw-bank">'+options.map((x,j)=>btn(tag(x)+esc(x),'data-token="'+j+'"',v.includes(x)?'spent':'')).join('')+'</div>');
      wire(field,(b,action,from)=>{
        if(!['drop','tap'].includes(action))return;
        if(from?.dataset.slot!=null && b.dataset.slot!=null){
          const i=+from.dataset.slot,j=+b.dataset.slot;[v[i],v[j]]=[v[j],v[i]];redo();tick();return;
        }
        if(from?.dataset.token!=null&&b.dataset.slot!=null)set(+b.dataset.slot,options[from.dataset.token]);
        else if(b.dataset.token!=null)set(active,options[b.dataset.token]);
        else if(b.dataset.slot!=null){const i=+b.dataset.slot;if(active===i)v[i]=null;active=i;tick()}
      },draw);
    }
    function board(){
      const stamp=mode==='stamp',place=mode==='place',pool=opt(0);
      const reverse=place&&L.id!=='plan';
      tip(stamp?'도장을 골라 기록에 찍으세요. 같은 도장을 또 찍으면 지워져요.':
        place?(pendingToken!=null?'선택한 쪽지를 놓을 칸을 누르세요.':pendingSlot!=null?'이 칸에 놓을 쪽지를 고르세요.':reverse?'위쪽 쪽지와 도면의 자리를 한 쌍씩 누르세요.':'쪽지와 방을 한 쌍씩 누르거나 쪽지를 끌어 놓으세요.'):'왼쪽 단서에서 오른쪽 근거까지 실을 이으세요. 양쪽을 차례로 눌러도 됩니다.');
      const bank=pool.map((x,j)=>btn(esc(x),'data-token="'+j+'"',(stamp&&tool===j?'now ':'')+(L.distinct&&v.includes(x)?'spent':''))).join('');
      const slots=seq(N,i=>chip(i));
      // Keep a note open while comparing impressions. Only show evidence in the bag.
      const paged=stamp&&L.sections?.length>1;
      let headings='';
      const folds=stamp&&L.sections?.map(({at,title,notes},j)=>{
        const end=L.sections[j+1]?.at??N;
        const rows=v.slice(at,end);
        const c=G.Play?.cur;
        const found=(notes||[]).filter(([id])=>c?.st?.inv?.includes(id)||c?.st?.flags?.['got_'+id]);
        const wasOpen=field.querySelector('[data-ref="'+at+'"]')?.open;
        const page=found.length?'<details data-free data-ref="'+at+'"'+(wasOpen?' open':'')+'><summary>가방 기록 대조</summary>'+
          found.map(([id,note])=>'<p><b>'+esc(c.stage?.items?.[id]?.name||'수첩')+'</b> '+esc(note)+'</p>').join('')+'</details>':'';
        const count=rows.filter(x=>x!=null).length+' / '+rows.length;
        if(paged)headings+='<button type="button" data-page="'+j+'" data-free aria-pressed="'+(ledgerPage===j)+'">'+esc(title)+'<small>'+count+'</small></button>';
        return '<section class="fw-fold" aria-label="'+esc(title)+'"'+(paged&&ledgerPage!==j?' hidden':'')+'>'+
          (paged?'':'<div><b>'+esc(title)+'</b><span>'+count+'</span></div>')+
          page+'<div class="fw-stamps">'+seq(rows.length,i=>chip(i+at))+'</div></section>';
      }).join('');
      let map='';
      if(place){
        if(!reverse)map='<div class="fw-plan">'+[2,5,1,4,0,3].map(i=>chip(i)).join('')+'</div><div class="fw-bank">'+bank+'</div>';
        else map='<div class="fw-bank">'+slots+'</div><div class="fw-plan '+(L.id==='glue'?'paper':'shelf')+'">'+pool.map((x,j)=>btn('<small>'+esc(x)+'</small>'+esc(labels[v.indexOf(x)]||'·'),'data-token="'+j+'"',v.includes(x)?'ink':'')).join('')+'</div>';
      }
      layout(map||(stamp?'<div class="fw-bank">'+bank+'</div>'+(paged?'<div class="fw-pages" role="group" aria-label="기록 묶음">'+headings+'</div>':'')+(folds||'<div class="fw-stamps">'+slots+'</div>'):'<div class="fw-links"><div>'+slots+'</div><div>'+bank+'</div></div>'+threads));
      if(paged){
        const tabs=field.querySelectorAll('[data-page]'),sheets=field.querySelectorAll('.fw-fold');
        tabs.forEach((tab,i)=>tab.onclick=e=>{
          e.stopPropagation();ledgerPage=i;
          tabs.forEach((t,j)=>{t.setAttribute('aria-pressed',String(i===j));sheets[j].hidden=i!==j});
        });
      }
      if(place){
        for(const el of field.querySelectorAll('[data-slot],[data-token]'))el.classList.toggle('now',el.dataset.slot!=null?+el.dataset.slot===pendingSlot:+el.dataset.token===pendingToken);
      }
      if(mode==='link'){
        lines=()=>connect(field,v.map((x,i)=>x==null?[]:[field.querySelector('[data-slot="'+i+'"]'),field.querySelector('[data-token="'+pool.indexOf(x)+'"]')]));
        lines();
      }
      wire(field,(b,a,from)=>{
        if(a!=='tap'&&a!=='drop')return;
        const src=from?.dataset||{},dst=b.dataset;
        const slot=dst.slot??src.slot,token=dst.token??src.token;
        if(place){
          if(slot!=null)pendingSlot=token==null&&pendingSlot===+slot?null:+slot;
          if(token!=null)pendingToken=slot==null&&pendingToken===+token?null:+token;
          if(pendingSlot!=null&&pendingToken!=null){
            set(pendingSlot,pool[pendingToken]);pendingSlot=pendingToken=null;
          }
        }
        else if(slot!=null&&token!=null)set(+slot,pool[token]);
        else if(stamp&&token!=null)tool=+token;
        else if(stamp&&slot!=null)set(+slot,v[slot]===pool[tool]?null:pool[tool]);
        else if(slot!=null)active=+slot;
        else if(token!=null)set(active,pool[token]);
      },draw);
    }

    function trace(){
      const cipher=mode==='cipher';
      tip(cipher?'줄마다 한 소리씩 이으세요. 다시 누르면 지워져요.':
        '한 줄에 하나씩 이으세요.');
      layout(seq(N,i=>'<div class="fw-stop"><small>'+esc(labels[i])+'</small><div>'+opt(i).map((x,j)=>btn(esc(x),'data-node="'+i+'" data-j="'+j+'"')).join('')+'</div></div>')+threads);
      const all=[...field.querySelectorAll('[data-node]')];
      lines=()=>{
        const chosen=Array(N);
        for(const b of all){const i=+b.dataset.node,on=v[i]===opt(i)[b.dataset.j];b.classList.toggle('ink',on);if(on)chosen[i]=b}
        connect(field,[chosen]);progress();
      };lines();
      let last=-1;
      wire(field,(b,action)=>{
        const i=+b.dataset.node;if(!Number.isInteger(i)||action==='drop'||(action==='drag'&&i===last))return;
        last=i;const val=opt(i)[b.dataset.j];v[i]=action==='tap'&&v[i]===val?null:val;cue();lines();
      },()=>{last=-1;save();draw()},()=>{v=JSON.parse(previous)[0];draw()});
    }
    // Written testimony uses one active blank, not an all-answers pool.
    // The visible order is independent of the key. A selection is a draft
    // until the player explicitly checks the completed record.
    function testimony(){
      const pool=Array.from(new Set(opt(active))).sort((a,b)=>a.localeCompare(b,'ko'));
      const grid='style="grid-template-columns:repeat(auto-fit,minmax(min(100%,8.25em),1fr));gap:5px;touch-action:pan-y"';
      const keyStyle='style="min-height:44px;line-height:1.4;white-space:normal;touch-action:pan-y"';
      const title=esc(labels[active]);
      const filled=v.every(x=>x!==null);
      const action=root.closest('#modal')?.querySelector('#modal-actions .primary');
      if(action)action.hidden=!filled;
      tip(filled?'기록을 눌러 수정하거나 추리를 확인하세요.':'알맞은 조각을 눌러 기록하세요.');
      const head='<div data-place role="status" style="color:#214c42;font-weight:bold;word-break:keep-all;padding:4px 0">'+
        (active+1)+'. '+title+'</div>';
      const pieces=pool.map((x,j)=>btn(esc(x),'data-token="'+j+'" aria-pressed="'+(v[active]===x)+'" '+keyStyle,
        v[active]===x?'ink now':'')).join('');
      const rows=seq(N,i=>btn('<small>'+esc(labels[i])+'</small><b>'+esc(v[i]??'—')+'</b>',
        'data-slot="'+i+'" aria-pressed="'+(active===i)+'" aria-label="'+esc(labels[i]+' · '+(v[i]??'빈칸'))+'" '+keyStyle,
        (active===i?'now ':'')+(v[i]!=null?'ink':'')));
      layout(head+'<div class="fw-pieces" role="group" aria-label="'+title+'" '+grid+'>'+pieces+'</div>'+
        '<div class="fw-tabs" role="group" aria-label="기록 수정" '+grid+'>'+rows+'</div>');
      const options=field.querySelector('.fw-pieces');
      const jump=()=>{
        const first=options.querySelector('[aria-pressed="true"]')||options.firstElementChild;
        first?.focus({preventScroll:true});
        const tray=field.closest('.wb-tray');
        if(tray)tray.scrollTop=0;
        field.querySelector('[data-place]').scrollIntoView?.({block:'nearest',inline:'nearest'});
      };
      const choose=(j,i=active)=>{
        if(!ready||!options.isConnected||!opt(i).includes(pool[j]))return;
        const changed=v[i]!==pool[j];
        if(!changed&&i===active)return;
        if(changed){
          const empty=v[i]===null;
          v[i]=pool[j];active=i;
          if(empty&&v.includes(null))next();
          tick();
        }else active=i;
        draw();
        if(!v.includes(null)){
          field.querySelector('[data-slot="'+i+'"]')?.focus({preventScroll:true});
          field.querySelector('.fw-tabs')?.scrollIntoView?.({block:'nearest'});
        }else focusRecord();
      };
      focusRecord=jump;
      const buttons=[...options.children];
      buttons.forEach((b,j)=>{
        b.onclick=()=>choose(j);
        b.onkeydown=e=>{
          const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:1,ArrowUp:-1}[e.key];
          if(step){e.preventDefault();buttons[(j+step+buttons.length)%buttons.length].focus()}
        };
        // Support the shared 'document' demonstration. A scroll, drag off
        // the paper or lost capture never counts as selecting a choice.
        let press=null,suppress=false;
        b.onpointerdown=e=>{
          if(!e.isPrimary||e.button!==0)return;
          cancelPick();
          suppress=false;press={id:e.pointerId,x:e.clientX,y:e.clientY};
          cancelPick=()=>{press=null;suppress=true};
          try{b.setPointerCapture(e.pointerId)}catch{}
        };
        b.onpointermove=e=>{
          if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)suppress=true;
        };
        b.onpointercancel=b.onlostpointercapture=e=>{
          if(press?.id===e.pointerId)cancelPick();
        };
        b.onpointerup=e=>{
          if(press?.id!==e.pointerId)return;
          const end=document.elementFromPoint(e.clientX,e.clientY);
          press=null;cancelPick=()=>{};
          if(b.contains(end))return;
          suppress=true;
          const dest=end?.closest('[data-place],[data-slot]');
          if(dest&&field.contains(dest))choose(j,dest.hasAttribute('data-place')?active:+dest.dataset.slot);
        };
        b.addEventListener('click',e=>{
          if(e.detail&&suppress){e.preventDefault();e.stopImmediatePropagation()}
        },true);
      });
      for(const b of field.querySelectorAll('[data-slot]'))b.onclick=()=>{
        if(!ready||!options.isConnected)return;
        active=+b.dataset.slot;draw();focusRecord();
      };
    }
    let focusRecord,cancelPick=()=>{};
    const stopPicking=()=>cancelPick();
    const otherContact=e=>{if(!e.isPrimary)cancelPick()};
    const interruptions=['orientationchange','resize','pagehide','blur'];
    if(paper){
      interruptions.forEach(name=>window.addEventListener(name,stopPicking));
      window.addEventListener('pointerdown',otherContact,true);
    }
    function dossier(){
      if(paper)return testimony();
      const shutter=mode==='shutter',pool=opt(active);
      tip(shutter?'손잡이나 화살표로 단서를 가운데 맞춰 고정하세요.':
        '빈칸과 조각을 차례로 누르거나 조각을 끌어 놓으세요.');
      let idx=Math.max(0,pool.indexOf(v[active]));
      if(shutter){
        layout(tabs()+'<div class="fw-port"><small>'+esc(labels[active])+'</small><div class="fw-roller">'+btn('‹','aria-label="앞 단서"')+'<strong></strong>'+btn('›','aria-label="뒤 단서"')+'</div><input aria-label="관찰창 위치" type="range" min="0" max="'+(pool.length-1)+'" value="'+idx+'"><small class="fw-num"></small></div>'+btn('이 위치에 고정','data-set','fw-set'));
        bindSlots();const input=field.querySelector('input');
        const sync=()=>{input.value=idx;field.querySelector('strong').textContent=pool[idx];field.querySelector('.fw-num').textContent=(idx+1)+' / '+pool.length;};
        const shutterControl=bindRange(()=>{idx=+input.value;sync()},cue);
        field.querySelectorAll('.fw-roller button').forEach((b,i)=>b.onclick=()=>shutterControl.move((idx+(i?1:-1)+pool.length)%pool.length));
        field.querySelector('[data-set]').onclick=()=>{set(active,pool[idx]);draw()};return;
      }
      // 함께 놓이는 다른 항목은 해당 칸에서 실제로 허용된 조각만 보여 준다.
      const pieces=Array.from(new Set(v.flatMap((_,i)=>opt(i)))).sort((a,b)=>a.localeCompare(b,'ko'));
      layout(tabs()+'<div class="fw-pieces">'+pieces.map((x,j)=>btn(esc(x),'data-token="'+j+'"',v.includes(x)?'spent':'')).join('')+'</div>');
      wire(field,(b,a,from)=>{
        if(a!=='tap'&&a!=='drop')return;
        const j=b.dataset.token??from?.dataset.token, i=+(b.dataset.slot??from?.dataset.slot??active);
        if(j==null){active=i;return}
        if(!opt(i).includes(pieces[j])){tip('그 조각은 이 항목과 맞지 않아요. 다른 칸에 대 보세요.');return}
        set(i,pieces[j]);
      },draw);
    }
    function panel(){
      const bars=L.id==='bar', roses=!fixed;
      const cols=roses?4:bars?3:2;
      const cells=roses?12:bars?6:opt(0).length;
      const at=i=>roses?[String(1+Math.floor(i/4)),String(1+i%4)]:bars?[opt(0)[i%3],opt(1)[Math.floor(i/3)]]:[opt(0)[i]];
      tip(bars?'창살 세 개에서 위쪽 또는 아래쪽을 직접 짚으세요.':roses?'맨틀을 마주 본 방향에서 해당 장미를 누르세요.':'해당 위치의 판을 눌러 표시하세요.');
      const rose=svg(54,54,seq(8,i=>'<ellipse transform="rotate('+45*i+' 27 27)" cx="27" cy="15" rx="7" ry="11" stroke="#b09051" fill="#672f22"/>')+dots(27,27,7,'#c6964c'));
      layout('<div class="fw-cells" style="--cols:'+cols+'">'+seq(cells,i=>btn((roses?rose:bars?'┃':'◇')+'<small>'+esc(at(i).join(' · '))+'</small>','data-cell="'+i+'"',at(i).every((x,k)=>v[k]===x)?'now':''))+'</div>');
      field.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{v=at(i);tick();draw()});
    }
    function instrument(){
      const compass=mode==='compass', twin=(!compass&&(N===6||fixed)),width=twin?N/2:N,group=Math.floor(active/width),off=group*width;
      let unit=compass?0:fixed?active%2:active<off+width-2?0:1;
      const part=()=>fixed?[active,active+1]:unit?[off+width-2,off+width]:[off,off+width-2];
      const digits=u=>fixed?[v[off+u]]:v.slice(u?off+width-2:off,u?off+width:off+width-2);
      const read=u=>parseInt(digits(u).join(''),10)||0;
      const span=()=>compass?8:fixed?(unit?60:12):unit?60:width===3?10:24;
      let value=compass?Math.max(0,opt(0).indexOf(v[active])):read(unit);
      const unitText=()=>compass?opt(0)[value]:String(value).padStart(2,'0')+(unit?'분':'시');
      const allowed=()=>!fixed||compass||opt(off+unit).some(x=>parseInt(x,10)===value);
      const ring=compass?8:12;
      const hand=(angle,len,color,w)=>'<path d="M100 110V'+(100-len)+'" transform="rotate('+angle+' 100 100)" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/>';
      const face=svg(200,200,dots(100,100,98,'#805a32')+dots(100,100,94,'#e7c483')+dots(100,100,91,'#203332')+
        seq(compass?32:60,i=>'<path d="M100 12v'+(i%(compass?4:5)?3:8)+'" stroke="#d3af75" transform="rotate('+i*(compass?11.25:6)+' 100 100)"/>')+
        seq(ring,i=>'<text x="'+(100+66*Math.sin(i*Math.PI*2/ring))+'" y="'+(105-66*Math.cos(i*Math.PI*2/ring))+'" fill="#f6e6c3" font-size="13" text-anchor="middle">'+(compass?esc(opt(0)[i]):i||12)+'</text>')+'<g class="needles"></g>');
      tip(compass?'바늘을 끌어 방향을 기록하세요.':!fixed&&width===4?'오전·오후를 확인하고 시침과 분침을 차례로 고정하세요.':'시침과 분침을 차례로 돌려 고정하세요.');
      layout((compass?tabs():'<div class="fw-tabs">'+seq(twin?4:2,i=>{
        const k=fixed?i:Math.floor(i/2)*width+(i%2?width-2:0),p=fixed?[v[i]]:v.slice(k,k+(i%2?Math.min(2,width-1):width-2));
        return btn('<small>'+(twin?(i<2?'시작 ':'끝 '):'')+(i%2?'분침':'시침')+'</small>'+(p.includes(null)?'—':esc(p.join(''))),'data-slot="'+k+'"',i===group*2+unit?'now':'')
      })+'</div>')+'<div class="fw-face">'+face+'</div><div class="fw-roller">'+btn('−','aria-label="이전 눈금"')+'<strong></strong>'+btn('＋','aria-label="다음 눈금"')+'</div>'+
        (!compass&&!fixed&&width===4&&!unit?btn('오전 / 오후 전환','data-half'):'')+btn('고정','data-set','fw-set'));
      bindSlots();
      const f=field.querySelector('.fw-face'),out=field.querySelector('strong'),ok=field.querySelector('[data-set]');
      function sync(){
        const m=unit?value:read(1),h=unit?read(0):value;
        f.querySelector('.needles').innerHTML=(compass?hand(value*45,59,'#ee6645',5):hand(h*30+m*.5,40,unit?'#e6ce9e':'#ef7249',6)+hand(m*6,55,unit?'#ef7249':'#e6ce9e',3))+dots(100,100,5,'#f3c16d');
        out.textContent=unitText();ok.disabled=!allowed();
      }
      const options=()=>compass||!fixed?null:opt(off+unit).map(x=>parseInt(x,10));
      const choose=x=>{const pool=options();if(pool)x=pool.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);if(value!==x)cue();value=x;sync()};
      if(!allowed())value=options()[0];
      field.querySelectorAll('.fw-roller button').forEach((b,i)=>b.onclick=()=>{
        const a=options(),d=i?1:-1;
        choose(a?a[(a.indexOf(value)+d+a.length)%a.length]:(value+span()+d)%span());
      });
      const half=field.querySelector('[data-half]');if(half)half.onclick=()=>choose((value+12)%24);
      function angle(e){
        const r=f.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
        if(Math.hypot(dx,dy)<10)return;
        const steps=compass?8:unit&&!fixed?60:12;
        let k=Math.round((Math.atan2(dx,-dy)/Math.PI/2+1)*steps)%steps;
        if(unit&&fixed)k*=5;
        if(!unit&&span()===24&&value>=12)k+=12;
        if(k<span())choose(k);
      }
      f.onpointerdown=e=>{f.setPointerCapture(e.pointerId);angle(e)};
      f.onpointermove=e=>{if(f.hasPointerCapture(e.pointerId))angle(e)};
      ok.onclick=()=>{
        if(compass)set(active,opt(active)[value]);
        else{
          const [i,end]=part();if(fixed)v[i]=opt(i).find(x=>parseInt(x,10)===value);
          else v.splice(i,end-i,...String(value).padStart(end-i,'0'));
          active=end%N;tick();
        }draw();
      };sync();
    }
    function calendar(){
      // 쇼와 9년의 기록. 시차나 일광절약시간이 날짜 계산에 개입하지 않는다.
      const [sm,sd]=Number(G.Play?.cur?.n)===1?[2,11]:[3,18];
      const day=(m,d)=>Date.UTC(1934,m-1,d)/86400000;
      const start=day(sm,sd);
      const daysIn=m=>day(m+1,1)-day(m,1);
      // 기존 입력에서 덜 채운 두 자리를 한 자리로 읽거나 2월 31일을 3월로 넘기지 않는다.
      // 화면에서만 유효하지 않은 칸을 비운다. 날짜를 새로 찍기 전까지 원래 초안은 둔다.
      const pair=i=>v[i]==null||v[i+1]==null?null:Number(String(v[i])+v[i+1]);
      const mm=pair(0),dd=pair(2);
      const badMonth=mm!=null&&(mm<1||mm>12);
      const badDay=dd!=null&&(dd<1||dd>(mm==null||badMonth?31:daysIn(mm)));
      if(badMonth)v.fill(null);
      else if(badDay)v.fill(null,2);
      let month=pair(0)??sm;
      const drawMonth=()=>{
        const days=daysIn(month);
        const offset=new Date(Date.UTC(1934,month-1,1)).getUTCDay();
        const chosen=v.includes(null)?null:day(pair(0),pair(2));
        const header=sm+'월 '+sd+'일이 첫날';
        const pending=badMonth||badDay?'달력에 없는 날짜예요. 다시 짚으세요.':'내릴 날을 짚으세요';
        const tally=chosen==null?pending:chosen<start?'화환을 달기 전입니다':(chosen-start+1)+'일째';
        const grid=seq(7,i=>'<b aria-hidden="true">'+'일월화수목금토'[i]+'</b>')+
          seq(offset,()=>'<span></span>')+seq(days,i=>{
            const d=i+1,pos=day(month,d),picked=chosen===pos;
            const cls=[pos===start?'w-start':'',chosen!=null&&pos>=start&&pos<=chosen?'w-range':'',picked?'ink':''].join(' ');
            return btn(d,'data-day="'+d+'" aria-pressed="'+picked+'" aria-label="'+month+'월 '+d+'일'+(pos===start?' 화환을 단 날':'')+'"',cls);
          });
        layout('<div class="fw-roller">'+btn('‹','aria-label="지난달"')+'<strong aria-live="polite">'+month+'월</strong>'+btn('›','aria-label="다음 달"')+'</div>'+
          '<div class="w-summary" role="status">'+header+' · '+tally+'</div><div class="fw-month w-month">'+grid+'</div>');
        field.querySelectorAll('.fw-roller button').forEach((b,i)=>b.onclick=()=>{
          month=(month+(i?12:10))%12+1;
          cue();drawMonth();
          field.querySelectorAll('.fw-roller button')[i].focus({preventScroll:true});
        });
        field.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{
          const d=b.dataset.day;
          v=(String(month).padStart(2,'0')+d.padStart(2,'0')).split('');
          tick();drawMonth();
          field.querySelector('[data-day="'+d+'"]').focus({preventScroll:true});
        });
      };
      tip('단 날에 테두리가 있습니다. 달을 넘겨 내릴 날에 도장을 찍으세요.');drawMonth();
    }
    function scale(){
      const max=N===3?250:10**N-1,min=N===3?100:0;
      let value=v.includes(null)?min:+v.join('');
      // Keep one invitation above the ruler. The live tip remains available
      // for a contradiction instead of repeating the record button's label.
      tip('');
      root.querySelector('.fw-top b').textContent='자를 움직이세요.';
      layout('<div class="fw-rule"><div></div></div><input aria-label="측정값" type="range" min="'+min+'" max="'+max+'" value="'+value+'"><div class="fw-roller">'+btn('−','aria-label="한 칸 낮게"')+'<strong></strong>'+btn('＋','aria-label="한 칸 높게"')+'</div>'+btn('눈금 기록','data-set','fw-set'));
      const input=field.querySelector('input');
      if(key==='01.4.height')input.setAttribute('aria-label','추정 신장, 단위 센티미터');
      if(key==='14.3.sec')input.setAttribute('aria-label','순사 도착 시간, 단위 초');
      const steps=field.querySelectorAll('.fw-roller button');
      // Keep the graduations continuous, but never draw a fraction of a
      // number at either end (e.g. 138 appearing to read 38).
      const strip=field.querySelector('.fw-rule div');
      strip.innerHTML=seq(13,()=>'<span></span>');
      const cells=Array.from(strip.children);
      let radius=0;
      const marks=()=>{
        cells.forEach((cell,i)=>{
          const distance=i-6,n=value+distance;
          const label=Math.abs(distance)<=radius&&n>=min&&n<=max?String(n):'';
          if(cell.textContent!==label)cell.textContent=label;
        });
      };
      lines=()=>{
        const pitch=cells[6].offsetWidth;
        radius=pitch?Math.max(0,Math.floor((strip.clientWidth/pitch-1)/2)):0;
        marks();
      };
      lines();
      const sync=()=>{
        value=+input.value;
        steps[0].disabled=value===min;
        steps[1].disabled=value===max;
        marks();
        const unit=key==='01.4.height'?' cm':key==='14.3.sec'?'초':'';
        const reading=String(value).padStart(N,'0')+unit;
        input.setAttribute('aria-valuetext',reading);
        field.querySelector('strong').textContent=reading+(v.join('')===String(value).padStart(N,'0')?' ✓':'');
      };
      const measure=bindRange(sync);
      steps.forEach((b,i)=>b.onclick=()=>measure.move(value+(i?1:-1)));
      field.querySelector('[data-set]').onclick=()=>{v=String(value).padStart(N,'0').split('');tick();sync()};
    }
    function signal(){
      tip('종을 필요한 횟수만큼 치고 한 묶음씩 기록하세요. 다섯 번부터는 연타입니다.');
      layout(tabs()+btn(svg(160,130,'<path d="M17 103Q33 92 38 52Q45 7 80 12Q117 9 122 52Q125 92 143 103Z" fill="#b17a37" stroke="#5d411d" stroke-width="5"/><path d="M23 94H137M42 42H118" stroke="#f2cf84" stroke-width="4"/>'+dots(80,111,10,'#714b23'))+'<b>'+(pressed>=5?'연타':pressed+'타')+'</b>','data-bell','fw-bell')+btn('한 묶음 기록','data-set','fw-set'));
      bindSlots();
      undo.disabled=!pressed&&!history.length;
      undo.textContent=pressed?'한 타 취소':'되돌리기';
      field.querySelector('[data-set]').disabled=!pressed;
      const bell=field.querySelector('[data-bell]');
      bell.disabled=pressed>=5;
      bell.setAttribute('aria-label','종 치기 · '+(pressed>=5?'연타':pressed+'타'));
      bell.onclick=()=>{pressed=Math.min(pressed+1,5);G.Sound.play('signalBell');draw()};
      field.querySelector('[data-set]').onclick=()=>{if(!pressed)return;set(active,pressed===5?'연타':pressed+'타');pressed=0;draw()};
    }
    // 배운 점자만 표시한다. 다섯 줄의 메모는 추리 입력과 분리하여 방을 나가도 유지한다.
    function attachBraille(){
      const c=G.Play?.cur;
      if(c?.themeId!=='17-nisen-douka'||c.n!==6||!['first','msg'].includes(L.id))return;
      if(!c.st.flags?.got_tenji&&!c.st.inv?.includes('tenji')){
        field.insertAdjacentHTML('beforebegin','<p class="br-lesson">점자표가 필요하면 안마사에게 배워 오세요.</p>');
        return;
      }
      const sheet=c.stage.items?.angou?.look||'',lesson=c.stage.items?.tenji?.look||'';
      const groups=sheet.match(/<div class="paper">([^<]+)<\/div>/)?.[1].split(',').map(x=>x.trim()).filter(Boolean);
      const table=lesson.match(/<table class="tenji">[\s\S]*?<\/table>/)?.[0];
      if(!table||groups?.length!==75)return;
      // The codebook is the one the player collected, never an answer or a
      // decoded sentence. Read one cell on demand and assemble the word by hand.
      const sounds=new Map();
      const chart=document.createElement('div');
      chart.innerHTML=table;
      let role='';
      for(const cell of chart.querySelectorAll('th,td')){
        if(cell.tagName==='TH'){role=cell.textContent.trim();continue}
        const code=cell.querySelector('small')?.textContent;
        const sound=cell.firstChild?.textContent?.trim().split(/\s+/)[1];
        if(code&&sound)sounds.set(code,{role,sound});
      }
      const dots=word=>[...word].map(x=>'①②③④⑤⑥'['나무아미타불'.indexOf(x)]).join('');
      if(groups.some(word=>!sounds.has(dots(word))))return;
      const first=L.id==='first', scratch=c.st.brailleNotes ||= {};
      root.querySelector('.fw-top b').textContent=first?'첫 지명 해독':'심부름 쪽지';
      // Inclusive group numbers on this particular slip. The missing spans
      // are the particles and verbs printed on the transcribing sheet.
      const spans=first?[[1,2],[3,5],[6,7]]:[[1,7],[19,26],[30,42],[62,75]];
      const heads=first?['첫 글자','둘째 글자','끝 글자']:['행선지','가게','받을 물건','주문 명의'];
      if(!first&&c.st.flags?.first&&opt(0).includes(scratch.place)&&v.every(x=>x==null)&&!Array.isArray(state.hand)){
        v[0]=scratch.place;
        redo();
      }
      const ref=document.createElement('details');
      ref.className='br-desk';
      ref.innerHTML='<summary>원문과 점자표 · 해독 메모</summary>'+
        '<div class="br-legend">왼쪽 ①나 ②무 ③아<br>오른쪽 ④미 ⑤타 ⑥불</div>'+
        (first?'':'<div class="br-lines">'+seq(5,i=>btn((i+1)+'줄','data-line="'+i+'"'))+'</div>')+
        '<div class="br-groups"></div>'+
        '<label class="br-note"><span></span><input maxlength="80" type="text" autocomplete="off" placeholder="읽은 소리를 적으세요"></label>'+
        '<p class="br-rules">첫소리 ㅇ은 생략합니다. ⑥ 다음에 첫소리가 오면 된소리표, 모음이 오면 ㅅ입니다.</p>'+
        '<div class="br-chart" role="region" tabindex="0" aria-label="첫소리, 모음, 받침 점자표">'+table+'</div>';
      field.after(ref);
      const note=ref.querySelector('input');
      let line=first?0:Math.max(0,Math.min(4,Number.isInteger(scratch.line)?scratch.line:0));
      function cells(bank,start,end,example=false){
        // Only the current sound is turned over. Previously studied groups
        // remain in the player's own notes. Do not prefill a new response.
        bank.innerHTML=groups.slice(start,end).map((word,j)=>
          btn('','data-group="'+(j+start)+'" style="line-height:1.4;min-height:44px;touch-action:pan-y"')).join('');
        const show=idx=>{
          for(const b of bank.querySelectorAll('[data-group]')){
            const n=+b.dataset.group,on=n===idx,word=groups[n],code=dots(word);
            const {role,sound}=sounds.get(code);
            const read=on?(code==='⑥'&&sounds.get(dots(groups[n+1]||''))?.role==='첫소리'?'된소리표':role+' '+sound):'';
            b.setAttribute('aria-pressed',String(on));
            b.setAttribute('aria-label',(n+1)+'번째 묶음 '+word+' '+code+' '+read);
            b.innerHTML='<b>'+esc(word)+'</b><br>'+esc(code)+(read?'<br>'+esc(read):'');
          }
        };
        for(const b of bank.querySelectorAll('[data-group]'))b.onclick=()=>show(+b.dataset.group);
        show(example?0:-1);
      }
      function showLine(i){
        line=i;
        if(!first)scratch.line=i;
        ref.querySelectorAll('[data-line]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.line===i)));
        cells(ref.querySelector('.br-groups'),15*i,first?7:15*(i+1));
        ref.querySelector('.br-note span').textContent=(i+1)+'줄 메모';
        note.value=typeof scratch[i]==='string'?scratch[i].slice(0,80):'';
      }
      ref.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{showLine(+b.dataset.line);G.Save.persist()});
      note.oninput=()=>{scratch[line]=note.value.slice(0,80)};
      note.onchange=()=>G.Save.persist();
      showLine(line);
      return function transcribe(){
        if(first&&v.every(Boolean))scratch.place=v.join('');
        const i=active,[start,end]=spans[i],full=v.every(Boolean);
        tip(full?'기록을 짚어 수정하세요.':'묶음을 누르면 점 아래에 소리가 보여요.');
        const optionStyle='style="min-height:44px;line-height:1.5;touch-action:pan-y;word-break:keep-all;white-space:normal"';
        const grid='style="display:grid;gap:5px;grid-template-columns:repeat(auto-fit,minmax(min(100%,'+(first?'3em':'8em')+'),1fr))"';
        const row=seq(N,j=>btn('<b>'+heads[j]+'</b><br>'+esc(v[j]||'—'),
          'data-slot="'+j+'" aria-pressed="'+(i===j)+'" '+optionStyle,i===j?'now':''));
        const choices=opt(i).map((x,j)=>btn(esc(x),'data-read="'+j+'" aria-pressed="'+(v[i]===x)+'" '+optionStyle,v[i]===x?'ink':'')).join('');
        const hint=first&&i===0?'미는 점 ④예요. 옆 묶음의 모음을 붙이세요.':
          (first?'':'쪽지에서 이 부분을 옮기세요.');
        layout('<section class="br-desk" aria-label="해독대" style="margin:0">'+
          '<strong role="status">'+heads[i]+' · '+start+'~'+end+'번째 묶음</strong>'+
          (hint?'<p class="br-rules">'+hint+'</p>':'')+'<div class="br-groups"></div>'+
          '<div role="group" aria-label="'+heads[i]+' 입력" '+grid+'>'+choices+'</div>'+
          '<hr><div role="group" aria-label="해독 기록 수정" '+grid+'>'+row+'</div></section>');
        field.className='fw-field br-transcript';
        cells(field.querySelector('.br-groups'),start-1,end,first&&i===0);
        const focus=()=>{
          const heading=field.querySelector('strong');
          heading.tabIndex=-1;heading.focus({preventScroll:true});
          heading.scrollIntoView?.({block:'nearest',inline:'nearest'});
        };
        for(const b of field.querySelectorAll('[data-slot]'))b.onclick=()=>{active=+b.dataset.slot;draw();focus()};
        for(const b of field.querySelectorAll('[data-read]'))b.onclick=()=>{
          if(!ready||!b.isConnected||active!==i)return;
          const value=opt(i)[+b.dataset.read];
          if(v[i]===value)return;
          v[i]=value;
          if(v.includes(null))next();
          tick();draw();focus();
        };
        G.Typeset?.apply(field);
      };
    }
    const readBraille=attachBraille();
    // Labels and punctuation occupy no answer slots. Keep the stored digits
    // and validation identical to the classic dial.
    function measuredFields(){
      let i=0;
      const fields=L.measure.fields.map(([label,pattern])=>{
        const cells=[...pattern].map(ch=>{
          if(ch!=='#')return '<b aria-hidden="true">'+esc(ch)+'</b>';
          const k=i++;
          return btn(esc(v[k]??'·'),'data-slot="'+k+'" aria-label="'+esc(labels[k])+' '+esc(v[k]??'빈칸')+'" style="width:clamp(36px,10vw,46px);min-height:44px;font-size:19px"',(k===active?'now ':'')+(v[k]!==null?'ink':''));
        }).join('');
        return '<div role="group" aria-label="'+esc(label)+'" style="min-width:0"><small style="display:block;font-size:14px;padding:4px 0">'+esc(label)+'</small><span style="display:inline-flex;align-items:center;gap:3px">'+cells+'</span></div>';
      }).join('');
      return '<div class="fw-measures" style="display:flex;flex-wrap:wrap;justify-content:space-evenly;gap:7px">'+fields+'</div>';
    }
    function keys(){
      const letters=mode==='code';
      tip(letters?'활자를 눌러 문장을 조판하세요. 수정할 자리를 먼저 누를 수 있습니다.':'빈칸을 고르고 아래 숫자 키로 값을 찍으세요.');
      layout((L.measure?measuredFields():letters?'<div class="fw-type">'+seq(N,i=>btn(v[i]||'·','data-slot="'+i+'"',i===active?'now':''))+'</div>':tabs())+
        '<div class="fw-keys '+(letters?'letters':'')+'">'+[...(letters?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':'1234567890')].map(x=>btn(x,'data-char="'+x+'"')).join('')+'</div>');
      bindSlots();field.querySelectorAll('[data-char]').forEach(b=>b.onclick=()=>{set(active,b.dataset.char);draw()});
    }
    const modes={route,timeline,stamp:board,link:board,place:board,cipher:trace,trail:trace,file:dossier,shutter:dossier,panel,clock:instrument,compass:instrument,calendar,scale,signal,ledger:keys,code:keys};
    // A model has no access to the answer. Only an explicit transcription
    // becomes a move; several values stamped together undo in one step.
    const model=mode==='rebuild'?G.Recon187:G.Instruments186;
    function project(entries){
      if(!entries?.length||entries.some(([i,w])=>!Number.isInteger(i)||i<0||i>=N||!validValue(i,w)))return;
      const next=v.slice();
      for(const [i,w] of entries){
        if(L.distinct){
          const j=next.indexOf(w);
          if(j>=0&&i!==j)next[j]=opt(j).includes(next[i])?next[i]:null;
        }
        next[i]=w;
      }
      return next;
    }
    const sameSetup=()=>!rebuild||JSON.stringify(setup)===JSON.stringify(experiment?.setup?.()??null);
    function record(entries){
      if(!ready||!root.isConnected)return;
      const next=project(entries);
      if(!next)return;
      if(rebuild&&next.every((x,i)=>x===v[i])&&sameSetup())return controls?.showSaved();
      if(rebuild)setup=experiment?.setup?.()??null;
      v=next;
      pendingSlot=pendingToken=null;
      redo();tick();draw();
      // The record and model share v. Reveal the remaining work only after a
      // deliberate transcription, never when looking around or on restored data.
      if(!['02.4.glue','13.9.holbein'].includes(key)&&v.includes(null))root.showRecord?.();
    }
    // Recon's transcriber only builds entries from the live device. Give
    // it a scratch destination, then route only a real submission to record.
    // Reading a preview cannot persist a move, tick, or check an answer.
    let draft;
    const preview=rebuild&&!!root.ownerDocument;
    const experiment=model?.mount(root,key,c,state,opt,preview?entries=>{draft=entries}:record);
    const draw=()=>{
      if(readBraille)readBraille();
      else if(mode==='rebuild'){
        tip('');
      }
      else if(mode==='study'){
        layout('');tip(v.some(Boolean)?'기록한 가설 · '+v.map(w=>G.Studies186.label(key,c.st.inv,w)||'—').join(' / '):'대조한 뒤 가설을 기록하세요.');
      }
      else if(mode==='shadow'||mode==='rail'){
        layout('');tip(v[0]?'기록한 가설 · '+v[0]:'조사한 내용을 모형에서 시험한 뒤 기록하세요.');
      }
      else if(drawer)tools.dials({layout,field,opt,v,labels,set,draw,tip});
      else if(tools&&mode==='switches')tools.levers({layout,field,opt,v,labels,set,draw,tip,active,apparatus,select:i=>{active=i;draw()}});
      else if(modes[mode])modes[mode]();
      else if(['thread','splice','press'].includes(mode)){
        G.Workbench.render({mode,field,opt,v,active,labels,btn,esc,draw,set,layout,tip,bindSlots,tabs});
        if(mode==='splice'){
          // Reuse the film renderer so the frame, accessible name and
          // splice lever all return to the same place after cancellation.
          const shuttle=field.querySelector('.wb-shuttle'),seek=shuttle?.oninput;
          if(seek){
            shuttle.oninput=null;
            bindRange(()=>seek.call(shuttle),()=>{});
          }
        }
      }
      else G.Studio.render({mode,v,opt,labels,active,set,draw,tip,field,layout,tabs,bindSlots,btn,esc,seq,wire,state,save,bindRange,id:L.id});
      if(key!=='19.5.genko'||c?.st?.seen?.genko)G.VisualEvidence?.decorate(field,G.Play?.cur,L.id,v,active);
      if(mode!=='rebuild'&&mode!=='scale'&&!paper)G.Experience?.field(root,coaching,mode);
      experiment?.sync(v.slice(),active);progress();lines();
      if(rebuild)controls?.update(v,priorHand(),restoredHand);
    };
    const obs=new ResizeObserver(()=>{root.layoutTrial?.();lines()});obs.observe(field);
    if(rebuild)obs.observe(root);
    // All apparatus have direct tap targets. Retain typing only for free text.
    foot.innerHTML=btn('되돌리기','data-undo')+btn('비우기','data-clear')+
      (L.type==='text'?btn('키보드로 입력','data-classic'):'');
    const undo=foot.querySelector('[data-undo]');
    if(mode==='rebuild'){
      undo.textContent='기록 취소';
      if(visual)root.querySelector('.r187-observed').insertAdjacentHTML('beforeend',visual);
    }
    undo.disabled=true;
    undo.onclick=()=>{
      if(mode==='signal'&&pressed>0){pressed--;draw();cue();return}
      if(!history.length)return;
      const [before,cross,origin]=JSON.parse(history.pop());
      setup=origin??null;
      const changed=v.findIndex((x,i)=>before[i]!==x);
      v=before;
      if(cross)state.cross=cross;else delete state.cross;
      if(changed>=0)active=changed;else redo();
      ledgerPage=sectionOf(active);
      pendingSlot=pendingToken=null;pressed=0;
      save(true);draw();previous=snapshot();cue();
    };
    foot.querySelector('[data-clear]').onclick=()=>{
      if(rebuild&&!v.some(x=>x!=null))return;
      setup=null;
      v.fill(null);
      if(!rebuild)experiment?.clear?.();
      delete state.cross;active=pressed=ledgerPage=0;pendingSlot=pendingToken=null;tick();draw()
    };
    if(preview){
      const ink=field.querySelector('[data-ink]'),transcribe=ink.onclick;
      const collect=()=>{
        draft=null;
        if(!ink.disabled)transcribe();
        return draft;
      };
      ink.onclick=()=>record(collect());
      controls=trialControls(root,field,foot,labels,key,()=>project(collect()),sameSetup);
      undo.disabled=!history.length;
    }
    draw();previous=snapshot();ready=true;
    const dispose=()=>{
      ready=false;ruler?.dispose();obs.disconnect();apparatus?.stop();experiment?.dispose();controls?.dispose();
      if(paper){
        cancelPick();
        interruptions.forEach(name=>window.removeEventListener(name,stopPicking));
        window.removeEventListener('pointerdown',otherContact,true);
      }
    };
    return {read:()=>v.includes(null)?null:v.slice(),
      consistent:()=>experiment?.supports?.(setup)??true,
      objection:experiment?.objection,dispose,win:()=>{
      delete state.trial187;delete state.priorHand190;delete state.handSetup197;
      dispose();root.classList.add('fw-win');root.inert=true;delete state.cross;delete state.model186;delete state.tower186;tip(drawer?'세 글자가 한 줄에 맞았다. 고리가 풀렸다.':tower?'빛과 소리가 그날 밤의 기록과 맞아떨어졌다.':({route:'흩어진 자국이 하나의 동선으로 이어졌다.',link:'단서와 증언이 맞아떨어졌다.',stamp:'기록을 모두 분류했다.',timeline:'마지막 조각까지 제자리를 찾았다.',clock:'시각이 맞아떨어졌다.',place:'모든 조각이 제자리를 찾았다.'})[mode]||'추리가 맞았다. 수첩에 기록했다.');delete state.hand;
    }};
  }

  // Offset rim and cut-out heel register distinguish an impression from the tracing paper.
  function sole(color,outline,damaged,trace=false){
    const studs=[[0,-53],[-14,-46],[14,-46],[-19,-29],[19,-29],[-15,-10],[15,-10],[-12,32],[12,32],[-12,51],[12,51]];
    const silhouette='M-20 -44C-11 -69 13 -69 21 -44Q30 -23 17 2L13 21H-14L-18 3Q-29 -21 -20 -44ZM-15 26H15L17 52Q0 68 -17 52Z';
    return '<path d="'+silhouette+'" transform="translate(1 2)" fill="'+(trace?'#26170520':'#d2a874')+'"/>'+
      '<path d="'+silhouette+'" fill="'+color+'" stroke="'+outline+'" stroke-width="1.7"/>'+
      '<path d="'+silhouette+'" fill="none" stroke="'+(trace?'#215248':'#ca9663')+'" stroke-width=".8" stroke-dasharray="2 1.4" transform="scale(.87 .92)"/>'+
      studs.map(([x,y],i)=>damaged&&i===10?'':trace?'<circle cx="'+x+'" cy="'+y+'" r="3.2" fill="none" stroke="'+outline+'" stroke-width="1.4"/>':dots(x,y+1,2.8,'#d4a97a')+dots(x,y,2.7,'#26190f')).join('')+
      seq(4,i=>'<path d="M-10 '+(-36+i*10)+'l10 5 10 -5" stroke="'+outline+'" stroke-width="1.5" fill="none"/>')+
      '<path d="M-7 35h14m-14 4h14m-14 4h14" stroke="'+outline+'" opacity=".65"/>';
  }
  function printBed(p,rubbing=false){
    let a=3103;
    const rand=()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296);
    const stone=()=>{const x=rand()*290,y=rand()*202,r=.5+rand()**3*4;
      return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+Math.floor(rand()*180)+') scale('+r.toFixed(2)+')" opacity=".6"><path d="M-1 .3L-.5 -.5 .5 -.7 1 0 .6 .55 -.6 .7Z" fill="#4e3626"/><path d="M-1 .3L-.5 -.5 .5 -.7 1 0 -.25 -.17Z" fill="#ddb582"/></g>'};
    const grit=seq(100,stone);
    const clay='<defs><radialGradient id="print-clay"><stop stop-color="#c79661"/><stop offset="1" stop-color="#62472f"/></radialGradient><linearGradient id="rub"><stop stop-color="#efe8be"/><stop offset="1" stop-color="#fcf6cf"/></linearGradient><pattern id="fine-ash" width="41" height="53" patternUnits="userSpaceOnUse">'+seq(50,i=>dots(+(rand()*41).toFixed(1),+(rand()*53).toFixed(1),i%4===0?.84:.48,i%2?'#271d15':'#fbdfa5'))+'</pattern></defs>';
    const ground=clay+'<path fill="url(#print-clay)" d="M0 0H290V202H0Z"/>'+grit+
      '<path fill="url(#fine-ash)" opacity=".36" d="M0 0H290V202H0Z"/>';
    if(rubbing)return ground;
    return ground+'<path d="M0 37L110 30 124 165 1 174Z" fill="#26191033"/><path fill="url(#rub)" d="M0 32L107 26 121 161 0 169Z"/><path d="M8 38L102 32 115 155 8 162Z" fill="none" stroke="#aa8450" stroke-width=".7"/>'+
      (p.id==='pout'?dots(245,66,3.7,'#6e2116')+dots(249,72,1.6,'#691710')+dots(240,61,1.4,'#841b0f'):'')+
      '<path d="M153 184h114v9H153Z" fill="#ead4a1"/>'+seq(28,i=>'<path d="M'+(154+i*4)+' 184v'+(i%5===0?7:3)+'" stroke="#412b19"/>');
  }
  // A rubbing belongs to the print it came from. Crossing the middle in one
  // stroke and tapping the two halves are equivalent. Never award on preview.
  function rubPrint(p,done,back){
    const owner=G.Play.cur,{st}=owner;
    if(p.id!=='pin'&&p.id!=='pout')return;
    const marks=(st.rubbings??={}),valid=()=>owner===G.Play.cur&&!st.flags.bootPair;
    let mask=(marks[p.id]|0)&3,stop=false,drag=null,update;
    const graphite=seq(57,i=>'<path d="M'+(179+(i*29%21))+' '+(38+i*2.38)+'l'+(63+(i*71%17))+' -12" stroke="#383529" stroke-width="1.5" opacity=".'+(1+i%3)+'"/>');
    const view=svg(290,202,printBed(p,true)+
      '<g transform="translate(76 100) rotate(-10) scale(1.19)">'+sole('#76583a','#31251c',true)+'</g>'+
      '<path d="M144 10L284 10 284 192 144 192Z" fill="#f4e8bd" stroke="#39271d"/>'+
      '<path d="M148 14H280V188H148Z" fill="url(#fine-ash)" opacity=".22"/>'+
      '<path d="M150 116H278" stroke="#956d39" stroke-dasharray="4 4"/>'+
      '<defs><clipPath id="br-toe"><path d="M147 15H281V116H147Z"/></clipPath>'+
      '<clipPath id="br-heel"><path d="M147 116H281V187H147Z"/></clipPath></defs>'+
      '<g fill="none" stroke="#866b4d" stroke-width="2" opacity=".4"><path d="M193 64l20 -19 20 19m-40 77 20 19 20 -19"/></g>'+
      ['toe','heel'].map((kind,i)=>'<g data-patch="'+(1<<i)+'" clip-path="url(#br-'+kind+')">'+graphite+
        '<g transform="translate(214 88) scale(1.22)">'+sole('#f8f2d5ae','#2e4240',true,true)+'</g></g>').join('')+
      '<path fill="#edc84b" stroke="#472f1e" d="M111 164l28 -128 8 2 -28 128 -9 11Z"/><path fill="#3e311d" d="M110 177l1 -9 5 1Z"/>');
    const finish=()=>{
      if(!valid()||stop||drag||mask!==3)return;
      stop=true;done();
    };
    G.UI.modal({title:'장화 본뜨기',cls:'print-lab boot-rub',
      html:'<p>발끝과 뒤축을 종이에 옮겨요.</p><div class="fw-print">'+view+'</div><p class="fw-verdict" role="status"></p>',
      back:()=>{if(!stop&&valid()){stop=true;back?.()}},
      actions:[{label:'발끝',keep:true,onClick:()=>update(1)},{label:'뒤축',keep:true,onClick:()=>update(2)},
        {label:'본 뜨기',primary:true,keep:true,onClick:finish}],
      after:body=>{
        const art=body.querySelector('svg'),status=body.querySelector('.fw-verdict');
        const buttons=body.closest('#modal').querySelectorAll('#modal-actions button');
        const render=m=>{
          art.querySelectorAll('[data-patch]').forEach(g=>g.setAttribute('visibility',(+g.dataset.patch&m)?'visible':'hidden'));
          buttons[0].setAttribute('aria-pressed',!!(m&1));buttons[1].setAttribute('aria-pressed',!!(m&2));
          buttons[2].disabled=m!==3||!!drag;
          status.textContent=['위아래로 문지르거나 눌러요.','뒤축이 아직 희미하다.','발끝이 아직 희미하다.','뒤축에 징이 빠진 자리가 있다.'][m];
          G.Typeset?.apply(status);
        };
        update=part=>{
          if(stop||drag||!valid()||!art.isConnected)return;
          const next=mask|part;
          if(next!==mask){marks[p.id]=mask=next;G.Save.persist();G.FX?.tick?.()}
          render(mask);
        };
        const cancel=()=>{if(drag){drag=null;render(mask)}};
        const move=e=>{
          if(drag?.id!==e.pointerId)return;
          const p=art.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
          const {x,y}=p.matrixTransform(art.getScreenCTM().inverse());
          drag.out=x<0||x>290||y<0||y>202;
          if(!drag.out)drag.patches|=y<116?1:2;
          render(drag.out?mask:mask|drag.patches);
        };
        art.onpointerdown=e=>{
          if(stop||drag||e.isPrimary===false||e.button!==0)return;
          drag={id:e.pointerId,patches:0};art.setPointerCapture(e.pointerId);move(e);
        };
        art.onpointermove=move;
        art.onpointerup=e=>{
          if(drag?.id!==e.pointerId)return;
          move(e);
          if(drag.out)return cancel();
          const parts=drag.patches;drag=null;update(parts);
        };
        art.onpointercancel=art.onlostpointercapture=cancel;
        render(mask);
      }});
  }

  function comparePrint(p,done,onMatch,back){
    const owner=G.Play.cur,source=owner.st.flags.bootSource;
    const {st}=owner;
    if(!['pin','pout'].includes(source)||source===p.id||st.flags.bootPair||!['pin','pout','bush','hedge','pmess'].includes(p.id)||
        (p.id==='bush'&&!st.flags['bush.open']))return back?.();
    // A pre-rubbing save still contains its source tracing. Reveal its pencil
    // impressions before laying it on the second print, without losing cards.
    if(st.rubbings?.[source]!==3)return rubPrint({id:source},()=>{
      if(G.Play.cur===owner)comparePrint(p,done,onMatch,back);
    },back);
    const drafts=(st.printPositions??={}),key=source+'-'+p.id;
    const same=p.id!=='pmess',dest={x:201,y:98,a:({pin:12,pout:-18,hedge:42,bush:-48,pmess:12})[p.id]??12};
    const saved=drafts[key];
    const pos=saved&&[saved.x,saved.y,saved.a].every(Number.isFinite)&&((saved.a-dest.a)%30===0)?
      {...saved}:{x:59,y:96,a:dest.a+(p.id==='bush'?60:p.id==='pout'?90:-60)};
    const persist=()=>{if(owner===G.Play.cur&&!ended){drafts[key]={...pos};G.Save.persist()}};
    const print=(x,y,a,s)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+s+'</g>';
    const ground=print(dest.x,dest.y,dest.a,sole('#755c42','#36271e',same))+
      (same?'':'<g opacity=".58">'+print(215,99,-28,sole('#937959','#423326',false))+'</g>');
    const lens='<g class="heel-zoom" visibility="hidden"><path d="M112 111L'+(dest.x+12*Math.cos(dest.a*Math.PI/180)-51*Math.sin(dest.a*Math.PI/180))+' '+(dest.y+51*Math.cos(dest.a*Math.PI/180)+12*Math.sin(dest.a*Math.PI/180))+'" stroke="#ffda7c" stroke-width="1.6"/>'+print(dest.x,dest.y,dest.a,'<circle cx="12" cy="51" r="9" stroke="#ffe296" stroke-width="2" fill="none"/>')+
      '<circle cx="65" cy="99" r="54" fill="#352716" stroke="#c7a863" stroke-width="2"/><circle cx="65" cy="99" r="49" fill="#966844" stroke="#fff3cd"/>'+
      '<path d="M32 74H98L101 117Q65 144 29 117Z" stroke="#241905" stroke-width="3" fill="#4b3521"/><path d="M50 91h30m-30 5h30m-30 5h30" stroke="#a07e51" stroke-width="2"/>'+
      dots(42,84,6,'#141512')+dots(88,84,6,'#141512')+dots(42,112,6,'#141512')+'<circle cx="88" cy="112" r="10" fill="none" stroke="#ffe58b" stroke-width="2.5" stroke-dasharray="4 2"/></g>';
    const view=svg(290,202,printBed(p)+ground+'<g class="fw-sole">'+sole('#fffbd688','#144441',true,true)+'<g class="br-handle"><path d="M0 -51Q-36 -48 -32 5" stroke="#234540" fill="none" stroke-dasharray="3 3"/><circle cx="-32" cy="5" r="20" fill="transparent"/><circle cx="-32" cy="5" r="11" stroke="#f6e5b1" fill="#23544e"/><path d="M-38 5a6 6 0 1 0 5 -6m1 -3 -4 4 5 2" fill="none" stroke="#fff6cd" stroke-width="2"/></g></g>'+lens);
    let turn,ended=false,drag=null,returned=false;
    const leave=()=>{if(!returned&&owner===G.Play.cur){returned=true;done()}};
    G.UI.modal({title:p.name,cls:'print-lab',html:'<p>본을 포개고 손잡이를 돌려요.</p><div class="fw-print">'+view+'</div><p class="fw-verdict" role="status"></p>',
      back:()=>{
        if(owner!==G.Play.cur)return;
        if(ended)return leave();
        if(drag){Object.assign(pos,drag.saved);drag=null}
        persist();
        back?.();
      },
      actions:[{label:'↶ 왼쪽으로',keep:true,onClick:()=>turn(-30)},{label:'오른쪽으로 ↷',keep:true,onClick:()=>turn(30)}],
      after:body=>{
        const art=body.querySelector('.fw-print svg'),layer=art.querySelector('.fw-sole'),status=body.querySelector('.fw-verdict');
        function draw(release){
          const near=Math.hypot(pos.x-dest.x,pos.y-dest.y)<21;
          const aligned=(pos.a-dest.a)%360===0;
          if(release&&near){pos.x=dest.x;pos.y=dest.y}
          layer.setAttribute('transform','translate('+pos.x+' '+pos.y+') rotate('+pos.a+')');
          const angle=((pos.a-dest.a)%360+360)%360;
          status.textContent=near?(angle===180?'발끝과 뒤축이 뒤바뀌었다.':angle>90&&angle<270?'뒤축의 징이 발끝 쪽에 있다.':'발끝이 어긋나 징이 겹치지 않는다.'):
            aligned?'방향이 맞아도 뒤축이 떨어져 있다.':'본을 끌거나 자국을 눌러요.';
          if(release)persist();
          if(near&&aligned){
            status.textContent=release?(same?'뒤꿈치의 빈 징 자리가 포개진다.':'겹친 자국이 너무 많다.'):'이대로 손을 떼어 보세요.';
            if(release&&!ended){
              ended=true;delete drafts[key];art.querySelector('.br-handle').setAttribute('visibility','hidden');cue();
              if(same){art.querySelector('.heel-zoom').setAttribute('visibility','visible');onMatch?.();}
              setTimeout(()=>{if(owner===G.Play.cur&&art.isConnected&&G.UI.isOpen()){G.UI.hide();leave()}},window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?0:same?1240:740);
            }
          }
        }
        turn=delta=>{if(!ended&&!drag&&owner===G.Play.cur&&art.isConnected){pos.a+=delta;cue();draw(true)}};
        function point(e){
          const b=art.getBoundingClientRect();
          return [(e.clientX-b.left)*290/b.width,(e.clientY-b.top)*202/b.height];
        }
        function track(e){
          if(!drag||drag.id!==e.pointerId)return;
          const [x,y]=point(e);
          drag.out=x<0||x>290||y<0||y>202;
          if(drag.out){Object.assign(pos,drag.saved);draw(false);return}
          if(drag.handle){
            if(Math.hypot(x-pos.x,y-pos.y)<12)return;
            const t=Math.atan2(y-pos.y,x-pos.x)-drag.angle;
            pos.a=drag.saved.a+30*Math.round(t*6/Math.PI);
          }else{
            pos.x=Math.max(56,Math.min(230,x-drag.dx));pos.y=Math.max(61,Math.min(141,y-drag.dy));
          }
          draw(false);
        }
        art.onpointerdown=e=>{
          if(e.isPrimary===false||e.button!==0||ended||drag||owner!==G.Play.cur)return;
          const [x,y]=point(e),grab=e.target.closest('.fw-sole')||Math.hypot(x-pos.x,y-pos.y)<27;
          drag={id:e.pointerId,handle:!!e.target.closest('.br-handle'),angle:Math.atan2(y-pos.y,x-pos.x),
            dx:grab?x-pos.x:0,dy:grab?y-pos.y:0,saved:{...pos}};
          art.setPointerCapture(e.pointerId);track(e);
        };
        art.onpointermove=track;
        art.onlostpointercapture=art.onpointercancel=()=>{if(drag){Object.assign(pos,drag.saved);drag=null;draw(false)}};
        art.onpointerup=e=>{if(drag?.id!==e.pointerId)return;track(e);if(drag.out)return art.onpointercancel();drag=null;draw(true)};
        draw(false);
      }});
  }
  return {modeOf,isRecord,bind,comparePrint,rubPrint};
})();
