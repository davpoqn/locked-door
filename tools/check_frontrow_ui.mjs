// node tools/check_frontrow_ui.mjs app [screenshot directory]
// Node 22+ and local Edge. Keeps site data in an isolated, disposable profile.


import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const out=process.argv[3]&&path.resolve(process.argv[3]);
if(out)fs.mkdirSync(out,{recursive:true});
const root=process.argv[2]||"app";
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'frontrow186-'));
const browser=spawn(process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--allow-file-access-from-files','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--disable-extensions','--no-default-browser-check','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<100;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  const page=pages.find(e=>e.type==='page'&&e.url==='about:blank')||pages.find(e=>e.type==='page');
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),30000);
    queue.set(++count,[result=>{clearTimeout(limit);res(result)},err=>{clearTimeout(limit);rej(err)}]);
    ws.send(JSON.stringify({id:count,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const size=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});

  await send('Runtime.enable');await send('Page.enable');await size(390,844);
  await send('Network.enable');
  await send('Network.setBlockedURLs',{urls:['https://*','http://*']});
  // Suspend expensive background 3D animation. Only the library uses manual
  // advancement. The stage itself runs at real speed.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f);'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve(root,'index.html')).href});
  for(let i=0;i<125&&!await run('!!(window.G?.FrontRow && G.Save?.data && G.Library3D)');i++)await sleep(140);
  const n=await run('G.CATALOG.length'),namePrefix=n+'-';
  console.log('Loaded',root,n);
  const shot=async title=>{
    if(!out)return;
    await sleep(140);
    const img=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,namePrefix+title+'.png'),Buffer.from(img.data,'base64'));
  };
  const font=pathToFileURL(path.resolve('app/vendor/fonts-gowun.css')).href;
  await run(`(async()=>{
    G.Intro3D.stop();G.UI.hide();
    const link=document.createElement('link');link.rel='stylesheet';link.href=${JSON.stringify(font)};
    await new Promise(r=>{link.onload=link.onerror=r;document.head.appendChild(link)});
    await document.fonts.load('700 16px "Gowun Batang"');
    window.q=s=>document.querySelector(s);
    window.seed=n=>{
      for(let i=0;i<n;i++){
        const b=G.CATALOG[i],s=G.Save.theme(b.id);
        for(const r of b.rooms)s.cleared[r.n]={at:1750000000100+i*1000,stars:5,hints:0};
      }
    };
    window.fr=k=>q('.fr-theatre [data-fr="'+k+'"]');
    window.ck=k=>{const b=fr(k);if(!b)throw Error('missing '+k);b.click()};
    G.Save.replace({studyEntered:true,studyHints:3,postLesson:'done',themes:{},name:'한결'});
    G.Honors.collection();
    if(q('.fr-leaf'))throw Error('fresh save shows the side story');
    q('.hon-case').close();G.Themes.choose(G.CATALOG.slice(0,3).map(t=>t.id));
    seed(1);G.Screens.show('library');
    G.Library3D.show({browse:true,open:true,focus:G.CATALOG[0].id});
    await document.fonts.ready;
  })()`);
  for(let i=0;i<45&&!await run('G.Library3D.phase==="record"');i++){
    if(await run('G.Library3D.phase==="chosen"'))await run('G.Library3D._advance(1.2)');
    await sleep(100);
  }
  const test=async expr=>assert.ok(await run(`!!(${expr})`),expr);
  await test('G.Library3D.phase==="record"&&q("#lib-rec .fr-leaf")&&!q(".fr-theatre")');
  await shot('record');
  const command=async (...cmds)=>run(`${JSON.stringify(cmds)}.forEach(ck);true`);
  const point=async expr=>run(`(()=>{const b=${expr};const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  const touch=async (type,p)=>send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]});
  const tap=async expr=>{
    const p=await point(expr);await touch('touchStart',p);await touch('touchEnd');await sleep(150)
  };
  const layoutResults=[];
  async function inspect(key){
    const r=await run(`(()=>{
      const p=q('.fr-panes');
      const overflow=[...p.querySelectorAll('button,p,h2,blockquote,.fr-line,.fr-cap,.fr-controls,.fr-board,small,nav')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.innerText);
      return [innerWidth,innerHeight,p.scrollWidth-p.clientWidth,p.scrollHeight-p.clientHeight,overflow];
    })()`);
    layoutResults.push([key,...r]);
    assert(!r[4].length&&r[2]<2,'overflow '+key+':'+JSON.stringify(r));
  }
  await tap('q("#lib-rec .fr-leaf")');
  await test('fr("turn")&&!fr("part1")');await command('turn');await inspect('item');await sleep(420);await shot('item');
  await command('close');await test('G.Library3D.phase==="record"&&!q(".fr-theatre")');
  await run(`seed(3);G.Honors.collection();q('.hon-case[open] .fr-leaf').click();true`);
  await test('fr("part1")&&!fr("part2")');
  await inspect('first');await shot('shadows');
  await command('salute');await sleep(1190);
  await test('!G.Save.data.frontRow.done&&fr("salute")');
  await command('shade','salute');await test('!G.Save.data.frontRow.done');await command('shade');
  const a=await point('fr("cell1")'),b=await point('fr("cell4")');
  await touch('touchStart',a);await touch('touchMove',b);await touch('touchEnd');await sleep(180);
  await test('G.Save.data.frontRow.lamps[0]===4');
  await tap('fr("cell8")');await tap('fr("cell10")');
  await test('G.Save.data.frontRow.lamps[1]===10');
  await command('close');await run('G.Save.load();G.FrontRow.open();true');await test('fr("cell4").querySelector("svg")&&fr("cell10").querySelector("svg")');
  await inspect('aligned');await shot('aligned');
  await command('salute');await sleep(1190);await test('G.Save.data.frontRow.done===1&&!fr("part2")');
  await shot('first-done');
  await command('close');await run('G.Save.load();G.FrontRow.open();true');
  await test('!fr("part2")&&!fr("rehearse")&&fr("turn")');
  await command('close');await run(`seed(${n===19?9:6});G.FrontRow.open();true`);
  await test('fr("part2")&&!fr("part3")');await inspect('flowers');await shot('flowers');
  await command('film','film-');await shot('photo');await command('filmOff','rehearse');await sleep(1190);
  await test('G.Save.data.frontRow.done===1&&fr("rehearse")');
  await command('rail2','slot2','beat2','rehearse');await sleep(1190);await test('G.Save.data.frontRow.done===2');
  await shot('second-done');
  await command('close');await run('G.Save.load();G.FrontRow.open();true');
  await test('!fr("part3")&&!fr("join")&&fr("turn")');
  await command('close');await run(`seed(${n});G.FrontRow.open();true`);await test('fr("part3")&&fr("join")');
  await command('part0','sketchbook');await inspect('sketchbook');await shot('sketchbook');
  const guesses=new Set();
  for(let i=0;i<18;i++){
    guesses.add(await run('q(".fr-controls blockquote").innerText'));await command("night+");
  }
  assert.equal(guesses.size,18);await command('part3');
  await command('join');await test('G.Save.data.frontRow.done===2&&fr("join")');await shot('stub');
  await command('stub1','join');await test('fr("join")');
  await command('rotate','join');await inspect('joined');await shot('joined');
  await command('close');await run('G.Save.load();G.FrontRow.open();true');await test('fr("photo")');
  await command('photo');await shot('work');await command('recall','prove');await test('G.Save.data.frontRow.done===2&&fr("prove")');
  await command('drawing1','prove');await shot('reveal');
  await command('finish');await test('G.Save.data.frontRow.done===3');await shot('end');
  await command('again','replay');await test('fr("join")&&G.Save.data.frontRow.done===3');
  await command('close');await run('G.Save.load();G.FrontRow.open();true');await test('fr("again")');
  for(const [w,h] of [[320,568],[844,390],[568,320],[768,1024],[390,844]]){
    await size(w,h);await sleep(100);
    for(const cmd of ['part0','part1','part2','part3']){
      await command(cmd);await inspect(cmd);
      if(w===320&&cmd==='part2'||w===844&&cmd==='part1'||w===568&&cmd==='part1')await shot(w+'-'+cmd);
    }
  }
  await command('part0');
  const hints=new Set();
  for(let i=0;i<n;i++){
    await command('turn');
    await test(`q('.fr-piece [data-moving]').getAttribute('transform')===G.FrontArt.pieces[G.Save.data.frontRow.order[${i}].slice(0,2)][5]`);
    hints.add(await run('q(".fr-line").innerText'));
    await command('item+');
  }
  assert.equal(hints.size,n);
  await command('part1');
  await command('cell1'); // ensure exit during an unfinished performance is safe
  await command('salute','close');await sleep(1200);
  await test('!q(".fr-theatre")&&G.Save.data.frontRow.done===3&&G.Save.data.postLesson==="done"&&G.Themes.chosen().length===3');
  await run('q(".hon-case[open]").close();G.Library3D.stop()');
  assert.deepEqual(errors,[]);
  console.log('PASS',n,'books, saved reentry, tap & drag, all scenes, rollback-free replay, layouts [scene,w,h,horizontal overflow,scroll length,clippings]',JSON.stringify(layoutResults));
} finally {
  if(ws?.readyState===1)ws.send(JSON.stringify({id:99999,method:'Browser.close'}));
  ws?.close();await sleep(1400);
  if(browser.exitCode===null)browser.kill();
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('frontrow186-')){
    try{await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:6,retryDelay:400})}
    catch(err){console.warn('Profile cleanup pending',profile,err.code)}
  }
}
