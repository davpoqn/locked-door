// Run sequentially with node tools/check_resonance186.mjs [path/to/msedge.exe].
// Real model and magnifier camera. Simulated time, no play data or external assets.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'source186-'));
const browser=spawn(process.argv[2]||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==='Runtime.evaluate'?180000:80000);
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
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});

  const output=process.env.PROOF6;
  if(output)fs.mkdirSync(output,{recursive:true});
  const cues=Object.fromEntries([...read('js/resonance.js').matchAll(/^    '([\w.]+)':\['([\w ]+)'/gm)].map(m=>[m[1],m[2].split(' ')[0]]));
  const additions=new Set(["01.4.height","02.6.paper","03.3.lastSample","04.11.days","05.10.depart","06.1.rise","07.12.cut","08.3.knot3","09.3.report","10.7.who","11.6.shokai","12.0.placard","13.6.rose","14.15.wait","15.5.how","16.1.when","17.1.amount","18.7.route","19.1.wake"]);
  const loaded=new Set();
  await run(`
    window.G={Play:{},Music:{mix(){}},UI:{isOpen:()=>true},Themes:{get:()=>({rooms:[]})}};
    window.now=100; Object.defineProperty(performance,"now",{value:()=>window.now});
    window.notes=[]; console.warn=(...v)=>notes.push(v.join(' '));
    document.body.innerHTML='<section style="width:360px;height:300px"></section>';
    true;`);
  for(const f of ['vendor/three.min.js','js/toon.js','js/proplib.js','themes/catalog.js','js/props/common.js','js/resonance.js','js/direction.js','js/mechanism.js'])
    await run(read(f)+'\n;true');
  await run(`
    window.rr=new THREE.WebGLRenderer({antialias:true});rr.setSize(540,540);
    window.verify=(name,key,n,t,id)=>{
      const room=G.ROOMS[t][n],c={themeId:t,n,stage:room,st:{flags:{},seen:{[id]:true}}};
      G.Play.cur=c;
      const p=room.props.find(p=>p.lock?.id===key),a=room.props.find(p=>p.id===id);
      if(!a||!p)throw Error(name+' unmatched source '+id);
      const def=G.PropLib.get(t+':'+a.model),opts={...a.opts};
      if(key==='shokai'){c.st.seen.hara=true;c.st.seen.daicho=true}
      if(key==='paper')opts.split=true;
      if(id==='model')opts.stage=2;
      if(id==='map')opts.pins=true;
      if(id==='specs')opts.binocle=false;
      if(id==='pocket')opts.flood=.12;
      if(id==='ydoor')opts.locked=true;
      if(id==='door')opts.broken=true;
      const g=def.build(opts);
      const world=new THREE.Group();world.add(g);
      const e={p:a,group:g,def,visible:true,opts,id};
      const scene={entries:[e],roomG:world,lensRenderer:rr};
      if(p!==a)scene.entries.push({p,id:p.id,group:new THREE.Group(),visible:true});
      const snapshot=()=>{const rows=[];g.traverse(m=>rows.push([m.position,m.rotation,m.scale,m.material?.uuid,m.visible]));return JSON.stringify(rows)};
      const before=snapshot();
      G.Direction.start(c,scene);
      if(name==='14.6.shadow'){
        const region=document.createElement('div');region.innerHTML='<div class="i186-note">자리</div>';document.body.appendChild(region);
        G.Resonance.project(c,region,true,160,true);
        if(!G.Resonance.state.experiment)throw Error('missing live curtain');
        const cloth=region.querySelector('canvas'),lit=cloth.toDataURL();
        G.Resonance.project(c,region,false,160,true);
        const dark=cloth.toDataURL();
        G.Resonance.project(c,region,true,15,false);
        if(new Set([lit,dark,cloth.toDataURL()]).size!==3)throw Error('static experiment');
        G.Resonance.unproject(region);region.remove();
        if(before!==snapshot())throw Error('experiment not restored');
      }
      G.Direction.solve(c,p,false);
      const summary=G.Resonance.state.last;
      if(!summary||!summary.staged||summary.target!==id)throw Error('routing '+name+': '+notes);
      const ok=G.Resonance.show(document.querySelector('section'),c,p,550);
      if(!ok)throw Error('missing photo '+name+': '+notes);
      if(!!G.Resonance.presented(c,p.lock)===['01.1.route','10.0.log'].includes(name))throw Error('duplicate replay policy');
      const cv=document.querySelector('.scene-detail');
      const get=()=>cv.toDataURL('image/jpeg',.9).split(',')[1];
      const a0=get(),motion=snapshot();
      now+=165;G.Direction.frame(.05,now);const a1=get();
      now+=268;G.Direction.frame(.05,now);const a2=get();
      const change=a0!==a1||a0!==a2;
      summary.moved=snapshot()!==motion;
      // A changing exposure alone is insufficient for a new moving part.
      if(/^(yardLamp|splice|ruling|magneto|attic|swivel|cutoff|hatch|noon|rose|reel|screenEast|loose|escapement|cashbox|railway|punch|alley|parcels|rim|iron|cold|pulseWatch)$/.test(summary.kind)&&!summary.moved)throw Error(name+' stationary mechanism');
      now+=211;G.Direction.frame(.05,now);
      G.Direction.conclude(c,p);G.Direction.clear();
      if(cv.isConnected||before!==snapshot())throw Error(name+' not restored');
      if(name==='19.8.reizou'||name==='02.4.glue'){
        const memory=()=>[rr.info.memory.geometries,rr.info.memory.textures,rr.info.programs.length];
        const baseline=memory();
        let delivered=0;
        for(let trial=0;trial<12;trial++){
          G.Direction.start(c,scene);
          for(let n=0;n<20;n++){
            G.Direction.solve(c,p,false);
            if(G.Resonance.show(document.querySelector('section'),c,p,550))delivered++;
          }
          now+=373;G.Direction.frame(.04,now);
          if(document.querySelectorAll('.scene-detail').length!==1)throw Error('overlap on '+name);
          G.Direction.clear();
          if(before!==snapshot()||document.querySelector('.scene-detail'))throw Error('orphan on '+name);
        }
        const end=memory();
        if(delivered!==12||end.some((v,i)=>v>baseline[i]))throw Error('retained lens '+name+': '+baseline+' to '+end);
        summary.stress={baseline,end,delivered};
      }
      const warn=notes.splice(0);
      return {summary,change,a0,a1,a2,warn};
    };true;
  `);
  const titles=await run('G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id)');
  let failures=[],all=[];
  for(const [name,id] of Object.entries(cues)){
    if(process.env.REACTION188==='1'&&!additions.has(name))continue;
    const [tid,n,key]=name.split('.');const t=titles.find(x=>x.startsWith(tid));
    if(!t)continue;
    const base='themes/'+t+'/';
    if(!loaded.has(t)){
      await run(read('js/props/'+t+'.js')+'\n'+read(base+'index.js')+'\n;true');
      loaded.add(t);
    }
    if(!loaded.has(base+n)){
      await run(read(base+'room'+n.padStart(2,'0')+'.js')+'\n;true');
      loaded.add(base+n);
    }
    try{
      const {a0,a1,a2,summary,change,warn}=await run('verify(...'+JSON.stringify([name,key,+n,t,id])+')');
      if(additions.has(name)&&(!summary.moved||warn.length))throw Error(name+' no model travel '+warn.join(';'));
      if(output&&(!process.env.REACTION188||additions.has(name)))for(const [index,image] of [a0,a1,a2].entries())fs.writeFileSync(path.join(output,name+'-'+index+'.jpg'),Buffer.from(image,'base64'));
      if(warn.length)console.log(name,warn.slice(0,2).join(' '));
      assert(change,name+' static');all.push(summary);
    }catch(e){console.error(name,e.message);failures.push(name)}
  }
  if(output)fs.writeFileSync(path.join(output,'tested.json'),JSON.stringify(all,null,2));
  console.log('Real model cuts',all.length,'failures',failures);
  assert.equal(new Set(all.map(x=>x.key.slice(0,2))).size,19);
  assert.deepEqual(errors.slice(0,3),[]);assert.deepEqual(failures,[]);
}finally{
  if(ws?.readyState===1)ws.send(JSON.stringify({id:999999,method:'Browser.close'}));
  for(let i=0;i<20&&browser.exitCode===null;i++)await sleep(120);
  ws?.close();if(browser.exitCode===null)browser.kill();await sleep(900);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('source186-'))
    try{await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:4,retryDelay:120})}
    catch(e){if(!['EPERM','EBUSY','ENOTEMPTY'].includes(e.code))throw e;console.warn('Left test profile',profile)}
}
