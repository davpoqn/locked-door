// 마지막 우편마차. 조사 결과와 훈련 이력은 각 방의 저장과 함께 보관한다.
window.G=window.G||{};
G.Post=(()=>{
  const id='00-tutorial', $=k=>document.getElementById(k);
  const book=()=>G.Save.theme(id);
  const isCase=c=>c?.themeId===id&&(c.n===2||c.n===3);
  const mail=()=>book().mail19;
  const live=c=>G.Play.cur===c;
  const save=()=>G.Save.persist();
  const hasKey=()=>!!mail()?.stamp; // Legacy callers used the folded slip as the key.
  const lines=[['7:20','산길'],['7:40','항구'],['8:00','강변'],['8:20','광장'],['8:40','언덕']];
  const marks=['해','새','별','달','잎'];
  const symbols=[
    '<circle cx="24" cy="24" r="9"/><path d="M24 4v6m0 28v6M4 24h6m28 0h6M10 10l4 4m20 20 4 4m0-28-4 4M14 34l-4 4"/>',
    '<path d="M5 15q15 0 19 12 4-16 20-15-12 6-19 23Q18 22 5 15Z"/>',
    '<path d="m24 5 5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1Z"/>',
    '<path d="M31 6a18 18 0 1 0 10 26A18 18 0 0 1 31 6Z"/>',
    '<path d="M12 37Q1 14 40 7q-1 33-28 30Zm-6 6 24-24"/>'
  ];
  const glyph=n=>'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[n]+'</svg>';
  const stamp=3,arrival='8:00',routes=['광장','산길','언덕','항구','강변'];
  const routeOf=i=>lines[i]?.[1],address=lines.find(row=>row[0]===arrival)[1];
  const seal=()=>'<span class="mail-seal">'+glyph(stamp)+'<span>'+marks[stamp]+'</span></span>';
  const dialFace='<svg class="mail-clock" aria-hidden="true" viewBox="0 0 96 96" stroke="currentColor" fill="none"><circle cx="48" cy="48" r="44" stroke-width="3"/>'+
    Array.from({length:12},(_,i)=>'<path d="M48 8v6" stroke-width="3" transform="rotate('+i*30+' 48 48)"/>').join('')+
    '<path d="M48 19V48L29 59" stroke-linecap="round" stroke-width="5"/><circle cx="48" cy="48" r="4" fill="currentColor"/></svg>';
  let card,prior,baseline,framed;
  function start(){
    const data=G.Save.data,t=book();
    // The office and post stop share a theme id. Do not carry the office key
    // into a different exercise or discard it when that exercise finishes.
    if(t.bag.inv.includes('key')){
      (t.office19||={}).key=t.bag.held==='key'?'held':'bag';
      t.bag.inv=t.bag.inv.filter(x=>x!=='key');
      if(t.bag.held==='key')t.bag.held=null;
    }
    if(data.postLesson==='done'&&!t.mail19?.again){
      delete t.mail19;delete t.states[2];delete t.states[3];
      t.journal=t.journal.filter(e=>e.n!==2&&e.n!==3);
    }
    // Pre-observation saves have no mail19. Never infer a stamp from seen.slip
    // once the new viewer has been entered, even after a force-quit.
    if(!t.mail19){
      const held=!!t.states[2]?.seen?.slip;
      t.mail19={again:data.postLesson==='done',look:held,walk:held,zoom:held,flip:held,
        stamp:held,inside:held&&!!t.states[3],wheels:[0,0]};
      if(held)t.journal=t.journal.filter(e=>e.n!==2&&e.n!==3);
    }
    if(data.postLesson!=='done')data.postLesson='started';
    delete data.mailStep;baseline=null;save();
    G.Play.start(id,t.mail19.inside?3:2);
  }
  // Only the committed view changes after walking or a manual drag.
  // An inspection, followed by closing the record, does not count.
  function track(c,m){
    const {fpx:x,fpz:z,yaw,viewPitch:pitch}=c.st;
    if(!Number.isFinite(x+z+yaw+pitch))return;
    if(baseline?.state!==c.st)baseline={state:c.st,x,z,yaw,pitch};
    const b=baseline;
    let changed=false;
    if(!m.look&&Math.hypot(yaw-b.yaw,pitch-b.pitch)>.045){m.look=true;changed=true}
    if(!m.walk&&Math.hypot(x-b.x,z-b.z)>.13){m.walk=true;changed=true}
    if(changed)save();
  }
  function tip(text,office=false){
    if(!card){
      card=document.createElement('div');card.id='post-guide';
      card.innerHTML='<p aria-live="polite"></p><button type="button"></button>';
      $('screen-play').appendChild(card);
    }
    card.hidden=!text||G.UI.blocking()||G.Menu?.isOpen||G.Space.magOn||G.Inspect.open;
    if(!text)framed=null;
    if(card.hidden)return;
    if(prior!==text+office){
      prior=text+office;
      const p=card.querySelector('p'),b=card.querySelector('button');
      p.textContent=text;G.Typeset?.apply(p);
      b.textContent=office?'그만하기':'서재로';
      b.onclick=()=>office?G.Tutorial.skip():G.Play.leave();
    }
  }
  // Play.tick follows the field draw. Measure the incoming guide while it
  // is invisible, frame its subject once, then reveal it after the next draw.
  // A later drag, opening the bag or rotating the phone never recentres it.
  function coach(c,text,target,office=false){
    tip(text,office);
    if(card.hidden)return;
    if(!target||!G.Space.practiceFocus){
      framed=null;card.style.visibility='';return;
    }
    if(framed?.room===c&&framed.target===target){
      if(card.style.visibility)card.style.visibility='';
      return;
    }
    card.style.visibility='hidden';
    if(G.Space.exploring)return;
    framed={room:c,target};
    if(!G.Space.practiceFocus(target))card.style.visibility='';
  }
  function field(m,office=false){
    if(!m.look)return '화면을 끌어 '+(office?'사무소를':'정류장을')+' 둘러보세요.';
    if(!m.walk)return '왼쪽 스틱을 밀어 걸어 보세요.';
  }
  function guide(c,m){
    const close=G.Space.practiceClose;
    if(c.n===2)return field(m)||(!m.stamp?
      close('slip')?'초록 벤치의 운행표를 눌러 보세요.':'스틱으로 초록 벤치에 다가가세요.':
      close('entry')?'분류실 문을 눌러 들어가세요.':'스틱으로 분류실 문에 다가가세요.');
    if(!m.checked&&!close('clock'))return '벽시계 가까이 걸어가세요.';
    if(!m.clock)return '벽시계를 눌러 도착 시각을 살펴보세요.';
    if(!m.checked)return '벽시계를 눌러 운행표와 대조하세요.';
    return close('ledger')?'책상 서랍을 눌러 보세요.':'스틱으로 책상에 다가가세요.';
  }
  function tick(c){
    if(!isCase(c)||!mail())return;
    const m=mail();
    if(c.n===2)track(c,m);
    const target=c.n===2?(field(m)?null:m.stamp?'entry':'slip'):m.checked?'ledger':'clock';
    coach(c,guide(c,m),target);
  }
  const sheet=(title,html,actions,after,cls='')=>{
    if(card)card.hidden=true;
    G.UI.modal({title,html,actions,after,cls:'mail04 '+cls,
      close:cls==='mail-end'?()=>{G.Screens.afterPractice=true;G.Screens.show('library')}:null});
    for(const e of [$('modal-title'),$('modal-body'),$('modal-actions')])G.Typeset?.apply(e);
  };
  const printed=()=>'<div class="mail-lines">'+lines.map(([time,route])=>'<div><time>'+time+'</time><span>'+route+'</span></div>').join('')+'</div>';
  function ticket(c){
    const m=mail();
    sheet('마지막 우편마차','<div class="mail-ticket" role="group" aria-label="운행표"><div class="mail-surface"></div></div><p class="mail-instruction" aria-live="polite"></p>',
      [{label:'',keep:true,primary:true}],body=>{
        const root=body.querySelector('.mail-ticket'),surface=root.firstElementChild;
        const note=body.querySelector('.mail-instruction'),action=$('modal-actions').firstElementChild;
        const gesture=G.Input.observeGesture(9),points=new Map();
        let scale=m.zoom?1.25:1,side=!!m.flip,dx=0,dy=0,pan=0;
        function render(){
          root.classList.toggle('back',side);
          root.dataset.side=side?'back':'front';
          const rubbed=m.rubbing||m.stamp;
          const blank='<span class="mail-seal mail-faint" aria-hidden="true"></span>';
          surface.innerHTML=side?'<div class="mail-back">'+(rubbed?seal():blank)+'<div>'+(rubbed?'우편국 소인':'눌린 자국')+'</div></div>':printed();
          note.textContent=!m.zoom?'두 손가락을 벌려 운행표를 확대하세요.':!side?'운행표를 옆으로 밀어 뒤집어 보세요.':
            !rubbed?'연필로 자국을 떠 보세요.':'도장을 눌러 수첩에 옮기세요.';
          action.textContent=!m.zoom?'확대하기':!side?'뒤집기':!rubbed?'본뜨기':'수첩에 옮기기';
          G.Typeset?.apply(note);
        }
        function panTo(){
          const bound=root.clientHeight*(scale-1)/2;
          pan=Math.max(-bound,Math.min(bound,pan));
          surface.style.transform='translateY('+pan+'px) scale('+scale+')';
        }
        function zoom(z){
          scale=Math.max(1,Math.min(2,z));panTo();
          if(!m.zoom&&scale>1.11){m.zoom=true;save();render()}
        }
        function flip(){
          if(!m.zoom)return zoom(1.35);
          side=!side;m.flip=side;save();scale=1;pan=0;panTo();
          if(!matchMedia('(prefers-reduced-motion:reduce)').matches)surface.animate?.(
            [{transform:'rotateY(88deg)'},{transform:'rotateY(0deg)'}],{duration:250,easing:'ease-out'});
          G.Sound?.play('rustle');render();
        }
        function stampPage(){
          if(!live(c)||!m.zoom||!side||!root.isConnected)return;
          if(!m.rubbing&&!m.stamp){
            m.rubbing=true;save();render();G.Sound?.play('rustle');
            if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
              root.querySelector('.mail-seal').animate?.(
                [{clipPath:'inset(0 0 100% 0)',opacity:.1},{clipPath:'inset(0)',opacity:1}],
                {duration:440,easing:'ease-out'});
            return;
          }
          m.stamp=true;save();G.Sound?.play('tap');G.UI.hide();
        }
        function primary(){if(!m.zoom)zoom(1.35);else if(side)stampPage();else flip()}
        action.onclick=primary;
        const reset=()=>{gesture.cancel();points.clear();dx=dy=0};
        root.addEventListener('pointerdown',e=>{
          if(e.button!==0)return;
          e.preventDefault();
          if(!points.size)dx=dy=0;
          points.set(e.pointerId,true);
          if(points.size>1)dx=dy=0;
          gesture.down(e.pointerId,e.clientX,e.clientY,'sheet');
          try{root.setPointerCapture(e.pointerId)}catch{}
        });
        root.addEventListener('pointermove',e=>{
          const v=gesture.move(e.pointerId,e.clientX,e.clientY);
          if(v?.kind==='zoom')zoom(scale*v.ratio);
          if(v?.kind==='look'){dx+=v.dx;dy+=v.dy;if(Math.abs(dy)>Math.abs(dx)){pan+=v.dy;panTo()}}
        });
        root.addEventListener('pointerup',e=>{
          if(!points.has(e.pointerId))return;
          const tap=gesture.up(e.pointerId,e.clientX,e.clientY,'sheet');
          points.delete(e.pointerId);
          if(tap==='tap'){
            const el=document.elementFromPoint(e.clientX,e.clientY);
            if(side&&el?.closest('.mail-seal'))stampPage();
            else if(!side)zoom(scale>1.1?1:1.35);
          }else if(!points.size&&Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy))flip();
          dx=dy=0;
        });
        for(const t of ['pointercancel','lostpointercapture'])root.addEventListener(t,e=>{if(points.has(e.pointerId))reset()});
        root.addEventListener('wheel',e=>{e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.002))},{passive:false});
        render();panTo();
      },'mail-view');
  }
  function notes(c,returnTo){
    if(!isCase(c)||!live(c))return;
    const m=mail();
    if(!m.stamp)return sheet('추리 수첩','<p>아직 옮겨 적은 기록이 없습니다.</p>',[{label:'돌아가기'}]);
    if(!m.clock)return sheet('추리 수첩',seal()+printed(),[{label:'돌아가기'}]);
    const compare=i=>routeOf(i)===address?'시계와 같은 시각이에요.':'시계와 시각이 달라요. 다시 대조해 보세요.';
    const line=m.checked?compare(m.choice):'도착 시각과 맞는 줄을 눌러 표시하세요.';
    sheet('추리 수첩','<div class="mail-pair"><div class="mail-evidence">'+dialFace+
      '<strong>도착 '+arrival+'</strong>'+seal()+'</div><div class="mail-choices">'+lines.map(([t,r],i)=>
      '<button type="button" data-row="'+i+'" aria-pressed="'+(m.choice===i)+'"><time>'+t+'</time><span>'+r+'</span></button>').join('')+
      '</div></div><p class="mail-instruction" aria-live="polite">'+line+'</p>',[
        {label:returnTo?'서랍으로':'덮기',primary:true,onClick:returnTo}
      ],body=>{
        const rows=body.querySelectorAll('[data-row]');
        rows.forEach((b,i)=>b.onclick=()=>{
          if(!live(c))return;
          m.checked=true;m.choice=i;save();
          rows.forEach((v,k)=>v.setAttribute('aria-pressed',String(k===i)));
          const p=body.querySelector('.mail-instruction');
          p.textContent=compare(i);G.Typeset?.apply(p);G.Sound?.play('rustle');
        });
      },'mail-notes');
  }
  function drawer(c,p,solve){
    const m=mail();
    const again=()=>{if(live(c))drawer(c,p,solve)};
    if(!m.clock||!m.checked)return sheet('책상 서랍','<p>'+p.look+'</p><p>'+
      (m.clock?'먼저 수첩에서 운행표와 시각을 대조하세요.':'시계가 멈추면 마지막 마차의 우편물을 넣는다.')+'</p>',
      m.clock?[{label:'수첩 펼치기',primary:true,onClick:()=>notes(c,again)}]:[{label:'돌아가기'}]);
    const wheel=(name,i)=>'<div class="mail-wheel"><b>'+name+'</b><button type="button" data-wheel="'+i+'" aria-label="'+name+' 바꾸기"></button></div>';
    sheet('책상 서랍','<div class="mail-lock">'+wheel('도장',0)+wheel('노선',1)+
      '<button type="button" class="mail-pull">당기기</button></div><p class="mail-instruction" aria-live="polite">바퀴를 누르거나 위아래로 밀어 맞춰 보세요.</p>',
      [{label:'수첩 펼치기',onClick:()=>notes(c,again)}],body=>{
        const message=body.querySelector('.mail-instruction'),knob=body.querySelector('.mail-pull');
        const wheels=body.querySelectorAll('[data-wheel]');
        let opened=false;
        function say(v){message.textContent=v;G.Typeset?.apply(message)}
        function turn(i,step){
          if(opened||!live(c))return;
          const values=i?routes:marks,n=(m.wheels[i]+step%values.length+values.length)%values.length;
          m.wheels[i]=n;
          wheels[i].innerHTML=(i?'':glyph(n))+'<span>'+values[n]+'</span>';
          wheels[i].setAttribute('aria-label',(i?'노선 ':'도장 ')+values[n]+' 바꾸기');
          if(step){save();G.Sound?.play('tap');say('맞춘 뒤 손잡이를 당겨 보세요.')}
        }
        function pull(){
          if(opened||!live(c)||!knob.isConnected)return;
          const [sealIndex,route]=m.wheels;
          if(sealIndex===stamp&&routes[route]===address){
            opened=true;G.Sound?.play('keyturn');G.UI.hide();solve(p);return;
          }
          G.Sound?.play('knock');
          say(routeOf(m.choice)!==address?'표시한 줄과 도착 시각을 대조해 보세요.':'걸쇠가 남았으니 도장과 노선을 따로 살펴보세요.');
          if(!matchMedia('(prefers-reduced-motion:reduce)').matches)knob.animate?.(
            [{transform:'translateY(0)'},{transform:'translateY(5px)'},{transform:'translateY(0)'}],{duration:215});
        }
        let owner=null,blocked=false;
        function swipe(el,step,pullOnly){
          let x0=0,y0=0,moved=false;
          el.onpointerdown=e=>{
            if(e.button!==0)return;
            if(owner!==null){blocked=true;return}
            owner=e.pointerId;x0=e.clientX;y0=e.clientY;blocked=moved=false;
            try{el.setPointerCapture(owner)}catch{}
          };
          el.onpointermove=e=>{
            if(e.pointerId!==owner||blocked)return;
            const d=y0-e.clientY,x=Math.abs(e.clientX-x0);
            if(x>10&&x>Math.abs(d)){blocked=true;return}
            if(Math.abs(d)>=9)moved=true;
            const delta=Math.trunc(d/34);
            if(!pullOnly&&delta){step(delta);y0-=delta*34}
          };
          el.onpointerup=e=>{
            if(e.pointerId!==owner)return;
            owner=null;
            const dx=e.clientX-x0,dy=e.clientY-y0;
            if(!blocked&&((!moved&&Math.hypot(dx,dy)<9)||(pullOnly&&dy>20&&dy>Math.abs(dx))))step(1);
            moved=false;
          };
          el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId===owner){owner=null;blocked=true;moved=false}};
          el.onclick=e=>{if(!e.detail)step(1)};
        }
        wheels.forEach((w,i)=>{
          turn(i,0);
          swipe(w,s=>turn(i,s),false);
          w.onkeydown=e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();turn(i,e.key==='ArrowUp'?1:-1)}};
        });
        swipe(knob,pull,true);
      },'mail-drawer');
  }
  function interact(c,p,solve){
    if(!isCase(c))return false;
    const m=mail();if(!m)return false;
    save();
    if(c.n===2&&p.id==='slip')ticket(c);
    else if(c.n===2&&p.id==='entry'){
      const missing=field(m)||(!m.stamp&&'먼저 벤치의 운행표를 살펴보세요.');
      if(missing)sheet('분류실 문','<p>'+missing+'</p>',[{label:'돌아가기'}]);
      else {m.inside=true;save();G.Play.start(id,3)}
    }else if(c.n===3&&p.id==='clock'){
      m.clock=true;save();
      sheet('벽시계','<div class="mail-evidence">'+dialFace+'<p>'+p.look+'</p></div>',
        [{label:'수첩에서 대조하기',primary:true,onClick:()=>notes(c)}]);
    }else if(c.n===3&&p.id==='ledger')drawer(c,p,solve);
    else return false;
    return true;
  }
  function help(c){
    sheet('다음 한 걸음','<p>'+guide(c,mail())+'</p>',[{label:'계속 조사'}]);
  }
  function confident(){
    (G.Save.data.how2||={}).walkYellow=true;
  }
  function exit(done){
    if(card)card.hidden=true;
    if(!done){save();return G.Screens.show('library')}
    confident();
    const t=book(),s=G.Save.data;
    s.postLesson='done';delete s.mailStep;
    delete t.mail19;delete t.states[2];delete t.states[3];
    t.journal=t.journal.filter(e=>e.n!==2&&e.n!==3);save();
    G.FX?.solve();
    sheet('서랍 안의 악보','<div class="mail-score" aria-hidden="true"><i>♩</i><i>♪</i><i>♫</i><i>♩</i><i>♪</i></div>'+
      '<p>접힌 악보 사이에 편지가 끼워져 있다.</p><div class="paper">첫 무대에 서는 딸에게.\n떨리면 <span style="white-space:nowrap">맨 앞줄을</span> 보렴. 아빠가 앉아 있을게.</div><p>첫 음이 울리기 전, 소녀는 <span style="white-space:nowrap">맨 앞줄을</span> 보고 웃었다.</p>',
      [{label:G.Themes.picksLeft()?'책 고르기':'서재로',primary:true}],null,'mail-end');
    // A fast drawer pull can leave the following touch without a click.
    // Retain the native button action. Retry only a completed single tap on
    // the same live letter, never a swipe, cancellation or a new screen.
    const button=$('modal-actions').firstElementChild,tap=G.Input.observeGesture();
    button.onpointerdown=e=>{if(e.button===0)tap.down(e.pointerId,e.clientX,e.clientY,'letter')};
    button.onpointermove=e=>tap.move(e.pointerId,e.clientX,e.clientY);
    button.onpointercancel=tap.cancel;
    button.onpointerup=e=>{
      const same=button.contains(document.elementFromPoint(e.clientX,e.clientY));
      if(tap.up(e.pointerId,e.clientX,e.clientY,same?'letter':null)!=='tap')return;
      setTimeout(()=>{
        if(button.isConnected&&!$('modal').hidden&&$('modal').classList.contains('mail-end'))button.click();
      },100);
    };
  }
  return {isCase,hasKey,start,interact,tick,notes,help,exit,track,tip,coach,field,confident};
})();
