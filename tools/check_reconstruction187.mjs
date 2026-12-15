// Mounted by check_instruments186.mjs in its single isolated Edge process.
// These are physical test settings, never copied into the game bundle.
import assert from 'node:assert/strict';
export async function checkRecon187({run,sleep,send,size,capture,limit}){
  const current=process.env.FOCUS_187==='188';
  const fresh=process.env.FOCUS_187==='189';
  const pictures=limit===19&&!current&&!fresh&&process.env.FOCUS_187!=='logic';
  const trials=[
    [[2,5],[4,5]],[[4,7],[10,7]],[[8,8,3],[8,8,4]],[[3,0,0],[2,0,0]],
    [[126,21],[126,20]],[[5,15,6],[5,15,7]],[[0,0,2],[10,0,2]],[[0,2,3,1],[3,2,3,1]],
    [[0,5,1,1,0],[0,6,1,1,2]],[[2,0],[1,0]],[[0,3],[0,15]],[[66,-43,9],[66,-43,11]],
    [[10,7],[10,8]],[[1,8],[8,16]],[[2,0,2],[0,1,0]],[[2,2,0],[3,2,1]],
    [[15,19,0],[15,20,0]],[[0,1,5],[1,1,5]],[[2,1,2],[1,2,1]]
  ];
  const keys=await run(`(()=>{
    window.cases187={};
    for(const {id} of G.CATALOG.filter(t=>!t.tutorial)){
      for(const [n,r] of Object.entries(G.ROOMS[id]))for(const prop of r.props||[])if(prop.lock){
        const key=id.slice(0,2)+'.'+n+'.'+prop.lock.id;
        if(G.Recon187.info(key)){
          const previous=G.Recon187;
          G.Recon187=null;
          const mode=G.Fieldwork.modeOf({themeId:id,n},prop.lock)||'classic';
          G.Recon187=previous;
          cases187[key]={key,id,r,n:+n,prop,mode};
        }
      }
    }
    window.load187=(key,earned=false,restore=null)=>{
      G.UI.hide();
      const {id,r,n,prop}=cases187[key];
      const st=restore||{seen:{},flags:{},inv:[],wrong:0,locks:{}};
      if(earned&&!restore){
        st.inv=Object.keys(r.items||{});
        for(const o of r.props){
          if(o.id)st.seen[o.id]=true;
          for(const a of [...(o.actions||[]),...Object.values(o.use||{})])if(typeof a.set==='string')st.flags[a.set]=true;
        }
      }
      G.Play.cur={themeId:id,n,stage:r,st};G.Locks.open(prop);
      const el=q186('.r187');
      if(!el||!el.offsetWidth||!q186('.r187-stage svg'))throw Error(key+' board absent');
      if(el.scrollWidth>el.clientWidth+2)throw Error(key+' overflow '+[el.scrollWidth,el.clientWidth]);
      if(/undefined|NaN|Infinity/.test(el.innerHTML))throw Error(key+' bad graphics');
      if(!earned&&!restore&&!q186('.r187-observed').hidden)throw Error(key+' premature evidence');
      if(!earned&&!restore){
        G.Lesson(G.Play.cur,{lock:{id:prop.lock.id,type:prop.lock.type,get answer(){throw Error('answer in demo')}}},()=>{});
        if(!q186('#modal-title').textContent.includes(G.Recon187.info(key)[0]))throw Error(key+' lesson');
      }
      return true;
    };
    window.turn187=(key,v)=>{
      const buttons=q186('.r187-axes').children,input=q186('.r187 input');
      const choose=(j,n)=>{buttons[j].click();input.value=n;input.dispatchEvent(new Event('input'))};
      if(key==='11.6.shokai'){
        const state=G.Play.cur.st.locks[cases187[key].prop.lock.id];
        const prior=state.trial187?.values?.[1]||0;
        for(let i=0;i<5;i++)if(((v[1]^prior)>>i)&1)buttons[i].click();
        if((state.trial187?.values?.[1]||0)!==v[1])throw Error('bundle tap '+key);
      }else if(q186('.r188')){
        if(input)throw Error(key+' unexpected range');
        const state=G.Play.cur.st.locks[cases187[key].prop.lock.id];
        for(const [i,n] of v.entries()){
          const value=()=>state.trial187?.values[i]??G.Recon187.info(key)[3][i][3];
          const step=delta=>Array.from(buttons).find(el=>el.dataset.change===i+':'+delta);
          for(let tries=0;value()!==n&&tries<32;tries++){
            const button=(n<value()&&step(-1))||step(1);
            if(button.disabled)throw Error('blocked '+key+' '+i+' '+n);
            button.click();
          }
          if(value()!==n)throw Error('tap alternative '+key+' '+i);
        }
        // All physical gestures have a keyboard-equivalent button.
      }else for(const [i,n] of v.entries())choose(i,n);
      if(q186('.r187 [data-ink]').disabled)throw Error(key+' unable to transcribe '+q186('.r187-results').textContent);
      return true;
    };
    return Object.keys(cases187).sort();
  })()`);
  assert.equal(keys.length,limit);
  if(fresh){
    const {checkHands189}=await import('./check_hands189.mjs');
    await checkHands189({keys,run,send,sleep,capture,size,limit});
  }
  if(current){
    const {checkHands188}=await import('./check_hands188.mjs');
    await checkHands188({keys,run,send,sleep,capture,size,limit});
  }
  console.log('AUDIT',await run('Object.values(cases187).map(({key,mode})=>key+" "+mode)'));
  for(const [w,h] of [[320,568],[844,390],[390,844]]){
    await size(w,h);await sleep(135);
    for(const key of keys){
      const k=JSON.stringify(key);
      await run(`load187(${k});load187(${k},true);true`);
    }
    if(w===844&&pictures)await capture('187-landscape');
  }
  for(const key of keys){
    const k=JSON.stringify(key),id=key.slice(0,2),[wrong,right]=trials[+id-1];
    await run(`load187(${k},true);true`);
    if(pictures&&['02','05','11','15','18'].includes(id)){
      const [x,y,w,h,prior]=await run(`(()=>{
        const svg=q186('.r187 svg');svg.scrollIntoView({block:'center',behavior:'instant'});
        const r=svg.getBoundingClientRect();return [r.x,r.y,r.width,r.height,svg.innerHTML];
      })()`);
      await sleep(100);await send('Page.captureScreenshot',{format:'jpeg',quality:25});
      const ev=(type,t)=>send('Input.dispatchTouchEvent',{type,touchPoints:t==null?[]:[{id:1,x:x+t*w,y:y+.55*h}]});
      await ev('touchStart',.28);await ev('touchMove',.68);await ev('touchCancel');await sleep(65);
      assert.equal(await run('q186(".r187 svg").innerHTML'),prior,key+' cancelled');
      await ev('touchStart',.28);await ev('touchMove',.68);await ev('touchEnd');await sleep(65);
      assert.ok(await run('Object.values(G.Play.cur.st.locks)[0].trial187?.values?.length'),key+' released');
      await run(`load187(${k},true);true`);
    }
    await run(`turn187(${k},${JSON.stringify(wrong)});true`);
    await run(`(()=>{
      const state=G.Play.cur.st,hand=state.locks[cases187[${k}].prop.lock.id];
      if(hand.hand?.some(Boolean)||state.wrong)throw Error('preview marked');
      const view=q186('.r187-results').textContent;
      load187(${k},true,JSON.parse(JSON.stringify(state)));
      if(q186('.r187-results').textContent!==view)throw Error('lost preview');
      return true;
    })()`);
    if(pictures)await capture('187-'+id);
    await run('q186(".r187 [data-ink]").click();true');
    const answer=await run(`(()=>{
      const s=G.Play.cur.st,key=${k};
      const h=s.locks[cases187[key].prop.lock.id];
      if(!h.rechecks||q186('.lock-msg.ok'))throw Error(key+' incorrect verdict '+JSON.stringify(h));
      const entered=JSON.stringify(h.hand);
      load187(key,true,JSON.parse(JSON.stringify(s)));
      if(JSON.stringify(G.Play.cur.st.locks[cases187[key].prop.lock.id].hand)!==entered)throw Error(key+' lost hand');
      turn187(key,${JSON.stringify(right)});
      q186('.r187 [data-ink]').click();
      return true;
    })()`);
    assert.ok(answer);
    assert.ok(await run('!!q186(".lock-msg.ok")'),key+' incorrect success '+await run('q186(".r187-results").textContent'));
  }
  console.log('PASS 187',limit,'rebuilds, unseen, 3 sizes, trial and record restore, wrong and correct');
}
