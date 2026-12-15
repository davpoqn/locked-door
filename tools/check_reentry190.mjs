// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=path.resolve(process.argv[3]||'temp/reentry190');
if(out)fs.mkdirSync(out,{recursive:true});
fs.mkdirSync('temp',{recursive:true});const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'reentry190-'));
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==="Runtime.evaluate"||method==="Page.navigate"?165000:85000);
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
  const before=process.argv.includes('--before');
  const content=await run(`(async()=>{
    G.Intro3D.stop();G.UI.hide();
    window.q=s=>document.querySelector(s);
    const list=G.Themes.all();
    window.sample190=async (ix,kind)=>{
      const t=list[ix],id=t.id;
      G.UI.hide();
      G.Save.data.postLesson='done';G.Save.data.themes={};G.Save.data.shelvesV2={};
      if(!G.Themes.choose([id,...list.filter(x=>x.id!==id).slice(0,2).map(x=>x.id)]))throw Error('choose '+id);
      await new Promise(r=>G.loadRooms(id,r));
      const sv=G.Save.theme(id),back=t.rooms[0],r=t.rooms[1],now=kind==='first'||kind==='draft'?back:r;
      window.last190=now.n;window.id190=id;
      sv.chapter=G.Themes.chapterOf(id,now.n);
      for(const room of [back,now]){
        const n=room.n;
        G.Save.stageState(id,n,G.Themes.roomData(id,n)).introShown=true;
        if(n!==now.n)sv.cleared[n]={stars:5,hints:0,at:Date.now()};
      }
      const st=sv.states[now.n],prev=kind==='empty'?back:now;
      st.pinned=[];
      const key='rail';
      if(kind!=='first'){
        const isGarden=id.startsWith('01-');
        sv.journal=[
          {k:prev.n+':'+key+':',n:prev.n,name:isGarden?'현관 계단과 자갈길':'수첩에 남은 기록',text:'자갈을 밟은 신발이 축축했다. 그다음은 보이지 않는다.',at:100,updatedAt:kind==='revisit'?400:0},
          {k:prev.n+':note:',n:prev.n,name:'봉투',text:'빛에 비춰 보니 우표 아래로 봉투의 원래 접힌 자국이 보인다.',at:200}
        ];
        sv.states[prev.n].seen={[key]:true,note:true};
        if(kind==='pinned'||kind==='draft')st.pinned=[key,'note'];
        if(kind==='draft'){
          const lock=G.Themes.roomData(id,now.n).props.find(p=>p.lock)?.lock;
          if(lock){st.locks[lock.id]={draft:['선택한 보기',null]};window.hasDraft=true}
        }else window.hasDraft=false;
        if(kind==='unsafe')sv.journal[1].text='<b id="raw190">봉인</b> & 비밀';
      }else sv.journal=[];
      G.Save.setLast(id,now.n);G.Save.load();
      G.Screens.afterDoor();
      for(let i=0;i<60&&q('#modal-actions .primary')?.disabled;i++)await new Promise(r=>setTimeout(r,60));
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const body=q('#modal-body'),btn=q('#modal-actions .primary');
      const top=body.getBoundingClientRect(),bb=btn.getBoundingClientRect();
      const text=body.innerText;
      const inside=el=>{const a=el.getBoundingClientRect();return a.top>=0&&a.bottom<=innerHeight+1&&a.left>=0&&a.right<=innerWidth+1};
      const visible=btn&&!btn.disabled&&inside(btn)&&document.elementFromPoint(bb.left+bb.width/2,bb.top+bb.height/2)?.closest('button')===btn;
      return {id,kind,w:innerWidth,title:now.title,shown:!!q('.return-case')&&text.includes(now.title),visible,wide:Math.max(0,body.scrollWidth-body.clientWidth),scroll:body.scrollHeight-body.clientHeight,
       useLatest:text.includes('신발이'),usePrev:text.includes('우표'),hook:!!t.hook,raw:!!q('#raw190'),hasDraft:window.hasDraft,draft:text.includes('작성 중'),titleLeak:text.includes('선택한 보기'),action:btn.textContent};
    };
    return list.length;
  })()`);
  const result=[];
  for(const [w,h] of [[320,568],[390,844],[844,390]]){
    await size(w,h);await sleep(340);
    for(const name of ['first','empty','pinned','revisit','draft','unsafe']){
      const r=await run('sample190(0,"'+name+'")');result.push(r);
      if(name!=='unsafe')await shot(name+'-'+w);
    }
  }
  await size(320,568);
  for(let ix=1;ix<content;ix++){
    for(const kind of ['empty','pinned','revisit'])result.push(await run('sample190('+ix+',"'+kind+'")'));
  }
  fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(result,null,1));
  const failures=result.filter(r=>!r.shown||!r.visible||r.wide>1||r.raw||r.titleLeak||r.action!=='이어하기'||r.kind==='empty'&&!r.usePrev||r.kind==='revisit'&&!r.useLatest||r.hasDraft&&!r.draft);
  console.log(content,'cases',result.length,'issues',failures.length,'empty',result.filter(r=>r.kind==='empty'&&!r.usePrev).length,'revisit',result.filter(r=>r.kind==='revisit'&&!r.useLatest).length,'scroll',result.filter(r=>r.scroll>2).length);
  if(!before)assert.deepEqual(failures.slice(0,2),[]);
  const target=await run(`(async()=>{await sample190(0,'pinned');const b=q('#modal-actions .primary').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})()`);
  await tap(...target);
  for(let i=0;i<160&&!await run('G.Play.cur?.themeId===window.id190&&G.Play.cur?.n===last190');i++)await sleep(90);
  await check("G.Play.cur?.themeId===window.id190&&G.Play.cur?.n===last190&&G.Save.data.last.stage===last190");
  console.log('PASS real continue to saved room and unaltered stage');
  if(!before){
    // Reproduce an actual reinspection from the first book. Only the first two
    // room-entry states are seeded above. Here we use the game's journal writer.
    const point=await run(`(async()=>{
      G.UI.hide();G.Play.start(id190,last190-1);
      for(let i=0;i<170&&G.Play.cur?.n!==last190-1;i++)await new Promise(r=>setTimeout(r,80));
      const c=G.Play.cur;
      if(c.n!==last190-1)throw Error('entry');
      G.Save.theme(id190).journal=[];
      window.inspect190=(id)=>{
        G.UI.hide();
        const p=c.stage.props.find(x=>x.id===id);
        if(!p||!p._id)throw Error('missing prop '+id);
        G.Play.examine(p);
      };
      inspect190('vwin');inspect190('steps');inspect190('vwin');
      const find=()=>[...document.querySelectorAll('#modal-actions button')].find(b=>b.textContent.includes('덧문 틈'));
      if(!find())throw Error('shutter action');
      await new Promise(r=>setTimeout(r,260));
      const b=find().getBoundingClientRect();
      return [b.x+b.width/2,b.y+b.height/2];
    })()`);
    await tap(...point);
    const rewind=await run(`(async()=>{
      await new Promise(r=>setTimeout(r,450));
      G.UI.hide();G.Save.load();
      const sv=G.Save.theme(id190),rows=sv.journal;
      if(!sv.states[sv.at].flags['win.peek']||rows.length!==2||!rows[0].updatedAt)throw Error('no actual change '+JSON.stringify(rows));
      G.Screens.afterDoor();
      await new Promise(r=>setTimeout(r,420));
      const t=q('#modal-body').innerText;
      return {newText:t.includes('걸쇠는 안쪽'),absent:!t.includes('어깨 높이'),record:t.includes('현관 창'),again:sv.at};
    })()`);
    console.log('window revisited',rewind);assert.ok(rewind.newText&&rewind.absent&&rewind.record);
    await shot('window-revisited');
  }
  assert.deepEqual(errors.slice(0,2),[]);
}finally{
  if(ws?.readyState===1){ws.onmessage=null;ws.send(JSON.stringify({id:2147483646,method:'Browser.close'}))}
  ws?.close();
  for(let i=0;i<30&&browser.exitCode===null;i++)await sleep(120);
  if(browser.exitCode===null)browser.kill();
  if(path.dirname(profile)===path.resolve('temp')&&path.basename(profile).startsWith('reentry190-')){
    try {fs.rmSync(profile,{recursive:true,force:true,maxRetries:6,retryDelay:180})}
    catch(e){if(!['EPERM','EBUSY'].includes(e.code))throw e;console.warn('Test profile in use:',profile)}
  }
}
