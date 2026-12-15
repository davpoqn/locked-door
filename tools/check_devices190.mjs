// A single isolated modal host using the same stubs as check_instruments186.
import {checkRecon187} from './check_reconstruction187.mjs';
import {checkHands188} from './check_hands188.mjs';
import {checkHands189} from './check_hands189.mjs';
import {trimRecon187} from './edition.mjs';
process.env.FOCUS_187='logic';
const dom=process.env.RECON190_DOM==='1';
const dest=process.env.LAB186_OUTPUT||'qa190';
console.log(dom?'Synthetic DOM pointer events only':'Headless CDP touch',process.argv[2]||'Edge');
fs.mkdirSync(dest,{recursive:true});
// Only mounts the puzzle modal. No user profile, game backend, or rendering loop.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'plate190-'));
const browser=spawn(process.argv[2]||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--disable-features=CalculateNativeWinOcclusion','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-timer-throttling',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<240;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  const page=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(e=>e.type==='page');
  ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  let count=0;
  const queue=new Map(),errors=[];
  ws.onmessage=e=>{
    const msg=JSON.parse(e.data);
    if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.exception?.description);
    if(!msg.id||!queue.has(msg.id))return;
    const [res,rej]=queue.get(msg.id);queue.delete(msg.id);
    if(msg.error)rej(Error(msg.error.message));else res(msg.result);
  };
  let lastPoint;
  const send=(method,params={})=>{
    if(dom&&method==='Input.dispatchTouchEvent'){
      lastPoint=params.touchPoints[0]||lastPoint;
      const name={touchStart:'pointerdown',touchMove:'pointermove',touchEnd:'pointerup',touchCancel:'pointercancel'}[params.type];
      return run(`(()=>{
        const svg=q186('.r188 svg');svg.setPointerCapture=()=>{};
        svg.dispatchEvent(new PointerEvent('${name}',{pointerType:'touch',pointerId:1,button:0,isPrimary:true,clientX:${lastPoint.x},clientY:${lastPoint.y}}));
        return true;
      })()`);
    }
    return transmit(method,params);
  };
  const transmit=(method,params)=>new Promise((res,rej)=>{
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||'')+' '+(params.expression||'').slice(0,60))),dom?60000:24000);
    queue.set(++count,[result=>{clearTimeout(limit);res(result)},err=>{clearTimeout(limit);rej(err)}]);
    ws.send(JSON.stringify({id:count,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const read=f=>fs.readFileSync('app/'+f,'utf8');
  const size=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
  await send('Page.enable');await send('Page.bringToFront');await send('Runtime.enable');await size(390,844);
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  const html=read('index.html');
  const css=[...html.matchAll(/href="(css\/[\w.-]+\.css)/g)].map(([,file])=>read(file)).join('\n');
  const fonts=read('vendor/fonts-gowun.css').replace(/url\("fonts\/([^"]+)"\)/g,(_,file)=>'url(data:font/ttf;base64,'+fs.readFileSync('app/vendor/fonts/'+file).toString('base64')+')');
  await run('document.head.innerHTML=' + JSON.stringify('<meta name="viewport" content="width=device-width, initial-scale=1"><style>'+fonts+css+'</style>')+
    ';document.body.innerHTML='+JSON.stringify(html.slice(html.indexOf('<div id="modal"'),html.indexOf('<div id="modal"')+html.split('<div id="modal"')[1].indexOf('\n</div>')+23))+';true');
  await run(`
    window.G={};window.q186=s=>document.querySelector('#modal '+s);
    G.Play={cur:{st:{wrong:0}},solve(){},unlocked(){}};
    G.Save={persist(){}};G.Sound={play(){}};G.Direction={clear(){},cue(){},solve(){}};G.Inquiry={pinned:()=>''};
    G.UI={esc:x=>String(x),isOpen:()=>true,hide(){this.close?.();this.close=null},
      modal({title,cls,focus,html,after,actions,close}){
        this.hide();this.close=close;
        const modal=document.querySelector('#modal');
        modal.className='modal '+(focus?'observe ':'')+(cls||'');modal.hidden=false;
        q186('#modal-title').textContent=title;
        const body=q186('#modal-body');body.innerHTML=html;
        q186('#modal-actions').replaceChildren();
        for(const a of actions){const btn=document.createElement('button');btn.textContent=a.label;btn.onclick=a.onClick;
          btn.className=a.primary?'primary':'';q186('#modal-actions').append(btn)}
        after?.(body)
      }
    };true`);
  for (const f of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/studies186.js','js/instruments186.js','js/fieldwork.js','js/field185.js','js/retries-a.js','js/retries-b.js','js/retries-c.js','js/workbench.js','js/locks.js','js/studio.js','js/breakthrough.js','js/lesson.js','js/visual-evidence.js']){
    await run(read(f)+'\n;true');
  }
  await run('G.loadRooms=(_,cb)=>cb();true');
  for(const t of await run('G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id)')){
    const p='themes/'+t+'/';await run(read(p+'index.js')+'\n;true');
    await run((await run('G.ROOM_INDEX['+JSON.stringify(t)+']')).map(n=>read(p+'room'+String(n).padStart(2,'0')+'.js')).join('\n;\n')+'\n;true');
  }
  await send('Emulation.setFocusEmulationEnabled',{enabled:true});
  await run(read('js/reconstruction187.js')+'\n;true');
  const capture=async file=>{
    if(!file.startsWith(process.env.RECON191==='1'?'191-':'190-')||process.env.RECON190_NOMEDIA==='1'||file.endsWith('-390'))return;
    if(dom){
      // Rasterize the live modal markup on a canvas without a compositor.
      // The output is labeled separately from actual browser screenshots.
      const data=await run(`(async()=>{
        const w=innerWidth,h=innerHeight,img=new Image(),canvas=document.createElement('canvas');
        canvas.width=2*w;canvas.height=2*h;
        const main=document.createElement('div');
        main.style.cssText='position:relative;width:'+w+'px;height:'+h+'px;background:#080b0e';
        const style=document.createElement('style');
        style.textContent=Array.from(document.styleSheets[0].cssRules)
          .filter(rule=>rule.type!==CSSRule.FONT_FACE_RULE||rule.style.fontFamily.includes('Gowun Batang'))
          .map(rule=>rule.cssText).join('\\n');
        main.append(style,document.querySelector('#modal').cloneNode(true));
        const html=new XMLSerializer().serializeToString(main);
        const xml='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject width="100%" height="100%">'+html+'</foreignObject></svg>';
        img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
        await img.decode();
        canvas.getContext('2d').drawImage(img,0,0,2*w,2*h);
        return canvas.toDataURL().split(',')[1];
      })()`);
      fs.writeFileSync(path.join(dest,file+'-dom.png'),Buffer.from(data,'base64'));
      return;
    }
    await sleep(125);
    const pic=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(dest,file+'.png'),Buffer.from(pic.data,'base64'));
  };
  const selected=Number(process.env.RECON190_EDITION);
  for(const limit of [19,11].filter(n=>!selected||n===selected)){
    if(limit===11){
      for(const [name,trim] of [['reconstruction187',trimRecon187],['studies186',trimStudies186],['instruments186',trimInstruments186]]){
        await run(trim(read('js/'+name+'.js').replaceAll('\r',''))+'\n;true');
      }
      await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
    }
    const env={run,send,size,sleep,capture,limit};
    await checkRecon187(env);
    env.keys=await run('Object.keys(cases187).sort()');
    if(process.env.RECON191==='1'){
      const {plates191}=await import('./check_plates191.mjs');
      await hands(env,plates191);
    }
    if(process.env.RECON191!=='1'||process.env.RECON190_FAST!=='1')await hands(env);
    if(process.env.RECON190_FAST!=='1'){
      await checkHands188(env);await checkHands189(env);
      const field=await run(fs.readFileSync('tools/check_fieldwork.js','utf8'));
      const retry=await run(fs.readFileSync('tools/check_retry182.js','utf8'));
      assert.deepEqual(field[1],[]);assert.deepEqual(retry.errors,[]);
      console.log('Regression',limit,field,JSON.stringify(retry));
    }
    assert.deepEqual(errors.slice(0,3),[]);
  }
}finally{
  if(ws?.readyState===1)ws.send(JSON.stringify({id:9999999,method:'Browser.close'}));
  await sleep(600);
  ws?.close();
  if(browser.exitCode===null)browser.kill();
  await sleep(900);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('plate190-'))
    await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:12,retryDelay:250});
}
async function hands({keys,run,send,sleep,capture,size,limit},plates191){
  // Every target is a physical quantity. Transcription and judgment are
  // still passed through the original lock and its own option dictionary.
  const tests=plates191||{
    '01':[[[34,16,85,16],[217,143,102,143]],[[4,10],[4,5]],[3,11],/산책|자크|산지기/],
    '03':[[[30,29,65,29],[64,77,91,77],[185,135]],[[8,5,2],[8,8,2],[8,8,4]],[6,10,5],/분석지|기구|10시 38분/],
    '05':[[[86,83,86,59],[141,95,141,23],[219,29,202,46]],[[120,25],[126,25],[126,20]],[118,23],/84마일|99마일|수첩/],
    '12':[[[58,34,58,61],[148,69,148,111],[250,88,250,55]],[[66,-15,0],[66,-43,0],[66,-43,11]],[71,-33,7],/소책자|21.5|5.5 m/],
    '14':[[[80,134,95,134],[240,134,285,134],[240,134,285,134]],[[4,6],[4,9],[4,12]],[2,9],/교통순경|40초씩/]
  };
  const subset=keys.filter(k=>tests[k.slice(0,2)]);
  assert.equal(subset.length,limit===19?(plates191?4:5):2);
  await size(390,844);await sleep(140);
  for(const key of subset){
    const id=key.slice(0,2),k=JSON.stringify(key),[paths,positions,,secret]=tests[id];
    const hidden=await run(`(()=>{
      load187(${k},false,{seen:{},flags:{},inv:[],wrong:0,locks:{}});
      if(!q186('.r187-observed').hidden)throw Error('hidden note');
      const text=q186('.r188').textContent;
      load187(${k});
      return text+q186('.lesson-steps svg')?.textContent;
    })()`);
    assert.ok(!secret.test(hidden),key+' premature record '+hidden);
    const load=async()=>run('load187('+k+',true);true');
    const view=()=>run('q186(".r188 svg").innerHTML');
    const trial=()=>run('Object.values(G.Play.cur.st.locks)[0].trial187?.values||null');
    const drag=async([a,b,x,y],end='touchEnd',outside=false)=>{
      const [sx,sy,dx,dy]=await run(`(()=>{
        const m=q186('.r188 svg').getScreenCTM();
        return [m.a,m.d,m.e,m.f];
      })()`);
      const event=(type,u,v)=>send('Input.dispatchTouchEvent',{type,touchPoints:u==null?[]:[{id:1,x:dx+sx*u,y:dy+sy*v}]});
      await event('touchStart',a,b);
      if(plates191&&end==='touchCancel')await sleep(560);
      if(x!=null)await event('touchMove',x,y);
      if(outside)await event('touchMove',155,174);
      await event(end);
      await sleep(55);
    };
    await load();
    const initial=await view();
    if(plates191){
      const wrong=[];
      for(const v of tests[id][2]){
        await load();
        await run('turn187('+k+','+JSON.stringify(v)+');true');
        wrong.push(await view());
        await run('q186(".r188 [data-ink]").click();true');
        assert.ok(await run('!q186(".lock-msg.ok")&&!!Object.values(G.Play.cur.st.locks)[0].rechecks'),key+' wrong verdict');
        await run('load187('+k+',true,JSON.parse(JSON.stringify(G.Play.cur.st)));true');
        assert.deepEqual(await trial(),v,key+' wrong draft');
        assert.equal(await view(),wrong.at(-1),key+' wrong image');
      }
      assert.notEqual(wrong[0],wrong[1],key+' identical wrong drawings');
      await load();
    }
    await drag(paths[0],'touchCancel');
    assert.equal(await view(),initial,key+' cancel image');assert.equal(await trial(),null,key+' cancelled state');
    await drag(paths[0],'touchEnd',true);
    assert.equal(await view(),initial,key+' outside');assert.equal(await trial(),null);
    await drag(paths[0]);assert.deepEqual(await trial(),positions[0],key+' motion');
    await drag(paths[1],'touchCancel');assert.deepEqual(await trial(),positions[0],key+' cancelled draft');
    await run('q186(".r188 [data-unroll]").click();true');
    assert.equal(await view(),initial,key+' undo');
    for(let i=0;i<paths.length;i++){
      await drag(paths[i]);assert.deepEqual(await trial(),positions[i],key+' touch '+i);
      if(i===0){
        const before=await view();
        await run('load187('+k+',true,JSON.parse(JSON.stringify(G.Play.cur.st)));true');
        assert.equal(await view(),before,key+' resume drawing');assert.deepEqual(await trial(),positions[0]);
      }
    }
    assert.equal(await run('!!G.Play.cur.st.wrong||!!q186(".lock-msg.ok")||!!Object.values(G.Play.cur.st.locks)[0].hand?.some(Boolean)'),false,key+' premature verdict');
    const picture=await view();
    await run('q186(".r188 [data-ink]").click();true');assert.ok(await run('!!q186(".lock-msg.ok")'),key+' direct judgment');
    await load();await run('turn187('+k+','+JSON.stringify(positions.at(-1))+');true');
    assert.equal(await view(),picture,key+' alternative equivalent');
    await run('q186(".r188 [data-ink]").click();true');assert.ok(await run('!!q186(".lock-msg.ok")'),key+' tap judgment');
    console.log('PASS touch, drafts, cancellation and tap parity',key);
  }
  if(limit!==19)return;
  for(const [w,h]of [[320,568],[844,390],[390,844]]){
    await size(w,h);await sleep(130);
    for(const key of subset){
      const k=JSON.stringify(key),id=key.slice(0,2);
      for(const [index,value] of (plates191?tests[id][2]:[tests[id][2]]).entries()){
      await run('load187('+k+',true);turn187('+k+','+JSON.stringify(value)+');true');
      await sleep(50);
      const box=await run(`(()=>{
        const rect=s=>q186(s).getBoundingClientRect();
        const svg=rect('.r188 svg'),ink=rect('.r188 [data-ink]');
        const scroller=q186('#modal-body');
        if(q186('.r188').dataset.surface==='signal'){
          const times=[...q186('.r188 svg').querySelectorAll('text')].map(el=>el.textContent).filter(t=>t.endsWith('초'));
          if(times.join('/')!=='10초/45초')throw Error('signal time scaling '+times);
        }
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
          if(button.closest('.r187-axes')&&(r.width<43.9||r.height<43.9))throw Error('small control '+[r.width,r.height]+' '+button.outerHTML);
          if(r.width<32||r.height<30||r.bottom>innerHeight+1||r.right>innerWidth+1)throw Error('clipped '+button.outerHTML);
          if(!button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))throw Error('occluded '+button.outerHTML);
        }
        return [svg.y,svg.height,ink.bottom,rect('.fw-foot').top,scroller.scrollHeight,scroller.clientHeight].map(Math.round);
      })()`);
      console.log(w,key,box);
      if(plates191){
        if(w===320||w===844&&index===1)await capture('191-'+id+'-'+(index?'B':'A')+'-'+w);
      }else await capture('190-'+id+'-'+w);
      }
    }
  }
}
