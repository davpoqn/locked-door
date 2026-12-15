// node tools/check_story187_ui.mjs app [screenshot directory]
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
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'story187-'));
const browser=spawn(process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--allow-file-access-from-files','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--disable-extensions','--no-default-browser-check','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<300;i++)await sleep(100);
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),120000);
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
  // advancement. Page turns themselves run in real time.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f);'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve(root,'index.html')).href});
  for(let i=0;i<280&&!await run('!!(window.G?.FrontRow && G.Save?.data && G.Library3D)');i++)await sleep(140);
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
    await document.fonts.load('400 16px "Gowun Batang"');
    window.q=s=>document.querySelector(s);
    G.Save.replace({studyEntered:true,studyHints:3,postLesson:'done',themes:{},name:'한결',storyTurnSeen:true});
    G.Screens.pickBooks();
    await Promise.all(G.CATALOG.map(t=>new Promise(r=>G.Storybook.load(t.id,r))));
    window.roles=G.CATALOG.flatMap(t=>G.STORIES[t.id](G.StoryKit).map((s,i)=>{
      const cast=s.people?s.people.map(([name,line])=>({name,line})):G.StoryKit.svgWithCast(s.svg).cast;
      return {id:t.id.slice(0,2),i,cap:s.cap,cast}
    }));
    const i=G.CATALOG.findIndex(t=>t.id.startsWith("07-"));
    q('[data-read="'+i+'"]').click();
    await document.fonts.ready;
  })()`);
  await sleep(600);
  assert(await run('q(".binding-copy").innerText.includes("하쓰요")'));
  await shot('synopsis-07');
  await run('[...q("#modal-actions").querySelectorAll("button")].find(b=>b.textContent.includes("삽화")).click()');
  await sleep(900);
  const waitMs=async(ms=1130)=>sleep(ms);
  const step=async p=>{await run('for(let i=0;i<'+p+';i++)q("#sb .fold").click()');await waitMs(1340)};
  await step(1);
  assert(await run('q("#sb .pcap").innerText.includes("미노우라")'));
  await shot('relations-07');
  const layouts=[];
  for(const [w,h] of [[320,568],[390,844],[768,1024],[568,320],[844,390]]){
    await size(w,h);await sleep(280);
    const report=await run(`(()=>{
      const el=document.createElement('div'),book=q('#sb .book'), display=innerHeight>innerWidth;
      el.className=display?'pcap':'cap'; (display?q('#sb'):q('#sb .pg.now')).appendChild(el);
      const problems=[],words=[];
      const check=()=>{
        const tok=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        while(tok.nextNode()){
          const t=tok.currentNode;
          for(const m of t.nodeValue.matchAll(/[가-힣]{2,}/g)){
           const r=document.createRange();r.setStart(t,m.index);r.setEnd(t,m.index+m[0].length);
           const a=Array.from(r.getClientRects());if(a.length>1&&a.at(-1).top>a[0].top+5)words.push(m[0]);
          }
        }
      };
      for(const {id,i,cap,cast} of roles){
       el.innerHTML=cap+(display&&cast.length?'<span class="pcast">'+cast.map(c=>'<span><b>'+c.name+'</b> '+c.line+'</span>').join('')+'</span>':'');
       G.UI.glue?.(el);
       const r=el.getBoundingClientRect(),edge=display?q('#sb .dots').getBoundingClientRect().top:book.getBoundingClientRect().bottom;
       if(r.bottom>edge||r.left<0||r.right>innerWidth||el.scrollWidth>el.clientWidth+1)problems.push([id,i+1,Math.round(r.bottom-edge)]);
       check();
      }
      el.remove();
      return {w:innerWidth,h:innerHeight,caps:roles.length,casts:roles.filter(x=>x.cast.length).length,problems,words:[...new Set(words)]};
    })()`);
    console.log(report.w,report.h,JSON.stringify(report.problems),report.words);layouts.push(report);
    if(w===320)await shot('small-07');
    if(w===844)await shot('wide-07');
  }
  await size(390,844);await step(8);await shot('typewriter-07');
  await run('q("#sb .tolib").click()');await sleep(740);
  assert(await run('q(".binding-copy").innerText.includes("하쓰요")&&!q("#sb")'));
  await run('G.UI.hide();window.openStory=n=>G.Storybook.open(G.CATALOG.find(t=>t.id.startsWith(n+"-")).id,()=>{},{again:true,preview:true});openStory("09")');
  await step(1);await shot('relations-09');
  await step(4);await shot('second-09');
  await run('q("#sb .tolib").click()');await sleep(600);
  if(n===19){
   await run('openStory("18")');await step(3);await shot('visitors-18');
   await run('q("#sb .tolib").click()');await sleep(600);
  }
  await run(`(()=>{
    const b=G.CATALOG.find(t=>t.id.startsWith("12-"));
    G.Themes.choose([b.id,...G.CATALOG.slice(0,2).map(t=>t.id)]);
    const s=G.Save.theme(b.id);
    for (const r of b.rooms)s.cleared[r.n]={at:1750000000100+r.n*1000,stars:5,hints:0};
    G.Screens.show('library');G.Library3D.show({browse:true,open:true,focus:b.id});
    })()`);
  for(let i=0;i<70&&!await run('G.Library3D.phase==="record"');i++){
    if(await run('G.Library3D.phase==="chosen"'))await run('G.Library3D._advance(1.2)');
    await sleep(140);
  }
  console.log('record',await run('G.Library3D.phase'));
  assert(await run('G.Library3D.phase==="record"&&!q("#lib-rec-last").hidden'));
  await run('q("#lib-rec-last").click()');
  for(let i=0;i<50&&await run('q("#lib-last").hidden');i++)await sleep(150);
  assert(await run('!q("#lib-last").hidden&&q("#lib-last-text").textContent.includes("십자가")'));
  await sleep(610);await shot('spoiler-ending-12');
  await run('q("#lib-last-close").click()');await sleep(300);
  assert(await run('!q("#lib-rec").hidden&&q("#lib-last").hidden'));
  if(out)fs.writeFileSync(path.join(out,namePrefix+'layouts.json'),JSON.stringify(layouts,null,2));
  assert.deepEqual(errors,[]);assert(layouts.every(x=>!x.words.length&&!x.problems.length));
  console.log('PASS',n,'synopsis, preview, page turn, roles, closing, return, caption layouts');

} finally {
  if(ws?.readyState===1)ws.send(JSON.stringify({id:99999,method:'Browser.close'}));
  ws?.close();await sleep(1400);
  if(browser.exitCode===null)browser.kill();
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('story187-')){
    try{await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:6,retryDelay:400})}
    catch(err){console.warn('Profile cleanup pending',profile,err.code)}
  }
}
