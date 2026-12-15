// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=path.resolve(process.argv[3]||'temp/return188');
if(out)fs.mkdirSync(out,{recursive:true});
fs.mkdirSync('temp',{recursive:true});const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'return188-'));
const browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--allow-file-access-from-files','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--disable-extensions','--no-default-browser-check','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<100;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  await sleep(450);
  const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  const page=pages.find(e=>e.type==='page'&&e.url==='about:blank')||pages.find(e=>e.type==='page');
  ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  let count=0;
  const queue=new Map(),errors=[];
  ws.onmessage=e=>{
    const msg=JSON.parse(e.data);
    if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.exception?.description);
    if(!msg.id)return;
    const [res,rej]=queue.get(msg.id);queue.delete(msg.id);
    if(msg.error)rej(Error(msg.error.message));else res(msg.result);
  };
  const send=(method,params={})=>new Promise((res,rej)=>{
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==="Runtime.evaluate"?90000:45000);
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
  await send('Runtime.enable');await size(390,844);
  const shot=async name=>{
    if(!out)return;
    await sleep(180);
    const png=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };
  const check=async(expr)=>{assert.ok(await run('!!('+expr+')'),expr)};
  const tap=async(x,y)=>{
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await sleep(70);
  };
  await send('Page.enable');await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:3});
  // Manually tick movement. Keep actual rendering for the captured frames.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f)'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve(process.argv[2]||'app','index.html')).href});
  for(let i=0;i<120&&!await run('!!(window.G?.Play && G.Save.data && G.Hero3D.ready)');i++)await sleep(120);
  await run(`(async()=>{
    G.Intro3D.stop();G.UI.hide();
    window.q=s=>document.querySelector(s);
    const all=G.Themes.all();
    const id=all.find(t=>t.id.startsWith(all.length===19?'14-':'12-')).id;
    const t=G.Themes.get(id);
    const to=all.length===19?14:11,back=all.length===19?4:3;
    G.Save.data.postLesson='done';G.Save.data.themes={};G.Save.data.shelvesV2={};
    if(!G.Themes.choose([id,...all.filter(x=>x.id!==id).slice(0,2).map(x=>x.id)]))throw Error('choose');
    await new Promise(r=>G.loadRooms(id,r));
    const sv=G.Save.theme(id);
    sv.chapter=G.Themes.chapterOf(id,to);
    for(const r of t.rooms){
      const n=r.n;
      G.Save.stageState(id,n,G.Themes.roomData(id,n)).introShown=true;
      if(n===to)break;
      sv.cleared[n]={stars:5,hints:0,at:Date.now()};
    }
    G.Save.setLast(id,to);G.Save.setLast(id,back);G.Save.load();
    window.id=id;window.dest=to;window.origin=back;
    window.openAt=async n=>{
      G.UI.hide();G.Play.start(id,n);
      for(let i=0;i<90&&G.Play.cur?.n!==n;i++)await new Promise(r=>setTimeout(r,110));
      if(G.Play.cur?.n!==n)throw Error('load room '+n);
      G.UI.hide();G.Screens.mapModal();return true;
    };
    return await openAt(back);
  })()`);
  const baseline=process.argv.includes('--baseline');
  for(const [w,h] of [[390,844],[320,568],[844,390]]){
    await size(w,h);await sleep(380);
    await run("G.UI.hide();G.Screens.mapModal();true");
    await shot('map-'+w);
    const info=await run(`(()=>{
      const e=q('.map-return'),body=q('#modal-body');
      const rect=e?.getBoundingClientRect(),bounds=body.getBoundingClientRect();
      const labels=[...document.querySelectorAll('.plan-room')];
      const sizes=labels.map(g=>{const r=g.getBoundingClientRect();return Math.min(r.width,r.height)});
      const txt=labels.flatMap(g=>Array.from(g.querySelectorAll('text.pt,.map-name'),v=>v.tagName==='text'?v.getBoundingClientRect().height:parseFloat(getComputedStyle(v).fontSize)));
      return {shown:labels.length,minHeight:Math.round(Math.min(...sizes)),fontBox:Math.round(Math.min(...txt)),extra:body.scrollWidth-body.clientWidth,scroll:body.scrollHeight-body.clientHeight,where:e?.textContent,
      fits:!!rect&&rect.height>=44&&rect.bottom<=bounds.bottom&&rect.top>=bounds.top&&document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)?.closest('.map-return')===e};
    })()`);
    console.log(w,info);
    if(!baseline)assert.ok(info.fits&&info.extra<=1&&info.shown>0&&info.minHeight>=44&&info.fontBox>=15);
  }
  if(!baseline){
    const point=await run("(()=>{const r=q('.map-return').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");
    await tap(...point);
    for(let i=0;i<110&&!await run('G.Play.cur?.n===dest');i++)await sleep(100);
    await check('G.Play.cur.n===dest&&G.Save.data.last.stage===dest');
    await run('G.UI.hide();G.Screens.mapModal();true');
    await check("!q('.map-return')");
    await run('openAt(origin)');
    await check("!!q('.map-return')");
    for(const mark of ['G.Save.theme(id).cleared[dest]={stars:5}','delete G.Save.theme(id).states[dest]','G.Save.data.shelvesV2={}']){
      await run("G.UI.hide();"+mark+";G.Screens.mapModal();true");
      await check("!q('.map-return')");
      await run("G.UI.hide();G.Save.load();true");
    }
    console.log('return ok');
  }
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1){ws.onmessage=null;ws.send(JSON.stringify({id:2147483646,method:'Browser.close'}))}
  ws?.close();
  for(let i=0;i<30&&browser.exitCode===null;i++)await sleep(120);
  if(browser.exitCode===null)browser.kill();
  if(path.dirname(profile)===path.resolve('temp')&&path.basename(profile).startsWith('return188-')){
    try {fs.rmSync(profile,{recursive:true,force:true,maxRetries:6,retryDelay:180})}
    catch(e){if(!['EPERM','EBUSY'].includes(e.code))throw e;console.warn('Test profile in use:',profile)}
  }
}
