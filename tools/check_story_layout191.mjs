// node tools/check_story_layout191.mjs app [output-folder]
// Local Edge. Only user-facing picture-book text, without plot details in the report.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';

const out=process.argv[3]&&path.resolve(process.argv[3]);
if(out)fs.mkdirSync(out,{recursive:true});
const root=process.argv[2]||"app";
const profile=fs.mkdtempSync(path.join(process.cwd(),'illustrations191-'));
const browser=spawn(process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--allow-file-access-from-files','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--disable-extensions','--disable-component-update','--disable-sync','--renderer-process-limit=2','--no-default-browser-check','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<300;i++)await sleep(100);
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
    if(!msg.id||!queue.has(msg.id))return;
    const [res,rej]=queue.get(msg.id);queue.delete(msg.id);
    if(msg.error)rej(Error(msg.error.message));else res(msg.result);
  };
  const send=(method,params={})=>new Promise((res,rej)=>{
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==='Runtime.enable'?45000:90000);
    queue.set(++count,[result=>{clearTimeout(limit);res(result)},err=>{clearTimeout(limit);rej(err)}]);
    ws.send(JSON.stringify({id:count,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const size=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});

  await send('Runtime.enable');await send('Page.enable');await size(390,844);
  await send('Network.enable');
  await send('Network.setBlockedURLs',{urls:['https://*','http://*']});
  // Suspend expensive background 3D animation. Only the library uses manual
  // advancement. Page turns themselves run in real time.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f);'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve(root,'index.html')).href});
  for(let i=0;i<280&&!await run('!!(window.G?.FrontRow && G.Save?.data && G.Library3D)');i++)await sleep(140);
  const n=await run('G.CATALOG.length'),namePrefix=n+'-';
  console.log('Loaded',root,n);
  const shot=async title=>{
    if(!out)return;
    await sleep(140);
    const img=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,namePrefix+title+'.png'),Buffer.from(img.data,'base64'));
  };
  const font=pathToFileURL(path.resolve('app/vendor/fonts-gowun.css')).href;
  await run(`(async()=>{
    G.Intro3D.stop();G.UI.hide();
    const link=document.createElement('link');link.rel='stylesheet';link.href=${JSON.stringify(font)};
    await new Promise(r=>{link.onload=link.onerror=r;document.head.appendChild(link)});
    await document.fonts.load('700 16px "Gowun Batang"');
    await document.fonts.load('400 16px "Gowun Batang"');
    window.q=s=>document.querySelector(s);
    G.Save.replace({studyEntered:true,studyHints:3,postLesson:'done',themes:{},name:'한결',storyTurnSeen:true});
    G.Save.data.mute=true;
    await Promise.all(G.CATALOG.map(t=>new Promise(r=>G.Storybook.load(t.id,r))));
    await document.fonts.ready;
  })()`);
  // Capture the caption DOM rendered by the app, including the output of G.UI.glue.
  // Retain clones for repeated geometry checks, never combine different themes in live UI.
  function collect(){
    window.frames191=[];
    const notes=[], issues=[], rows=[];
    G.Sound.play=()=>{};
    const parse=s=>{const d=document.createElement('span');d.innerHTML=s||'';return d.textContent};
    function read(id,scenes,truth=false){
      G.Storybook.open(id,null,{scenes,truth});
      const root=q('#sb');
      for(let i=0;i<scenes.length;i++){
        const scene=scenes[i],key=id.slice(0,2)+(truth?'t':'p')+(i+1),pg=root.querySelector('.pg.now');
        const p=root.querySelector('.pcap'), c=p.querySelector('.sb-caption'),l=pg.querySelector('.cap');
        if(c.textContent!==parse(scene.cap)||(l&&l.textContent!==c.textContent))issues.push([key,'caption changed']);
        if(scene.cast.some(({name,line},j)=>p.querySelectorAll('.cast-name')[j]?.textContent!==name||p.querySelectorAll('.cast-role')[j]?.textContent!==line))issues.push([key,'credit changed']);
        frames191.push({p:p.cloneNode(true),l:l?.cloneNode(true),key,truth,roles:scene.cast.length});
        if(scene.cast.length){
          const groups=pg.querySelectorAll('[data-sb-row]'), ys=new Map();
          let highest=900;
          groups.forEach(g=>{
            const plate=g.querySelector(':scope > rect[rx="4"]'),name=plate.nextElementSibling;
            const head=g.querySelector('ellipse'),shift=g.transform.baseVal.numberOfItems?g.transform.baseVal.getItem(0).matrix.f:0;
            const row=g.dataset.sbRow,a=+head.getAttribute('cy')+shift,b=+name.getAttribute('y')+shift,d=name.nextElementSibling;
            highest=Math.min(highest,a-Number(head.getAttribute('ry')));
            const line=d?.localName==='text'?+d.getAttribute('y')+shift:null;
            if(!ys.has(row))ys.set(row,[]);
            ys.get(row).push([a,b,line]);
            if(name.getBBox().width>(+plate.getAttribute('width'))+1)issues.push([key,'name wider than plate']);
          });
          frames191.at(-1).highest=highest;
          if(!ys.size)issues.push([key,'missing art']);
          for(const [row,array] of ys){
            const deltas=[0,1,2].map(i=>{const v=array.map(a=>a[i]).filter(y=>y!==null);return v.length?Math.max(...v)-Math.min(...v):0});
            if(Math.max(...deltas)>.1)issues.push([key,'SVG rows',row,deltas]);
            rows.push({key,row,count:array.length,deltas});
          }
          notes.push({key,roles:scene.cast.length,art:groups.length,rows:ys.size});
        }
        if(i+1<scenes.length)root.querySelector('.fold').click();
      }
      root.querySelector('.tolib').click();
      root.remove();
    }
    for(const t of G.CATALOG){
      read(t.id,G.STORIES[t.id](G.StoryKit));
      const truth=G.TRUTHS[t.id]?.(G.StoryKit)||[];
      if(truth.length)read(t.id,truth.map((s,i)=>({...s,cap:'<b>진상 · '+s.title+'</b><br>'+(s.cap||''),last:i===truth.length-1})),true);
    }
    const id=G.CATALOG.find(t=>t.id.startsWith('01-')).id;
    G.Storybook.open(id,()=>{});
    q('#sb .fold').click();q('#sb .fold').click();
    window.scaleCaption=z=>{
      q('#scale-191')?.remove();
      const base=['.cap','.pcap','.pcast'].map(selector=>[selector,parseFloat(getComputedStyle(q('#sb '+selector)).fontSize)]);
      const st=document.createElement('style');st.id='scale-191';
      st.textContent=base.map(([sel,px])=>'#sb '+sel+' {font-size:'+px*z+'px!important}').join('\n');
      document.head.appendChild(st);
    };
    return {preview:frames191.filter(e=>!e.truth).length,truth:frames191.filter(e=>e.truth).length,
      castPages:notes.length,roles:notes.reduce((n,r)=>n+r.roles,0),art:notes.reduce((n,r)=>n+r.art,0),notes,rows,issues};
  }
  const data=await run('('+collect.toString()+')()');
  console.log('pages',data.preview,'truth',data.truth,'cast',data.castPages,'roles',data.roles,'portraits',data.art,'issues',data.issues);
  await sleep(1420);
  function measure(guided){
    const root=q('#sb'),portrait=innerHeight>innerWidth,host=portrait?root:root.querySelector('.pg.now');
    root.classList.toggle('guided',guided);
    const margin=q('#sb .dots').getBoundingClientRect().top;
    const test=frames191.map(v=>({...v,el:portrait?v.p:v.l})).filter(f=>f.el);
    const frag=document.createDocumentFragment();
    for(const {el} of test){
      el.style.cssText='animation:none;transition:none;opacity:0;pointer-events:none';
      frag.appendChild(el);
    }
    host.appendChild(frag);
    const heads=[],problems=[],scrolled=[],wordBreaks=[],ranges=[];
    const obstacle=['.ui','.tolib'].map(s=>q('#sb '+s).getBoundingClientRect());
    const word=document.createRange();
    let words=0;
    const surface=q('#sb .book').getBoundingClientRect();
    for(const {el,key,roles,truth,highest} of test){
      const r=el.getBoundingClientRect();
      if(r.right>innerWidth+.5||r.left<-.5||r.top<0||r.bottom>margin+1||el.scrollWidth>el.clientWidth+1)
        problems.push([key,'bounds',r.bottom-margin,r.width,el.scrollWidth-el.clientWidth]);
      if(!portrait&&!truth&&obstacle.some(a=>r.left<a.right&&r.right>a.left&&r.top<a.bottom&&r.bottom>a.top))problems.push([key,'top control']);
      if(el.scrollHeight>el.clientHeight+1)scrolled.push([key,el.scrollHeight-el.clientHeight]);
      if(!portrait&&roles){
        const over=r.bottom-(surface.top+highest*surface.height/900);
        if(over>0)heads.push([key,Math.round(over)]);
      }
      if(portrait&&roles){
        for(const text of el.querySelectorAll('.sb-caption,.pcast')){
          const b=text.getBoundingClientRect();
          if(text.scrollHeight>text.clientHeight+1)problems.push([key,'nested scroll',text.className,text.scrollHeight-text.clientHeight]);
          if(text.scrollWidth>text.clientWidth+1||b.top<0||b.left<0||b.right>innerWidth+1||b.bottom>margin&&el.scrollHeight<=el.clientHeight+1)problems.push([key,'phone bounds']);
          if(b.top<surface.bottom && (b.bottom>surface.top||obstacle.some(a=>b.top<a.bottom)))problems.push([key,'phone overlap']);
        }
      }
      const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const text=walker.currentNode;
        for(const m of text.data.matchAll(/[가-힣]{2,}|그 밤/gu)){
          word.setStart(text,m.index);word.setEnd(text,m.index+m[0].length);
          const rc=word.getClientRects();words++;
          if(rc.length>1&&rc[rc.length-1].y-rc[0].y>3)wordBreaks.push([key,m.index]);
        }
      }
      for(const g of el.querySelectorAll('.sb-sentence .ko-group')){
        if(g.scrollWidth>g.clientWidth+1)problems.push([key,'group overflow']);
      }
      if(portrait&&roles){
        const a=[...el.querySelectorAll('.cast-name')].map(v=>v.getBoundingClientRect());
        const b=[...el.querySelectorAll('.cast-role')].map(v=>v.getBoundingClientRect());
        if(a.length!==roles||b.length!==roles)problems.push([key,'count']);
        if(a.some((v,i)=>Math.abs(v.x-a[0].x)>.6||Math.abs(b[i].x-b[0].x)>.6
          ||Math.abs(v.y-b[i].y)>1||v.right>b[i].left||b[i].right>r.right+1
          ||(i&&b[i-1].bottom>b[i].top+1)))problems.push([key,'role alignment']);
        if(key==='01p3')ranges.push({nameX:a.map(r=>r.x),roleX:b.map(r=>r.x),exact:[...el.querySelectorAll('.ko-group')].some(v=>v.textContent==='그 밤')});
      }
    }
    for(const [key,max] of scrolled){
      const {el}=test.find(t=>t.key===key);
      el.scrollTop=max;
      if(el.scrollTop<max-1)problems.push([key,'unreachable bottom']);
      el.scrollTop=0;
    }
    for(const {el} of test)el.remove();
    root.classList.remove('guided');
    return {count:test.length,words,problems,heads,scrolled,wordBreaks,ranges};
  }
  const cases=[];
  for(const [w,h] of [[390,844],[320,568],[568,320],[844,390]]){
    await size(w,h);await sleep(260);
    for(const z of [100,125]){
      await run('scaleCaption('+z+'/100)');
      if(n===19&&((w===390||w===320)||z===125))await shot('yellow-'+w+'-'+z);
      for(const guided of [false,true]){
        const row=await run('('+measure.toString()+')('+guided+')');
        console.log(w,h,z,guided?'guided':'regular','failures',row.problems.length+row.wordBreaks.length,'scroll',row.scrolled.length,'head',row.heads,row.problems.slice(0,3));
        cases.push({w,h,z,guided,...row});
      }
    }
  }
  if(n===19&&out){
    await size(320,568);
    for(const id of ['08','16']){
      await run('q("#sb .tolib").click()');await sleep(560);
      await run('G.Storybook.open(G.CATALOG.find(t=>t.id.startsWith("'+id+'-")).id,null);q("#sb .fold").click();q("#sb .fold").click();scaleCaption(1.25);');
      await sleep(1260);
      await shot('cast-'+id+'-320-125');
    }
  }
  if(out)fs.writeFileSync(path.join(out,namePrefix+'illustrations.json'),JSON.stringify({...data,cases,errors},null,2));
  assert.deepEqual(errors,[]);assert.deepEqual(data.issues,[]);
  assert.equal(data.preview,n===19?217:125);
  assert(data.castPages>0 && data.rows.length>=data.castPages);
  if(n===19)assert.deepEqual([data.castPages,data.roles,data.art],[37,122,132]);
  for(const row of cases){
    assert.deepEqual(row.scrolled,[]);assert.deepEqual(row.heads,[]);assert.deepEqual(row.problems,[]);assert.deepEqual(row.wordBreaks,[]);
    if(row.h>row.w)assert(row.ranges[0].exact);
  }
  console.log('PASS',n,'story layout checks');

} finally {
  if(ws?.readyState===1)ws.send(JSON.stringify({id:99999,method:'Browser.close'}));
  ws?.close();await sleep(1400);
  if(browser.exitCode===null)browser.kill();
  if(path.dirname(profile)===process.cwd()&&path.basename(profile).startsWith('illustrations191-')){
    try{await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:6,retryDelay:400})}
    catch(err){console.warn('Profile cleanup pending',profile,err.code)}
  }
}
