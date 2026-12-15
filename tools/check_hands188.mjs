// Shared Edge page and real lock definitions from check_instruments186.mjs.
// Use FOCUS_187=188. Only ten new device screenshots are saved.
import assert from 'node:assert/strict';
export async function checkHands188({keys,run,send,sleep,capture,size,limit}){
  const probes={
    '02':[[[144,34],[144,64]],[1,9],[4,8]],
    '07':[[[49,13],[83,48],[49,83]],[9,3,1],[7,4,2]],
    '13':[[[106,75],[278,75]],[12,4],[10,6]],
    '17':[[[130,46],[268,46]],[5,0,0],[8,6,3]],
    '19':[[[197,133],[40,133]],[3,0,0],[0,1,3]]
  };
  const subset=keys.filter(k=>probes[k.slice(0,2)]);
  assert.equal(subset.length,limit===19?5:3);
  await size(390,844);await sleep(100);
  for(const key of subset){
    const id=key.slice(0,2),[gesture,expected]=probes[id],k=JSON.stringify(key);
    const start=await run(`(()=>{
      load187(${k},false);
      if(q186('.lesson-steps')?.textContent.includes('정답'))throw Error('lesson');
      load187(${k},true);
      const svg=q186('.r188 svg');
      svg.scrollIntoView({block:'center',behavior:'instant'});
      const t=svg.getScreenCTM();
      return [t.a,t.d,t.e,t.f,svg.innerHTML];
    })()`);
    await sleep(65);
    const point=(x,y)=>({x:x*start[0]+start[2],y:y*start[1]+start[3],id:1});
    const event=(type,touchPoints=[])=>send('Input.dispatchTouchEvent',{type,touchPoints});
    const drag=async(path,cancel=false)=>{
      await event('touchStart',[point(...path[0])]);
      for(const p of path.slice(1))await event('touchMove',[point(...p)]);
      await event(cancel?'touchCancel':'touchEnd');
      await sleep(45);
    };
    const saved=()=>run('Object.values(G.Play.cur.st.locks)[0].trial187?.values||null');
    await drag(gesture,true);
    assert.equal(await saved(),null,key+' touchCancel');
    assert.equal(await run('q186(".r188 svg").innerHTML'),start[4],key+' cancelled drawing');
    await drag([...gesture,[124,171]]);
    assert.equal(await saved(),null,key+' released outside');
    await drag(gesture);
    assert.deepEqual(await saved(),expected,key+' gesture');
    assert.equal(await run('!!q186(".lock-msg.ok")||!!G.Play.cur.st.wrong'),false);
    await run('q186(".r188 [data-unroll]").click();true');
    const defaults=await run('G.Recon187.info('+k+')[3].map(a=>a[3])');
    assert.deepEqual(await saved(),defaults,key+' rollback');
    // Exercise a different part of the drawing, without changing the axes
    // by an answer-aware setup. Inspect the stored result rather than its text.
    const more={
      '02':[[[[267,30]],[2,3]]],
      '07':[[[[132,23],[132,53]],[4,5,1]],[[[268,136]],[4,3,2]]],
      '13':[[[[181,133]],[10,3]]],
      '17':[[[[125,91]],[0,1,0]]],
      '19':[[[[32,29]],[0,0,2]],[[[142,47],[210,47]],[3,2,2]]]
    };
    for(const [path,values] of more[id]){
      await drag(path);
      assert.deepEqual(await saved(),values,key+' secondary gesture');
      await run('q186(".r188 [data-unroll]").click();true');
    }
    await run(`(()=>{
      const st=JSON.parse(JSON.stringify(G.Play.cur.st)),L=cases187[${k}].prop.lock;
      const s=st.locks[L.id];
      s.trial187={values:${JSON.stringify(expected)},axis:1};
      s.hand=L.labels.map((_,j)=>j?null:(L.slotOptions?.[0][0]||'0'));
      const keep=JSON.stringify(s.hand);
      load187(${k},true,st);
      if(keep!==JSON.stringify(s.hand))throw Error('partial lost '+L.id);
      if(!!q186('.r188 input'))throw Error('range remains');
      return true;
    })()`);
    assert.deepEqual(await saved(),expected,key+' old values');
    console.log('PASS gesture',key);
  }
  if(limit!==19)return;
  for(const [w,h]of [[320,568],[844,390]]){
    await size(w,h);await sleep(160);
    for(const key of subset){
      const k=JSON.stringify(key),id=key.slice(0,2);
      await run('load187('+k+',true);turn187('+k+','+JSON.stringify(probes[id][2])+');true');
      await sleep(70);
      const box=await run(`(()=>{
        const rect=s=>q186(s).getBoundingClientRect();
        const svg=rect('.r188 svg'),ink=rect('.r188 [data-ink]');
        const scroller=q186('#modal-body');
        for(const button of document.querySelectorAll('#modal .r188 button,#modal .fw-foot button')){
          const r=button.getBoundingClientRect();
          if(r.width<32||r.height<30||r.bottom>innerHeight+1||r.right>innerWidth+1)throw Error('clipped '+button.outerHTML);
          if(!button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))throw Error('occluded '+button.outerHTML);
        }
        return [svg.y,svg.height,ink.bottom,rect('.fw-foot').top,scroller.scrollHeight,scroller.clientHeight].map(Math.round);
      })()`);
      console.log(w,key,box);
      await capture('188-'+id+'-'+w);
    }
  }
}
