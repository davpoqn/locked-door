// node tools/check_reading188_ui.mjs app [screenshot directory]
// Node 22+ and local Edge. Keeps site data in an isolated, disposable profile.


import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {readings} from './check_reading188.mjs';
import assert from 'node:assert/strict';

const out=process.argv[3]&&path.resolve(process.argv[3]);
if(out)fs.mkdirSync(out,{recursive:true});
const root=process.argv[2]||"app";
const profile=fs.mkdtempSync(path.join(process.cwd(),'reading188-'));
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
      return {width:el.clientWidth,extra:el.scrollWidth-el.clientWidth,body:el.clientHeight,content:el.scrollHeight,words:letters.length,bad};
    };
  })()`);
  const capture=async(title,needle)=>{
    await sleep(850);
    await run('draw();true');
    const info=await run('measure()');
    console.log(title,info);
    assert.ok(await run('q("#modal-body").innerText.includes('+JSON.stringify(needle)+')'),title);
    assert.ok(info.width>0&&info.words>0&&info.extra<=1&&!info.bad.length,title);
    await shot(title);
    if(info.content>info.body+10){
      await run('q("#modal-body").scrollTop=2000;true');await shot(title+'-end');
    }
  };
  const compareLens=async(key,title)=>{
    const mode=await run('({view:G.Space.mode,canSwitch:G.Space.canSwitch})');
    console.log(key,mode);
    if(!mode.canSwitch)return;
    await run('G.UI.hide();G.Play.switchView();draw();true');
    await sleep(1550);
    await run('G.Play.examine(G.Play.cur.stage.props.find(p=>p.id==='+JSON.stringify(key)+'));draw();true');
    await sleep(500);
    console.log('alternate',await run('G.Space.mode'));
    await shot(title+'-alternate');
  };
  if(n===19){
    console.log(await run('beginReading("05.7.maid")'));
    await capture('05-07-maid','월요일');
    console.log(await run('beginReading("18.4.tsubohei")'));
    await run('clickAction(0)');await capture('18-04-first','주방');
    await run('clickAction(1)');await capture('18-04-second','구렁이');
    await run('q(".pg-prev").click()');await sleep(850);
    assert.ok(await run('q("#modal-body").innerText.includes("주방")'),'reopen');
    await compareLens('tsubohei','18-04');
  } else {
    assert.equal(n,11);
    console.log(await run('beginReading("06.5.door")'));
    await capture('06-05-door','나사 둘');
    await compareLens('door','06-05');
    await size(844,390);await sleep(200);
    console.log(await run('beginReading("01.6.bike")'));
    await capture('01-06-track','나란히');
  }
  const keys=readings.map(([k])=>k);
  await run(`(async()=>{
    // Typeset individual excerpts in the existing observation sheet. This does
    // not simulate action gates or pretend that all rooms were played manually.
    const test=${JSON.stringify(keys)};
    const ts=G.CATALOG.filter(t=>test.some(k=>k.startsWith(t.id.slice(0,2)+'.')));
    await Promise.all(ts.map(t=>new Promise(done=>G.loadRooms(t.id,done))));
    window.testLayout=()=>{
      let count=0,words=0;const bad=[],el=q('#modal-body');
      for(const key of test){
        const [id,no,obj,type,j]=key.split('.');
        const theme=ts.find(t=>t.id.startsWith(id+'-'));if(!theme)continue;
        const p=G.Themes.roomData(theme.id,+no).props.find(o=>o.id===obj);
        const val=type==='look'?p.look:type==='looks'?p.looks[j].text:(p.actions||p.acts)[j].say;
        const html=val.trim().startsWith('<')?val:'<p>'+val+'</p>';
        el.innerHTML=type==='say'?'<div class="say">'+html+'</div>':html;
        G.UI.glue(el);
        const r=measure();count++;words+=r.words;
        if(!r.width||r.extra>1||r.bad.length||!r.words)bad.push({key,...r});
      }
      return {count,words,bad};
    };
  })()`);
  for(const [width,height] of [[320,568],[390,844],[844,390]]){
    await size(width,height);await sleep(240);
    const rows=await run('testLayout()');
    console.log(width,rows.count,rows.words,JSON.stringify(rows.bad));
    assert.equal(rows.count,n===19?58:31);
    assert.deepEqual(rows.bad,[]);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',root,n,'investigation sheet and targeted layouts');
} finally {
  if(ws?.readyState===1)ws.send(JSON.stringify({id:99999,method:'Browser.close'}));
  ws?.close();await sleep(1500);
  if(browser.exitCode===null)browser.kill();
}
