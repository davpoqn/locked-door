// node tools/check_journal189.mjs <output directory> [--baseline] [--quick]
// Isolated, local-only Edge. Seed seen records from the current scene, never the answer.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
const out=path.resolve(process.argv[2]||'journal189');
const baseline=process.argv.includes('--baseline'),quick=process.argv.includes('--quick');
if(out)fs.mkdirSync(out,{recursive:true});
const scratch=path.resolve('scratch');fs.mkdirSync(scratch,{recursive:true});
const profile=fs.mkdtempSync(path.join(scratch,'journal189-'));
const browser=spawn(process.env.EDGE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--allow-file-access-from-files','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--disable-extensions','--no-default-browser-check','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<100;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),30000);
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
    await sleep(95);
    const png=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };

  const tap=async(x,y)=>{
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await sleep(70);
  };
  await send('Page.enable');await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  await send('Network.enable');await send('Network.setBlockedURLs',{urls:['http://*','https://*']});
  // Manually tick movement. Keep actual rendering for the captured frames.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f)'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve('app/index.html')).href});
  for(let i=0;i<120&&!await run('!!(window.G?.Play && G.Save.data && G.Hero3D.ready)');i++)await sleep(120);
  // Same local fonts as the packaged app. Drop only this CSS delta for A/B.
  if(baseline){
    const css=fs.readFileSync('app/css/hands.css','utf8');
    const old=css.replace(/\/\* The same print opens[\s\S]*?\/\* End journal189 \*\//,'');
    assert.notEqual(old,css,'journal189 section required for comparison');
    await run('(()=>{const style=document.createElement("style");style.textContent='+JSON.stringify(old)+';document.querySelector("link[href*=\\"hands.css\\"]").replaceWith(style)})()');
  }
  const fonts=await run(`(async()=>{
    const css=document.createElement('link');
    css.rel='stylesheet';css.href='vendor/fonts-gowun.css';
    await new Promise((resolve,reject)=>{css.onload=resolve;css.onerror=reject;document.head.append(css)});
    const faces=await Promise.all(['400 17px "Gowun Batang"','700 17px "Gowun Batang"','400 17px "Gowun Dodum"'].map(f=>document.fonts.load(f,'수첩')));
    return faces.every(arr=>arr.some(f=>f.status==='loaded'));
  })()`);
  assert.ok(fonts,'missing packaged fonts');

  function helpers(){
    G.Intro3D.stop();G.UI.hide();G.Sampler.canEnter=()=>true;
    G.Themes.locked=()=>false;G.Save.data.postLesson='done';G.Sound.ambience=()=>{};
    const q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
    const ck=s=>{const e=q(s);if(!e)throw Error('missing '+s);e.click()};
    const seed=async(prefix,n,key)=>{
      G.UI.hide();
      const id=G.CATALOG.find(t=>t.id.slice(0,2)===prefix).id;
      await new Promise(r=>G.loadRooms(id,r));
      await new Promise(r=>G.loadPropTheme(id,r));
      const stage=G.Themes.roomData(id,n);
      G.Save.stageState(id,n,stage).introShown=true;G.Save.theme(id).chapter=100;
      G.Play.start(id,n);
      const c=G.Play.cur,st=c.st;
      G.Space.resize();G.Space.update(1/30,false);G.Space.draw(performance.now());
      const seen=stage.props.filter(p=>p._id&&p.name&&typeof p.look==='string'&&p.look&&(!p.if||G.Play.cond(p.if)));
      const chosen=seen.find(p=>p.id===key);
      if(!chosen)throw Error('no record '+key);
      const order=seen.filter(p=>p!==chosen).slice(0,10).concat(chosen);
      const journal=G.Save.theme(id).journal=[];
      for(const prop of order){
        const node=document.createElement('div');node.innerHTML=prop.look;
        st.seen[prop._id]=true;
        journal.push({k:n+':'+prop._id+':',n,name:G.Space.nameOf(prop),text:node.textContent.replace(/\s+/g,' ').trim()});
      }
      const gate=stage.props.find(p=>p.lock);
      Object.assign(window,{st,key,order,bodyText:journal.at(-1).text,gate});
      G.UI.hide();
      G.Locks.open({id:gate._id,_id:gate._id,model:gate.model,name:G.Space.nameOf(gate),lock:gate.lock});
      if(prefix==='01'){ck('[data-node="덤불"]');ck('[data-node="자갈길"]')}
      window.draft=JSON.stringify(st.locks);
      await document.fonts.ready;
      return {id,n,name:chosen.name,length:bodyText.length,records:journal.length};
    };
    const zoom=large=>{
      for(const el of all('[data-font189]')){el.style.removeProperty('font-size');delete el.dataset.font189}
      if(!large)return;
      // The same factor on each original text style, never double-scale inherited runs.
      const pairs=all('.hand-sheet *,#modal .inq-sheet *,#modal-actions button,#modal-title').filter(e=>
        e.getClientRects().length&&Array.from(e.childNodes).some(child=>child.nodeType===3&&child.data.trim()))
        .map(e=>[e,parseFloat(getComputedStyle(e).fontSize)]);
      for(const [el,px]of pairs){el.dataset.font189='y';el.style.setProperty('font-size',px*1.25+'px','important')}
    };
    const center=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]};
    const hit=e=>{if(!e)return false;const [x,y]=center(e);return e.contains(document.elementFromPoint(x,y))};
    function inspect(root){
      const split=[],wide=[],strips=[];
      for(const e of [root,...root.querySelectorAll('*')]){
        if(!e.clientWidth||!e.clientHeight)continue;
        if(e.scrollWidth>e.clientWidth+2&&!e.matches('.ko-strip')){
          const width=e.scrollWidth-e.clientWidth;
          if(e.matches('.ko-sentence')&&getComputedStyle(e).overflowX==='auto'){
            e.scrollLeft=width;
            if(e.scrollLeft>=width-1)strips.push(width);
            else wide.push('blocked table');
            e.scrollLeft=0;
          }else wide.push([e.tagName,e.className,width,e.textContent.slice(0,24)].join(' '));
        }
        for(const node of e.childNodes){
          if(node.nodeType!==3)continue;
          for(const m of node.data.matchAll(/[가-힣]{2,}/g)){
            const r=document.createRange();r.setStart(node,m.index);r.setEnd(node,m.index+m[0].length);
            const rects=Array.from(r.getClientRects()).filter(r=>r.width>1);
            if(rects.some(r=>Math.abs(r.top-rects[0].top)>2))split.push(m[0]);
          }
        }
      }
      return {split,wide,strips};
    }
    function open(which,pins,large){
      st.pinned=order.filter(p=>p.id!==key).slice(-pins||order.length).map(p=>p._id);
      if(which==='hand')ck('.hand-open');else {G.UI.hide();G.Hands.notes()}
      window.owner=which==='hand'?'.hand-sheet':'#modal .inq-sheet';
      const root=q(owner);
      zoom(large);
      return {gallery:inspect(root),pins:st.pinned.length};
    }
    function photo(large){
      const button=q(owner+' .ev-gallery [data-print="'+key+'"]');
      button.scrollIntoView({block:'center',behavior:'instant'});button.click();zoom(large);
      const root=q('.ev-detail[open]'),p=root.querySelector('.ev-paper p');
      if(p.textContent!==bodyText)throw Error('record changed');
      const action=root.querySelector('.ev-actions button'),entry=root.querySelector('.ev-x');
      const start=hit(entry),first=hit(action);
      const measure=inspect(root);
      const font=parseFloat(getComputedStyle(p).fontSize);
      return {...measure,start,first,font,actions:root.querySelectorAll('.ev-actions button').length};
    }
    function end(){
      const root=q('.ev-detail[open]');
      for(const el of [root,...root.querySelectorAll('.ev-paper,p')])el.scrollTop=el.scrollHeight;
      const btn=root.querySelector('.ev-x'),actions=Array.from(root.querySelectorAll('.ev-actions button'));
      const p=root.querySelector('.ev-paper p'),walker=document.createTreeWalker(p,4);let last;
      while(walker.nextNode())if(walker.currentNode.data.trim())last=walker.currentNode;
      const range=document.createRange();range.setStart(last,last.length-1);range.setEnd(last,last.length);
      const rect=range.getBoundingClientRect();
      return {close:hit(btn),closeY:Math.round(center(btn)[1]),last:p.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)),buttons:actions.every(hit)};
    }
    Object.assign(window,{q,all,ck,zoom,inspect,openJournal:open,seed,photo,end,hit,center});
  }
  await run('('+helpers.toString()+')();true');
  const rows=[];
  const click=async(selector)=>{
    const pt=await run('(()=>{const el=q('+JSON.stringify(selector)+');return hit(el)?center(el):null})()');
    if(pt){await tap(...pt);return true}
    await run('ck('+JSON.stringify(selector)+');true');return false;
  };
  const scenarios=[['04',1,'k1'],['19',5,'genko'],['11',8,'hyou'],['01',1,'steps']];
  for(const [prefix,n,key] of quick?scenarios.slice(0,1):scenarios){
    if(prefix==='11')await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
    const setup=await run('seed("'+prefix+'",'+n+',"'+key+'")');
    console.log(setup);
    for(const [w,h]of [[320,568],[390,844],[844,390]]){
      await size(w,h);await sleep(130);
      for(const large of [false,true])for(const which of ['hand','board']){
        const pins=which==='hand'?0:3;
        const name=[prefix,w,large?'125':'100',which].join('-');
        await run('if(!q(".hand-open")){G.UI.hide();G.Locks.open({id:gate._id,_id:gate._id,model:gate.model,name:G.Space.nameOf(gate),lock:gate.lock});window.draft=JSON.stringify(st.locks)};true');
        const board=await run('openJournal("'+which+'",'+pins+','+large+')');
        await sleep(65);
        const save=large&&(prefix==='04'||prefix==='19'&&w===320&&which==='hand'||prefix==='11'&&w===844&&which==='board');
        if(save)await shot(name+'-gallery');
        const start=await run('photo('+large+')');
        await sleep(75);
        if(save)await shot(name+'-start');
        const end=await run('end()');
        if(save)await shot(name+'-end');
        const closeTap=await click('.ev-detail[open] .ev-x');
        assert.ok(await run('!q(".ev-detail[open]")'),name+' close');
        const row={name,...board,...start,...end,closeTap};
        if(!baseline&&large&&which==='hand'){
          const touch=async selector=>assert.ok(await click(selector),name+' outside thumb area '+selector);
          await touch('.hand-sheet .inq-pages button:last-child');
          assert.match(await run('q(".hand-sheet .inq-pages output").textContent'),/^2 /);
          await touch('.hand-sheet .inq-pages button:first-child');
          await run('q(".hand-sheet .ev-gallery [data-print="+key+"]").scrollIntoView({block:"center",behavior:"instant"});zoom(true);true');
          await sleep(50);
          await touch('.hand-sheet .ev-gallery [data-print="'+key+'"]');
          await run('zoom(true);true');
          if(w===320&&prefix==='04'){
            await size(844,390);await sleep(220);
            assert.ok(await run('hit(q(".ev-detail[open] .ev-x"))&&hit(q(".ev-detail[open] .ev-actions button"))'));
            await size(w,h);await sleep(200);
          }
          await touch('.hand-sheet .ev-detail[open] .ev-actions button');
          assert.deepEqual(await run('st.pinned'),[key],name+' pin');
          await run('zoom(true);true');
          await touch('.hand-sheet [data-pins]');
          await run('zoom(true); q("#held-records article:last-child").scrollIntoView({block:"end",behavior:"instant"});true');
          if(prefix==='04'||prefix==='01')await shot(name+'-held');
          assert.ok(await run('q("#held-records p").textContent===bodyText&&hit(q(".hand-sheet [data-return]"))'));
          await touch('.hand-sheet [data-pins]');
          row.pagePinTap=true;
        }
        if(which==='hand'){
          row.backTap=await click('.hand-sheet [data-return]');
          row.restored=await run('!q(".hand-sheet")&&!!q(".hand-open")&&draft===JSON.stringify(st.locks)');
        }else await run('G.UI.hide();true');
        rows.push(row);
      }
    }
    fs.writeFileSync(path.join(out,'journal.json'),JSON.stringify(rows,null,2));
  }
  const faults=rows.filter(r=>r.gallery.split.length||r.gallery.wide.length||r.split.length||r.wide.length||!r.close||!r.start||!r.last||!r.buttons||!r.closeTap||r.backTap===false||r.restored===false||(!r.pins&&!r.first));
  console.log('Rows',rows.length,'faults',faults.length,'bottom close',rows.filter(r=>r.close).length,'visible initial pin',rows.filter(r=>r.first&&r.pins===0).length);
  if(faults.length)console.log(faults.slice(0,2));
  assert.deepEqual(errors.slice(0,3),[]);
  if(!baseline)assert.equal(faults.length,0);
}finally{
  ws?.close();
  browser.kill();
  await sleep(790);
}
