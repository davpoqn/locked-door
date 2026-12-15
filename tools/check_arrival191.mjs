// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=path.resolve(process.env.PHONE_DIR||'temp/arrival191');
if(out)fs.mkdirSync(out,{recursive:true});
fs.mkdirSync('temp',{recursive:true});const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'walk187-'));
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
    if(!msg.id||!queue.has(msg.id))return;
    const [res,rej]=queue.get(msg.id);queue.delete(msg.id);
    if(msg.error)rej(Error(msg.error.message));else res(msg.result);
  };
  const send=(method,params={})=>new Promise((res,rej)=>{
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),/^(Runtime.evaluate|Page.navigate|HeapProfiler.collectGarbage)$/.test(method)?150000:65000);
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
    if(!out||process.argv.includes('--no-photos'))return;
    await run('d.renderer.render=paint;s.draw(performance.now());d.renderer.render=light;true');await sleep(180);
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
  await send('Page.navigate',{url:pathToFileURL(path.resolve('app/index.html')).href});
  for(let i=0;i<120&&!await run('!!(window.G?.Play && G.Save.data && G.Hero3D.ready)');i++)await sleep(120);
  await run('G.Intro3D.stop();G.UI.hide();const cv=document.getElementById("space");cv.replaceWith(cv.cloneNode());true');
  const debug=`entries,room,W,D,FP,aim:()=>aimE,isClose:e=>canReach(e,...(fpMode()?[FP.stand.x,FP.stand.z,FP_REACH]:[st.px,st.py,.9])),blocked,findPath,clearLine,inspectHere,walkTo,camT,PAN,project,stopApproach,lensCam,
    pending:()=>fpMode()?FP.target:target,
    reset(x,z){
      stopApproach();FP.stand.x=st.px=x;FP.stand.z=st.py=z;
      window.hitID=null;onExamine=p=>window.hitID=p._id;
    },
    force(e){e.visible=e.group.visible=true;e.behindDoor=false},
    colliders:()=>solids
  };`;
  const src=read('js/space.js').replace('entries, room, W, D };',debug);
  assert.ok(src.includes('window.hitID'));
  await run(src+'\nG.Space.init(document.getElementById("space"));true');
  await run(`(()=>{
    G.Sampler.canEnter=()=>true;G.Themes.locked=()=>false;G.Save.data.postLesson='done';G.Sound.ambience=()=>{};
    window.q=s=>document.querySelector(s);
    window.ck=s=>{if(!q(s))throw Error('no '+s);q(s).click()};
        window.s=G.Space;
    window.paint=s.debug.renderer.render;
    // Only render pixels on captured frames. Still update all world transforms,
    // camera projections and ray casts on every other manual frame.
    window.light=scene=>scene.updateMatrixWorld(true);
    s.debug.renderer.render=light;
    window.load=async key=>{
      const [no,n]=key.split('.'),id=G.CATALOG.find(t=>t.id.startsWith(no.padStart(2,'0')+'-')).id;
      await new Promise(r=>G.loadRooms(id,r));
      const stage=G.Themes.roomData(id,+n);
      for(const prefix of new Set([id,...stage.props.filter(p=>p.model.includes(':')).map(p=>p.model.split(':')[0])]))
        await new Promise(r=>G.loadPropTheme(prefix,r));
      return [id,+n];
    };
    window.start=(id,n)=>{
      G.UI.hide();const stage=G.Themes.roomData(id,n);
      G.Save.stageState(id,n,stage).introShown=true;G.Save.theme(id).chapter=100;
      G.Play.start.ready=true;G.Play.start(id,n);G.UI.hide();
      if(s.debug.room!==stage)throw Error('wrong room '+id+' '+n);
      window.d=s.debug;window.c=G.Play.cur;window.st=c.st;
    };
    window.xy=()=>s.mode==='fp'?s.stand.slice(0,2):[st.px,st.py];
    window.tick=(count=1)=>{for(let i=0;i<count;i++)s.update(1/30,false);s.draw(performance.now());};
  })()`);
  const selected=process.argv.slice(2).filter(v=>/^\d+\.\d+$/.test(v));
  const sample=selected.length?selected:['13.3','16.2','16.9','1.1'];
  const interrupts=process.argv.includes('--interrupt');
  {
    await run(`(()=>{
      window.q1=s=>document.querySelector(s);
      window.frame=()=>{
        s.resize();s.update(1/30,false);d.FP.pickAt=-1e6;s.draw(performance.now());d.roomG.updateMatrixWorld(true);
      };
      window.label=()=>{
        const el=q1('#obj-label');if(!el||el.hidden||!el._entry?.interactive)return null;
        const b=el.getBoundingClientRect();return [Math.round(b.x+b.width/2),Math.round(b.y+b.height/2),el._entry.id];
      };
      window.at=(id,face=false)=>{
        const e=d.entries.find(x=>x.id===id);if(!e||!e.visible)return;
        const p=e.center.clone();
        if(face)p.y=e.box.min.y+(e.box.max.y-e.box.min.y)*.875;
        const a=d.project(d.roomG.localToWorld(p));if(a.behind||a.x< -105||a.y< -105||a.x>innerWidth+105||a.y>innerHeight+105)return;
        const test=(x,y)=>{
          x=Math.round(x);y=Math.round(y);
          if(x<9||x>innerWidth-9||y<10||y>innerHeight-10||document.elementFromPoint(x,y)!==s.canvas)return;
          if(s.pick(x,y)?.e===e)return [x,y,id];
        };
        let pt=test(a.x,a.y);if(pt)return pt;
        for(const dist of [7,18,35,62,102])for(let i=0;i<8;i++){
          pt=test(a.x+Math.cos(i*Math.PI/4)*dist,a.y+Math.sin(i*Math.PI/4)*dist);if(pt)return pt;
        }
      };
      window.paths=()=>{
        const [x,z]=xy(),spots=[];
        for(let row=0;row<10;row++)for(let col=0;col<10;col++){
          const u=Math.round(innerWidth*(.05+.1*col)),v=Math.round(innerHeight*(.95-.07*row));
          if(document.elementFromPoint(u,v)!==s.canvas)continue;
          let p=s.pick(u,v);
          // A thin tatami is a mesh. Test the same walkable surface that touch uses.
          if(p.e?.def.kind==='floor'&&!p.e.interactive&&p.point){
            const pt=d.roomG.worldToLocal(p.point.clone());
            if(Math.abs(pt.y-((d.room.eye||1.6)-1.6))<.2)p={...p,x:pt.x,z:pt.z};
          }
          if(!Number.isFinite(p.x)||d.blocked(p.x,p.z))continue;
          const dist=Math.hypot(p.x-x,p.z-z);if(dist<.17||dist>4)continue;
          if(!d.clearLine(x,z,p.x,p.z))continue;const hit=s.pickTap(u,v);
          if(hit.e?.interactive)continue;
          spots.push([u,v,dist,p.x,p.z]);if(dist>.65&&dist<2.4)return spots.at(-1);
        }
        return spots.sort((a,b)=>Math.abs(a[2]-1.35)-Math.abs(b[2]-1.35))[0]||null;
      };
      window.survey=()=>({
        mode:s.mode,label:label(),xy:xy(),pitch:d.FP.pitch,yaw:d.FP.yaw,center:[d.camT.x,d.camT.z],
        hits:d.entries.filter(e=>e.interactive&&e.visible).map(e=>at(e.id,e.p.model==='common:person')).filter(Boolean),floor:paths()
      });
      window.loc=()=>s.mode==='fp'?[...xy(),d.FP.yaw,d.FP.pitch]:[...xy(),d.camT.x,d.camT.z,s.zoom];
      window.readTarget=()=>q1('#modal-title').textContent;
    })()`);
    const drag=async(a,b,cancel=false)=>{
      const sendTouch=(type,x,y)=>send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchStart'||type==='touchMove'?[{x,y}]:[]});
      await sendTouch('touchStart',a[0],a[1]);
      for(let step=1;step<=4;step++)await sendTouch('touchMove',a[0]+(b[0]-a[0])*step/4,a[1]+(b[1]-a[1])*step/4);
      await sendTouch(cancel?'touchCancel':'touchEnd');
      await sleep(90);
      await run('frame();true');
    };
    const enter=async(key,clean)=>{
      const args=await run('load('+JSON.stringify(key)+')');
      await run(`window.args=${JSON.stringify(args)};if(${!!clean})delete G.Save.data.themes[args[0]];start(...args);true`);
      await sleep(180);
      // Layout, camera matrices and the centre ray each need an update after rotation.
      await run('frame();frame();frame();frame();true');
    };
await (async function test(){
  const save=()=>fs.writeFileSync(path.join(out,'walk.json'),JSON.stringify(rows,null,1));
  const rows=[],frames=process.argv.includes('--video'),compact=process.argv.includes('--compact');
  const widths=frames?[[390,844]]:compact?[[320,568],[568,320]]:[[390,844],[844,390]];
  const trace=async id=>run(`(()=>{const e=d.entries.find(e=>e.id===${JSON.stringify(id)});return {pos:xy(),facing:s.mode,aim:d.aim()?.id,near:s.near?._id,opened:G.UI.isOpen(),seen:!!st.seen[e.id],waiting:d.pending()?.e?.id||!!d.pending(),label:label(),title:q('#modal-title').textContent,range:d.isClose(e),busy:G.UI.blocking()}})()`);
  const capture=async name=>{
   await run('d.renderer.render=paint;s.draw(performance.now());d.renderer.render=light;true');await sleep(40);
   const png=await send('Page.captureScreenshot',{format:'png'});
   fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };
  const take=async (key,id,pt,prefix,track=false)=>{
   const initial=await trace(id);
   const name=await run('s.nameOf(d.entries.find(e=>e.id==='+JSON.stringify(id)+').p)');
   const goal=await run('s.pick('+pt[0]+','+pt[1]+')?.e?.id');
   if(goal!==id)throw Error('unexpected ray '+goal+' '+id);
   if(track)await capture('before');
   await tap(...pt);await run('frame();true');
   const immediate=await trace(id);
   if(initial.range&&!track&&immediate.opened){assert.equal(immediate.title,name);return {id,key,prefix,nearby:true}}
   assert(!immediate.opened&&!immediate.seen,prefix+' opened remotely '+JSON.stringify(immediate));
   let count=0;
   if(track)await capture('leaving');
   if(frames&&track){
     await capture('walk000');
     while(await run('!!d.pending()')&&count<145){
       count++;
       await run('frame();frame();true');await capture('walk'+String(count).padStart(3,'0'));
     }
   }else{
     const stats=await run('(()=>{let n=0,bad=0;while(d.pending()&&n<600){s.update(1/30,false);if(d.blocked(...xy()))bad++;n++;if(n%8===0)s.draw(performance.now())}frame();return [n,bad]})()');
     count=stats[0];assert.equal(stats[1],0,prefix+' collision');
   }
   await run('for(let i=0;i<16;i++)frame();true');await sleep(230);
   const reached=await trace(id);console.log(prefix,id,count,'label',reached.label,'pos',reached.pos);
   assert(!reached.opened&&!reached.seen&&!reached.waiting&&reached.range,prefix+' invalid arrival '+JSON.stringify(reached));
   if(!initial.range)assert(Math.hypot(...reached.pos.map((x,i)=>x-initial.pos[i]))>.01);
   if(track)await capture('arrived');
   const again=await run('at('+JSON.stringify(id)+')');
   const spot=reached.label?.[2]===id?reached.label:again;
   assert(spot,prefix+' cannot see target');
   await tap(...spot);await sleep(210);const result=await trace(id);
   if(track)await capture('investigate');
   assert(result.opened&&result.title===name,prefix+' second tap '+JSON.stringify(result));
   return {id,key,prefix,initial,immediate,reached,result,count};
  };
  for(const key of (selected.length?selected:['1.1','16.2','16.9','13.3','6.5','11.9']))for(const [w,h] of widths){
   await size(w,h);await enter(key,true);const prefix=key+'-'+w;
   const getFar=()=>run('survey().hits.filter(a=>{const e=d.entries.find(p=>p.id===a[2]);return e&&!d.isClose(e)&&s.canInspect(e.p)})');
   const targets=await getFar();const pt=key==='1.1'?targets.find(a=>a[2]==='pin')||targets[0]:targets[0];
   if(!pt){console.log('no far target',prefix);continue}
   if(!frames){
    await tap(...pt);await run('frame();true');await check('!G.UI.isOpen()&&d.pending()');
    const other=await run('paths()');
    if(other){await tap(...other);await check('!G.UI.isOpen()&&!d.pending()?.e');await run('tick(160);true');await check('!G.UI.isOpen()')}
    await enter(key,true);
   }
   const ready=await run('at('+JSON.stringify(pt[2])+')');
   assert(ready,prefix+' target now missing');
   rows.push(await take(key,ready[2],ready,prefix,key==='1.1'&&w===390));save();
   if(key==='1.1'&&!frames){
     for(const item of ['pmess','pout','pin']){
      await enter(key,true);const here=await run('at('+JSON.stringify(item)+')');
      if(!here)continue;rows.push(await take(key,item,here,prefix));save();
     }
   }
  }
  assert(rows.length);console.log('PASS',rows.length,'tap sequences');
})();
  }
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1){
    ws.send(JSON.stringify({id:987654,method:'Browser.close'}));
    for(let i=0;i<24&&browser.exitCode===null;i++)await sleep(120);
  }
  ws?.close();if(browser.exitCode===null)browser.kill();
  await sleep(1100);
  if(path.dirname(profile)===path.resolve('temp')&&path.basename(profile).startsWith('walk187-'))
    await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:10,retryDelay:250});
}
