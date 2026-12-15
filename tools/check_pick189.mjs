// Node 22+, one disposable Edge, no account. Run from the project directory.
// Test the game's ray casts and dispatch browser touch events on the actual canvas.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
const out=path.resolve('temp/pick189');
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'pick189-'));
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==="Runtime.evaluate"?100000:65000);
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
    window.probe=(item,base)=>{
      const obj=id=>d.entries.find(e=>e.id===id);
      const o=obj(item),b=obj(base),r=s.canvas.getBoundingClientRect();
      function project(e){
        const p=d.roomG.localToWorld(e.center.clone()).applyMatrix4(d.camera.matrixWorldInverse);
        const scale=.5*r.height*d.camera.projectionMatrix.elements[5]/-p.z;
        p.applyMatrix4(d.camera.projectionMatrix);
        return {x:Math.round(r.x+(1+p.x)*r.width/2),y:Math.round(r.y+(1-p.y)*r.height/2),outside:Math.abs(p.z)>1||Math.abs(p.x)>1||Math.abs(p.y)>1,side:+(e.box.getSize(new THREE.Vector3()).length()*scale).toFixed(1)};
      }
      const a=project(o),z=project(b);
      const center=s.pick(a.x,a.y);
      const data={a,z,delta:+Math.hypot(a.x-z.x,a.y-z.y).toFixed(1),raw:center.e?.id||'floor',sample:0,hit:0,picked:0,gained:[],other:[],bad:[],retained:[],direct:[],guards:[],opened:[]};
      if(a.outside)return data;
      for(let i=-18;i<=18;i+=3)for(let j=-18;j<=18;j+=3){
        const x=a.x+i,y=a.y+j,rad=Math.hypot(i,j);
        if(document.elementFromPoint(x,y)!==s.canvas)continue;
        const raw=s.pick(x,y),e=raw.e;
        if(!e?.interactive)continue;
        const picked=s.pickTap(x,y,raw).e;
        if(rad<=12){
          data.sample++;
          if(e===o)data.hit++;
          if(picked===o)data.picked++;
        }
        if(e===o){data.direct.push([x,y]);if(picked!==e)data.bad.push(['lost',x,y])}
        if(e===b&&picked===o)data.gained.push([x,y]);
        if(e===b&&picked===b)data.retained.push([x,y]);
        if(e!==b&&e!==o&&picked!==e)data.other.push([x,y,e.id,picked.id]);
        if(picked!==e&&(picked.p.lock||picked.p.model==='common:person'||picked.behindDoor))data.bad.push(['unsafe',x,y]);
        if(picked===o&&e===b&&rad>15)data.bad.push(['far',x,y]);
      }
      if(data.gained.length){
        const [x,y]=data.gained[0];
        const raw=s.pick(x,y);
        // Toggle a single condition at a known recoverable tabletop coordinate.
        function exclude(v,k,value,label){
          const orig=v[k],present=Object.hasOwn(v,k);
          try {
            v[k]=value;
            if(s.pickTap(x,y,raw).e!==b)data.bad.push([label,x,y]);
            else data.guards.push(label);
          }finally{if(present)v[k]=orig;else delete v[k]}
        }
        exclude(o,'behindDoor',true,'closed');
        exclude(o,'visible',false,'hidden');
        exclude(o.group,'visible',false,'covered');
        exclude(o.p,'model','common:person','person');
        exclude(o.p,'lock',{id:'test'},'lock');
        exclude(o.center,'x',1e5,'outside');
        exclude(b.p,'lock',{id:'test'},'hostLock');
        exclude(b.p,'model','common:person','hostPerson');
        const next=b.box.clone();
        next.translate(new THREE.Vector3(o.center.x+.05-next.min.x,0,0));
        exclude(b,'box',next,'otherSupport');
        // Keep the target addressable while hiding just its rendered meshes.
        const hidden=[];
        o.group.traverse(m=>{if(m.isMesh&&m.visible){hidden.push(m);m.visible=false}});
        try{
          if(!hidden.length||s.pickTap(x,y,raw).e!==b)data.bad.push(['unseenMesh',x,y]);
          else data.guards.push('unseenMesh');
        }finally{for(const m of hidden)m.visible=true}
        const label=s.pickTap(x,y,{e:b});
        if(label.e!==b)data.bad.push(['label',x,y]);else data.guards.push('label');
      }
      return data;
    };
    window.draw=()=>{s.resize();s.update(1/30,false);s.draw(performance.now());s.draw(performance.now()+100);};
  })()`);
  const cases=[['6.5','purse','dtable'],['6.5','book','dtable'],['6.5','cotton','wash'],['6.6','elton','ctable'],['2.6','quires','table'],['7.0','techo','mdesk'],['7.4','mnote','table'],['15.4','note','desk'],['18.12','shukumei','desk']];
  const results=[];
  const open=async (p,id,point,name)=>{
    assert.ok(point,name);
    const expected=await run('d.entries.find(e=>e.id==='+JSON.stringify(id)+').p.name');
    await tap(...point);await sleep(180);
    const title=await run('G.UI.blocking()&&q("#modal-title").textContent');
    console.log('touch',point,title);
    await shot(name);
    assert.equal(title,expected);
    p.opened.push({id,point,title});
    await run('G.UI.hide();true');await sleep(260);
  };
  for(const [key,item,base] of cases){
    if(process.argv.includes('--quick')&&key!=='6.5')continue;
    const in11=first11.has(key.split('.')[0].padStart(2,'0'));
    if(process.argv.includes('--11')&&!in11)continue;
    await run('load('+JSON.stringify(key)+').then(a=>{start(...a)})');
    for(const [w,h] of [[320,568],[390,844],[844,390]]){
      await size(w,h);await sleep(120);await run('draw();true');
      const p=await run('probe('+JSON.stringify(item)+','+JSON.stringify(base)+')');
      results.push({key,item,base,w,h,in11,...p});
      console.log(key,item,w,p.a.outside?'outside':[p.a.x,p.a.y,p.delta,p.a.side,p.raw,p.hit+'/'+p.sample,p.picked,p.gained.length,p.retained.length,p.other.length].join(' '));
      if(item==='purse'&&!p.a.outside)await shot('6.5-'+w);
      assert.deepEqual(p.bad,[]);
      assert.deepEqual(p.other,[]);
      if(['purse','cotton','elton','mnote'].includes(item)){
        assert.ok(p.picked>p.hit,key+' '+item+' '+w);
        assert.ok(p.retained.length>0);
      }else if(['techo','shukumei','book'].includes(item)&&p.a.side<=46){
        assert.equal(p.raw,item);
        assert.ok(!p.a.outside&&p.picked>=p.hit);
      }else assert.equal(p.picked,p.hit);
      if(['purse','quires','techo','shukumei','book'].includes(item))assert.equal(p.raw,item);
      if(w===320&&item==='purse'){
        // 190 moved the purse away from the candlestick. Still exercise a
        // real tabletop miss now that the old absolute pixel is bare wood.
        await open(p,item,p.gained.find(([x,y])=>Math.hypot(x-p.a.x,y-p.a.y)<=10),'6.5-purse-hit');
        await open(p,base,p.retained.find(([x,y])=>Math.hypot(x-p.a.x,y-p.a.y)>15),'6.5-host-hit');
      }
      if((item==='elton'&&w===844)||(item==='mnote'&&w===390))
        await open(p,item,p.gained[0],key+'-'+item+'-hit');
    }
  }
  const file=process.argv.includes('--quick')?'quick.json':process.argv.includes('--11')?'shared11.json':'results.json';
  fs.writeFileSync(path.join(out,file),JSON.stringify(results,null,1));
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1){ws.send(JSON.stringify({id:999999,method:'Browser.close'}));await sleep(850);ws.close()}
  if(browser.exitCode===null)browser.kill();
}
