// node tools/check_resonance187.mjs [app|dist/web] [optional first key,second key]
// Single-use local browser profile. Answers and saves are fixtures in this profile only.
import {pathToFileURL} from "node:url";
const root=process.argv[2]||"app";
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'live187-'));
const browser=spawn(process.env.EDGE09||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<100;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  const pages=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).filter(e=>e.type==='page');
  const page=pages.find(p=>p.url==='about:blank')||pages[0];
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==='Runtime.enable'?13000:70000);
    queue.set(++count,[result=>{clearTimeout(limit);res(result)},err=>{clearTimeout(limit);rej(err)}]);
    ws.send(JSON.stringify({id:count,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const dest=process.env.PROOF09||'temp09/live';fs.mkdirSync(dest,{recursive:true});
  const log=[],take=async name=>{
    const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:87,fromSurface:true});
    fs.writeFileSync(path.join(dest,name+'.jpg'),Buffer.from(data,'base64'));
  };
  await send('Runtime.enable');
  const [width,height]=process.env.CUE_SIZE?.split('x').map(Number)||[390,844];
  await send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  await send('Page.navigate',{url:pathToFileURL(path.resolve(root,'index.html')).href});
  for(let i=0;i<200;i++){
    await sleep(100);if(await run("!!window.G?.Save?.data && document.readyState==='complete'"))break;
  }
  const events=["01.10.yard","02.4.glue","02.5.telegram","03.1.report","04.5.trail","05.4.returned","06.10.dark","07.2.entry","08.7.gossip","09.6.panel","10.5.ledger","11.4.saito4","12.1.panel","13.4.dial","14.11.safe","15.7.shop","15.11.train","16.5.uraguchi","17.8.shelf","18.10.cup","19.2.corridor","19.8.reizou","19.8.autopsy"];
  const sample188=process.env.REACTION188==='1';
  if(sample188)events.splice(0,events.length,'07.12.cut','11.6.shokai','14.15.wait','19.1.wake');
  const themes=await run(`G.Themes.all().map(t=>t.id)`);
  await run(`
    window.__qa={calls:0,photos:0,done:0};
    const solveSound=G.Foley.solve, show=G.Resonance.show, record=G.Breakthrough.record;
    G.Foley.solve=(...params)=>{__qa.calls++;return solveSound(...params)};
    G.Breakthrough.record=(...params)=>{__qa.done++;return record(...params)};
    G.Resonance.show=(...params)=>{const ok=show(...params);if(ok)__qa.photos++;return ok};
    G.Save.data.how2={fp:true,switchView:true,free:true};
    G.Save.data.mute=true;
    G.Save.data.musicVol=65;G.Save.data.musicMute=true;
    window.newCase=async(t,n,k)=>{
      if(G.UI.isOpen())G.UI.dismiss();
      G.Save.data.shelvesV2={[G.Themes.all().map(t=>t.id).sort().join('|')]:[t]};
      await new Promise(resolve=>G.loadRooms(t,resolve));
      const stage=G.Themes.roomData(t,n),s=G.Save.theme(t);s.chapter=99;
      let st=G.Save.stageState(t,n,stage);st.introShown=true;
      if(k==='gossip')st.phase='noon';
      if(k==='wake')Object.assign(st.flags,{dawn:true,hatch:true});
      if(k==='cut'&&t.startsWith('07'))Object.assign(st.flags,{lost:true,found:true,ref:true,rewound:true});
      for(const flag of ({telegram:['door.broken','signal'],dial:['back','wound'],safe:['drawer'],shop:['noB'],shelf:['ok']})[k]||[])st.flags[flag]=true;
      if(k==='ledger'&&t.startsWith('10')){st.flags.got_tape=true;s.bag.inv.push('tape')}
      if(k==='telegram'){st.flags.got_copybook=true;s.bag.inv.push('copybook')}
      // Arrive in a room with the present evidence already examined.
      for(const p of stage.props)if(p.id)st.seen[p.id]=true;
      G.Play.start(t,n);
      for(let i=0;i<250&&!(G.Play.cur?.stage===stage&&G.Space.debug.room===stage);i++)await new Promise(r=>setTimeout(r,80));
      if(G.Play.cur?.stage!==stage)throw Error('entry '+t+' '+n);
      if(G.UI.isOpen())G.UI.dismiss();
      const target=stage.props.find(p=>p.lock?.id===k);
      if(!target)throw Error('no lock '+k);
      const l=target.lock;
      Object.assign(__qa,{calls:0,photos:0,done:0});
      window.owner=G.Play.cur;window.target09=target;
      window.note=()=>G.Breakthrough.solved(stage,st).filter(o=>o.id===k).length;
      const open=()=>{
        st.locks[k]={wrong:0,heats:0,until:0,total:0,hand:Array.isArray(l.answer)?l.answer:[...String(l.answer)]};
        G.Locks.open(target,true);return document.querySelector('#modal-actions .primary');
      };
      const old=open();G.UI.dismiss();old?.click();
      if(__qa.calls||note()||document.querySelector('.scene-detail'))throw Error('dismissal committed '+k);
      window.confirm09=open();if(!confirm09)throw Error('no confirm');
      return G.Space.debug.entries.filter(e=>e.id===target.id).map(e=>[e.id,e.visible,e.group?.visible]);
    };
    window.press09=()=>{
      // Pause the closing timer and sample the solve's real frame for a
      // screenshot. Never modify the game's answer or progression handlers.
      const later=window.setTimeout,clock=performance.now.bind(performance);
      const resume=[];
      window.setTimeout=(f,ms,...args)=>{
        if(ms>=550&&ms<=850){resume.push(()=>f(...args));return -1}
        return later(f,ms,...args)
      };
      try{
        const start=clock();for(let i=0;i<12;i++)confirm09.click();
        const elapsed=clock()-start;
        const state=G.Resonance.state;
        const at=clock()+(target09.lock.id==='panel'?342:414);
        Object.defineProperty(performance,'now',{value:()=>at,configurable:true});
        G.Direction.frame(.016,at);
        window.finish09=()=>{
          delete window.finish09;
          delete performance.now;
          for(const f of resume)f();
        };
        return {...__qa,state,ms:Math.round(elapsed),cards:note(),status:document.querySelector('.lock-msg')?.innerText,delayed:resume.length,
          attached:confirm09.isConnected,disabled:confirm09.disabled,current:owner===G.Play.cur,
          roomAtSubmit:[owner.n,G.Play.cur?.n]};
      }finally{window.setTimeout=later}
    };true;`);
  for(const key of events){
    if(process.argv[3]&&!process.argv[3].split(',').includes(key))continue;
    const [num,n,k]=key.split('.'),theme=themes.find(t=>t.startsWith(num+'-'));
    if(!theme)continue;
    try{
      console.log('Start',key);
      const entry=await run(`newCase('${theme}',${n},'${k}')`);
      await take(key+'-before');
      const q=await run('press09()');
      if(q.photos!==1||q.calls!==1||q.cards||q.state.last?.key!==key)throw Error('solve '+JSON.stringify({q,entry}));
      q.geometry=await run(`(()=>{
        const box=selector=>document.querySelector(selector)?.getBoundingClientRect();
        const card=box('.scene-detail'),seal=box('#modal-body .lock-msg'),header=box('#modal .modal-head'),panel=box('#modal-body');
        function overlap(a,b){return !a||!b?0:Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top))}
        const page=box('.wb-file,.dial-paper'),tray=box('.wb-tray,.dial-entry');
        const protectedPage=page?.width>0&&tray?.width>=150&&page.right<=tray.left+1;
        return {width:innerWidth,height:innerHeight,visible:!!card&&card.width>100&&card.height>52&&card.left>=0&&card.right<=innerWidth&&card.top>=0&&card.bottom<=innerHeight,
          card:card?.toJSON(),seal:seal?.toJSON(),panel:panel?.toJSON(),page:protectedPage?page.toJSON():null,
          collision:overlap(card,seal)+overlap(card,header)+(protectedPage?overlap(card,page):0)};
      })()`);
      await take(key+'-after');
      const committed=await run(`(()=>{finish09();G.Direction.solve(owner,target09,false);const {st,stage}=owner;
        return {...__qa,note:note(),open:st.flags[target09.lock.id+'_open'],left:document.querySelectorAll('.scene-detail').length,mute:G.Sound.muted&&G.Music.muted&&!G.Sound.foleyBus()&&!G.Music.scoreBus(),verdicts:st.verdicts};
      })()`);
      if(committed.note!==1||committed.done!==1||!committed.open||committed.left||!committed.mute||committed.calls!==1)throw Error('post '+JSON.stringify(committed));
      if(!q.geometry.visible||q.geometry.collision>1)throw Error('scene clipping '+JSON.stringify(q.geometry));
      log.push({key,ok:true,entry,q,committed});
      console.log('PASS',key,q.ms+'ms',q.state.last.target);
    }catch(err){
      if(!err.message.startsWith('timeout '))await run('window.finish09?.();delete window.finish09').catch(()=>{});
      log.push({key,ok:false,error:err.message});console.error(key,err.message.slice(0,490));
      if(err.message.startsWith('timeout ')||log.filter(v=>!v.ok).length>=3)break;
    }finally{fs.writeFileSync(path.join(dest,'summary.json'),JSON.stringify({log,errors},null,2))}
  }
  console.log('Totals',log.length,'passed',log.filter(x=>x.ok).length,'errors',errors.slice(0,2));
  assert(log.length);assert(log.every(x=>x.ok));assert.equal(errors.length,0);
}finally{
  if(ws?.readyState===1){
    // Give the private browser a chance to flush its locked cache files.
    ws.send(JSON.stringify({id:987654,method:'Browser.close'}));
    for(let i=0;i<20&&browser.exitCode===null;i++)await sleep(120);
  }
  ws?.close();if(browser.exitCode===null)browser.kill();await sleep(900);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('live187-')){
    for(let i=0;i<5;i++){
      try{await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:2,retryDelay:115});break}
      catch(e){if(!['EBUSY','EPERM','ENOTEMPTY'].includes(e.code))throw e;if(i===4)console.warn('Locked test profile',profile);await sleep(680)}
    }
  }
}
