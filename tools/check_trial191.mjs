// Run from check_desk186.mjs --trial190 --states191. Both editions share
// one isolated browser. Never read solutions to compute the displayed diff.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

export async function checkTrial191({run,send,sleep,size,capture,which,out,limit}){
  function probes(){
    const q=q186, sel='[data-record-page]', ink='[data-ink]';
    const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
    function setup(key,diff){
      load186(key,true);
      const {prop:{lock:L}}=cases186[key], opt=i=>L.slotOptions?.[i]||L.options||[];
      const st=snap190(),s=st.locks[L.id];
      // An observed, transcribable instrument. Some default positions are
      // deliberately impossible (e.g. half metres or an empty cash tray).
      const fixture={'11.6.shokai':[0,15],'12.7.height':[79,-14,0],
        '16.1.when':[3,2,1],'17.1.amount':[2,1,0]};
      const values=fixture[key]||G.Recon187.info(key)[3].map(a=>a[3]);
      Object.assign(st.seen,{clock:true,kando:true,hara:true,hyaku:true,juu:true});
      st.inv.push('stopwatch');
      s.trial187={values:values.slice(),axis:0};
      const device=document.createElement('div');
      device.innerHTML='<p class="fw-tip"></p><div class="fw-field"></div>';
      let model;
      const probe=G.Recon187.mount(device,key,{st},s,opt,entries=>{model=entries.map(x=>x[1])});
      probe.sync();device.querySelector(ink).click();probe.dispose();
      if(!model?.length)throw Error(key+' invalid fixture');
      const hand=model.slice();
      if(diff)hand[0]=L.type==='choice'?opt(0).find(x=>x!==hand[0]):String((Number(hand[0])+1)%10);
      if(!hand[0])throw Error(key+' no alternative');
      s.hand=hand.slice();s.draft=hand.slice();
      load186(key,true,st);scale190();
      return {model,hand,values};
    }
    function check(key){
      const verify=(ok,label)=>{if(!ok)throw Error(key+' '+label)};
      const rel=()=>q('.wb-relation').textContent,press=s=>q(s).click();
      const noGrade=()=>verify(!G.Play.cur.st.wrong&&!lock190().rechecks&&!lock190().retryLast&&!q('.lock-msg.ok'),'unexpected verdict');
      load186(key,true);
      verify(!q(sel).hasAttribute('aria-expanded')&&q(sel).innerText.includes('기존 입력'),'no direct input');
      press(sel);verify(!q('.r187'),'classic in one step');
      const matching=setup(key,false);
      verify(rel()==='기록과 같음'&&q(ink).textContent==='기록 보기','matching hand');
      press(ink);
      verify(!q('.wb-record').hidden&&!q('.wb-next')&&!q('#modal-actions .primary').hidden,'review without check');
      noGrade();
      const {model,hand,values}=setup(key,true);
      verify(rel()==='기록과 다름'&&q(ink).textContent==='모형 제출','different hand');
      const frozen=JSON.stringify(lock190());
      press(sel);scale190();
      verify(!q('#modal-actions .primary').hidden&&q('#modal-actions .primary').textContent==='기록 제출','saved target');
      verify(q('.wb-next')?.textContent===' → '+model[0]&&q('.wb-record dd').firstChild.data===hand[0],'record to model order');
      verify(frozen===JSON.stringify(lock190()),'reading mutated save');
      const result=[inspect190('record')];
      press('[data-clear]');
      verify(q('#modal-actions .primary').hidden&&rel()==='기록 비움'&&!lock190().hand.some(Boolean),'clear record only');
      const reopen=snap190();
      load186(key,true,reopen);scale190();
      verify(rel()==='기록 비움'&&q(sel).hasAttribute('aria-expanded'),'restore accessible on reopen');
      press(sel);press('[data-undo]');scale190();
      verify(q('.wb-record p').textContent==='복원한 기록 → 현재 모형','restored label');
      verify(same(lock190().hand,hand)&&same(lock190().trial187.values,values),'undo changed model');
      result.push(inspect190('record'));
      noGrade();press(sel);
      verify(rel()==='기록과 다름'&&q('#modal-actions .primary').hidden,'return to model');
      load186(key,true,snap190());scale190();
      verify(same(lock190().hand,hand)&&same(lock190().trial187.values,matching.values)&&rel()==='기록과 다름','saved disagreement');
      press(sel);press('[data-classic]');
      verify(!q('.r187')&&same(lock190().hand,hand),'fallback used model');
      noGrade();
      return {key,result};
    }
    Object.assign(window,{setup191:setup,check191:check});
  }
  await run('('+probes.toString()+')();true');
  const rows=[];
  for(const [w,h] of [[320,568],[568,320]]){
    await size(w,h,2);await sleep(135);
    for(const key of which)rows.push({w,h,...await run('check191('+JSON.stringify(key)+')')});
  }
  fs.writeFileSync(path.join(out,'comparison-'+limit+'.json'),JSON.stringify(rows,null,2));
  const bad=rows.flatMap(r=>r.result.filter(f=>f.missing.length||f.wide.length||f.split.length).map(f=>[r.key,r.w,f.missing,f.wide,f.split]));
  console.log(limit,rows.length,'state cycles, layout errors',bad.length,JSON.stringify(bad.slice(0,8)));
  if(limit===19){
    const tap=async sel=>{
      const point=await run('(()=>{const b=q186('+JSON.stringify(sel)+');if(!hit190(b))throw Error("obscured "+b?.outerHTML);return point190(b)})()');
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(85);
    };
    const key=async code=>{
      const name=code===13?'Enter':'Escape';
      for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key:name,code:name,windowsVirtualKeyCode:code,nativeVirtualKeyCode:code,text:code===13&&type==='keyDown'?'\r':''});
      await sleep(65);
    };
    const label=()=>run('q186(".wb-relation").textContent');
    await size(320,568,2);await sleep(140);
    const {hand,values,model}=await run('setup191("01.3.gap",true)');
    await capture('different-320-125');
    await run('q186("[data-record-page]").focus();true');await key(13);
    await tap('[data-clear]');await capture('cleared-320-125');
    await tap('[data-undo]');await run('scale190();true');
    await capture('restored-320-125');
    await size(568,320,2);await sleep(215);
    assert.ok(await run('document.activeElement===q186("[data-record-page]")&&!q186(".wb-record").hidden'));
    await capture('restored-568-125');await key(27);
    await capture('different-568-125');
    assert.deepEqual(await run('lock190().hand'),hand);
    assert.deepEqual(await run('lock190().trial187.values'),values);
    assert.ok(await run('!lock190().rechecks&&!G.Play.cur.st.wrong'));
    await tap('[data-ink]');
    await run('for(let i=0;i<8;i++)q186("[data-ink]").click();true');
    assert.equal(await run('lock190().rechecks'),1,'duplicate submission');
    assert.deepEqual(await run('lock190().hand'),model,'model submission used old record');
    assert.equal(await label(),'기록과 같음');
    await run('q186(".wb-tray").scrollTop=0;true');
    await tap('[data-change="0:1"]');assert.equal(await label(),'기록과 다름');
    await tap('[data-unroll]');assert.equal(await label(),'기록과 같음');
    assert.equal(await run('lock190().rechecks'),1);
    await run('setup191("12.7.height",false);true');
    await tap('[data-change="1:-1"]');assert.equal(await label(),'모형 미완성');
    await capture('height-incomplete-568-125');
    await tap('[data-change="2:1"]');assert.equal(await label(),'기록과 같음','equal measurement');
    await capture('height-equal-568-125');
    await size(320,568,2);await sleep(185);
    await run('scale190();true');await capture('height-equal-320-125');
    await tap('[data-change="0:1"]');assert.equal(await label(),'기록과 다름');
    await tap('[data-unroll]');assert.equal(await label(),'기록과 같음');
    assert.ok(await run('!lock190().rechecks&&!G.Play.cur.st.wrong'));
    await run('setup191("01.3.gap",true);q186("[data-record-page]").click();q186("#modal-actions .primary").focus();true');
    await key(13);
    await run('for(let i=0;i<8;i++)q186("#modal-actions .primary").click();true');
    assert.equal(await run('lock190().total'),1,'duplicate record submission');
    assert.deepEqual(await run('JSON.parse(lock190().retryLast)'),hand,'record submission used model');
    console.log('Keyboard, focus on rotation, burst, touch undo, equivalent apparatus OK');
  }
  if(!process.argv.includes('--diagnose'))assert.equal(bad.length,0,'comparison layout');
}
