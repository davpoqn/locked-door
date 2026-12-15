// Node 22+, one disposable Edge, no account. Run from the project directory.
// node tools/check_placement190.mjs --name=survey [--resume]
// node tools/check_placement190.mjs --verify --shots (14 focused rooms)
// Additional room IDs such as 6.5 7.0 select a subset for the detailed pass.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
const out=path.resolve('temp/pick190');
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'pick190-'));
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==="Runtime.evaluate"?120000:120000);
    queue.set(++count,[result=>{clearTimeout(limit);res(result)},err=>{clearTimeout(limit);rej(err)}]);
    ws.send(JSON.stringify({id:count,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const size=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
  await send('Runtime.enable');await size(390,844);
  const shot=async name=>{
    if(!out)return;
    await run('d.renderer.render=paint;s.draw(performance.now());d.renderer.render=light;true');await sleep(180);
    const png=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };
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
  await run('G.Intro3D.stop();G.UI.hide();true');
  await run(`(()=>{
    G.Sampler.canEnter=()=>true;G.Themes.locked=()=>false;G.Save.data.postLesson='done';G.Sound.ambience=()=>{};
    window.q=s=>document.querySelector(s);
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
  })()`);
  await run(`(()=>{
    window.probe=(detail=false)=>{
      s.resize();s.update(1/30,false);s.draw(performance.now());s.draw(performance.now()+100);
      const r=s.canvas.getBoundingClientRect(),V=THREE.Vector3,vec=v=>v.toArray().map(t=>Math.round(t*1000)/1000);
      const out={mode:s.mode,rows:[]};
      for(const e of d.entries){
        if(!e.visible||!e.group.visible||e.behindDoor||(!detail&&!e.interactive))continue;
        const dims=e.box.getSize(new V()),len=dims.length();
        const p=d.roomG.localToWorld(e.center.clone()).project(d.camera);
        const x=Math.round(r.x+r.width*(p.x+1)/2),y=Math.round(r.y+r.height*(1-p.y)/2);
        const row={id:e.id,name:e.p.name,x,y,len:+len.toFixed(3),raised:e.p.y>0,lock:!!e.p.lock};
        if(detail){
          row.min=vec(e.box.min);row.max=vec(e.box.max);row.pos=vec(e.center);
          if(e.p.y>0||len<.67){
            const pos=d.roomG.localToWorld(new V(e.center.x,e.box.min.y+.08,e.center.z));
            const ray=new THREE.Raycaster(pos,new V(0,-1,0),0,.45);
            const surfaces=d.entries.filter(obj=>obj!==e&&obj.visible&&obj.group.visible);
            const hits=surfaces.flatMap(obj=>ray.intersectObject(obj.group,true).filter(h=>h.object.isMesh&&h.object.visible&&h.face&&h.face.normal.clone().transformDirection(h.object.matrixWorld).y>.9).map(h=>[obj.id,+((h.distance-.08)*1000).toFixed(1)]));
            row.under=hits.sort((a,b)=>a[1]-b[1]).slice(0,3);
          }
        }
        const inside=(u,v)=>u>=r.x&&u<r.right&&v>=r.y&&v<r.bottom;
        if(Math.abs(p.z)>1||!inside(x,y))row.front='out';
        else {
          const hit=s.pick(x,y,true);
          row.front=hit.e?.id||'none';
          if(e.interactive&&(detail||len<.67)){
            row.tap=s.pickTap(x,y).e?.id;
            row.live=document.elementFromPoint(x,y)===s.canvas;
            row.around=0;
            for(const dx of [-5,0,5])for(const dy of [-5,0,5]){
              if(inside(x+dx,y+dy)&&s.pick(x+dx,y+dy,true).e===e)row.around++;
            }
            // The cosmetics are separate dishes with air between them. Measure
            // a real rendered point as well as the bounding-box centre. This is
            // a test-only probe, not a fall-through in the game picker.
            if(e.id==='kit'&&e.p.model==='bunchup'){
              let best=Infinity;
              for(let dx=-5;dx<=5;dx++)for(let dy=-5;dy<=5;dy++){
                const dist=Math.hypot(dx,dy),u=x+dx,v=y+dy;
                if(dist>=best||dist>5||!inside(u,v)||document.elementFromPoint(u,v)!==s.canvas)continue;
                if(s.pick(u,v,true).e===e&&s.pickTap(u,v).e===e){best=dist;row.material=[u,v]}
              }
            }
          }
        }
        out.rows.push(row);
      }
      return out;
    };
    G.Save.persist=()=>{};G.UI.toast=()=>{};
  })()`);
  const name=process.argv.find(x=>x.startsWith('--name='))?.slice(7)||'results';
  const focus={'2.6':'quires wbox tbox','4.1':'k24','4.13':'k1 ikensho yukan','5.13':'ticket','6.5':'purse book','6.8':'paper bible','7.0':'techo ledger','11.4':'kusuri','14.2':'kit knife','14.11':'tel0 cards blot','15.7':'sprig book','15.9':'ledger','17.6':'yohaku','18.12':'shukumei genko packet glass'};
  const events={'6.5':{320:'purse'},'2.6':{390:'quires'},'7.0':{390:'techo'},'14.2':{320:'kit',390:'kit',844:'kit'},'18.12':{390:'shukumei',844:'genko'}};
  const verify=process.argv.includes('--verify');
  const wanted=process.argv.filter(x=>/^\d+\.\d+$/.test(x));
  if(!wanted.length&&verify)wanted.push(...Object.keys(focus));
  const detailed=wanted.length>0;
  const keys=detailed?wanted:await run('(async()=>{const keys=[];for(const t of G.CATALOG.filter(t=>!t.tutorial)){await new Promise(r=>G.loadRooms(t.id,r));for(const n of G.ROOM_INDEX[t.id])keys.push(parseInt(t.id)+"."+n)}return keys})()');
  const widths=detailed?[[320,568],[390,844],[844,390]]:[[390,844]];
  const results=process.argv.includes('--resume')?JSON.parse(fs.readFileSync(path.join(out,name+'.json'),'utf8')):[];
  let last='';
  for(const key of keys){
    if(results.some(r=>r.key===key))continue;
    const theme=key.split('.')[0];
    if(theme!==last){
      if(last)await send('HeapProfiler.collectGarbage');
      last=theme;console.log('survey',theme,results.length);
    }
    await run('load('+JSON.stringify(key)+').then(a=>{start(...a)})');
    for(const [w,h] of widths){
      if(detailed){await size(w,h);await sleep(100)}
      const row=await run('probe('+detailed+')');
      Object.assign(row,{key,w,h,in11:first11.has(theme.padStart(2,'0'))});
      results.push(row);
      const event=events[key]?.[w],capture=(process.argv.includes('--shots')||process.argv.includes('--shot='+key))&&event;
      if(capture)await shot(name+'-'+key+'-'+w);
      if(verify&&event){
        const e=row.rows.find(a=>a.id===event);
        row.point=e.material??[e.x,e.y];
        await tap(...row.point);await sleep(155);
        row.modal=await run('G.UI.blocking()&&q("#modal-title").textContent');
        console.log(key,w,event,e.front,row.point,row.modal);
        if(capture)await shot(name+'-'+key+'-'+w+'-open');
        await run('G.UI.hide();true');await sleep(250);
      }
    }
    if(verify&&key==='2.6'){
      // Open the three props together inside the disposable scene. Ensure
      // the spread pages still fit between the boxes after the model swap.
      const span=await run(`(()=>{
        Object.assign(st.flags,{'q.split':true,'wb.open':true,'box.open':true});
        s.refresh();
        return ['tbox','quires','wbox'].map(id=>{
          const e=d.entries.find(a=>a.id===id);
          return {id,min:e.box.min.toArray(),max:e.box.max.toArray(),open:e.opts.open||e.opts.split};
        });
      })()`);
      results.at(-1).spread=span;
      console.log('opened',span.map(e=>[e.id,e.open,e.min[0],e.max[0]]));
      for(const [index,e] of span.entries()){
        assert.ok(e.open&&e.min[0]>=1.39&&e.max[0]<=2.61&&e.min[2]>=1.62&&e.max[2]<=2.38);
        if(index)assert.ok(span[index-1].max[0]<e.min[0]);
      }
    }
    fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify(results));
  }
  console.log('samples',results.length,'rows',results.reduce((n,r)=>n+r.rows.length,0));
  if(verify){
    const problems=[];
    for(const {key,w,rows,modal} of results){
      for(const id of focus[key].split(' ')){
        const e=rows.find(r=>r.id===id);
        if(!e||!e.live||!(id==='kit'?e.material:e.front===id&&e.tap===id))problems.push([key,w,id,e?.front,e?.around,e?.tap]);
        if(!e?.under?.length||Math.abs(e.under[0][1])>3)problems.push([key,w,id,'support',e?.under]);
        if(events[key]?.[w]===id&&e?.name!==modal)problems.push([key,w,id,'modal',modal]);
      }
    }
    assert.deepEqual(problems,[]);
  }
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1){ws.send(JSON.stringify({id:999999,method:'Browser.close'}));await sleep(850);ws.close()}
  if(browser.exitCode===null)browser.kill();
}
