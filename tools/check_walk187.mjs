// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=path.resolve('temp/walk187');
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
  if(process.argv.includes('--routes')){
    const ids=await run(`(async()=>{
      const ids=G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id);
      G.Save.persist=()=>{};G.UI.toast=()=>{};G.UI.modal=()=>{};
      const timer=window.setTimeout.bind(window);
      window.setTimeout=(fn,ms,...args)=>{
        if(ms===140&&String(fn).includes('onExamine')){fn();return 0}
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
        out.push(row);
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
          d.inspectHere(e);
          if(window.hitID!==e.id)row.fail.push([e.id,'inspect']);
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
          if(stepping&&window.hitID)row.fail.push([e.id,'opened while walking']);
          if(!window.hitID){
            if(!d.isClose(e))row.fail.push([e.id,'too far after walk',xy()]);
            d.approachObject(e,true);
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
    assert.ok(results.every(r=>!r.blocked&&!r.fail.length));
  }

  const interrupts=process.argv.includes('--interrupt');
  if(process.argv.includes('--touch')||process.argv.includes('--scan')||interrupts){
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
    const records=[];
    const widths=process.argv.includes('--compact')?[[320,568],[568,320]]:[[390,844],[844,390]];
    for(const key of sample)for(const [w,h] of widths){
      await size(w,h);
      await enter(key,true);
      const prefix=key+'-'+w;
      const state=await run('survey()');
      console.log(prefix,'label',state.label,'hits',state.hits.map(x=>x.join('/')).join(' '),'floor',state.floor?.slice(0,2));
      const summary={key,w,h,state};records.push(summary);
      await shot(prefix+'-room');
      if(process.argv.includes('--scan'))continue;
      const tapThenInspect=async pt=>{
        const id=JSON.stringify(pt[2]);
        await tap(pt[0],pt[1]);
        if(!await run('G.UI.isOpen()')){
          const walk=await run('(()=>{const t=d.pending();if(t&&t.e?.id!=='+id+')return false;let n=0;while(d.pending()&&n++<1600)s.update(1/30,false);for(let i=0;i<12;i++)frame();return !d.pending()&&!G.UI.isOpen()&&d.isClose(d.entries.find(e=>e.id==='+id+'))})()');
          assert(walk,prefix+' approach');
          const next=await run('label()?.[2]==='+id+'?label():at('+id+')');
          assert.ok(next,prefix+' no reached target '+id);
          await tap(...next);
        }
        assert.ok(await run('G.UI.isOpen()'),prefix+' no inspection');
      };
      if(interrupts){
        const pt=state.hits.find(([x,y])=>x>=18&&y>=44&&x<=w-18&&y<=h-22)||state.hits[0];
        assert.ok(pt,prefix+' no point on first screen');
        const [x,y,id]=pt;
        await run(`window.lostTest=0;window.ownerTest=0;
          s.canvas.addEventListener('pointerdown',ev=>ownerTest=ev.pointerId,{once:true});
          s.canvas.addEventListener('lostpointercapture',()=>lostTest++,{once:true});true`);
        // A parent overlay takes pointer capture before release. Neither up
        // nor cancel reaches the canvas. The next tap must be a new gesture.
        const finger=(type,dx)=>send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]});
        await finger('touchStart',0);await sleep(48);await finger('touchMove',2);await sleep(48);
        await check('ownerTest&&s.canvas.hasPointerCapture(ownerTest)');
        await run('s.canvas.parentElement.setPointerCapture(ownerTest);true');
        await finger('touchMove',4);await finger('touchEnd',0);
        const released=await run('[lostTest,!!G.UI.isOpen(),Boolean(d.pending())]');
        console.log(prefix,'capture after handoff',released);
        assert.deepEqual(released,[1,false,false]);
        await tapThenInspect(pt);
        assert.ok(await run('!!(G.UI.isOpen()&&q1(".hand-open"))'),prefix+' first tap after capture loss was dropped');
        assert.equal(await run('readTarget()'),await run('s.nameOf(d.entries.find(e=>e.id==='+JSON.stringify(id)+').p)'));
        await run('G.UI.dismiss();frame();true');
        summary.handoff=true;
        await enter(key,true);
        if(state.floor){
          await tap(...state.floor);
          await check('d.pending()&&!G.UI.isOpen()');
          const reroute=await run('s.update(1/30,false);frame();survey().hits[0]');
          assert.ok(reroute);
          await tapThenInspect(reroute);await check('!d.pending()&&G.UI.isOpen()');
          assert.equal(await run('readTarget()'),await run('s.nameOf(d.entries.find(e=>e.id==='+JSON.stringify(reroute[2])+').p)'));
          summary.interrupted=true;
        }
        console.log('PASS',prefix,'handoff',summary.handoff,'moving',!!summary.interrupted);
        continue;
      }
      const pose=()=>run('loc()');
      const parity=async(label,a,b,eps=1e-5)=>{
        const delta=Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
        if(delta>eps)throw Error(prefix+' '+label+' drift '+a+' => '+b);
        return delta;
      };
      const close=async()=>{
        await run('G.UI.dismiss();frame();true');
        await sleep(100);
      };
      const inspect=async(pt,label,takeShot=false)=>{
        assert.ok(pt,prefix+' no '+label+' point');
        await tapThenInspect(pt);
        const before=await pose();
        const name=await run('readTarget()');
        const expect=await run('s.nameOf(d.entries.find(e=>e.id==='+JSON.stringify(pt[2])+').p)');
        assert.equal(name,expect,prefix+' '+label+' wrong target');
        await check('G.UI.isOpen()&&q1(".hand-open")');
        if(takeShot)await shot(prefix+'-observe');
        await run('ck(".hand-open");true');
        await check('q1(".hand-sheet")');
        await run('ck("[data-return]");true');
        await check('G.UI.isOpen()&&!q1(".hand-sheet")');
        assert.equal(await run('readTarget()'),name);
        await close();await parity('notes',before,await pose());
        (summary.observed??=[]).push([pt[2],name]);
      };
      const move=async floor=>{
        if(!floor)return false;
        const old=await pose();
        await tap(...floor);
        await check('!G.UI.isOpen()');
        const path=await run(`(()=>{
          let wall=0,ticks=0,prev=xy(),largest=0;
          while(d.pending()&&ticks++<500){
            s.update(1/30,false);
            const p=xy();if(d.blocked(...p))wall++;
            largest=Math.max(largest,Math.hypot(p[0]-prev[0],p[1]-prev[1]));prev=p;
          }
          frame();return {ticks,wall,largest,end:xy()};
        })()`);
        assert.ok(path.wall===0&&path.ticks>0&&path.ticks<500&&path.largest<.07,prefix+' invalid movement '+JSON.stringify(path));
        assert.ok(Math.hypot(old[0]-path.end[0],old[1]-path.end[1])>.09);
        summary.walk=path;return true;
      };
      const slide=async(pt,why,vertical=0)=>{
        const a=await pose();
        await drag(pt,[pt[0]+(pt[0]>w/2?-1:1)*Math.round(w*.32),pt[1]+vertical]);
        await check('!G.UI.isOpen()&&!d.pending()');
        const b=await pose();
        assert.ok(Math.hypot(b[2]-a[2],b[3]-a[3])>.04,prefix+' '+why+' did not pan');
        await parity('position',a.slice(0,2),b.slice(0,2));
        (summary.drags??=[]).push(why);
      };
      const saveBack=async()=>{
        await run('frame();true');
        const a=await pose();
        await run('G.Save.persist();G.Save.data.themes[args[0]]=JSON.parse(JSON.stringify(G.Save.theme(args[0])));start(...args);frame();true');
        const b=await pose();
        summary.restore=await parity('save',a,b,.004);
      };
      const centred=async id=>{
        const best=await run('at('+JSON.stringify(id)+',true)');
        if(!best||state.mode!=='fp')return;
        const dx=Math.round((best[0]-w/2)/w*400*.83);
        if(Math.abs(dx)>10)await drag([w*.5,h*.72],[w*.5+Math.max(-w*.4,Math.min(w*.4,dx)),h*.72]);
      };
      const target={'1.1':'pin','13.3':'nook','16.2':'akechi','16.9':'akechi','15.0':'oldman','6.5':'purse','18.4':'table','11.9':'desk'}[key];
      const pt=state.hits.find(p=>p[2]===target);
      await inspect(pt,'entry',true);await enter(key,true);
      if(key==='1.1'){
        await inspect(state.hits.find(p=>p[2]==='pout'),'blood print');await enter(key,true);
      }
      if(key==='16.9'||key==='16.2'){
        await slide(pt,'face');
        await enter(key,false);
      }
      if(state.mode==='fp'){
        if(key==='16.9')await centred('akechi');
        await run('frame();true');
        let lab=await run('label()');
        if(!lab){
          await enter(key,true);
          for(let i=0;!lab&&i<8;i++){
            await sleep(55);
            lab=await run('frame();frame();label()');
          }
        }
        if(!lab)console.log('label state',await run('[q1("#obj-label")?.textContent,q1("#obj-label")?.hidden,q1("#obj-label")?._entry?.id,!!q1("#obj-label")?._entry?.interactive,d.FP.blend,!!G.UI.blocking(),loc()]'));
        assert.ok(lab,prefix+' no live label');
        await inspect(lab,'name label');
        await run('frame();true');
        lab=await run('label()');
        assert.ok(lab);
        await slide(lab,'label',lab[1]>h*.65?-45:35);
      }else if(key==='1.1'){
        await slide([w*.48,h*.59],'pan');
      }
      await saveBack();
      await enter(key,true);
      let floor=await run('paths()');
      if(!floor&&state.mode==='fp'){
        for(let j=0;j<3&&!floor;j++){
          await drag([w*.28,h*.15],[w*.32,h*.86]);floor=await run('paths()');
        }
      }
      assert.ok(await move(floor),prefix+' no walking surface');
      await saveBack();
      await run('frame();true');
      const opening=await pose();
      await drag([w*.52,h*.5],[w*.7,h*.52],true);
      await check('!G.UI.isOpen()&&!d.pending()');
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:w*.45,y:h*.65}]});
      await run('start(...args);frame();true');
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await check('!G.UI.isOpen()&&!d.pending()');
      summary.cancel=true;
      await enter(key,true);
      await inspect(pt,'after interrupted tap');
      console.log('PASS',prefix,summary.drags,summary.walk.ticks,summary.restore);
      fs.writeFileSync(path.join(out,'touch-'+(widths[0][0]===320?'320-':'')+sample.join('-')+'.json'),JSON.stringify(records,null,1));
    }
    fs.writeFileSync(path.join(out,(interrupts?'interrupt-':process.argv.includes('--scan')?'scan-':'touch-')+widths[0][0]+'-'+sample.join('-')+'.json'),JSON.stringify(records,null,1));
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
