// node tools/check_story_layout191.mjs app [output-folder] [--48] [--probe] [--library]
// Local Edge. Only user-facing picture-book text, without plot details in the report.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {matrix,installScale} from './responsive48.cjs';

const out=process.argv[3]&&!process.argv[3].startsWith('--')&&path.resolve(process.argv[3]);
const full=process.argv.includes('--48'),probe=process.argv.includes('--probe');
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
    for(const weight of [400,700])if(!(await document.fonts.load(weight+' 16px "Gowun Batang"')).some(f=>f.status==='loaded'))throw Error('Gowun Batang');
    window.q=s=>document.querySelector(s);
    G.Save.replace({studyEntered:true,studyHints:3,postLesson:'done',themes:{},name:'한결',storyTurnSeen:true});
    G.Save.data.mute=true;
    await Promise.all(G.CATALOG.map(t=>new Promise(r=>G.Storybook.load(t.id,r))));
    await document.fonts.ready;
  })()`);
  await run('('+installScale.toString()+')()');
  // Preserve a whole grid per scene, including its own controls and final-page state.
  // Only discard the SVG after measuring it. The 16:9 stage has independent CSS size.
  function collect(){
    window.frames191=[];
    const notes=[], issues=[], rows=[];
    G.Sound.play=()=>{};
    const parse=s=>{const d=document.createElement('span');d.innerHTML=s||'';return d.textContent};
    function read(id,scenes,truth=false,start=0){
      G.Save.data.storyTurnSeen=false;
      G.Storybook.open(id,null,{scenes,truth});
      const root=q('#sb');
      for(let i=0;i<scenes.length;i++){
        const scene=scenes[i],key=id.slice(0,2)+(truth?'t':'p')+(start+i+1),pg=root.querySelector('.pg.now');
        const p=root.querySelector('.pcap'), c=p.querySelector('.sb-caption'),l=pg.querySelector('.cap');
        if(c.textContent!==parse(scene.cap)||(l&&l.textContent!==c.textContent))issues.push([key,'caption changed']);
        if(scene.cast.some(({name,line},j)=>p.querySelectorAll('.cast-name')[j]?.textContent!==name||p.querySelectorAll('.cast-role')[j]?.textContent!==line))issues.push([key,'credit changed']);
        const frame=root.cloneNode(false);
        for(const part of root.children){
          if(!part.matches('.sb-stage'))frame.appendChild(part.cloneNode(true));
          else{
            const stage=part.cloneNode(false),book=part.querySelector('.book').cloneNode(false);
            book.append(part.querySelector('.fold').cloneNode(true),pg.cloneNode(false));
            stage.append(book,part.querySelector('.back').cloneNode(true));frame.append(stage);
          }
        }
        frames191.push({frame,key,truth,roles:scene.cast.length});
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
      let offset=0;
      for(const chapter of new Set(truth.map(s=>s.ch))){
        const group=truth.filter(s=>s.ch===chapter);
        read(t.id,group.map((s,i)=>({...s,cap:'<b>진상 · '+s.title+'</b><br>'+(s.cap||''),last:i===group.length-1})),true,offset);
        offset+=group.length;
      }
    }
    const host=document.createElement('div');
    host.id='story-frames-191';
    const st=document.createElement('style');
    st.textContent='#story-frames-191 #sb,#story-frames-191 #sb * {transition:none!important;animation:none!important}';
    document.head.append(st);
    for(const {frame} of frames191)host.append(frame);
    document.body.appendChild(host);
    return {preview:frames191.filter(e=>!e.truth).length,truth:frames191.filter(e=>e.truth).length,
      castPages:notes.length,roles:notes.reduce((n,r)=>n+r.roles,0),art:notes.reduce((n,r)=>n+r.art,0),notes,rows,issues};
  }
  function measure(guided,z,safe){
    for(const {frame} of frames191){
      frame.classList.toggle('guided',guided);
      frame.querySelector('.turnhint').classList.toggle('fade',!guided);
    }
    const sample=qaScale(z,q('#story-frames-191'));
    const heads=[],problems=[],scrolled=[],wordBreaks=[],ranges=[];
    const word=document.createRange(),box=e=>e.getBoundingClientRect();
    const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
    let words=0,units=0,buttons=0,minHeight=innerHeight;
    const space=e=>e.clientHeight+1>=e.scrollHeight;
    const scrolling=[];
    for(const {frame,key,roles,truth} of frames191){
      const el=frame.querySelector('.pcap'),r=box(el),surface=box(frame.querySelector('.book'));
      const dots=box(frame.querySelector('.dots')),edge=r.top+el.scrollHeight;
      const problem=(...info)=>problems.push([key,...info]);
      const inBounds=b=>b.top>=safe.top-1&&b.left>=safe.left-1&&b.bottom<=innerHeight-safe.bottom+1&&b.right<=innerWidth-safe.right+1;
      const visible=e=>box(e).height>0&&box(e).width>0;
      const controls=[...frame.querySelectorAll('button,.turnhint')].filter(visible);
      if(!inBounds(r)||el.scrollWidth>el.clientWidth+1||r.height<1)problem('caption bounds',r.width,r.height,el.scrollWidth);
      if(!inBounds(surface)||Math.abs(surface.width/surface.height-16/9)>.02||surface.height<56)problem('art',surface.width,surface.height);
      if(overlap(r,surface)||overlap(r,dots)||overlap(surface,dots)||!inBounds(dots))problem('collision');
      if(!space(el)){
        const max=el.scrollHeight-el.clientHeight;
        scrolled.push([key,max]);scrolling.push({key,el,max});
        if(!/auto|scroll/.test(getComputedStyle(el).overflowY)||r.height<44)problem('scroll disabled');
      }
      minHeight=Math.min(minHeight,r.height);
      for(const [i,e] of controls.entries()){
        const b=box(e);
        if(!inBounds(b)||e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)problem('control bounds',e.className,Math.round(b.width),e.scrollWidth);
        if(overlap(r,b)||overlap(dots,b)||(!e.matches('.fold')&&overlap(b,surface)))problem('control collision',e.className);
        if(controls.slice(i+1).some(x=>overlap(b,box(x))))problem('controls overlap',e.className);
        if(e.matches('button')){
          buttons++;
          if(b.width<43.9||b.height<43.9)problem('small control',e.className);
        }
      }
      for(const line of el.querySelectorAll('.sb-caption,.pcast')){
        const b=box(line);
        if((!space(line)&&getComputedStyle(line).overflowY!=='visible')||line.scrollWidth>line.clientWidth+1||b.left<r.left-1||b.right>r.right+1||b.bottom>edge+2)
          problem('text bounds',line.className,[line.scrollHeight-line.clientHeight,line.scrollWidth-line.clientWidth,b.bottom-edge]);
      }
      for(const region of [el,...controls]){
        const walker=document.createTreeWalker(region,NodeFilter.SHOW_TEXT),chars=[];
        const bounds=box(region);
        for(let t=walker.nextNode();t;t=walker.nextNode()){
          for(let j=0;j<t.length;j++)chars.push([t,j]);
          for(const m of t.data.matchAll(/[가-힣]+/gu)){
            word.setStart(t,m.index);word.setEnd(t,m.index+m[0].length);
            const rc=Array.from(word.getClientRects()).filter(r=>r.width>.5);
            words++;
            if(!rc.length||rc.some(a=>Math.abs(a.y-rc[0].y)>2))wordBreaks.push([key,m.index]);
            if(rc.some(a=>a.x<bounds.left-1||a.right>bounds.right+1||a.top<bounds.top-2||a.bottom>(region===el?edge:bounds.bottom)+2))problem('word outside',region.className,m.index);
          }
        }
        // Evaluate cross-node phrases from source text independently of its markup.
        const text=region.textContent;
        const phrases=/(?:^|[\s“‘])((?:한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|열두|몇|첫|마지막|\d+) (?:장|권|쪽|번|시간|칸|줄|개|점|명|걸음|회|대|마리|분|시|초|번째)[가-힣]*|그 밤|현관 창 밑까지)/gu;
        for(const m of text.matchAll(phrases)){
          const a=m.index+m[0].length-m[1].length,b=a+m[1].length-1;
          word.setStart(...chars[a]);word.setEnd(chars[b][0],chars[b][1]+1);
          const lines=Array.from(word.getClientRects()).filter(z=>z.width>.5);
          if(!lines.length||lines.some(v=>Math.abs(lines[0].top-v.top)>2))problem('counter split',m[1]);
          units++;
        }
        for(const g of region.querySelectorAll('.ko-group')){
          word.selectNodeContents(g);
          const lines=Array.from(word.getClientRects()).filter(z=>z.width>.5);
          if(!lines.length||lines.some(v=>Math.abs(lines[0].top-v.top)>2)&&!g.matches('.sb-sound:has(wbr)'))problem('group split',g.textContent);
          if(g.matches('.sb-sound')){
            word.selectNodeContents(g.lastChild);
            const sound=[...word.getClientRects()].filter(z=>z.width>.5);
            if(!sound.length||sound.some(v=>Math.abs(sound[0].top-v.top)>2))problem('sound split');
          }
          if(g.scrollWidth>g.clientWidth+1)problem('group overflow');
          units++;
        }
      }
      if(roles){
        const a=[...el.querySelectorAll('.cast-name')].map(box),b=[...el.querySelectorAll('.cast-role')].map(box);
        if(a.length!==roles||b.length!==roles)problem('cast count');
        if(a.some((v,i)=>Math.abs(v.x-a[0].x)>.6||Math.abs(b[i].x-b[0].x)>.6
          ||Math.abs(v.y-b[i].y)>1||v.right>b[i].left||b[i].right>r.right+1
          ||(i&&Math.max(b[i-1].bottom,a[i-1].bottom)>v.top+1)))problem('role alignment');
        if(key==='01p3')ranges.push({nameX:a.map(r=>r.x),roleX:b.map(r=>r.x),exact:[...el.querySelectorAll('.ko-group')].some(v=>v.textContent==='그 밤')});
      }
    }
    for(const {el,max} of scrolling)el.scrollTop=max;
    for(const {el,key,max} of scrolling){
      const last=el.querySelector('.cast-role:last-child')||el.querySelector('.sb-caption');
      if(el.scrollTop<max-1||box(last).bottom>box(el).bottom+2)problems.push([key,'unreachable bottom']);
    }
    for(const {el} of scrolling)el.scrollTop=0;
    return {count:frames191.length,words,units,buttons,problems,heads,scrolled,wordBreaks,ranges,sample,minHeight};
  }
  const dimensions=full?matrix.filter(e=>e.pct===100).map(e=>[e.width,e.height]):[[390,844],[320,568],[568,320],[844,390]];
  const safeFor=(w,h)=>{
    const tablet=Math.min(w,h)>=768,compact=Math.min(w,h)<=375;
    const x=tablet||compact||h>w?0:44;
    return {top:tablet?24:w>h?0:compact?20:w===390?47:59,bottom:tablet?20:compact?0:w>h?21:34,left:x,right:x};
  };
  const resize=async(w,h)=>{
    const insets=safeFor(w,h);await size(w,h);
    await send('Emulation.setSafeAreaInsetsOverride',{insets});await sleep(80);
    return insets;
  };
  const plans=probe?dimensions.slice(0,2):dimensions;
  const scales=probe?[150]:full?[100,125,150]:[100,125];
  if(process.argv.includes('--library')){
    const {checkLibrary}=await import('./check_library48.mjs');
    await checkLibrary({run,send,resize,plans,scales,shot,out,probe});
  }else{
    const data=await run('('+collect.toString()+')()');
    console.log('pages',data.preview,'truth',data.truth,'cast',data.castPages,'roles',data.roles,'portraits',data.art,'issues',data.issues);
    await sleep(1420);
    const cases=[];
    for(const [w,h] of plans){
      const insets=await resize(w,h);
      for(const z of scales){
        for(const guided of [false,true]){
          const row=await run('('+measure.toString()+')('+guided+','+z+','+JSON.stringify(insets)+')');
          console.log(w,h,z,guided?'guided':'regular','failures',row.problems.length+row.wordBreaks.length,'scroll',row.scrolled.length,row.problems.slice(0,4));
          cases.push({w,h,z,guided,...row});
        }
      }
    }
    if(out)fs.writeFileSync(path.join(out,namePrefix+(full?'illustrations48':'illustrations')+'.json'),JSON.stringify({...data,cases,errors},null,2));
    if(n===19&&out&&!process.argv.includes('--no-pictures')){
      await run('qaResetScale();q("#story-frames-191").remove();true');
      await run('frames191.length=0;true');await send('HeapProfiler.collectGarbage');
      for(const [w,h,id,z] of [[320,568,'01',150],[568,320,'01',150],[390,844,'08',125],[844,390,'16',125],[768,1024,'16',150]]){
        await resize(w,h);
        await run('G.Storybook.open(G.CATALOG.find(t=>t.id.startsWith("'+id+'-")).id,null);q("#sb .fold").click();q("#sb .fold").click();qaScale('+z+',q("#sb"));');
        await sleep(1220);await shot('cast-'+id+'-'+w+'-'+z);
        await run('q("#sb .tolib").click()');await sleep(520);
      }
    }
    assert.deepEqual(errors,[]);assert.deepEqual(data.issues,[]);
    assert.equal(data.preview,n===19?217:125);
    assert(data.castPages>0 && data.rows.length>=data.castPages);
    if(n===19)assert.deepEqual([data.castPages,data.roles,data.art],[37,122,132]);
    for(const row of cases){
      assert.deepEqual(row.heads,[]);assert.deepEqual(row.problems,[]);assert.deepEqual(row.wordBreaks,[]);
      assert(row.ranges[0].exact);
      assert(Math.abs(row.sample.actual-row.sample.expected)<.05);
    }
    console.log('PASS',n,'story layout checks');
  }
} finally {
  if(ws?.readyState===1)ws.send(JSON.stringify({id:99999,method:'Browser.close'}));
  ws?.close();await sleep(1400);
  if(browser.exitCode===null)browser.kill();
  if(path.dirname(profile)===process.cwd()&&path.basename(profile).startsWith('illustrations191-')){
    try{await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:6,retryDelay:400})}
    catch(err){console.warn('Profile cleanup pending',profile,err.code)}
  }
}
