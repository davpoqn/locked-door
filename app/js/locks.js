// 오답 횟수는 기록만 유지한다. 지난 버전의 대기는 적용하지 않는다.
// 현장 장치가 있으면 입력과 복원을 그 장치 한 곳에서만 처리한다.
// 진짜 자물쇠(이름에 자물쇠·금고·다이얼·번호)는 위에 자물쇠 그림이 있고 맞으면 걸쇠가 튀어 오른다. 수첩에 적는 추리는 도장 소리.
window.G = window.G || {};

G.Locks = (() => {
  const ROW = 34;                   // 다이얼 한 칸 높이(px)
  const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const PADLOCK = `<div class="padlock" aria-hidden="true"><svg viewBox="0 0 120 130">
    <path class="shackle" d="M34 62V40a26 26 0 0 1 52 0v22" fill="none" stroke="#8d96a6" stroke-width="11" stroke-linecap="round"/>
    <path class="shackle" d="M34 62V40a26 26 0 0 1 52 0v22" fill="none" stroke="#1b1d22" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <rect x="16" y="58" width="88" height="64" rx="12" fill="#d4a63a" stroke="#1b1d22" stroke-width="4"/>
    <rect x="24" y="66" width="72" height="8" rx="4" fill="#f1cf75" opacity=".7"/>
    <circle cx="60" cy="88" r="8" fill="#1b1d22"/><path d="M56 92h8l3 16h-14z" fill="#1b1d22"/></svg></div>`;

  function state(lock) {
    const st = G.Play.cur.st;
    if (!st.locks[lock.id]) st.locks[lock.id] = { wrong: 0, heats: 0, until: 0, total: 0 };
    return st.locks[lock.id];
  }
  const esc = (s) => (G.UI && G.UI.esc ? G.UI.esc(s) : String(s));

  // Give a direction to investigate without exposing the correct option.
  function contradiction(c,L,picked,mode,phys) {
    // A failed attempt should suggest a method, never identify the first wrong slot.
    const key=c?.themeId?.slice(0,2)+'.'+c?.n+'.'+L.id;
    const line=G.RetryLines?.[key];
    if(line)return typeof line==='function'?line(c,picked):line;
    const cue={
      route:'현장에 남은 흔적을 들어올 때와 나갈 때로 나눠 순서를 살펴보세요.',
      file:'각 기록의 출처와 내용을 함께 읽고 다시 분류해 보세요.',
      shutter:'창마다 보이는 범위가 같은지 다시 살펴보세요.',
      switches:'각 장치가 바뀌기 전과 후의 상태를 비교해 보세요.',
      weekday:'날짜를 셀 때 기준이 되는 요일을 확인해 보세요.',
      doors:'문패를 세기 시작한 방향을 다시 확인해 보세요.',
      signal:'한 묶음의 끝과 다음 소리의 시작을 구분해 보세요.',
      code:'문자를 읽는 순서와 조판한 순서를 대조해 보세요.',
      cipher:'경로가 지나는 칸의 순서와 글자를 대조해 보세요.',
      calendar:'기준일을 포함해 셌는지 살펴보세요.',
      panel:'기록에 나온 순서와 누른 순서를 다시 대조해 보세요.',
      tracks:'갈림길 바로 앞의 흔적과 그 뒤의 흔적은 이어지는가?',
      trail:'경로가 꺾이는 곳에서 시선을 반대로 돌려 보자.',
      timeline:'기록에 적힌 시각과 실제로 일어난 순서를 구별하자.',
      faceprint:'증인이 마주 선 사람의 왼쪽은 내 오른쪽이다.',
      cloth:'겹쳐 입었을 때 바깥에서 보이는 부분을 확인하자.',
      link:'두 기록이 같은 사람과 같은 때를 가리키는지 대조하자.',
      ledger:'같은 줄에서 읽어야 하는 항목을 짝지어 보자.',
      strike:'남겨 둔 진술끼리 서로 모순되는 대목이 있다.',
      scale:'눈금 하나가 나타내는 양부터 다시 세자.',
      compass:'방향을 읽을 때 누구의 시선을 기준으로 삼았을까?',
      eclipse:'불이 멈춘 순간과 꺼진 순간을 나눠 보자.',
      clock:'바늘이 가리킨 시각과 흐른 시간을 구분하자.',
      stamp:'각 기록이 어느 분류에 속하는지 기준을 다시 세워 보자.',
      place:'서로 자리가 뒤바뀐 단서가 없는지 살펴보자.'
    }[mode];
    if(cue)return cue;
    if(phys)return '걸쇠가 걸렸어요. 눈금의 시작점과 읽는 방향을 확인해 보세요.';
    return '기록과 추리가 어긋나요. 근거를 다시 읽고 가설을 점검해 보세요.';
  }

  function open(obj, classic = false) {
    const L = obj.lock;
    G.Guidance?.focus(G.Play.cur, L.id);
    // A saved board can point to an earlier observation. Show the next
    // available action before creating or converting any draft fields.
    const owner=G.Play.cur;
    const check=G.Guidance?.recheck?.(owner,L.id);
    if(check){
      const prior=owner.st.locks?.[L.id];
      const carried=[prior?.hand,prior?.draft].some(a=>Array.isArray(a)&&a.some(x=>x!=null&&x!==''));
      const go=check.bag&&G.Bag?.open;
      G.UI.modal({
        title:check.title,
        html:'<div class="say"><p>'+G.UI.esc(check.line)+'</p></div>'+(carried?'<p>이전 입력은 그대로예요.</p>':''),
        actions:[{label:go?'가방 열기':'현장으로',primary:true,onClick:()=>{if(owner===G.Play.cur&&go)G.Bag.open()}}],
      });
      return;
    }
    const s = state(L);
    const yellow=G.Yellow?.page(G.Play.cur,L);
    const third=G.Wave3Puzzles?.page(G.Play.cur,L);
    const second=!third&&G.Wave2Puzzles?.page(G.Play.cur,L);
    const lab=third?G.Wave3Puzzles:second?G.Wave2Puzzles:G.WavePuzzles;
    const wave=third||second||lab?.page(G.Play.cur,L);
    const sheet=wave?.[2]||yellow?.[2];
    // A saved return target may still ask for a pre-192 dial. Reopen its
    // actual instrument with the same hand, preserving keyboard text entry.
    if(sheet||classic&&L.type!=='text'&&G.Fieldwork?.modeOf(G.Play.cur,L))classic=false;
    // The two reordered finales retain all compatible picks from build 181.
    if(L.from181&&!s.sectionOrder){
      for(const key of ['hand','draft']){
        const old=s[key];
        if(Array.isArray(old))s[key]=L.from181.map((j,i)=>
          (L.slotOptions?.[i]||L.options||[]).includes(old[j])?old[j]:null);
      }
      s.sectionOrder=true;
    }
    if(!classic)G.Direction?.cue(G.Play.cur,'puzzle');
    const mode = sheet || (!classic && G.Fieldwork?.modeOf(G.Play.cur, L));
    const ownerAtOpen=G.Play.cur;
    const coaching=G.Experience?.guide(ownerAtOpen,L,mode||L.type);
    const studyKey=G.Studies186&&ownerAtOpen?.themeId&&G.Instruments186?.key(ownerAtOpen,L);
    const display=value=>studyKey?G.Studies186.label(studyKey,ownerAtOpen.st?.inv,value):value;
    const visibleOpts=i=>optsOf(i).map(display);
    let desk=null, closed=false, settle=0, confirm;
    const current=()=>!closed && ownerAtOpen===G.Play.cur;
    s.until = 0; s.heats = 0;
    const choice = L.type === 'choice';
    const dial = choice || L.type === 'digits';   // 굴리는 다이얼(글자 칸은 입력칸)
    const phys = /자물쇠|금고|다이얼/.test(`${obj.name || ''} ${L.button || ''}`) && !/수첩|적는|말한|답한|셈/.test(L.button || '');
    // 선택형(choice): 칸마다 정해진 보기(방향, 별자리, 이름 등). 숫자형은 0~9.
    const optsOf = (i) => (choice ? (L.slotOptions && L.slotOptions[i]) || L.options || [] : DIGITS);
    // First motion comes from a stable, answer-independent seam in each reel.
    // A fresh or partially saved reel has no implicit selection.
    const seam=i=>{
      let seed=2166136261;
      for(const ch of ownerAtOpen.themeId+'.'+ownerAtOpen.n+'.'+L.id+'.'+i)
        seed=Math.imul(seed^ch.charCodeAt(0),16777619);
      return ((seed^(seed>>>16))>>>0)%optsOf(i).length;
    };
    const values=mode?[]:L.labels.map((_,i)=>{
      if(!dial)return 0;
      const k=optsOf(i).indexOf((s.hand||s.draft)?.[i]);
      return k<0?null:k;
    });
    const slots = mode ? '' : L.labels.map((lab, i) => {
      if (!dial) return `<label class="lock-slot"><span>${lab}</span><input data-i="${i}" maxlength="1" inputmode="text" autocomplete="off"></label>`;
      const section=L.sections?.find(row=>row.at===i);
      const heading=section?'<strong class="lock-divider">'+esc(section.title)+'</strong>':'';
      const o = visibleOpts(i);
      const first=seam(i), before=o[(first+o.length-1)%o.length];
      const neutral='<div class="dial-neutral" aria-hidden="true"><b>'+esc(before)+'</b><b>선택</b><b>'+esc(o[first])+'</b></div>';
      const reel = [...o, ...o, ...o].map((x) => `<b>${esc(x)}</b>`).join('');
      return heading+`<div class="dial${choice ? '' : ' num'}" data-i="${i}" tabindex="0" role="spinbutton" aria-valuemin="0" aria-valuemax="${o.length}" aria-label="${esc(lab)}"><span class="dial-lab">${lab}</span>
        <div class="dial-win"><div class="dial-reel">${reel}</div>${neutral}</div></div>`;
    }).join('');

    const prompt = yellow?.[1] || ((mode||coaching) ? L.prompt.replace(/칸을 누르면 (?:보기|시각|글자|그림 조각|이름)[이가] 바뀐다\.?\s*/g,'').replace(/<br\s*\/?>\s*<small>\s*<\/small>/g,'') : L.prompt);
    const entry = mode ? '<div class="fw-work"></div>' :
      `<div class="lock-row">${phys ? PADLOCK : ''}<div class="lock-slots${dial ? ' dials' : ''}">${slots}</div></div>`;
    G.UI.modal({
      // A witness or location in the title can itself be one of the choices.
      title: wave?.[0] || yellow?.[0] || (ownerAtOpen?.themeId && G.Guidance?.place ? G.Guidance.place(ownerAtOpen,obj,obj.name) : obj.name),
      html: wave ? lab.html() : sheet ? G.Yellow.html() : `<p>${prompt}</p><div data-desk-pins>${G.Inquiry.pinned(G.Play.cur)}</div>${entry}<p class="lock-msg" role="status"></p><p class="lock-tries"></p>${L.feedback ? '<div class="sb-list"></div>' : ''}`,
      desk: { classic },
      actions: [{ label: mode ? '추리 확인' : phys ? '당겨 본다' : '입력', primary: true, keep: true, onClick: () => confirm?.() }],
      close: () => { closed=true; clearTimeout(settle); desk?.dispose(); G.Save.persist(); },
      focus: obj, cls: wave ? 'lockbox wave-lab'+(third?' wave-three':second?' wave-two':'') : sheet ? 'lockbox yr-modal' : mode ? (yellow?'yr-device ':'')+ 'lockbox fw-modal'+(mode==='route'?' route-desk':'') : 'lockbox',   // 자물쇠 창은 세로 화면에서 높이를 넉넉히(돋보기 원은 접는다). style.css
      after: (body) => {
        const lockEl = body.querySelector('.padlock'), slotsEl = body.querySelector('.lock-slots');

        // Let the clue and the answer scroll independently in landscape. Never
        // scroll the first question out of view when opening a tall group.
        if(!mode){
          G.Workbench?.splitDials?.(body);
          G.Experience?.dial(body,coaching);
        }
        function objection(described){
          const local=G.Wave2Puzzles?.objection?.(ownerAtOpen,L,described,previousTrial)||
            G.WavePuzzles?.objection?.(ownerAtOpen,L,described,previousTrial,false,coaching?.tier);
          if(local)return local;
          const testimony=G.Wave3Puzzles?.objection?.(ownerAtOpen,L,described,previousTrial,coaching?.tier);
          if(testimony)return testimony;
          const normal=contradiction(ownerAtOpen,L,described,mode,phys);
          // The first tier should point back to the case too, not encourage
          // probing one option at a time. Keep the two terse tiers unchanged.
          return coaching?.tier===1?normal:(G.Experience?.retry(coaching,normal)??normal);
        }
        const inputs = mode ? [] : [...body.querySelectorAll(dial ? '.dial' : '.lock-slot input')];
        let solved = false;
        const dismissMiss=()=>{
          const stale=body.querySelector('.lock-msg');
          if(stale?.classList?.contains('bad')){stale.textContent='';stale.className='lock-msg'}
        };
        // Remember just the previous distinct full hypothesis. This belongs
        // to the open sheet, not to the notebook or the permanent save.
        let previousTrial,olderTrial;
        const logTrial=hand=>{
          if(!previousTrial||hand.some((v,i)=>previousTrial[i]!==v)){
            olderTrial=previousTrial;previousTrial=hand.slice();
          }
          return olderTrial;
        };
        // ---------- 다이얼 ----------
        const index=!mode&&choice&&G.Workbench?.dialIndex?.(body,slotsEl,inputs,values);
        const focusWheel=i=>index?index.select(i,true):inputs[i]?.focus();
        const showAt = (i, v) => {   // v: 실수(굴리는 중), 가운데 칸이 v 번째 보기
          const el=inputs[i],empty=v===null;
          if(index)index.update(i,values[i]===null?null:display(optsOf(i)[values[i]]));
          el.classList.toggle?.('dial-empty',empty);
          if(empty){el.setAttribute('aria-valuenow','0');el.setAttribute('aria-valuetext','선택 전');return}
          const n = optsOf(i).length, m = ((v % n) + n) % n;
          el.setAttribute('aria-valuenow',String(1+Math.round(m)%n));
          inputs[i].querySelector('.dial-reel').style.transform = `translateY(${-(n + m - 1) * ROW}px)`;
          inputs[i].setAttribute('aria-valuetext', display(optsOf(i)[Math.round(m) % n]));
        };
        const setVal = (i, v, snap) => {
          if(solved||!current())return;
          const n = optsOf(i).length, k = ((Math.round(v) % n) + n) % n;
          const reel = inputs[i].querySelector('.dial-reel');
          if (snap) { reel.classList.add('snap'); setTimeout(() => reel.classList.remove('snap'), 140); }
          if (k !== values[i]) {
            values[i] = k;
            if (classic) {delete s.hand;delete s.cross;}
            s.draft = values.map((v,j) => v==null?null:optsOf(j)[v]);
            G.Save.persist();
            dismissMiss();
            // Wait for wheel momentum and all fingers to stop. Keep a manual
            // attempt for number puzzles with explicit feedback and the lesson.
            if(!mode&&!classic&&L.type==='digits'&&!L.feedback&&!G.Post?.isCase(ownerAtOpen)){
              clearTimeout(settle);
              settle=setTimeout(()=>{
                if(current()&&!solved&&slotsEl.isConnected&&!slotsEl.querySelector('.drag')&&
                   !values.includes(null)&&values.map((v,j)=>optsOf(j)[v]).join('')===String(L.answer))submit();
              },480);
            }
          }
          showAt(i, k);
        };
        const step = (i, d) => { if (solved) return; setVal(i, values[i]===null?seam(i)+(d<0?-1:0):values[i]+d, true); if (G.FX) G.FX.tick(); };
        if (dial) inputs.forEach((el, i) => {
          showAt(i, values[i]);
          let drag = null;
          el.addEventListener('pointerdown', (e) => {
            if (solved||drag) return;
            clearTimeout(settle);
            e.preventDefault(); el.focus({ preventScroll: true });
            try { el.setPointerCapture(e.pointerId); } catch (_) { /* 이미 놓음 */ }
            drag = { id:e.pointerId,y: e.clientY, v: values[i], moved: false, last: values[i] };
            el.classList.add('drag');
          });
          el.addEventListener('pointermove', (e) => {
            if (!drag||drag.id!==e.pointerId) return;
            const dy = e.clientY - drag.y;
            if (Math.abs(dy) > 5) drag.moved = true;
            if (!drag.moved) return;
            const fv = drag.v===null?seam(i)-.5-dy/ROW:drag.v-dy/ROW;
            showAt(i, fv);
            const r = Math.round(fv);
            if (r !== drag.last) { drag.last = r; if (G.FX) G.FX.tick(); }
          });
          const up = (e) => {
            if (!drag||drag.id!==e.pointerId) return;
            const d = drag; drag = null; el.classList.remove('drag');
            if (!d.moved) {   // 짧게 누르기: 위쪽 1/3 은 한 칸 위로, 나머지는 한 칸 아래로
              const r = el.querySelector('.dial-win').getBoundingClientRect();
              step(i, e.clientY < r.top + r.height / 3 ? -1 : 1);
              return;
            }
            setVal(i, (d.v===null?seam(i)-.5:d.v) - (e.clientY - d.y) / ROW, true);
          };
          el.addEventListener('pointerup', up);
          const cancel=e=>{
            if(!drag||drag.id!==e.pointerId)return;
            drag=null;el.classList.remove('drag');showAt(i,values[i]);
          };
          el.addEventListener('pointercancel',cancel);
          el.addEventListener('lostpointercapture',cancel);
          el.addEventListener('wheel', (e) => { e.preventDefault(); step(i, Math.sign(e.deltaY) || 1); }, { passive: false });
          el.addEventListener('contextmenu', (e) => e.preventDefault());
          el.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') { e.preventDefault(); step(i, -1); }
            else if (e.key === 'ArrowDown') { e.preventDefault(); step(i, 1); }
            else if (e.key === 'ArrowRight' && inputs[i + 1]) { e.preventDefault(); focusWheel(i+1); }
            else if ((e.key === 'ArrowLeft' || e.key === 'Backspace') && inputs[i - 1]) { e.preventDefault(); focusWheel(i-1); }
            else if (e.key === 'Enter') { e.preventDefault(); submit(); }
            else if (!choice && /^\d$/.test(e.key)) { e.preventDefault(); setVal(i, +e.key, true); if (G.FX) G.FX.tick(); if (inputs[i + 1]) inputs[i + 1].focus(); }
          });
        });
        // ---------- 글자 입력칸 ----------
        else inputs.forEach((inp, i) => {
          inp.value=String((s.hand||s.letters)?.[i]||'').slice(0,1);
          const store=()=>{
            if(solved||!current())return;
            dismissMiss();
            s.letters=inputs.map(x=>x.value);
            if(classic)s.hand=s.letters.map(x=>x.trim().toUpperCase()||null);
            G.Save.persist();
          };
          inp.addEventListener('focus',()=>inp.select());
          inp.addEventListener('input', e=>{store();if(!e.isComposing&&inp.value)inputs[i+1]?.focus()});
          inp.addEventListener('compositionend',()=>{store();if(inp.value)inputs[i+1]?.focus()});
          inp.addEventListener('paste',e=>{
            const letters=[...(e.clipboardData?.getData('text')||'').replace(/\s/g,'')];
            if(letters.length<=1)return;
            e.preventDefault();letters.slice(0,inputs.length-i).forEach((x,k)=>inputs[i+k].value=x);
            store();inputs[Math.min(inputs.length-1,i+letters.length)].focus();
          });
          inp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); submit(); }
            if (e.key === 'Backspace' && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
          });
        });
        const render = () => {
          if(sheet)return;
          body.querySelector('.lock-tries').textContent = mode ? '모두 맞으면 바로 이어져요.' : '';
          const list = body.querySelector('.sb-list');
          if (list) list.innerHTML = (s.history || []).map((h, i) => `<div class="sb-row"><span class="sb-n">${i + 1}</span>
            <span class="sb-g">${[...h.g].map((d) => `<i>${d}</i>`).join('')}</span>
            <b class="sb-s${h.s ? '' : ' zero'}">${h.s}S</b><b class="sb-b${h.b ? '' : ' zero'}">${h.b}B</b></div>`).join('');
        };
        render();

        const actions=mode&&body.closest('#modal')?.querySelector('#modal-actions .primary');
        // The first full hypothesis still gets an immediate response. Once
        // rejected, a live board is a draft: changing a piece (even to the
        // right one) must not be an oracle. Model-only desks already have
        // their own explicit record button.
        const file=mode==='file'&&G.Fieldwork.isRecord?.(ownerAtOpen,L);
        const liveBoard=mode&&!file&&!['study','shadow','rail','rebuild'].includes(mode);
        const revising=()=>liveBoard&&!!(s.rechecks||s.total||s.wrong);
        if(wave){
          desk=lab.bind(body.querySelector('.wp-sheet'),ownerAtOpen,L,s,actions);
          if(sheet==='dustline'||sheet==='pierclock'){
            // These two questions compare the whole scene. The common
            // "last edit · value · question" prefix can point to an entirely
            // unrelated, correct selection. Revisit and undo also redraw it.
            const notice=body.querySelector('.wp-notice');
            const compareScene=()=>{
              if(!notice?.classList.contains('wp-miss'))return;
              const text=notice.textContent;
              const question=text.replace(/^[^·]+ · [^·]+ · /u,'');
              if(question===text)return;
              notice.textContent=question;
              G.Typeset?.apply(notice.parentElement);
            };
            if(notice){
              compareScene();
              const watch=new MutationObserver(compareScene);
              watch.observe(notice,{childList:true});
              const dispose=desk.dispose;
              desk.dispose=()=>{watch.disconnect();dispose()};
            }
          }
        }else if(sheet){
          const root=body.querySelector('.yr-sheet');
          desk=G.Yellow.bind(root,ownerAtOpen,L,s,actions,
            (i,value)=>value===L.answer[i],attempt=>{
              if(!current()||solved)return;
              s.wrong++;s.total++;ownerAtOpen.st.wrong++;
              s.retryLast=JSON.stringify(attempt);
              if(s.total===1)G.Direction?.cue(ownerAtOpen,'doubt');
              G.Save.persist();
            });
        }else if (mode) {
          const root = body.querySelector('.fw-work');
          desk = G.Fieldwork.bind(root,L,s,mode,()=>{
            if(!current()||solved||!root.isConnected)return;
            // Like the original testimony reels, an edited record must be
            // deliberately submitted. Completing a row is never a verdict.
            if(file)return;
            if(revising()&&actions){
              actions.hidden=false;
              const tip=root.querySelector('.fw-tip');
              if(tip){
                tip.classList.remove('wb-miss');
                tip.textContent='수정 중이에요. 다 고친 뒤 ‘추리 확인’을 눌러요.';
              }
              return;
            }
            submit(true);
          });
          // Do not leave a confirmation button over a half-cleared draft.
          if(liveBoard&&actions){
            const meter=root.querySelector('.fw-top small');
            if(meter){
              const watch=new MutationObserver(()=>{
                if(current()&&!solved&&!desk.read())actions.hidden=true;
              });
              watch.observe(meter,{childList:true});
              const dispose=desk.dispose;
              desk.dispose=()=>{watch.disconnect();dispose()};
              const win=desk.win;
              desk.win=()=>{watch.disconnect();win()};
            }
          }
          // A restored full answer may predate direct play. Let its owner
          // explicitly confirm it instead of solving it as a side effect of opening.
          if(actions&&!file)actions.hidden=!desk.read();
          const keyboard=root.querySelector('[data-classic]');
          if(keyboard)keyboard.onclick = () => {
            if (solved) return;
            G.UI.hide();
            open(obj,true);
          };
        }
        if(mode&&!sheet)G.Workbench?.mount(body,ownerAtOpen,L,mode);
        if(!wave)G.Lesson?.attach?.(body,ownerAtOpen,obj,classic,()=>{
          if(!current()||solved)return false;
          clearTimeout(settle);
          return true;
        });
        if (!mode && inputs[0] && !window.matchMedia('(pointer: coarse)').matches) setTimeout(() => {
          if(current()&&!G.Lesson?.isOpen?.())(index?index.current():inputs[0]).focus({ preventScroll: true });
        }, 50);

        function submit(automatic=false) {
          if (solved||!current()) return;
          clearTimeout(settle);
          const msg = body.querySelector('.lock-msg');
          const placed = desk?.read();
          if (desk && !placed) {
            msg.textContent = '아직 기록하지 않은 곳이 있어요. 작업대의 빈칸을 확인하세요.';
            msg.scrollIntoView({block:'nearest'});
            return;
          }
          if(!desk&&dial&&values.includes(null)){
            if(index)index.select(values.indexOf(null));
            const first=inputs[values.indexOf(null)];
            msg.className='lock-msg bad';
            msg.textContent='아직 고르지 않은 칸이 있어요.';
            first?.focus({preventScroll:true});first?.scrollIntoView?.({block:'nearest'});
            return;
          }
          const picked = placed || (dial ? values.map((v, i) => optsOf(i)[v]) : null);
          const val = placed ? placed.join(choice ? '·' : '') : choice ? picked.join('·') : dial ? picked.join('') : inputs.map((x) => x.value.trim()).join('');
          // Verdict only. Feedback receives the draft, never the answer,
          // correct-slot indices, a distance score or a hidden clue.
          const attempt=picked||[...val],described=attempt.map(display);
          const supported=(!wave&&mode!=='rebuild')||desk.consistent();
          const right=supported&&(choice?JSON.stringify(picked)===JSON.stringify(L.answer):val.toUpperCase()===String(L.answer).toUpperCase());
          if(automatic){
            if(!right){
              if(actions)actions.hidden=true;
              msg.className='lock-msg';msg.textContent=(!supported&&desk.objection)||objection(described);
              const tip=body.querySelector('.fw-tip');
              if(tip){
                tip.textContent=msg.textContent;msg.textContent='';
                // Only a submitted hypothesis earns a comparison. No
                // penalties, automatic hints or jumps while editing.
                if(tip.dataset){
                  const sign=JSON.stringify(attempt);
                  if(s.retryLast!==sign){
                    s.retryLast=sign;s.rechecks=(s.rechecks||0)+1;
                    if(s.rechecks===1)G.Direction?.cue(G.Play.cur,'doubt');
                    G.Save.persist();
                  }
                  G.Workbench?.retry(body,tip,s.rechecks,mode,described,visibleOpts,logTrial(described),L.labels);
                }
              }
              return;
            }
          }
          if (!dial && val.length < L.labels.length) { msg.className = 'lock-msg bad'; msg.textContent = '빈칸을 먼저 채워 주세요.'; inputs.find(x=>!x.value.trim())?.focus(); return; }
          if (L.distinct && new Set(choice ? picked : val).size < (choice ? picked.length : val.length)) { msg.className = 'lock-msg bad'; const items=choice?picked:[...val];
            const again=items.findIndex((x,j)=>items.indexOf(x)!==j);
            const first=items.indexOf(items[again]);
            msg.textContent=(first+1)+'번째와 '+(again+1)+'번째 칸이 같아요. 서로 다른 값을 넣어 주세요.';
            if(!desk)focusWheel(again);
            msg.scrollIntoView?.({block:'nearest'});return; }
          if (right) {
            solved = true; if(actions)actions.hidden=false; const replay=desk?.win(); delete s.hand; delete s.cross; delete s.draft; delete s.letters; delete s.rechecks; delete s.retryLast;
            inputs.forEach((x) => {x.classList.add('off');if(!dial)x.readOnly=true});
            if(index)body.querySelector('.dial-index').inert=true;
            const scored=G.Direction?.solve(G.Play.cur,obj,phys);
            if(sheet){
              // The desk itself is the replay. Do not queue a second general
              // evidence animation or allow rapid taps to advance twice.
              G.FX?.noted(body.querySelector(wave?'.wp-board':'.yr-board'),scored);
              let pending=true;
              const finish=()=>{
                if(!pending)return;
                pending=false;clearTimeout(timer);
                if(ownerAtOpen===G.Play.cur)(L.then?G.Play.unlocked(obj):G.Play.solve(obj));
              };
              const timer=setTimeout(finish,replay);
              actions.disabled=false;actions.textContent='계속';confirm=finish;
              return;
            }
            const beat=G.Breakthrough.valid(G.Play.cur)&&G.Breakthrough.impact(body,L,phys,scored,obj);
            msg.className = 'lock-msg ok cb-seal'; msg.textContent = phys ? '철컥. 잠금이 풀렸다.' : '✓ 추리를 기록했다.';
            if (G.FX) { if (phys&&lockEl) G.FX.unlock(lockEl,scored); else G.FX.noted(desk ? body.querySelector('.fw-work') : slotsEl,scored); }
            // 방을 끝내는 자물쇠가 아니라 서랍·상자를 여는 자물쇠면(then) 효과만 적용한다

            const owner = G.Play.cur;
            const go = () => owner === G.Play.cur && (L.then ? G.Play.unlocked(obj) : G.Play.solve(obj));
            // 단서 카드를 쓰는 자물쇠: 쓰인 카드가 모여 맞붙고 "여긴 이런 거였다"(누르면 계속)
            setTimeout(() => {
              if(owner !== G.Play.cur)return;
              if(G.Cards?.reconstruct)G.Cards.reconstruct(owner,L,go);
              else go();
            },beat||(phys?750:550));
            return;
          }
          const st = G.Play.cur.st;
          const sign=JSON.stringify(attempt),repeat=!sheet && s.retryLast===sign;
          if(!repeat){
            s.wrong++; s.total++; st.wrong++;
            if(s.total===1)G.Direction?.cue(G.Play.cur,'doubt');
          }
          if(sheet){
            desk.reject();G.Save.persist();return;
          }
          if (G.FX) G.FX.wrong(desk ? body.querySelector('.fw-work') : lockEl || slotsEl);
          // An exact repeat is detectable from our own log. It does not
          // reveal whether this trial is closer than any other trial.
          const stuck = s.total >= 3;
          s.retryLast=sign;
          let note = (!supported&&desk?.objection)||objection(described);
          if(repeat&&stuck&&(!coaching||coaching.tier<3))note+=' 같은 시도를 반복해도 새로 얻을 단서는 거의 없어요.';
          if (L.feedback === 'sb' && !G.Breakthrough?.valid?.(G.Play.cur)) {
            // 숫자야구식: S는 숫자와 자리가 모두 맞음, B는 숫자만 맞음
            const ans = String(L.answer);
            const S = [...val].filter((d, i) => d === ans[i]).length;
            const B = [...val].filter((d) => ans.includes(d)).length - S;
            if(!repeat)(s.history = s.history || []).push({ g: val, s: S, b: B });
            note = `덜컥. ${S}S ${B}B`;
          }
          if (G.Post?.isCase(G.Play.cur)) note = '시계에 적은 시각에서 준비 시간을 더하면 출발 시각이 될까요?';
          msg.className = 'lock-msg bad'; msg.textContent = note;
          G.Workbench?.echo?.(msg,mode||G.Fieldwork?.modeOf?.(ownerAtOpen,L),described,visibleOpts,logTrial(described),L.labels);
          if (stuck && G.Play.hint) {
            const hb = document.createElement('button');
            hb.type = 'button'; hb.className = 'lock-hintbtn'; hb.textContent = '힌트 보기';
            hb.onclick = () => G.Play.hint();
            msg.append(' ', hb);
          }
          msg.scrollIntoView?.({block:'nearest'});
          G.Save.persist();

          render();
          // Preserve the caret so a typing error does not force a rewrite.
          if (!desk && !dial && inputs.includes(document.activeElement)) document.activeElement.select();
        }
        confirm = () => {
          if(sheet){
            if(current()&&!solved&&desk.check())submit();
          }else submit(!!revising());
        };
      },
    });
  }

  return { open };
})();
