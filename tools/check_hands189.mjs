// Shared Edge page and real lock definitions from check_instruments186.mjs.
// Use FOCUS_187=189. Only ten new device screenshots are saved.
import assert from 'node:assert/strict';
export async function checkHands189({keys,run,send,sleep,capture,size,limit}){
  // Fallback for a suspended Edge compositor. Does not test OS touch
  // dispatch, hit testing or pointer capture. Never take pictures in this mode.
  const dom=process.env.RECON189_DOM==='1';
  if(dom)console.log('189 synthetic PointerEvents only, no CDP touch or pictures');
  const probes={
    '06':[[[72,54],[90,54]],[1,17,7],[4,17,6]],
    '09':[[[139,42],[164,42]],[1,9,0,0,0],[0,6,1,0,0]],
    '11':[[[35,35],[35,114]],[0,1],[0,19]],
    '16':[[[135,77],[124,112],[106,126]],[1,5,0],[3,3,1]],
    '18':[[[111,60],[125,90]],[1,0,0],[1,0,7]]
  };
  const subset=keys.filter(k=>probes[k.slice(0,2)]);
  assert.equal(subset.length,limit===19?5:4);
  await size(390,844);await sleep(100);
  for(const key of subset){
    const id=key.slice(0,2),[gesture,expected]=probes[id],k=JSON.stringify(key);
    const start=await run(`(()=>{
      load187(${k},false);
      if(q186('.lesson-steps')?.textContent.includes('정답'))throw Error('lesson');
      const key=${k},id=key.slice(0,2),st={seen:{},flags:{},inv:[],wrong:0,locks:{}};
      load187(key,false,st);
      const buttons=Array.from(q186('.r188 .r187-axes').children),html=q186('.r188').textContent;
      if(!q186('.r187-observed').hidden)throw Error(key+' premature marks');
      if(id==='06'&&/유스턴|리버풀|짐꾼/.test(html))throw Error(key+' unseen railway record');
      if(id==='09'&&html.includes('31.5'))throw Error(key+' unseen pattern');
      if(id==='11'&&(buttons.some(b=>!b.disabled)||/313|100×|5,240|복대/.test(html)))throw Error(key+' unseen bundles');
      if(id==='16'&&(!q186('[data-ink]').disabled||/\\d:\\d/.test(html)))throw Error(key+' unseen clock');
      if(id==='18'){
        if(!buttons[0].disabled||!buttons[1].disabled||/골짜기|샛길/.test(q186('.r188 svg').textContent))throw Error(key+' unseen route');
        st.inv=['stopwatch'];
        load187(key,false,st);
        if(!q186('.r188 .r187-axes button').disabled||q186('.r188 svg').textContent.includes('샛길'))throw Error('hidden branch');
      }
      if(id==='11'){
        st.seen={hyaku:true};load187(key,false,st);
        if(q186('.r188').textContent.includes('10×')||q186('.r188').querySelectorAll('button[data-change]:enabled').length!==1)throw Error('unseen bills');
      }
      load187(key,true);
      const svg=q186('.r188 svg');
      svg.scrollIntoView({block:'center',behavior:'instant'});
      const t=svg.getScreenCTM();
      return [t.a,t.d,t.e,t.f,svg.innerHTML];
    })()`);
    await sleep(65);
    // Capture only after exercising both orientations, outside this gesture.
    const point=(x,y)=>({x:x*start[0]+start[2],y:y*start[1]+start[3],id:1});
    let lastPoint;
    const event=(type,touchPoints=[])=>{
      if(!dom)return send('Input.dispatchTouchEvent',{type,touchPoints});
      lastPoint=touchPoints[0]||lastPoint;
      const name={touchStart:'pointerdown',touchMove:'pointermove',touchEnd:'pointerup',touchCancel:'pointercancel'}[type];
      return run(`(()=>{
        const svg=q186('.r188 svg');
        svg.setPointerCapture=()=>{};
        svg.dispatchEvent(new PointerEvent('${name}',{pointerType:'touch',pointerId:1,button:0,isPrimary:true,clientX:${lastPoint.x},clientY:${lastPoint.y}}));
        return true;
      })()`);
    };
    const drag=async(path,cancel=false)=>{
      await event('touchStart',[point(...path[0])]);
      for(const p of path.slice(1))await event('touchMove',[point(...p)]);
      await event(cancel?'touchCancel':'touchEnd');
      await sleep(45);
    };
    const saved=()=>run('Object.values(G.Play.cur.st.locks)[0].trial187?.values||null');
    await event('touchStart',[point(...gesture[0])]);
    await event('touchMove',[point(...gesture.at(-1))]);await sleep(55);
    assert.notEqual(await run('q186(".r188 svg").innerHTML'),start[4],key+' motion');
    assert.equal(await saved(),null,key+' premature save');
    assert.equal(await run('!!q186(".lock-msg.ok")'),false,key+' verdict in motion');
    await event('touchCancel');await sleep(45);
    assert.equal(await saved(),null,key+' touchCancel');
    assert.equal(await run('q186(".r188 svg").innerHTML'),start[4],key+' cancelled drawing');
    await drag([...gesture,[124,171]]);
    assert.equal(await saved(),null,key+' released outside');
    await drag(gesture);
    assert.deepEqual(await saved(),expected,key+' gesture');
    assert.equal(await run('!!q186(".lock-msg.ok")||!!G.Play.cur.st.wrong'),false);
    await drag(gesture,true);
    assert.deepEqual(await saved(),expected,key+' cancelled on draft');
    await run('q186(".r188 [data-unroll]").click();true');
    const defaults=await run('G.Recon187.info('+k+')[3].map(a=>a[3])');
    assert.deepEqual(await saved(),defaults,key+' rollback');
    // Exercise a different part of the drawing, without changing the axes
    // by an answer-aware setup. Inspect the stored result rather than its text.
    const more={
      '06':[[[[48,17],[66,17]],[4,17,4]],[[[216,142],[168,142]],[1,9,4]],[[[190,105],[166,105]],[1,17,8]]],
      '09':[[[[35,36]],[2,4,0,0,0]],[[[210,67],[279,14]],[1,4,1,0,0]],[[[84,145],[81,92]],[1,4,0,1,0]],[[[253,102],[288,104]],[1,4,0,0,2]]],
      '11':[[[[97,34]],[0,2]],[[[280,37],[280,128]],[0,16]]],
      '16':[[[[284,105]],[3,3,0]],[[[188,42],[260,42]],[1,3,1]]],
      '18':[[[[245,67],[242,96]],[0,1,0]],[[[109,141],[178,141]],[0,0,5]]]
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
    // Repeat with real touch events rather than the button alternatives.
    // The board position may shift as the text reflows after each gesture.
    const paths={
      '06':[[[48,16],[72,16]],[[216,143],[204,143]],[[98,54],[116,54]]],
      '09':[[[35,36]],[[35,36]],[[143,42],[153,42]],[[210,67],[279,14]],[[84,145],[81,92]],[[253,102],[288,104]]],
      '11':[35,96,157,218].map(x=>[[x,36],[x,109]]),
      '16':[[[284,105]],[[135,77],[128,49]],[[188,42],[260,42]]],
      '18':[[[111,60],[125,90]],[[245,67],[242,96]],[[109,141],[178,141]]]
    };
    await run('load187('+k+',true);true');
    for(const path of paths[id]){
      const coordinates=await run(`(()=>{
        const t=q186('.r188 svg').getScreenCTM();
        return [t.a,t.d,t.e,t.f];
      })()`);
      start.splice(0,4,...coordinates);
      await drag(path);
    }
    assert.equal(await run('!!q186(".lock-msg.ok")||!!G.Play.cur.st.wrong'),false,key+' early verdict');
    assert.equal(await run('q186(".r188 [data-ink]").disabled'),false,key+' transcription');
    await run('q186(".r188 [data-ink]").click();true');
    assert.ok(await run('!!q186(".lock-msg.ok")'),key+' touch path failed '+JSON.stringify(await saved()));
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
        for(const el of document.querySelectorAll('#modal .wb-file .wb-summary,#modal .wb-file p:first-child,#modal .r188 :is(button,.r187-instruction,.r187-results)')){
          if(!el.getClientRects().length)continue;
          const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),range=new Range();
          let prev=null;
          for(let t=walker.nextNode();t;t=walker.nextNode())for(let j=0;j<t.length;j++){
            const ch=t.textContent[j];
            if(!/[가-힣]/.test(ch)){prev=null;continue}
            range.setStart(t,j);range.setEnd(t,j+1);
            const y=range.getBoundingClientRect().top;
            if(prev!==null&&Math.abs(y-prev)>7)throw Error('split '+el.textContent);
            prev=y;
          }
          if(el.scrollWidth>el.clientWidth+2)throw Error('text overflow '+el.textContent);
        }
        for(const button of document.querySelectorAll('#modal .r188 button,#modal .fw-foot button')){
          const r=button.getBoundingClientRect();
          if(r.width<32||r.height<30||r.bottom>innerHeight+1||r.right>innerWidth+1)throw Error('clipped '+button.outerHTML);
          if(!button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))throw Error('occluded '+button.outerHTML);
        }
        return [svg.y,svg.height,ink.bottom,rect('.fw-foot').top,scroller.scrollHeight,scroller.clientHeight].map(Math.round);
      })()`);
      console.log(w,key,box);
      if(dom)continue;
      await capture('189-'+id+'-'+w);
      if(w===320&&process.env.RECON189_EXTRA==='1'){
        const [a,d,x,y]=await run(`(()=>{
          load187(${k},true);
          const t=q186('.r188 svg').getScreenCTM();
          return [t.a,t.d,t.e,t.f];
        })()`);
        await capture('189-'+id+'-initial');
        const path=probes[id][0];
        for(const [i,[u,v]] of path.entries()){
          const type=i?'touchMove':'touchStart';
          await send('Input.dispatchTouchEvent',{type,touchPoints:[{x:x+a*u,y:y+d*v,id:1}]});
        }
        await capture('189-'+id+'-moving');
        await send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
        await sleep(45);
      }
    }
  }
}
