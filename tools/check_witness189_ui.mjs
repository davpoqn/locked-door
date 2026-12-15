// node tools/check_witness189_ui.mjs app [screenshot directory] [optional previous JSON keyed by field]
// Node 22+ and local Edge. Keeps site data in an isolated, disposable profile.


import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pairs,targets,field,load} from './check_witness189.mjs';
const old=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4],'utf8')):{};
import assert from 'node:assert/strict';

const out=process.argv[3]&&path.resolve(process.argv[3]);
if(out)fs.mkdirSync(out,{recursive:true});
const root=process.argv[2]||"app";
const profile=fs.mkdtempSync(path.join(process.cwd(),'witness189-'));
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==='Runtime.enable'?30000:120000);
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
  // Advance the room only for the captured frames.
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
  const font=pathToFileURL(path.resolve(root,'vendor/fonts-gowun.css')).href;
  await run(`(async()=>{
    G.Intro3D.stop();G.UI.hide();
    const link=document.createElement('link');link.rel='stylesheet';link.href=${JSON.stringify(font)};
    await new Promise(r=>{link.onload=link.onerror=r;document.head.appendChild(link)});
    await document.fonts.load('700 16px "Gowun Batang"');
    await document.fonts.load('400 16px "Gowun Batang"');
    window.q=s=>document.querySelector(s);
    // Local test profile only. Prepare a visit directly at the authored room.
    G.Save.replace({studyEntered:true,studyHints:3,postLesson:'done',themes:{},name:'한결',storyTurnSeen:true});
    G.Sampler.canEnter=()=>true;G.Themes.locked=()=>false;G.Sound.ambience=()=>{};
    window.beginReading=async key=>{
      const [no,r,obj]=key.split('.'),num=+r,id=G.CATALOG.find(t=>t.id.startsWith(no+'-')).id;
      G.UI.hide();
      await new Promise(done=>G.loadRooms(id,done));
      const stage=G.Themes.roomData(id,num);
      for(const prefix of new Set([id,...stage.props.filter(p=>p.model.includes(':')).map(p=>p.model.split(':')[0])]))
        await new Promise(done=>G.loadPropTheme(prefix,done));
      G.Save.stageState(id,num,stage).introShown=true;
      G.Save.theme(id).chapter=100;
      G.Play.start.ready=true;
      try{G.Play.start(id,num)}finally{G.Play.start.ready=false}
      G.UI.hide();
      if(G.Play.cur.stage!==stage)throw Error('wrong stage '+key);
      const prop=stage.props.find(p=>p.id===obj);
      if(!prop?._clue)throw Error('missing live prop '+key);
      window.draw();G.Play.examine(prop);
      await document.fonts.ready;
      return prop.name;
    };
    window.draw=()=>{
      const s=G.Space;for(let i=0;i<16;i++)s.update(1/30,false);
      s.draw(performance.now());
    };
    window.clickAction=i=>q('#modal-actions').querySelectorAll('button')[i].click();
    window.measure=()=>{
      const el=q('#modal-body'),bad=[],letters=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      let node;
      while((node=w.nextNode())){
        if(node.parentElement.closest('svg,button,style'))continue;
        for(const word of node.data.matchAll(/[가-힣]{2,}/g)){
          const r=document.createRange();r.setStart(node,word.index);r.setEnd(node,word.index+word[0].length);
          const rects=Array.from(r.getClientRects()).filter(b=>b.width>0);
          if(new Set(rects.map(b=>Math.round(b.top))).size>1)bad.push(word[0]);
          letters.push(word[0]);
        }
      }
      for(const g of el.querySelectorAll(".ko-group")){const r=document.createRange();r.selectNodeContents(g);if(new Set(Array.from(r.getClientRects(),b=>Math.round(b.top))).size>1)bad.push(g.textContent);} return {width:el.clientWidth,extra:el.scrollWidth-el.clientWidth,body:el.clientHeight,content:el.scrollHeight,words:letters.length,bad};
    };
  })()`);
  const isLarge=n===19;
  assert.ok(isLarge||n===11);
  const G=load(root);
  const visit=isLarge?'08.8.kita':'09.9.sproot';
  const chosen=isLarge?'병이 있던 자리':'첫날 밤 에이다 방의 창';
  const needle=isLarge?'기타무라가 형사에게 들은 말':'11월 첫 사건';
  const locked=isLarge?['월요일 아침에도 6시','태엽은 아무도']:['폰 블론 선생님 차로'];
  const details=await run('beginReading('+JSON.stringify(visit)+')');
  console.log('Fresh visit',visit,details);
  const report=()=>run(`(()=>{
    const c=G.Play.cur,save=G.Save.theme(c.themeId);
    const note=save.journal?.find(j=>j.k.startsWith(c.n+':'+${JSON.stringify(visit.split('.')[2])}+':'));
    return {note:note?.text||'',sheet:q('#modal-body').innerText,buttons:[...q('#modal-actions').querySelectorAll('button')].map(b=>b.innerText),...measure()};
  })()`);
  const fresh=await report();
  assert.ok(fresh.note&&fresh.sheet&&!fresh.note.includes(needle)&&!fresh.sheet.includes(needle));
  assert.ok(fresh.buttons.some(b=>b.includes(chosen)),JSON.stringify(fresh.buttons));
  assert.ok(locked.every(x=>!fresh.note.includes(x)&&!fresh.sheet.includes(x)));
  await run('draw();true');await shot('live-open');
  await run('clickAction('+fresh.buttons.findIndex(b=>b.includes(chosen))+')');await sleep(850);
  const acted=await report();
  assert.ok(acted.note.includes(needle),JSON.stringify(acted));
  // Restore via the actual room entry path, then compare the sheet and journal.
  await run('beginReading('+JSON.stringify(visit)+')');
  const returned=await report();
  assert.ok(returned.note===acted.note&&returned.sheet.includes(needle),JSON.stringify(returned));
  assert.ok(locked.every(x=>!returned.note.includes(x)&&!returned.sheet.includes(x)));
  assert.ok(!returned.buttons.some(b=>b.includes(chosen))&&returned.words>0&&!returned.bad.length&&returned.extra<2);
  await run('draw();true');await shot('live-return');
  console.log('Revisit pane',returned.body,returned.content);
  if(returned.content>returned.body+1){
    await run('q("#modal-body").scrollTop=999;true');
    await shot('live-end');
  }
  console.log('Re-entry after one question',visit,'journal lengths',fresh.note.length,acted.note.length,returned.note.length);
  await run(`(()=>{
    G.UI.hide();
    window.sample=({name,s,label,mode})=>{
      const p=s.trim().startsWith('<')?s:'<p>'+s+'</p>';
      const html=label?'<h4 class="page-act">'+G.UI.esc(label)+'</h4><div class="say">'+p+'</div>':p;
      G.UI.modal({title:name,html,cls:mode?'':'observe'});
      return measure();
    };
    window.bounds=()=>{
      const r=q('#modal .modal-box').getBoundingClientRect();
      return {x:Math.max(0,Math.floor(r.x)),y:Math.max(0,Math.floor(r.y)),width:Math.ceil(r.width),height:Math.ceil(r.height),scale:1};
    };
  })()`);
  const sheet=(key,prior=false)=>{
    const f=field(G,key);
    if(!f)return;
    return {key,name:f.name,s:prior&&old[key]?old[key]:f.s,label:f.label||'',mode:/\.(piece|intro)$/.test(key)};
  };
  const list=targets.map(([k])=>sheet(k)).filter(Boolean);
  await run('window.samples='+JSON.stringify(list)+';true');
  for(const [w,h] of [[320,568],[390,844],[844,390]]){
    await size(w,h);await sleep(300);
    const result=await run(`samples.map(s=>({key:s.key,...sample(s)}))`);
    const bad=result.filter(r=>r.bad.length||!r.width||!r.words||r.extra>1);
    assert.deepEqual(bad,[]);
    console.log('PASS',w,h,result.length,'passages',result.reduce((a,r)=>a+r.words,0),'words');
  }
  if(out&&isLarge&&Object.keys(old).length){
    // Isolated copy comparison, not a mock of the complete room. Capture only
    // the original modal with a single passage at a time, never the game HUD.
    await size(390,1688);await sleep(400);
    const crop=async(s,tag)=>{
      const result=await run('sample('+JSON.stringify(s)+')');
      await sleep(130);
      const clip=await run('bounds()');
      const {data}=await send('Page.captureScreenshot',{format:'png',clip});
      fs.writeFileSync(path.join(out,tag+'.png'),Buffer.from(data,'base64'));
      return result.content-result.body;
    };
    const clips=[];
    for(const [first,later] of pairs){
      const id=first.slice(0,2);
      assert.ok(old[later],later);
      const a=await crop(sheet(first),id+'-first');
      const b=await crop(sheet(later,true),id+'-before');
      const c=await crop(sheet(later),id+'-after');
      if(Math.max(a,b,c)>1)clips.push([id,a,b,c]);
    }
    console.log('Comparison captures',pairs.length*3,'overflowing excerpts',clips);
  }
  assert.deepEqual(errors,[]);
} finally {
  if(ws?.readyState===1)ws.send(JSON.stringify({id:99999,method:'Browser.close'}));
  ws?.close();
  for(let i=0;i<40&&browser.exitCode===null;i++)await sleep(120);
  if(browser.exitCode===null){browser.kill();await sleep(800)}
  const resolved=fs.realpathSync(profile);
  if(path.dirname(resolved)===fs.realpathSync(process.cwd())&&/^witness189-[a-zA-Z0-9]{6}$/.test(path.basename(resolved))){
    try{await fs.promises.rm(resolved,{recursive:true,force:true,maxRetries:5,retryDelay:350})}
    catch(e){console.warn('Test profile retained',path.basename(resolved),e.code)}
  }
}
