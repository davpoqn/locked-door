// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=path.resolve('temp/field192');
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'walk187-'));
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
  const debug=`entries,room,W,D,FP,blocked,findPath,clearLine,inspectHere,approachObject,isClose:e=>canReach(e,...(fpMode()?[FP.stand.x,FP.stand.z,FP_REACH]:[st.px,st.py,.9])),walkTo,camT,PAN,project,stopApproach,lensCam,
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
  {
    const ids=await run(`(async()=>{
      const ids=G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id);
      G.Save.persist=()=>{};G.UI.toast=()=>{};G.UI.modal=()=>{};
      const timer=window.setTimeout.bind(window);
      window.setTimeout=(fn,ms,...args)=>{
        if([140,360,480,650].includes(ms)&&String(fn).includes('onExamine')){fn();return 0}
        return timer(fn,ms,...args);
      };
      for(const id of ids){await new Promise(r=>G.loadRooms(id,r));await new Promise(r=>G.loadPropTheme(id,r))}
      return ids;
    })()`);
    const results=[],band=process.argv.find(v=>v.startsWith('--only='))?.slice(7).split(',');
    await run('window.testLens='+JSON.stringify(process.argv.includes('--lens')));
    const probe=(id,n)=>{
      start(id,n);
      const out=[];
      for(const mode of s.canSwitch?['top','fp']:[s.mode]){
        if(mode!==s.mode){s.switchView(mode);window.d=s.debug}
        const [x,z]=xy(),all=d.entries.filter(e=>e.interactive),people=d.entries.filter(e=>e.visible&&e.p.model==='common:person'&&!(e.p.y>.05));
        const row={id,n,mode,start:[x,z],blocked:d.blocked(x,z),objects:all.length,visible:0,locks:0,conditional:0,locked:0,walked:0,steps:0,collisions:0,fail:[],latent:[],crossings:[],passes:0};
        out.push(row);row.outdoor=!!d.room.outdoor;if(mode!=='fp'||s.canSwitch)row.fail.push(['view']);
        for(const e of all){
          d.reset(x,z);
          if(e.behindDoor){row.locked++;if(s.canInspect(e.p))row.fail.push([e.id,'sealed']);continue;}
          if(!e.visible){
            // A geometric probe only. Do not pretend this is an actual story branch.
            row.conditional++;d.force(e);
            if(!s.canInspect(e.p))row.latent.push(e.id);
            e.group.visible=e.visible=false;continue;
          }
          row.visible++;if(e.p.lock)row.locks++;
          if(window.testLens){
            s.focus(e.p);
            const lc=d.lensCam,v=d.roomG.worldToLocal(lc.position.clone()),t=lc.userData.aim;
            row.lenses=(row.lenses||0)+1;
            if(!t||![...v.toArray(),...t.toArray(),lc.fov].every(Number.isFinite)
                ||lc.position.distanceTo(t)<lc.near||lc.position.distanceTo(t)>lc.far
                ||lc.fov<29.99||lc.fov>68.01)row.fail.push([e.id,'lens framing']);
            if(mode==='fp'&&!d.room.outdoor&&(v.x<0||v.x>d.W||v.z<0||v.z>d.D||v.y<0||v.y>(d.room.height||2.8)))row.fail.push([e.id,'lens outside']);
            s.unfocus();
          }
          row.kinds??={};const style=G.Contact194.kind(e.p);row.kinds[style]=(row.kinds[style]||0)+1;
          d.reset(x,z);const already=d.isClose(e);
          d.approachObject(e);
          if(!already&&window.hitID)row.fail.push([e.id,'opened at a distance']);
          const stepping=!!d.pending();
          if(d.pending())row.walked++;
          let frames=0,last=[x,z],cut=0;
          const crossed=new Set();
          while(d.pending()&&frames++<1700){
            s.update(1/30,false);const next=xy();
            for(let i=1;i<=3;i++){
              const u=last[0]+(next[0]-last[0])*i/3,v=last[1]+(next[1]-last[1])*i/3;
              if(d.blocked(u,v))cut++;
              for(const p of people)if(Math.hypot(u-p.p.at[0],v-p.p.at[1])<.27)crossed.add(p.id);
            }
            last=next;
          }
          row.steps+=frames;row.collisions+=cut;
          if(window.hitID&&!d.isClose(e))row.fail.push([e.id,'opened while walking']);
          if(!window.hitID){
            if(!d.isClose(e))row.fail.push([e.id,'too far after walk',xy()]);
            row.fail.push([e.id,'missing automatic inspection']);
          }
          if(crossed.size)row.crossings.push([e.id,...crossed]);
          if(window.hitID!==e.id||cut)row.fail.push([e.id,'walk',cut,frames,xy()]);
          else row.passes++;
        }
        d.reset(x,z);
      }
      return out;
    };
    for(const id of ids){
      if(band&&!band.includes(id.slice(0,2)))continue;
      const ns=await run('G.ROOM_INDEX['+JSON.stringify(id)+']');
      const rooms=ns.filter(n=>!selected.length||selected.includes(+id.slice(0,2)+'.'+n));
      if(!rooms.length)continue;
      const rows=[];
      for(const n of rooms){
        if(process.argv.includes('--verbose'))console.log(id,n);
        rows.push(...await run('('+probe+')('+JSON.stringify(id)+','+n+')'));
      }
      results.push(...rows);
      console.log(id,rooms.length,rows.reduce((a,b)=>a+b.visible,0),'issues',rows.filter(r=>r.blocked||r.fail.length||r.latent.length||r.crossings.length).map(r=>[r.n,r.mode,r.fail.length,r.latent.length,r.crossings.length]));
      fs.writeFileSync(path.join(out,'routes-'+id.slice(0,2)+'.json'),JSON.stringify(rows,null,1));
      await send('HeapProfiler.collectGarbage');
    }
    for(const data of [results,results.filter(r=>first11.has(r.id.slice(0,2)))]){
      const sum=key=>data.reduce((s,r)=>s+r[key],0);
      const rooms=new Set(data.map(r=>r.id+'.'+r.n)).size;
      const fields=['visible','locks','conditional','locked','walked','steps','collisions','passes'];
      console.log('reach',rooms,data.length,Object.fromEntries(fields.map(f=>[f,sum(f)])));
    }
    assert.deepEqual(errors,[]);assert.ok(results.every(r=>!r.blocked&&!r.fail.length));
  }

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
