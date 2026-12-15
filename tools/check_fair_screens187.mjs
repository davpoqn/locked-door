// Run sequentially with node tools/check_fair_screens187.mjs [path/to/msedge.exe].
// Only mounts the puzzle modal. No user profile, game backend, or rendering loop.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {boards188,screens188} from './check_fair188.mjs';
const check188=process.argv.includes('--188');
const scratchRoot=process.cwd();
import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186,trimRecon187} from './edition.mjs';
const profile=fs.mkdtempSync(path.join(scratchRoot,'fair187-'));
const browser=spawn((check188?process.env.EDGE_BIN:process.argv[2])||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<100;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  const page=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(e=>e.type==='page'&&e.url==='about:blank');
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
  const send=(method,params={})=>new Promise((res,rej)=>{
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==='Page.captureScreenshot'?90000:30000);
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
          btn.className=a.primary?'btn primary':'btn';q186('#modal-actions').append(btn)}
        after?.(body)
      }
    };true`);
  for (const f of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/studies186.js','js/instruments186.js','js/reconstruction187.js','js/fieldwork.js','js/field185.js','js/retries-a.js','js/retries-b.js','js/retries-c.js','js/workbench.js','js/locks.js','js/studio.js','js/breakthrough.js','js/lesson.js','js/visual-evidence.js']){
    await run(read(f)+'\n;true');
  }
  await run('G.loadRooms=(_,cb)=>cb();true');
  for(const t of await run('G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id)')){
    const p='themes/'+t+'/';await run(read(p+'index.js')+'\n;true');
    await run((await run('G.ROOM_INDEX['+JSON.stringify(t)+']')).map(n=>read(p+'room'+String(n).padStart(2,'0')+'.js')).join('\n;\n')+'\n;true');
  }
  const dest=path.resolve(process.env.FAIR_OUTPUT||(check188?'../../outputs/reports/188-08':process.argv[3]||'../../outputs/reports/187-08'));
  fs.mkdirSync(dest,{recursive:true});
  await run(read('js/guidance.js')+'\n;true');
  await run(`
    G.Play.cond=()=>true;
    window.open187=k=>{
      G.UI.hide();
      const [t,n,l]=k.split('.'),id=G.CATALOG.find(x=>x.id.startsWith(t+'-')).id;
      const r=G.ROOMS[id][+n],obj=r.props.find(o=>o.lock?.id===l);
      const c=G.Play.cur={themeId:id,n:+n,stage:r,st:{flags:{},inv:[],seen:{},locks:{},wrong:0}};
      G.Locks.open(obj);
      if(G.Guidance.target(c)!==l)throw Error(k+' hint misrouted');
      return document.fonts.ready.then(()=>true);
    };true`);
  const capture=async(key,suffix='',current=false)=>{
    if(!current)await run('open187('+JSON.stringify(key)+')');
    await sleep(260);
    const pic=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(dest,key+suffix+'.png'),Buffer.from(pic.data,'base64'));
    const width=await run('q186("#modal-body").scrollWidth-q186("#modal-body").clientWidth');
    assert(width<=1,key+' horizontal overflow '+width);
    console.log('PASS screen',key+suffix);
  };
  if(check188){
    await run(read('js/experience186.js')+'\n;true');
    await screens188(run,size,capture);
  }
  else {
  for(const key of ['04.11.map','06.6.board','05.2.habits','06.5.sorted','02.2.night','14.19.final','12.3.maryland','17.8.shelf'])await capture(key);
  await size(844,390);await capture('04.11.map','-wide');
  await size(390,844);
  }
  const tests=async limit=>{
    if(check188)await boards188(run,limit);
    const field=await run(fs.readFileSync('tools/check_fieldwork.js','utf8'));
    const retry=await run(fs.readFileSync('tools/check_retry182.js','utf8'));
    console.log('PASS',limit,field,JSON.stringify(retry).slice(0,420));
    assert.equal(retry.count,limit===19?288:152);
    assert.equal(retry.errors.length,0);
  };
  await tests(19);
  await run(trimStudies186(read('js/studies186.js').replaceAll('\r',''))+'\n;true');
  await run(trimInstruments186(read('js/instruments186.js').replaceAll('\r',''))+'\n;true');
  await run(trimRecon187(read('js/reconstruction187.js').replaceAll('\r',''))+'\n;true');
  await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
  await tests(11);assert.deepEqual(errors.slice(0,3),[]);
}finally{
  // Ask Edge to finish writing its private profile before cleaning that directory.
  if(ws?.readyState===1)ws.send(JSON.stringify({id:9999999,method:'Browser.close'}));
  for(let i=0;i<40&&browser.exitCode===null;i++)await sleep(100);
  ws?.close();
  if(browser.exitCode===null)browser.kill();
  await sleep(1300);
  if(path.dirname(profile)===scratchRoot&&path.basename(profile).startsWith('fair187-'))
    fs.rmSync(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});
}
