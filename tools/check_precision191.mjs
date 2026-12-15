// Node 22+, one disposable Edge, no account. Run from the project directory.
// node tools/check_precision191.mjs --real --zoom --name=after [--shots] [6.5 14.2 ...]
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
const out=path.resolve('temp/pick191');
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'pick191-'));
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
    G.Save.persist=()=>{};G.UI.toast=()=>{};
    document.addEventListener('pointerdown',e=>{
      window.lastDown=[e.clientX,e.clientY,e.target.id||e.target.className?.baseVal||e.target.tagName];
    },true);
    window.grid=(id)=>{
      const e=d.entries.find(a=>a.id===id),r=s.canvas.getBoundingClientRect();
      const p=d.roomG.localToWorld(e.center.clone()).project(d.camera),x=Math.round(r.x+r.width*(p.x+1)/2),y=Math.round(r.y+r.height*(1-p.y)/2);
      const cells=[[0,0],[4,0],[-4,0],[0,4],[0,-4],[8,0],[-8,0],[0,8],[0,-8]].map(([a,b])=>{
        const el=document.elementFromPoint(x+a,y+b),tap=s.pickTap(x+a,y+b).e;
        return {a,b,raw:s.pick(x+a,y+b,true).e?.id,guess:el===s.canvas?tap?.id:el?._entry?.id||'UI',near:tap?.p.name};
      });
      return {id,title:s.nameOf(e.p),x,y,cells};
    };
    window.refreshProbe=()=>{
      s.resize();s.update(1/30,false);const now=performance.now();
      for(let i=0;i<(s.mode==='top'?28:3);i++)s.draw(now+i*50);
    };
    window.clean=()=>{if(G.Inspect.open)G.Inspect.close();G.UI.hide();return !G.UI.blocking()};
    window.opened=()=>!q('#modal').hidden?q('#modal-title').textContent:G.Inspect.open?'inspect':G.UI.blocking()?'blocked':'';
    window.button=name=>{
      const el=name==='open'?[...q('#modal-actions').querySelectorAll('button')].find(b=>b.innerText.trim()==='들여다보기'):q('#'+name);
      if(!el)return null;
      const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,Math.min(r.width,r.height)];
    };
  })()`);
  const focus={'2.6':'quires wbox tbox','4.1':'k24','4.13':'k1 ikensho yukan','5.13':'ticket','6.5':'purse book','6.8':'paper bible','7.0':'techo ledger','11.4':'kusuri','14.2':'kit knife','14.11':'tel0 cards blot','15.7':'sprig book','15.9':'ledger','17.6':'yohaku','18.12':'shukumei genko packet glass'};
  const name=process.argv.find(x=>x.startsWith('--name='))?.slice(7)||'probe';
  const selected=process.argv.filter(x=>/^\d+\.\d+$/.test(x)),keys=selected.length?selected:Object.keys(focus);
  const real=process.argv.includes('--real'),zoom=process.argv.includes('--zoom');
  const wanted=new Set(['6.5:purse','14.2:kit','7.0:techo','2.6:quires','18.12:shukumei']);
  const file=path.join(out,name+'.json'),rows=process.argv.includes('--resume')&&fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[];
  const touch=(type,points)=>send('Input.dispatchTouchEvent',{type,touchPoints:points});
  const hit=async label=>{
    const pt=await run('button('+JSON.stringify(label)+')');
    if(!pt||pt[2]<=0)return false;
    await tap(pt[0],pt[1]);await sleep(130);return true;
  };
  async function roundtrip(obj,photo){
    const {x,y,id}=obj;
    await tap(x,y);await sleep(125);
    const v={first:await run('opened()')};
    if(v.first!==obj.title)return v;
    if(!await hit('open')||!await run('G.Inspect.open'))return v;
    const [cx,cy,len]=await run('button("inspect-canvas")');
    const pts=k=>[-1,1].map((sign,i)=>({id:i+1,x:cx+sign*k*len,y:cy}));
    await touch('touchStart',pts(.09));
    for(const k of [.12,.16,.21])await touch('touchMove',pts(k));
    await touch('touchEnd',[]);await sleep(100);
    v.zoom=await run('(()=>{const v=G.Inspect.debug.camera.view;return v?.enabled?v.fullWidth/v.width:1})()');
    if(photo)await shot(photo+'-zoom');
    await hit('insp-close');
    v.back=await run('opened()');
    if(v.back===obj.title)await hit('modal-close');
    v.closed=await run('!G.UI.blocking()');
    if(!v.closed)return v;
    await run('refreshProbe();true');
    const cur=await run('grid('+JSON.stringify(id)+')');
    v.dx=cur.x-x;v.dy=cur.y-y;
    await tap(x,y);await sleep(65);v.again=await run('opened()');
    if(photo)await shot(photo+'-again');
    return v;
  }
  for(const key of keys){
    if(rows.filter(r=>r.key===key).length===focus[key].split(' ').length*3)continue;
    console.log('loading',key);
    await run('load('+JSON.stringify(key)+').then(a=>start(...a))');
    const widths=process.argv.includes('--compact')?[[320,568]]:[[320,568],[390,844],[844,390]];
    for(const [w,h] of widths){
      if(rows.some(r=>r.key===key&&r.w===w))continue;
      await size(w,h);await sleep(90);await run('refreshProbe();true');
      const frame=await run('window.frameInfo='+JSON.stringify(focus[key].split(' '))+'.map(grid)');
      const shotKey=process.argv.includes('--shots')&&w===320;
      if(shotKey&&frame.some(o=>wanted.has(key+':'+o.id)))await shot(name+'-'+key);
      for(const obj of frame){
        Object.assign(obj,{key,w,h,in11:first11.has(key.split('.')[0].padStart(2,'0'))});
        if(zoom&&(w===320||wanted.has(key+':'+obj.id))){
          obj.zoomTest=await roundtrip(obj,shotKey&&wanted.has(key+':'+obj.id)?name+'-'+key:null);
          await run('clean()');
        }
        if(real)for(const cell of obj.cells){
          await tap(obj.x+cell.a,obj.y+cell.b);
          // Decorative props open their inspection on a delayed callback.
          // Let it finish before closing the result or sending another touch.
          if(!await run('!!opened()'))await sleep(260);
          [cell.open,cell.down]=await run('(()=>{const t=opened();clean();return [t,window.lastDown]})()');
        }
        rows.push(obj);
      }
      fs.writeFileSync(file,JSON.stringify(rows));
    }
    const a=rows.filter(o=>o.key===key);
    console.log(key,a.map(o=>o.id+':'+o.cells.filter(c=>real?c.open===o.title:c.guess===o.id).length+(o.zoomTest?(o.zoomTest.again===o.title&&o.zoomTest.zoom>1.5?'+':'!'):'')).join(' '));
    if(keys.length>3)await send('HeapProfiler.collectGarbage');
  }
  const ok=rows.filter(o=>o.zoomTest?.again===o.title&&o.zoomTest.zoom>1.5).length;
  console.log('rows',rows.length,'touches',real?rows.length*9:0,'reopen',ok,rows.filter(o=>o.zoomTest).length);
  if(process.argv.includes('--verify')){
    assert.ok(real&&zoom,'use --verify with --real --zoom');
    for(const o of rows){
      assert.equal(o.cells[0].open,o.title,[o.key,o.w,o.id,'centre'].join(' '));
      const a=o.zoomTest;
      if(a)assert.ok(a.first===o.title&&a.zoom>1.5&&a.closed&&a.back===o.title&&a.again===o.title&&!a.dx&&!a.dy,[o.key,o.w,o.id,'zoom'].join(' '));
    }
  }
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1){ws.send(JSON.stringify({id:999999,method:'Browser.close'}));await sleep(850);ws.close()}
  if(browser.exitCode===null)browser.kill();
}
