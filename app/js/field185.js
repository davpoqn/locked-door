// Hand-operated instruments. Only the lock controller judges the player's hypothesis.
window.G=window.G||{};
G.Field185=(()=>{
  const esc=x=>G.UI.esc(String(x??''));
  const button=(attr,label)=>'<button type="button" '+attr+'>'+label+'</button>';
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const tick=()=>G.FX?.tick?.();
  const still=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const mod=(n,m)=>((n%m)+m)%m;
  const arranged=new WeakMap();
  const movable=new Set('press thread splice strike shutter tracks trail faceprint cloth switches wheel'.split(' '));
  const ordered=new Set(['03.1.report','03.7.inside','07.12.tide','08.1.sabo','10.4.origin','10.6.tsurube','12.0.placard']);
  function hash(text){
    let h=0x811c9dc5;
    for(const ch of text)h=Math.imul(h^ch.charCodeAt(0),0x01000193);
    h=Math.imul(h^(h>>>16),0x85ebca6b);
    return (h^(h>>>13))>>>0;
  }
  // Keep the order of measurements, dates and authored physical instruments.
  // Do not sort in CSS: tab order, drag hit testing and visible order must agree.
  function arrange(row,seed){
    if(row.length<2||row.every(x=>/^(?:약 )?\d/.test(x))||row.every(x=>/째$/.test(x))||
      row.every(x=>/^(지난봄|추분 무렵|사건 전날|반년 전|한 달 전|어젯밤)$/.test(x)))return row.slice();
    const list=row.slice();
    for(let j=list.length-1;j>0;j--){
      const i=hash(seed+'/'+j)%(j+1);
      [list[j],list[i]]=[list[i],list[j]];
    }
    return list;
  }
  function prepare(L,key,mode,state){
    if(L.type!=='choice'||!movable.has(mode)||ordered.has(key))return;
    // The field, legacy dials and assistive controls share one set of rows.
    // Replace only the option lists, never a shared source array or saved word.
    if(!arranged.has(L)){
      const src=L.labels.map((_,i)=>L.slotOptions?.[i]||L.options);
      const rows=src.map((row,i)=>arrange(row,key+'/'+i));
      L.slotOptions=rows;
      arranged.set(L,src);
    }
    // A crossed-out statement was the only input saved by position before 185.
    if(mode==='strike'&&!state.crossOrder185){
      const src=arranged.get(L);
      if(state.cross)for(const [i,marks] of Object.entries(state.cross)){
        if(src[i]&&Array.isArray(marks))state.cross[i]=marks.map(j=>L.slotOptions[i].indexOf(src[i][j])).filter(j=>j>=0);
      }
      state.crossOrder185=1;
    }
  }

  function observations(c){
    if(c?.themeId!=='01-yellow-room'||c.n!==1)return {};
    const st=c.st||{},flags=st.flags||{},seen=st.seen||{};
    const found=id=>!!G.Cards?.defOf?.(c.themeId,'r1-'+id);
    return {bush:seen.bush&&flags['bush.open']&&found('bush'),pin:seen.pin&&found('pin'),
      pout:seen.pout&&found('pout'),hedge:seen.hedge&&found('hedge'),gravel:seen.steps&&found('gravel'),
      scuff:seen.pmess,boot:flags.bootPair};
  }
  function notes(c,key){
    const flags=c?.st?.flags||{},seen=c?.st?.seen||{};
    if(key==='10.6.tsurube'){
      const facts=[
        seen.azu&&'시험소 기록　51분 32초에 빛이 멈추고 34초에 꺼졌다.',
        seen.azu&&'가자마의 증언　유리와 쇳소리에 깼다. 두 번 이름을 부른 뒤 땅이 울렸다.',
        seen.plan&&'단면도　원통은 30 m. 추는 80관 이상.',
        c?.st?.inv?.includes('measured')&&'잰 밧줄과 끈　각각 26 m.'
      ].filter(Boolean);
      return '<section class="f-lab">'+towerArt()+'</section>'+
        (facts.length?'<details class="f-notes"><summary>관측 기록 대조</summary>'+facts.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>':'');
    }
    if(key==='11.4.drawer'&&c?.themeId==='11-shinri-shiken'&&c.n===4){
      const parts=[
        seen.kori&&['수색 조서','“작은 새 이름으로 해 두었다.”'],
        flags.letter&&['시집 사이의 편지','“오라버니, 작은 새에게 제 이름을 붙여 주셨다지요.”'],
        flags.photo&&['사진 뒷면','누이 시즈코 열여섯']
      ].filter(Boolean);
      if(!parts.length)return '';
      return '<div class="f-papers">'+parts.map(([title,text])=>'<details class="f-notes"><summary>'+esc(title)+'</summary><p>'+esc(text)+'</p></details>').join('')+'</div>';
    }
    if(key==='01.1.route'){
      const o=observations(c);
      const notes=[
        o.pout&&'붉은 얼룩이 섞인 자국에는 보폭이 길다.',
        o.scuff&&'계단 앞에서는 여러 켤레가 뒤섞였다.',
        o.bush&&'꺾인 가지 안쪽에는 두 발이 나란하다.',
        o.boot&&'겹쳐 본 두 자국은 같은 쪽의 징이 비었다.',
        o.hedge&&'낙엽이 덮인 도랑에는 미끄러진 흔적이 있다.',
        o.pin&&'벽 쪽으로 향한 발끝이 유난히 깊다.',
        o.gravel&&'자갈은 여러 번 밟혀 단단해졌다.'
      ].filter(Boolean);
      if(notes.length)return '<details class="f-notes"><summary>현장의 흔적 대조</summary>'+notes.map(s=>'<p>'+s+'</p>').join('')+'</details>';
    }
    return '';
  }
  // Etched plan. No connecting stroke or footprint appears for an unseen clue.
  function garden(c){
    const o=observations(c);
    const boot=(x,y,a,rust=false)=>'<g transform="translate('+x+' '+y+') rotate('+a+')" fill="'+(rust?'#8e3426':'#59452f')+'"><path d="M-3 -1q-1 -8 3 -8t3 8l-1 2h-4ZM-2 3h4v3h-4Z"/><circle cx="-1" cy="-5" r=".8" fill="#eddcb8"/></g>';
    const tree=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r+')" fill="#8c9368" stroke="#56633e" stroke-width=".8"><path d="M-7 -4q-4 -8 4 -9q3 -5 8 0q10 -3 8 6q7 4 0 10q0 10 -8 8q-5 6 -11 0q-8 1 -6 -7q-5 -6 5 -8Z"/><path d="M-11 4l9 7m-11 -11l15 12m-13 -15l17 14m-15 -17l18 15M-8 -10l19 15" fill="none"/></g>';
    return '<defs><pattern id="fp-stone" width="11" height="7" patternUnits="userSpaceOnUse"><path fill="#9f8355" d="M0 1l3 1 -2 2ZM6 1h3v2H6ZM4 5l3 1 -2 1Z"/></pattern><pattern id="fp-roof" width="7" height="7" patternTransform="rotate(37)" patternUnits="userSpaceOnUse"><path d="M0 0V7" stroke="#746148" stroke-width="1.6"/></pattern></defs>'+
      '<path fill="#8da59c" stroke="#566f69" d="M0 0H99Q79 19 82 32Q62 78 0 60Z"/><g fill="none" stroke="#637f75">'+seq(4,i=>'<path d="M3 '+(35+i*6)+'q19 1 38 -5"/>')+'</g>'+
      '<path fill="#ccb88c" d="M147 28H301V180H147Z"/><path d="M147 28H301V180H147ZM228 28V98H301M161 157H226V180" fill="url(#fp-roof)" stroke="#5a4730" stroke-width="3"/>'+
      '<path d="M166 50h29v12h-29zM260 131h28v26h-28z" fill="#b59f72" stroke="#776043"/>'+
      '<path stroke="#80603f" d="M174 32v53m6 -53v53m6 -53v53" fill="none"/><g fill="none" stroke-width="18"><path d="M0 294L118 240L229 211M120 240L136 166" stroke="#c1ac82"/><path d="M0 294L118 240L229 211M120 240L136 166" stroke="url(#fp-stone)"/></g>'+
      '<path d="M44 81L119 71L135 43" stroke="#6a774d" stroke-width="11" stroke-dasharray="3 1.8" fill="none"/>'+
      tree(19,156,1.15)+tree(41,148,.95)+tree(67,162,1.15)+tree(217,277,.86)+tree(284,254,.94)+tree(269,237,.68)+
      '<path d="M278 10l7 16 -7 -5 -7 5z" fill="#634328"/><path d="M278 11v23" stroke="#634328"/>'+
      (o.bush?boot(211,250,-42)+boot(221,241,-42):'')+(o.pin?boot(123,181,11)+boot(136,168,22):'')+
      (o.pout?boot(104,135,-39,true)+boot(84,105,-40,true)+'<path fill="#8d352e" d="M89 119l2 5 -4 -1zM98 128l2 4 -3 1z"/>':'')+
      (o.hedge?'<path d="M68 73l-17 -10m23 8l-21 -15" stroke="#79592f" stroke-width="2" stroke-linecap="round"/>':'')+
      (o.scuff?boot(272,217,29)+boot(265,219,153)+boot(272,226,55):'');
  }

  // A short tap advances to the neighbour. Holding and rolling the drum
  // previews every detent but commits only once, on release.
  function dials({layout,field,opt,v,labels,set,draw,tip}){
    tip('바퀴를 밀거나 위아래 글자를 누르세요. 가운데를 누르면 글자판이 열려요.');
    const wheel=i=>'<div class="f-drum" data-drum="'+i+'" role="group" aria-label="'+esc(labels[i])+'">'+
      [-1,0,1].map(step=>button('data-step="'+step+'"','<span></span>')).join('')+'</div>';
    const palette=i=>'<div class="f-chars" role="group" aria-label="'+esc(labels[i])+' 글자판" hidden>'+
      opt(i).map((x,j)=>button('data-node="'+i+'" data-j="'+j+'" aria-pressed="'+(v[i]===x)+'"',esc(x))).join('')+'</div>';
    layout('<div class="f-escutcheon"><div class="f-yoke" aria-hidden="true"></div><div class="f-dials">'+
      seq(3,wheel)+'</div></div>'+seq(3,palette));
    const drums=[...field.querySelectorAll('.f-drum')],palettes=[...field.querySelectorAll('.f-chars')];
    const focus=(i,step)=>field.querySelector('[data-drum="'+i+'"] [data-step="'+step+'"]')?.focus({preventScroll:true});
    function commit(i,j,step,keyboard){
      set(i,opt(i)[j]);draw();
      if(keyboard)focus(i,step);
      if(!still())field.querySelector('[data-drum="'+i+'"]')?.animate?.([
        {transform:'translateY('+(step>0?5:-5)+'px)'},{transform:'translateY(0)'}
      ],{duration:140,easing:'ease-out'});
    }
    palettes.forEach((p,i)=>p.querySelectorAll('button').forEach(b=>{
      b.onclick=e=>commit(i,+b.dataset.j,0,e.detail===0);
    }));
    for(let i=0;i<3;i++){
      const drum=drums[i],pool=opt(i),current=pool.indexOf(v[i]);
      const controls=[...drum.querySelectorAll('button')];
      const seam=hash('drum/'+i)%pool.length;
      const idx=delta=>current<0?(delta===0?-1:mod(seam+delta-(delta>0?1:0),pool.length)):mod(current+delta,pool.length);
      function paint(offset){
        const mid=idx(offset);
        controls.forEach(b=>{
          const step=+b.dataset.step,j=mid===-1?idx(step):mod(mid+step,pool.length);
          b.firstElementChild.textContent=j<0?'—':pool[j];
          b.setAttribute('aria-label',labels[i]+' '+(j<0?'미정':pool[j])+(step?' 선택':' · 글자판'));
        });
      }
      paint(0);
      let drag=null;
      for(const b of controls){
        const step=+b.dataset.step;
        if(!step)b.setAttribute('aria-expanded','false');
        b.onclick=e=>{
          if(step){commit(i,idx(step),step,e.detail===0);return}
          const opening=palettes[i].hidden;
          palettes.forEach((p,j)=>{
            p.hidden=!(j===i&&opening);
            drums[j].querySelector('[data-step="0"]').setAttribute('aria-expanded',String(!p.hidden));
          });
          if(opening&&e.detail===0)palettes[i].querySelector('button').focus({preventScroll:true});
        };
      }
      drum.onkeydown=e=>{
        if(e.key==='ArrowUp'||e.key==='ArrowDown'){
          e.preventDefault();const diff=e.key==='ArrowDown'?1:-1;
          commit(i,idx(diff),+e.target.dataset.step,true);
        }
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault();focus(mod(i+(e.key==='ArrowRight'?1:-1),3),+e.target.dataset.step);
        }
      };
      drum.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return;
        drag={id:e.pointerId,y:e.clientY,step:0,started:false};
      };
      drum.onpointermove=e=>{
        if(drag?.id!==e.pointerId)return;
        const dy=drag.y-e.clientY;
        if(!drag.started&&Math.abs(dy)<8)return;
        if(!drag.started){drum.setPointerCapture(e.pointerId);drag.started=true}
        const step=clamp(Math.round(dy/28),-pool.length,pool.length);
        if(step!==drag.step){drag.step=step;paint(step);tick()}
        drum.style.setProperty('--slip',clamp(step*28-dy,-14,14)+'px');
      };
      drum.onpointercancel=drum.onlostpointercapture=e=>{
        if(drag?.id!==e.pointerId)return;
        // Transferring implicit touch capture from the tapped button to the
        // rotating drum also bubbles a lost-capture event from that button.
        if(e.type==='lostpointercapture'&&e.target!==drum)return;
        drag=null;paint(0);drum.style.removeProperty('--slip');
      };
      drum.onpointerup=e=>{
        if(drag?.id!==e.pointerId)return;
        const d=drag;drag=null;
        if(d.started){
          if(d.step)commit(i,idx(d.step),d.step,false);
          else{paint(0);drum.style.removeProperty('--slip')}
        }
      };
    }
  }

  // A single rack of detents replaces the long stack of levers. The indexed
  // tabs always remain available so any hypothesis can be revised alone.
  function levers({layout,field,opt,v,labels,set,draw,tip,active,apparatus,select}){
    tip(apparatus?'재생해 보고 번호를 눌러 가설을 고치세요.':
      '손잡이를 밀거나 보기를 누르세요.');
    const stations=labels.map((label,i)=>button('data-station="'+i+'" aria-label="'+esc(label)+' · '+esc(v[i]??'미정')+'" aria-pressed="'+(i===active)+'" class="'+(i===active?'now ':'')+(v[i]!=null?'f-set':'')+'"',
      '<b>'+(i+1)+'</b><span>'+esc(label)+'</span>')).join('');
    const bank=labels.map((label,i)=>{
      const row=opt(i),j=row.indexOf(v[i]),len=Math.max(...row.map(x=>x.length));
      const cols=row.length<=2||row.length===4||len>9?2:3;
      const trail='<div class="f-track" aria-hidden="true" style="--count:'+row.length+'">'+
        seq(row.length,k=>'<i data-notch="'+k+'" class="'+(j===k?'here':'')+'"></i>')+
        '<em style="left:'+((j<0?.5:(j+.5)/row.length)*100)+'%"></em></div>';
      const rack='<div class="f-bank" style="--cols:'+cols+'">'+row.map((x,k)=>button('data-bar="'+i+'" data-at="'+k+'" aria-pressed="'+(j===k)+'"',esc(x))).join('')+'</div>';
      return '<section class="f-station" '+(i===active?'':'hidden')+'><div class="f-label"><b>'+esc(label)+'</b><span>'+esc(v[i]??'')+'</span></div>'+trail+rack+'</section>';
    }).join('');
    layout('<div class="f-index">'+stations+'</div>'+bank);
    apparatus?.show(v);
    const jump=i=>field.querySelector('[data-station="'+i+'"]')?.focus({preventScroll:true});
    field.querySelectorAll('[data-station]').forEach(b=>b.onclick=e=>{
      const i=+b.dataset.station;select(i);if(e.detail===0)jump(i);
    });
    function pick(i,j,keyboard){
      set(i,opt(i)[j]);draw();
      if(keyboard)field.querySelector('.f-station:not([hidden]) button')?.focus({preventScroll:true});
    }
    field.querySelectorAll('[data-bar]').forEach(b=>b.onclick=e=>pick(+b.dataset.bar,+b.dataset.at,e.detail===0));
    const rack=field.querySelector('.f-station:not([hidden])'),track=rack.querySelector('.f-track');
    const handle=track.querySelector('em'),row=opt(active),readout=rack.querySelector('.f-label span');
    const marks=rack.querySelectorAll('[data-notch]'),buttons=rack.querySelectorAll('[data-bar]');
    let drag=null;
    function slide(e){
      if(drag?.id!==e.pointerId)return;
      const r=track.getBoundingClientRect(),j=clamp(Math.floor((e.clientX-r.left)/r.width*row.length),0,row.length-1);
      if(drag.j===j)return;
      drag.j=j;tick();
      handle.style.left=(j+.5)/row.length*100+'%';
      readout.textContent=row[j];
      marks.forEach((m,k)=>m.classList.toggle('here',j===k));
      buttons.forEach((b,k)=>b.classList.toggle('f-lit',j===k));
      if(apparatus){const temp=v.slice();temp[active]=row[j];apparatus.show(temp)}
    }
    track.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      drag={id:e.pointerId};track.setPointerCapture(e.pointerId);slide(e);
    };
    track.onpointermove=slide;
    track.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      slide(e);const j=drag.j;drag=null;pick(active,j,false);
    };
    track.onpointercancel=track.onlostpointercapture=e=>{
      if(drag?.id===e.pointerId){drag=null;draw()}
    };
  }

  function towerArt(){
    const etch=seq(6,i=>'<path d="M84 '+(53+i*11)+'h6" stroke="#d6ba88"/>');
    const ticks=seq(8,i=>'<path transform="rotate('+i*45+' 71 33)" d="M71 25v8"/>');
    return '<div class="f-model"><svg viewBox="0 0 160 133" aria-hidden="true">'+
      '<defs><linearGradient id="f-bronze"><stop stop-color="#875629"/><stop offset=".42" stop-color="#ffe7a4"/><stop offset="1" stop-color="#bb8344"/></linearGradient>'+
      '<linearGradient id="f-glass"><stop stop-color="#c7e5e4" stop-opacity=".45"/><stop offset=".4" stop-color="#78a29e" stop-opacity=".08"/><stop offset="1" stop-color="#70bcb3" stop-opacity=".4"/></linearGradient>'+
      '<linearGradient id="f-light"><stop stop-color="#ffdc84" stop-opacity=".02"/><stop offset="1" stop-color="#ffe58d" stop-opacity=".92"/></linearGradient></defs>'+
      '<path fill="#32504b" d="M4 127L19 117L42 119L49 106H74L80 120H151V132H4Z"/>'+
      '<path fill="none" stroke="#91a9a3" stroke-width=".8" d="M3 115q7 2 14 0m-7 8l13 -7h14l8 -3m-3 8h10m-20 5h14M19 103H6m33 2H16"/>'+
      '<path d="M82 44H118L125 123H75Z" fill="#4b625b" stroke="#c7b493"/>'+
      '<rect x="90" y="42" width="20" height="81" rx="3" fill="url(#f-glass)" stroke="#aac0b7"/>'+etch+
      '<path d="M37 41H137v4H37Z" fill="url(#f-bronze)"/>'+
      '<path d="M57 40V23H127V40M69 23L92 7L118 23Z" fill="#8f6f47" fill-opacity=".35" stroke="#d1b58b"/>'+
      '<path d="M78 23V40M88 23V40M99 23V40M110 23V40M121 23V40" stroke="#baa785"/>'+
      '<g class="f-flare"><path d="M90 20L3 5V39L90 27Z" fill="url(#f-light)"/></g>'+
      '<circle class="f-lens" cx="91" cy="23" r="4.7" stroke="#ffe9ba" fill="#ffe5aa"/>'+
      '<g class="f-winch" stroke="#f1cd85" fill="#3b3931"><circle cx="71" cy="33" r="7"/>'+ticks+'<circle cx="71" cy="33" r="2" fill="#fff2ba"/></g>'+
      '<path class="f-win-line" d="M71 33L100 35V51" stroke="#eac991" fill="none" stroke-width="1.4"/>'+
      '<path class="f-hemp" fill="none" stroke="#ffcc7f" stroke-width="1.8" stroke-linejoin="round"/>'+
      '<g fill="url(#f-bronze)" stroke="#5f451c"><circle cx="36" cy="37" r="4"/><circle cx="97" cy="37" r="4"/></g>'+
      '<g class="f-weight"><path d="M-3 -6Q0 -14 3 -6M-6 -6H6V7H-6Z" fill="url(#f-bronze)" stroke="#e1c080"/><path d="M-6 -3H6M-6 4H6" stroke="#6a4d35"/></g>'+
      '<g class="f-rock"><path d="M-10 6L-7 -4L1 -8L11 -3L13 4L3 8Z" fill="#939e9a" stroke="#d1d6cb"/><path d="M-8 5L-3 -2L8 -3L3 6Z" fill="#58635e"/><path d="M-5 -5L2 7M2 -7L-1 -2L10 5" stroke="#ffe09b" fill="none"/></g>'+
      '<g class="f-person" fill="#fff1ca"><circle cx="134" cy="26" r="3.2"/><path d="M130 31Q134 28 137 31L139 41H128Z"/></g>'+
      '<path class="f-impact" d="M85 114L79 108M82 119H71M116 114L122 108M117 119H129" stroke="#ecbc7e" stroke-width="2"/>'+
      '<path d="M12 130H148M142 8h7v7M8 8H2v7" fill="none" stroke="#b59869"/></svg>'+
      '<div class="f-readout"><b></b><span></span><span></span><span></span></div></div>'+
      '<div class="f-motor">'+button('data-play','재생')+'<input type="range" min="0" max="1000" step="5" value="0" aria-label="모형 실험 시간"></div>'+
      '<div class="f-steps">'+button('data-prior','앞 순간')+'<svg viewBox="0 0 140 35" role="img" aria-label="빛과 진동 기록"><g/></svg>'+button('data-next','뒤 순간')+'</div>';
  }
  // A reversible model of the player's proposal, not an answer replay.
  // Only the geometry (26 m rope / 30 m shaft) comes from the physical model.
  function tower(root,state={}){
    const lab=root.querySelector('.f-lab'),q=s=>lab.querySelector(s);
    const range=q('input'),play=q('[data-play]'),out=[...lab.querySelectorAll('.f-readout>*')];
    const part={};
    for(const id of ['weight','rock','hemp','win-line','winch','impact','lens','flare','person'])part[id]=q('.f-'+id);
    let v=[],frame=null;
    const trace=q('.f-steps g');
    if(Number.isFinite(state.tower186))range.value=clamp(state.tower186,0,1000);
    let points=[],traceKey='';
    const keep=()=>{state.tower186=+range.value;G.Save.persist()};
    function jump(direction){
      stop();
      const times=direction===1?points:points.slice().reverse();
      const t=times.find(x=>direction*(x-Number(range.value))>0);
      range.value=t??(direction===1?1000:0);
      model();keep();tick();
    }
    q('[data-prior]').onclick=()=>jump(-1);
    q('[data-next]').onclick=()=>jump(1);
    range.onchange=keep;
    const stop=()=>{
      if(frame!==null)cancelAnimationFrame(frame);
      frame=null;play.textContent='재생';
    };
    const move=(id,x,y)=>part[id].setAttribute('transform','translate('+x+' '+y+')');
    const show=(id,on)=>part[id].setAttribute('visibility',on?'visible':'hidden');
    function model(){
      const t=+range.value;
      const raised=v[0]==='추',cut=t>=160,loose=t>=715;
      const travel=raised?clamp((t-160)/310,0,1)**2:0;
      const strike=raised?470:Infinity;
      const drop=v[3]==='추가 저절로 닿음'?475:715;
      const fall=clamp((t-drop)/185,0,1)**2;
      const bottom=drop+185;
      const y=52+64*(travel*(26/30)*(1-fall)+fall);
      const event={'로프를 끊은 때':160,'바위가 부순 때':strike,'추가 바닥에 닿음':bottom,'끈을 당긴 때':715};
      const shock={'로프 끊은 직후':170,'끈을 당긴 뒤':900,'바위가 떨어질 때':raised?550:160,'추가 저절로 닿음':bottom}[v[3]];
      const dark=t>=event[v[2]],fixed=t>=event[v[1]],rumble=t>=shock;
      // Project the user's event times only. No marker for an unchosen event.
      const signals=[event[v[1]],event[v[2]],shock];
      points=[...new Set([0,160,strike,drop,bottom,715,...signals,1000].filter(Number.isFinite))].sort((a,b)=>a-b);
      const key=signals.join('/');
      if(traceKey!==key){
        traceKey=key;
        trace.innerHTML='<path stroke="#749486" d="M5 9H135M5 25H135"/>'+
          signals.map((at,i)=>Number.isFinite(at)?'<circle cx="'+(5+at*.13)+'" cy="'+(i===2?25:9)+'" r="4" fill="'+(['#f7cd72','#263331','#80ccb3'][i])+'" stroke="#efd6ac"/>':'').join('')+
          '<path stroke="#fff6e4" stroke-width="2"/>';
      }
      trace.lastElementChild.setAttribute('d','M'+(5+t*.13)+' 2v31');
      const height=112-63*travel;
      move('rock',32+12*travel,height);
      move('weight',100,y);
      part.hemp.setAttribute('d','M'+(32+12*travel)+' '+(height-5)+'Q27 32 36 33H97Q100 33 100 37V'+(t>=drop?38:y-8));
      part['win-line'].setAttribute('d',cut?'M71 33l9 4 M96 33L100 38':'M71 33L100 35V44');
      const deg=Math.min(t,event[v[1]]??1000)*.95;
      part.winch.setAttribute('transform','rotate('+(Math.min(160,t)*1.65)+' 71 33)');
      part.flare.setAttribute('transform','rotate('+(Math.sin(deg*.022)*11)+' 91 23)');
      show('lens',!dark);show('flare',!dark);
      show('impact',rumble&&t<shock+95);
      show('person',rumble&&!!v[4]&&v[4]!=='아무도 없음');
      const phase=!cut?'실험 전':t<470?'윈치 분리':!loose?'낙차 확인':t<900?'끈 당김':'실험 끝';
      const status=[phase,'빛　'+(dark?'소등':fixed?'고정광':cut&&!v[1]?'미정':'선회'),
        '진동　'+(rumble?'울림':!v[3]?'미정':'없음'),rumble?v[4]||'인물 미정':!v[0]?'무게 미정':t<160?'대기':t>=bottom?'바닥에 닿음':t>=drop?'추 하강':raised?(t>=470?'추 멈춤':'추 하강'):'바위 정지'];
      if(out.some((node,i)=>node.textContent!==status[i])){
        out.forEach((node,i)=>node.textContent=status[i]);range.setAttribute('aria-valuetext',status.join(', '));
      }
    }
    range.oninput=()=>{stop();model()};
    play.onclick=()=>{
      if(frame!==null){stop();keep();return}
      if(+range.value>=1000)range.value=0;
      if(still()){
        jump(1);return;
      }
      const at=performance.now(),start=+range.value;
      const run=now=>{
        if(!lab.isConnected||document.hidden){stop();return}
        range.value=Math.min(1000,start+Math.max(0,now-at)/5);
        model();
        if(+range.value<1000)frame=requestAnimationFrame(run);else {stop();keep()}
      };
      play.textContent='멈춤';frame=requestAnimationFrame(run);
    };
    return {show(next){v=next.slice();model()},stop(){if(frame!==null)keep();stop()}};
  }
  return {notes,prepare,dials,garden,levers,tower};
})();
