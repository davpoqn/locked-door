// Called from check_desk186.mjs --trial190. Same mounted book, input and
// lesson code; all fixtures are player choices, not answer lookups.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

export async function checkTrial190({run,size,sleep,send,capture,limit,keys,out}){
  if(process.argv.includes('--no-photos'))capture=async()=>{};
  const which=await run(JSON.stringify(keys)+'.filter(k=>G.Recon187.info(k))');
  assert.equal(which.length,limit);
  await send('Emulation.setFocusEmulationEnabled',{enabled:true});
  function helpers(){
    const q=q186,list=s=>Array.from(document.querySelectorAll('#modal '+s));
    const snap=()=>JSON.parse(JSON.stringify(G.Play.cur.st));
    const lock=()=>Object.values(G.Play.cur.st.locks)[0];
    const visible=e=>!!e?.getClientRects().length;
    const point=e=>{const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,id:1}};
    function hit(e){
      if(!visible(e))return false;
      const {x,y}=point(e),r=e.getBoundingClientRect();
      return e.contains(document.elementFromPoint(x,y))&&r.bottom<=innerHeight+1&&r.y>=-1&&r.x>=-1&&r.right<=innerWidth+1;
    }
    const grow=()=>{
      large187();
      for(const e of list('.wb-record :is(p,dt,dd,button),.fw-top b,.fw-top small,.wb-relation')){
        e.dataset.testScaled='true';
        e.style.setProperty('font-size',1.25*parseFloat(getComputedStyle(e).fontSize)+'px','important');
      }
    };
    function inspect(kind){
      const root=q('.wb-open');
      const scope=kind==='record'?'.wb-record button,.fw-foot button,.modal-actions .primary':
        '.r187 button,.r187 input,.fw-foot button';
      const buttons=list(scope).filter(visible);
      const missing=buttons.filter(b=>!hit(b)).map(b=>b.innerText||b.ariaLabel);
      const wide=[],split=[];
      for(const e of [root,...list('.wb-open :is(.fw-top,.r187,.r187-instruction,.r187-results,.wb-record,dt,dd,button,.wb-next,.wb-relation)')]){
        if(!visible(e))continue;
        if(e.scrollWidth>e.clientWidth+2)wide.push([e.className||e.tagName,e.scrollWidth-e.clientWidth]);
        for(const t of e.childNodes){
          if(t.nodeType!==3)continue;
          for(const m of t.data.matchAll(/[가-힣]{2,}/g)){
            const r=new Range();r.setStart(t,m.index);r.setEnd(t,m.index+m[0].length);
            const a=Array.from(r.getClientRects()).filter(x=>x.width>1);
            if(a.some(x=>Math.abs(x.top-a[0].top)>2))split.push(m[0]);
          }
        }
      }
      const misc=list('.r187-actions button,.fw-foot button,.wb-record button,#modal-actions .primary').filter(visible);
      let recordScroll=0;
      if(kind==='record'){
        const sheet=q('.wb-record dl');
        sheet.scrollTop=sheet.scrollHeight;recordScroll=sheet.scrollTop;
        if(!hit(sheet.lastElementChild))missing.push('last row');
        sheet.scrollTop=0;
      }
      return {kind,missing,wide,split,recordScroll,count:buttons.length,tools:misc.map(n=>n.innerText),bottom:Math.ceil(Math.max(...buttons.map(b=>b.getBoundingClientRect().bottom)))};
    }
    function check(key,large){
      const load=st=>{load186(key,true,st);if(large)grow()};
      load();
      const results=[inspect('empty')];
      // A partial or old-style hand must not be completed or judged on reopen.
      const L=cases186[key].prop.lock,st=snap(),s=st.locks[L.id];
      const picks=L.labels.map((_,i)=>L.type==='choice'?(L.slotOptions?.[i]||L.options)[0]:L.type==='digits'?'1':'A');
      const partial=picks.map((x,i)=>i?null:x);
      s.hand=partial.slice();s.draft=partial.slice();
      load(st);
      if(q('.lock-msg.ok')||lock().rechecks)throw Error('preview judged '+key);
      q('[data-record-page]').click();if(large)grow();
      if(q('.wb-record').hidden||!q('[data-undo]').hidden||!visible(q('[data-clear]')))throw Error('partial tools '+key);
      const model=JSON.stringify(lock().trial187);
      q('[data-clear]').click();
      if(lock().hand.some(Boolean)||model!==JSON.stringify(lock().trial187))throw Error('clear '+key);
      const cleared=snap();
      load(cleared);q('[data-record-page]').click();
      q('[data-undo]').click();
      if(JSON.stringify(lock().hand)!==JSON.stringify(partial))throw Error('restore '+key);
      const filled=snap();filled.locks[L.id].hand=picks;
      load(filled);
      if(visible(q('#modal-actions .primary')))throw Error('competing submit '+key);
      results.push(inspect('restored'));
      q('[data-record-page]').click();if(large)grow();
      if(!visible(q('#modal-actions .primary')))throw Error('lost manual confirm '+key);
      results.push(inspect('record'));
      q('[data-clear]').click();q('[data-undo]').click();
      if(JSON.stringify(lock().hand)!==JSON.stringify(picks)||G.Play.cur.st.wrong||lock().rechecks)throw Error('record rollback '+key);
      q('[data-classic]').click();
      if(q('.r187')||JSON.stringify(lock().hand)!==JSON.stringify(picks))throw Error('classic '+key);
      return {key,large,results};
    }
    Object.assign(window,{check190:check,scale190:grow,inspect190:inspect,snap190:snap,lock190:lock,point190:point,hit190:hit});
  }
  await run('('+helpers.toString()+')();true');
  const rows=[];
  if(process.argv.includes('--states191')){
    const {checkTrial191}=await import('./check_trial191.mjs');
    await checkTrial191({run,send,sleep,size,capture,which,out,limit});
    if(process.argv.includes('--states-only'))return;
  }
  if(!process.argv.includes('--touch-only'))for(const [w,h,dpr] of [[320,568,2],[390,844,2],[844,390,1],[568,320,2]]){
    await size(w,h,dpr);await sleep(135);
    for(const large of [false,true]){
      for(const key of which){
        const row=await run('check190('+JSON.stringify(key)+','+large+')');
        rows.push({...row,w});
      }
    }
  }
  if(rows.length)fs.writeFileSync(path.join(out,'trial-'+limit+'.json'),JSON.stringify(rows,null,2));
  const bad=rows.flatMap(row=>row.results.filter(r=>r.wide.length||r.split.length||r.missing.length).map(r=>[row.key,row.w,row.large,r.kind,r.missing,r.wide,r.split]));
  console.log(limit,rows.length,'records',bad.length,'issues',JSON.stringify(bad.slice(0,8)));
  if(limit===19){
    const tap=async(sel,delay=0)=>{
      const pt=await run('(()=>{const b=q186('+JSON.stringify(sel)+');if(!hit190(b))throw Error("not visible "+b?.outerHTML);return point190(b)})()');
      if(delay)await run('window.atRelease190=null;document.addEventListener("pointerup",()=>{window.atRelease190=lock190().trial187?.values?.slice()},{capture:true,once:true});true');
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});
      if(delay)await sleep(delay);
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(115);
      if(delay){
        const held=await run('window.atRelease190');
        assert.ok(held&&held[0]>2,'hold did not repeat');
        assert.deepEqual(await run('lock190().trial187?.values'),held,'release changed value');
        console.log('Hold on axis 0',held);
      }
    };
    const keyboard=async key=>{
      const code=key==='Enter'?13:27;
      for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key,code:key,windowsVirtualKeyCode:code,nativeVirtualKeyCode:code,text:key==='Enter'&&type==='keyDown'?'\r':''});
      await sleep(65);
    };
    await size(320,568,2);await sleep(120);
    await run('load186("01.3.gap",true);scale190();true');await capture('model-320-125');
    const cancel=await run('point190(q186(".r187-axes button:nth-child(2)"))');
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[cancel]});
    await send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await sleep(540);
    assert.ok(await run('!lock190().trial187&&!lock190().hand'),'cancelled hold mutated');
    await tap('.r187-axes button:nth-child(2)',840);
    const step=await run('lock190().trial187.values[0]');
    await tap('[data-unroll]');
    assert.equal(await run('lock190().trial187.values[0]'),step-1);
    // Keep the transcription independent of timer precision and machine load.
    await run('load186("01.3.gap",true);scale190();true');
    await tap('.r187-axes button:nth-child(2)');
    await tap('[data-ink]');
    const wrong=await run('lock190().hand');
    assert.ok(wrong?.length);
    await capture('trial-320-125');
    await run('q186("#modal-body").scrollTop=0;true');
    await tap('[data-record-page]');
    assert.ok(await run('q186("#modal-actions .primary").hidden'),'duplicate submission');
    await run('scale190();true');await capture('saved-320-125');
    await tap('[data-clear]');
    await run('load186("01.3.gap",true,snap190());scale190();q186("[data-record-page]").focus();true');
    await keyboard('Enter');
    assert.ok(await run('!q186(".wb-record").hidden'),'Enter did not open records');
    await tap('[data-undo]');
    assert.deepEqual(await run('lock190().hand'),wrong);
    assert.equal(await run('lock190().rechecks'),1);
    await run('q186("[data-record-page]").focus();true');
    await keyboard('Escape');
    assert.ok(await run('!q186(".r187").hidden&&document.activeElement===q186("[data-record-page]")'));
    // A different physical model can overwrite a record. Undo must restore
    // exactly that record and must not judge it again.
    await tap('.r187-axes button:nth-child(2)');await tap('[data-ink]');
    const ticks=await run('lock190().rechecks');
    assert.equal(ticks,2);
    await run('load186("01.3.gap",true,snap190());scale190();true');
    await tap('[data-record-page]');await capture('undo-320-125');
    const model=await run('lock190().trial187.values');
    await tap('[data-undo]');
    assert.deepEqual(await run('lock190().hand'),wrong);
    assert.deepEqual(await run('lock190().trial187.values'),model);
    assert.equal(await run('lock190().rechecks'),ticks);
    await tap('[data-classic]');
    assert.ok(await run('!!q186(".dial")&&!q186(".r187")'));
    for(const [w,h]of [[320,568],[844,390],[568,320]]){
      await size(w,h,2);await sleep(120);
      await run('load186("09.3.report",true);scale190();true');
      await capture('snow-'+w+'-125');
      await run('q186("[data-change]").click();q186("[data-ink]").click();true');
      await run('q186("#modal-body").scrollTop=0;q186(".wb-tray").scrollTop=0;true');
      await tap('[data-record-page]');
      await run('scale190();true');
      await capture('snow-record-'+w+'-125');
      await run('q186(".wb-record dl").scrollTop=q186(".wb-record dl").scrollHeight;true');
      assert.ok(await run('hit190(q186(".wb-record dd:last-child"))&&hit190(q186("[data-classic]"))'),'last record and switch');
      await capture('snow-end-'+w+'-125');
    }
    await size(390,844,2);await sleep(135);
    await run('load186("02.6.paper",true);scale190();true');
    await tap('[data-change="0:1"]',820);
    await capture('paper-390-125');
  }
  if(!process.argv.includes('--diagnose'))assert.equal(bad.length,0,'Layout or record failures');
}
