// Node 22+, one disposable Edge, no account. Run from the project directory.
// node tools/check_phone191.mjs --app=app --out=temp/phone191 [--shots] [--expect-approach]
// Source can be a different app/ directory. Use --discover to choose new points or
// --points=.../phone191.json to replay them. Default fixtures use 375x667 CSS px.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';

const param=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.split('=').slice(1).join('=');const root=path.resolve(param('app')||'app'),out=path.resolve(param('out')||'temp/phone191');assert.ok(fs.existsSync(path.join(root,'index.html')),root);
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(out,'profile-'));
const browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--renderer-process-limit=1','--disable-component-update','--allow-file-access-from-files','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||params.expression?.slice(0,70)||''))),90000);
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

  };
  await send('Page.enable');await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:3});
  // Manually tick movement. Keep actual rendering for the captured frames.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f)'});
  await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href});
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
    G.Save.persist=()=>{};G.UI.toast=()=>{};
    document.addEventListener('pointerdown',e=>{
      window.lastDown=[e.clientX,e.clientY,e.target.id||e.target.className?.baseVal||e.target.tagName];
    },true);
    window.enter=(args,id)=>{
      clean();delete G.Save.data.themes[args[0]];start(...args);
      const e=d.entries.find(e=>e.id===id);
      if(!e)throw Error('missing '+id);
      const p=d.roomG.localToWorld(e.center.clone());
      // Restore an already-panned view. Never alter the detective's spawn or path.
      st.viewPan=[p.x,p.z];st.viewCenter=[p.x,p.z];
      start(...args);s.resize();
      const t=performance.now();for(let i=0;i<24;i++)s.draw(t+i*35);
      return [st.px,st.py];
    };
    window.clean=()=>{if(G.Inspect.open)G.Inspect.close();G.UI.hide()};
    window.sample=(id,fixed)=>{
      const r=s.canvas.getBoundingClientRect(),e=d.entries.find(e=>e.id===id);
      const p=d.roomG.localToWorld(e.center.clone()).project(d.camera);
      const x=Math.round(r.x+r.width*(p.x+1)/2),y=Math.round(r.y+r.height*(1-p.y)/2);
      const at={id,title:s.nameOf(e.p),center:[x,y],world:[e.center.x,e.center.z],spawn:[st.px,st.py],
         gap:Math.hypot(st.px-e.center.x,st.py-e.center.z)};
      const save=(k,u,v,raw,picked)=>{at[k]={x:u,y:v,raw:raw.e?.id??(raw.x!=null?'floor':'none'),pick:picked?.id||'floor',floor:raw.x==null?null:[raw.x,raw.z]}};
      if(fixed){
        for(const key of ['direct','edge','floor'])if(fixed[key]){
          const {x:u,y:v}=fixed[key],raw=s.pick(u,v);
          save(key,u,v,raw,s.pickTap(u,v,raw).e);
        }
        return at;
      }
      for(let rad=0;rad<=110;rad+=3){
        for(let a=0;a<16;a++){
          const u=x+Math.round(rad*Math.cos(a*Math.PI/8)),v=y+Math.round(rad*Math.sin(a*Math.PI/8));
          if(v<55||u<5||v>r.bottom-15||u>=r.right-5||document.elementFromPoint(u,v)!==s.canvas)continue;
          const raw=s.pick(u,v);
          if(raw.e===e&&!at.direct)save('direct',u,v,raw,s.pickTap(u,v,raw).e);
          if(raw.x==null||raw.x<.35||raw.z<.35||raw.x>13.65||raw.z>14.65||Math.hypot(st.px-raw.x,st.py-raw.z)<.6)continue;
          if(at.floor&&(at.edge||!id.startsWith('p')))continue;
          const hit=s.pickTap(u,v,raw).e;
          if(!at.edge&&hit===e)save('edge',u,v,raw,hit);
          if(!at.floor&&!hit)save('floor',u,v,raw,hit);
        }
        if(at.direct&&at.floor&&(at.edge||!id.startsWith('p')||rad>=70))break;
      }
      if(!at.direct&&at.edge){
        outer:for(let n=1;n<=18;n++)for(let i=-n;i<=n;i++){
          for(const [dx,dy] of [[i,-n],[i,n],[n,i],[-n,i]]){
            const u=at.edge.x+dx,v=at.edge.y+dy,raw=s.pick(u,v);
            if(raw.e===e&&document.elementFromPoint(u,v)===s.canvas){
              save('direct',u,v,raw,s.pickTap(u,v,raw).e);break outer;
            }
          }
        }
      }
      return at;
    };
    window.opened=()=>!q('#modal').hidden?q('#modal-title').textContent:G.Inspect.open?'inspect':G.UI.blocking()?'blocked':'';
    window.result=()=>{
      const start=[st.px,st.py];
      const title=opened();let frames=0,steps=0,idle=0;
      while(!opened()&&frames<780&&idle<20){
        const [x,z]=[st.px,st.py];s.update(1/30,false);
        const step=Math.hypot(st.px-x,st.py-z);steps+=step;idle=step<.0001?idle+1:0;frames++;
      }
      return {down:window.lastDown,title,after:opened(),start,end:[st.px,st.py],frames,metres:+steps.toFixed(3)};
    };
  })()`);
  await size(375,667);await sleep(140);
  await run('load("1.1").then(a=>{window.args=a})');
  const press=async p=>{
    await tap(p.x,p.y);await sleep(65);
    p.response=await run('result()');
    await sleep(220);
    p.response.late=await run('opened()');
  };
  // Keep a fixed floor sample beside each print even after a fix stops pickTap
  // expanding its hit area. Otherwise the regression could silently disappear.
  const fixture=[
    ['pmess',188,423,188,447,191,431],
    ['pout',222,312,203,322,227,307],
    ['pin',188,366,169,385,200,366],
    ['bush',198,411,203,422],
    ['hedge',188,223,188,280],
    ['wall',186,175,146,290,188,285], // a fourth floor miss opened "pout" on this camera
    ['steps',188,394,197,416]
  ].map(([id,x,y,fx,fy,ex,ey])=>({id,direct:{x,y},floor:{x:fx,y:fy},edge:ex?{x:ex,y:ey}:null}));
  const ids=fixture.map(t=>t.id),results=[];
  const points=param('points')?JSON.parse(fs.readFileSync(param('points'),'utf8')):process.argv.includes('--discover')?null:fixture;
  for(const id of ids){
    await run('enter(args,'+JSON.stringify(id)+')');
    const fixed=points?.find(t=>t.id===id);
    if(points)assert.ok(fixed,'missing recorded coordinates for '+id);
    const o=await run('sample('+JSON.stringify(id)+','+JSON.stringify(fixed||null)+')');
    if(process.argv.includes('--shots'))await shot(id+'-before');
    for(const kind of ['direct','edge','floor']){
      const p=o[kind];if(!p)continue;
      if(kind!=='direct')await run('enter(args,'+JSON.stringify(id)+')');
      // Record the ray for the current draw, not an earlier room instance.
      const current=await run('sample('+JSON.stringify(id)+','+JSON.stringify({[kind]:{x:p.x,y:p.y}})+')');
      Object.assign(p,current[kind],{center:current.center});
      await press(p);
      if(kind!=='floor'&&process.argv.includes('--shots')&&id.startsWith('p'))await shot(id+'-'+kind);
      if(kind==='direct'&&p.response.metres>.1&&!p.response.late&&!p.response.after){
        await run('(()=>{const t=performance.now();for(let i=0;i<30;i++)s.draw(t+i*35)})()');
        p.again=await run('sample('+JSON.stringify(id)+').direct||null');
        if(p.again)await press(p.again);
      }
    }
    results.push(o);
    console.log(id,o.gap.toFixed(2),['direct','edge','floor'].map(k=>o[k]?[o[k].response.title||'-',o[k].response.metres,o[k].response.after||'-'].join('/'):'n/a').join(' '));
    fs.writeFileSync(path.join(out,'phone191.json'),JSON.stringify(results,null,1));
  }
  assert.equal(results.filter(o=>o.direct?.raw===o.id).length,ids.length,'missing direct ray');
  assert.equal(results.filter(o=>o.floor?.raw==='floor').length,ids.length,'missing control floor');
  for(const o of results)for(const p of [o.direct,o.floor,o.edge].filter(Boolean)){
    assert.deepEqual(p.response.down,[p.x,p.y,'space'],'canvas did not receive tap: '+o.id);
    if(p!==o.direct)assert.equal(p.raw,'floor','layout changed: '+o.id);
  }
  if(process.argv.includes('--expect-approach')){
    const fail=[];
    for(const o of results){
      const dir=o.direct.response;
      if(o.id!=='steps'){
        if(dir.title||dir.after||dir.late||dir.metres<.1)fail.push([o.id,'far direct',dir]);
        else if(o.direct.again?.response.late!==o.title)fail.push([o.id,'second tap',o.direct.again]);
      }
      for(const k of ['edge','floor']){
        const t=o[k]?.response;
        if(t&&(t.title||t.after||t.late||t.metres<.1))fail.push([o.id,k,t]);
      }
    }
    assert.deepEqual(fail,[]);
  }
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1){ws.send(JSON.stringify({id:999999,method:'Browser.close'}));await sleep(850);ws.close()}
  if(browser.exitCode===null)browser.kill();
}
