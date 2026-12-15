// Called by check_instruments186.mjs in its existing isolated, single browser.
import assert from 'node:assert/strict';
export async function checkStudies({run,gesture,size,sleep,capture,limit}){
  const ids=await run(`
    window.studies186={};
    for(const {id} of G.CATALOG.filter(t=>!t.tutorial)){
      for(const [n,r] of Object.entries(G.ROOMS[id]))for(const prop of r.props||[])if(prop.lock){
        const key=id.slice(0,2)+'.'+n+'.'+prop.lock.id;
        if(G.Studies186.info(key))studies186[key]={key,id,r,n:+n,prop};
      }
    }
    window.study186=(key,earned=false,restore=null)=>{
      G.UI.hide();const {id,r,n,prop}=studies186[key];
      const st=restore||{seen:{},flags:{},inv:[],wrong:0,locks:{}};
      const prior=earned?{runlog:true,diagram:true,ledger:true}:{};
      G.Save.theme=()=>({states:{7:{seen:prior}}});
      if(earned&&!restore){
        st.inv=[...(r.startItems||[]),'leo_keys','rubbing','tsutsumi','nisen','figaro'];
        for(const o of r.props){
          if(o.id)st.seen[o.id]=true;
          for(const a of o.actions||[])if(typeof a.set==='string')st.flags[a.set]=true;
        }
      }
      G.Play.cur={themeId:id,n,st,stage:r};
      G.Locks.open(prop);return st.locks[prop.lock.id];
    };
    window.pick186=(answer)=>{
      const selectors=[...document.querySelectorAll('#modal .i186-controls button:not(.i186-stamp)')].slice(-answer.length);
      for(let i=0;i<answer.length;i++){
        let left=9;
        while(!selectors[i].textContent.endsWith(' · '+answer[i])&&left-->0)selectors[i].click();
        if(left<0)throw Error('cannot reach '+answer[i]);
      }
    };
    Object.keys(studies186).sort()`);
  assert.equal(ids.length,limit===19?18:6);
  for(const [width,height] of [[320,568],[844,390],[390,844]]){
    await size(width,height);
    for(const key of ids){
      const result=await run(`(()=>{
        const key='${key}',L=studies186[key].prop.lock;
        const s=study186(key),c=G.Play.cur;
        const selectors=[...document.querySelectorAll('#modal .i186-controls button:not(.i186-stamp)')];
        const blocked=/기관고 뒤|홍서방의 자리|쨍|손끝에 녹|머리 뒤로|타원으로|둥근 자국|입술에 비친|등받이|유리문|귀퉁이|매주 토요일|어머니가|H역 서쪽|이상 없음|5:30|5:35|금실|11월 19일|마른 잉크|빈 대롱|해묵은 이끼|사와다 신키치|명단에 없음|FIGARO/;
        if(!q186('.i186-stamp').disabled)throw Error(key+' default');
        for(const b of selectors)for(let i=0;i<7;i++){
          b.click();if(blocked.test(q186('.i186').textContent))throw Error(key+' hidden '+q186('.i186').textContent);
        }
        if(s.hand?.some(Boolean)||s.rechecks||c.st.wrong||Object.keys(c.st.seen).length)throw Error(key+' preview writes');
        G.Lesson(c,{lock:{id:L.id,type:L.type,get answer(){throw Error('solution read')}}},()=>{});
        if(!q186('#modal-title').textContent.includes(G.Studies186.info(key)[0]))throw Error(key+' lesson');
        const save=study186(key,true);
        q186('.i186-controls button').click();
        const src=q186('.i186').innerHTML;
        const st=JSON.parse(JSON.stringify(G.Play.cur.st));
        study186(key,true,st);
        const exp=q186('.i186');
        if(src!==exp.innerHTML||/undefined|NaN|Infinity/.test(exp.innerHTML))throw Error(key+' reopen');
        const dims=[exp.scrollWidth-exp.clientWidth,exp.offsetWidth,exp.offsetHeight];
        st.locks[L.id]={draft:L.answer.slice(),total:1,wrong:1};
        const sOld=study186(key,true,st);
        if(q186('#modal-actions .primary').hidden||q186('.lock-msg.ok')||sOld.wrong!==1)throw Error(key+' legacy');
        if(!L.answer.every(x=>q186('.fw-tip').textContent.includes(x)))throw Error(key+' dropped legacy picks');
        return dims;
      })()`);
      assert.ok(result[0]<=2&&result[1]>150&&result[2]>50,key+' overflow '+result);
    }
    console.log('PASS studies',width,height,ids.length,'hidden evidence, demo, preview, restore, legacy draft');
  }
  for(const key of ids){
    await run('study186("'+key+'",true);true');await sleep(100);
    const before=await run('q186(".i186").innerHTML');
    await gesture(26,235,true);
    assert.ok(await run('q186(".i186").innerHTML=== '+JSON.stringify(before)),key+' cancelled');
    await gesture(35,124);
    assert.ok(await run('!!Object.values(G.Play.cur.st.locks)[0].model186&&!q186(".lock-msg.ok")'),key+' released');
    await run(`(()=>{
      const l=studies186['${key}'].prop.lock;
      const wrong=[...l.answer];wrong[0]=(l.slotOptions?.[0]||l.options).find(x=>x!==wrong[0]);
      pick186(wrong);q186('.i186-stamp').click();
    })()`);
    await sleep(45);
    assert.ok(await run('!!q186(".wb-trial,.wb-miss")&&!G.Play.cur.st.wrong&&!Object.values(G.Play.cur.st.locks)[0].wrong'),key+' wrong');
    await run(`q186('[data-undo]').click();true`);
    assert.ok(await run('!Object.values(G.Play.cur.st.locks)[0].hand.some(Boolean)'),key+' undo');
    await run(`pick186(studies186['${key}'].prop.lock.answer);true`);
    if(limit===19){
      await run('q186(".i186").scrollIntoView({block:"center",behavior:"instant"});true');
      await capture('study-'+key);
    }
    await run(`q186('.i186-stamp').click();true`);await sleep(50);
    assert.ok(await run('!!q186(".lock-msg.ok")'),key+' correct');
  }
  await run('G.UI.hide();delete G.Save.theme;true');
  console.log('PASS studies',limit,ids.length,'touch cancel, release, retry, undo, correct');
}
