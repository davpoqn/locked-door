// node tools/check_story_actions191.mjs [out] [--pictures] [--diagnose]
// Local modal only. Uses theme illustrations, shipped CSS and UI glue, and a
// private in-memory save. No progress from the installed game is accessed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {first11} from './edition.mjs';
import {matrix as responsiveCases} from './responsive48.cjs';

const pics=process.argv.includes('--pictures');
const out=process.argv[2]||'scratch/actions191';
fs.mkdirSync(out,{recursive:true});
const read=name=>fs.readFileSync(path.join('app',name),'utf8');
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'actions191-'));
const edge=spawn(process.env.EDGE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--enable-unsafe-swiftshader','--remote-debugging-port=0',
  '--remote-debugging-address=127.0.0.1','--disable-background-networking','--disable-extensions',
  '--disable-smooth-scrolling','--hide-scrollbars','--no-default-browser-check','--no-first-run',
  '--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try{
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<300;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  const page=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(e=>e.type==='page');
  ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  let counter=0;
  const queue=new Map(),errors=[];
  ws.onmessage=e=>{
    const m=JSON.parse(e.data);
    if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description);
    if(!m.id||!queue.has(m.id))return;
    const [done,fail]=queue.get(m.id);queue.delete(m.id);
    if(m.error)fail(Error(m.error.message));else done(m.result);
  };
  const send=(method,params={})=>new Promise((res,rej)=>{
    const timeout=setTimeout(()=>rej(Error('timeout '+method)),method==='Page.captureScreenshot'?40000:120000);
    queue.set(++counter,[x=>{clearTimeout(timeout);res(x)},e=>{clearTimeout(timeout);rej(e)}]);
    ws.send(JSON.stringify({id:counter,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  await send('Runtime.enable');
  // The debugger can connect before the blank page has created its head.
  for(let attempt=0;!(await run('!!document.head && !!document.body'));attempt++){
    if(attempt>=200)throw Error('Initial document did not become ready');
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  const css=[...read('index.html').matchAll(/href="(css\/[\w.-]+\.css)/g)].map(([,f])=>read(f)).join('\n');
  const font=read('vendor/fonts-gowun.css').replace(/url\("fonts\/([^"]+)"\)/g,(_,f)=>'url(data:font/ttf;base64,'+fs.readFileSync('app/vendor/fonts/'+f).toString('base64')+')');
  await run('document.documentElement.lang="ko";document.head.innerHTML='+JSON.stringify(
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>'+font+css+'</style>')+';true');
  await run('window.G={};Object.defineProperty(window,"localStorage",{value:{setItem(k,v){this[k]=v},getItem(k){return this[k]??null},removeItem(k){delete this[k]}}});true');
  const ids=fs.readdirSync('app/themes').filter(f=>/^(0[1-9]|1\d)-/.test(f)).sort();
  assert.equal(ids.length,19);
  await run(read('js/screens.js').split('G.Themes =')[0]+'\n;true');
  const sources=['js/typeset.js','js/save.js','js/storybook.js',...ids.map(id=>'themes/'+id+'/story.js')];
  await run(sources.map(read).join('\n;\n')+'\n;true');
  assert.ok(await run('Promise.all([400,700].map(n=>document.fonts.load(n+\' 16px "Gowun Batang"\'))).then(a=>a.every(f=>f.some(face=>face.status==="loaded")))'));
  function testHost(){
    const q=s=>document.querySelector('#sb '+s),choice=v=>q('[data-choice="'+v+'"]');
    const box=e=>e.getBoundingClientRect();
    const point=e=>{const r=box(e);return {x:r.x+r.width/2,y:r.y+r.height/2,id:1}};
    const at=p=>document.elementFromPoint(p.x,p.y);
    const clock=window.setTimeout;
    window.setTimeout=(fn,ms,...args)=>{
      if(window.fast191&&[450,700,1300,3600].includes(ms)){fn(...args);return 0}
      return clock(fn,ms,...args);
    };
    const style=document.createElement('style');
    style.textContent='#sb,#sb *{transition:none!important;animation:none!important}';
    style.id='fast191';document.head.append(style);
    window.fast191=true;
    const check=(v,msg)=>{if(!v)throw Error(msg)};
    const failures=[],log=[];
    function open(id,mode,scale,full=false){
      check(!document.getElementById('sb'),'previous book active');
      log.length=0;
      G.Save.load();
      G.Save.replace({mute:true,storyTurnSeen:false,themes:{[id]:{at:4,memo:'내 기록'},other:{at:3}},last:{theme:id,stage:4}});
      const opts={resume:mode==='resume',again:mode==='again'};
      if(!full)opts.scenes=G.STORIES[id](G.StoryKit).slice(-2);
      G.Storybook.open(id,action=>{
        log.push(action);
        if(action==='restart')G.Save.resetTheme(id);
      },opts);
      const title=q('.gos');check(title.hidden,'early choices');
      if(scale===1)return;
      const root=document.getElementById('sb');
      root.classList.add('sb-last');
      const syms=document.querySelectorAll('#sb .go,#sb .warn,#sb .pcap,#sb .pcast,#sb .tolib,#sb .skip,#sb .turnhint');
      const sizes=Array.from(syms,e=>[e,parseFloat(getComputedStyle(e).fontSize)]);
      for(const [e,n]of sizes)e.style.setProperty('font-size',n*scale+'px','important');
      for(const [e,n]of sizes)check(Math.abs(parseFloat(getComputedStyle(e).fontSize)-n*scale)<.05,'text scale');
      root.classList.remove('sb-last');
    }
    function measure(id,phase,insets,scale){
      const {bottom,top,right,left}=insets;
      const book=box(q('.book')),caption=q('.pcap'),actions=q('.gos'),dots=box(q('.dots'));
      const checkBox=(e,name)=>{
        const b=box(e);
        const fail=reason=>failures.push([id.slice(0,2),phase,name,reason,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]);
        if(b.height<1||b.width<1||b.top<top-1||b.bottom>innerHeight-bottom+1||b.left<left-1||b.right>innerWidth-right+1)fail('bounds');
        if(e.scrollWidth>e.clientWidth+2)fail('x overflow');
        if(e.matches('button,.warn')&&e.scrollHeight>e.clientHeight+2)fail('y overflow');
        if(e.matches('button')&&(b.height<43.9||b.width<43.9||!e.contains(at(point(e)))))fail('hit');
        const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
          const t=walker.currentNode;
          if(t.parentElement.closest('svg'))continue;
          for(const m of t.data.matchAll(/[가-힣]{2,}/g)){
            const r=new Range();r.setStart(t,m.index);r.setEnd(t,m.index+m[0].length);
            const lines=Array.from(r.getClientRects()).filter(z=>z.width>1);
            if(lines.some(z=>z.top>lines[0].top+2))fail('split '+m[0]);
            const end=e===caption&&/auto|scroll/.test(getComputedStyle(e).overflowY)?b.top+e.scrollHeight:b.bottom;
            if(lines.some(z=>z.left<b.left-1||z.right>b.right+1||z.top<b.top-2||z.bottom>end+2))fail('word edge '+m[0]);
          }
        }
      };
      const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.x,b.x)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y)>1;
      // The gilded frame extends 1.2% beyond the leaf. Inspect both the
      // visible leaf and the frame's outer edges, not the pseudo-element as overflow.
      checkBox(q('.pg.now'),'art');checkBox(caption,'caption');
      // Measure text ranges across DOM boundaries, including spaces. A test
      // based only on [가-힣]+ would miss '다섯 / 쪽의' even on a broken page.
      const walk=document.createTreeWalker(caption,NodeFilter.SHOW_TEXT),letters=[];
      for(let t=walk.nextNode();t;t=walk.nextNode())for(let i=0;i<t.length;i++)letters.push([t,i]);
      const body=caption.textContent, lines=[];
      const units=[...body.matchAll(/(?:^|[\s“‘])((?:한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|열두|몇|첫|마지막|\d+) (?:장|권|쪽|번|시간|칸|줄|개|점|명|걸음|회|대|마리)[가-힣]*)/gu)].map(m=>m[1]);
      if(id==='01-yellow-room'){
        for(const sample of ['네 장의','다섯 쪽의','두 쪽이'])check(units.includes(sample),'missing '+sample);
        if(caption.scrollHeight>caption.clientHeight+1)failures.push([id,phase,'clipped ending']);
      }
      for(const sample of ['그 밤','현관 창 밑까지','12 분간'])if(body.includes(sample))units.push(sample);
      const overflow=caption.scrollHeight-caption.clientHeight;
      if(overflow>1){
        caption.scrollTop=overflow;
        if(caption.scrollTop<overflow-1||caption.clientHeight<43.9)failures.push([id,phase,'caption inaccessible']);
        caption.scrollTop=0;
      }
      const cursor=new Map();
      for(const phrase of units){
        const a=body.indexOf(phrase,cursor.get(phrase)||0),b=a+phrase.length-1;
        if(a<0)throw Error('missing unit');
        cursor.set(phrase,b+1);
        const r=new Range();r.setStart(...letters[a]);r.setEnd(letters[b][0],letters[b][1]+1);
        const rects=[...r.getClientRects()].filter(z=>z.width>0.5);
        if(!rects.length||rects.some(z=>Math.abs(rects[0].top-z.top)>2))failures.push([id,phase,'split counter',phrase]);
        lines.push([phrase,Math.round(rects[0]?.top)]);
      }
      checkBox(actions,'bar');
      if(book.x-book.width*.012<left-1||book.right+book.width*.012>innerWidth-right+1)failures.push([id,phase,'frame']);
      for(const e of actions.querySelectorAll('button:not([hidden]),.warn:not([hidden])'))checkBox(e,e.dataset.choice||'warning');
      if(overlap(book,box(actions))||overlap(box(caption),box(actions))||overlap(dots,box(actions))||overlap(book,box(caption)))failures.push([id,phase,'overlap']);
      if(Math.abs(book.width/book.height-16/9)>.02)failures.push([id,phase,'distorted']);
      if(!q('.fold').hidden||q('.skip').textContent!=='‹ 이전 장'||box(q('.back')).width)failures.push([id,phase,'navigation']);
      if(Math.abs(innerHeight-dots.bottom-Math.max(8,bottom))>1)failures.push([id,phase,'unapplied safe area']);
      for(const e of [q('.skip'),q('.tolib')]){
        checkBox(e,e.className);
        const b=box(e);
        if(!e.contains(at(point(e)))||overlap(book,b)||overlap(box(caption),b)||overlap(box(actions),b))failures.push([id,phase,'header collision']);
      }
      if(overlap(box(q('.skip')),box(q('.tolib'))))failures.push([id,phase,'header buttons']);
      if(getComputedStyle(caption).animationName!=='none')failures.push([id,phase,'caption movement']);
      return {id,phase,scale,units:lines.length,captionSize:+parseFloat(getComputedStyle(caption).fontSize).toFixed(2),scroll:caption.scrollHeight>caption.clientHeight+1,
        caption:[caption.clientWidth,caption.clientHeight,caption.scrollHeight],art:Math.round(book.width),
        bottom:Math.round(box(actions).bottom),gap:Math.round(innerHeight-bottom-box(actions).bottom)};
    }
    function cycle(id,insets,scale){
      const source=G.STORIES[id](G.StoryKit).at(-1).cap;
      const normalize=s=>s.replace(/\s+/g,'');
      const rows=[],capture=state=>{
        check(normalize(q('.pcap').textContent)===normalize(source),id+' caption text');
        rows.push(measure(id,state,insets,scale));
      };
      const saved=()=>!log.length&&G.Save.data.themes[id]?.memo==='내 기록'&&G.Save.data.last?.theme===id;
      const checkEnd=action=>{
        check(log.length===1&&log[0]===action,id+' '+action+' '+JSON.stringify(log));
        check(!!G.Save.data.themes[id]===(action!=='restart')&&G.Save.data.themes.other.at===3,id+' reset scope');
      };
      const tap=what=>{const b=choice(what);check(!b.hidden,id+' hidden '+what);b.click()};
      const swipe=dir=>{
        const leaf=q('.book'),p=point(leaf);
        for(const [type,dx] of [['pointerdown',-55],['pointermove',0],['pointerup',55]]){
          leaf.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:2,
            isPrimary:true,button:0,clientX:p.x+dx*dir,clientY:p.y}));
        }
      };
      open(id,'start',scale);
      check(q('.fold').contains(at(point(q('.fold')))),id+' fold');
      q('.fold').click();capture('start');tap('start');checkEnd('start');
      open(id,'resume',scale);
      q('.skip').click();capture('resume');
      const againRect=box(choice('restart')),pointAgain=point(choice('restart'));
      tap('restart');capture('warning');
      check(saved(),id+' warning reset');check(document.activeElement===choice('cancel'),id+' cancel focus');
      if(box(choice('erase')).bottom>againRect.y||!choice('cancel').contains(at(pointAgain)))failures.push([id,scale,'unsafe second tap']);
      tap('cancel');capture('cancel');check(saved(),id+' cancel reset');
      tap('restart');window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));
      check(choice('erase').hidden&&saved(),id+' escape');
      tap('restart');q('.skip').click();
      check(q('.gos').hidden&&!q('.fold').hidden&&saved(),id+' page reset');
      q('.fold').click();check(choice('erase').hidden,id+' stale confirmation');
      tap('restart');swipe(1);
      check(q('.gos').hidden&&!q('.fold').hidden&&saved(),id+' swipe back');
      swipe(-1);check(!q('.gos').hidden&&choice('erase').hidden&&saved(),id+' swipe forward');
      tap('resume');checkEnd('resume');
      open(id,'resume',scale);q('.skip').click();tap('restart');tap('erase');checkEnd('restart');
      open(id,'resume',scale);q('.skip').click();tap('restart');q('.tolib').click();checkEnd('library');
      open(id,'again',scale);q('.skip').click();capture('close');tap('close');checkEnd('close');
      return rows;
    }
    Object.assign(window,{q,choice,point,open191:open,cycle191:cycle,failures,log191:log});
  }
  await run('('+testHost.toString()+')();true');
  const dims=[
    [320,568,20,0,0],[390,844,47,34,0],[568,320,0,0,0],[844,390,0,21,44],
    [320,568,44,34,0],[568,320,0,21,32]
  ];
  const configure=async ([w,h,top,bottom,x])=>{
    const insets={top,bottom,left:x,right:x};
    await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,mobile:true,deviceScaleFactor:pics?2:1});
    await send('Emulation.setSafeAreaInsetsOverride',{insets});
    await sleep(75);return insets;
  };
  if(!pics){
    const full=process.argv.includes('--48'),probe=process.argv.includes('--probe');
    const cache=path.join(out,'actions48.json');
    const matrix=full&&process.argv.includes('--resume')&&fs.existsSync(cache)?JSON.parse(fs.readFileSync(cache,'utf8')):[];
    const requested=full?responsiveCases.filter(e=>e.pct===100).map(({width:w,height:h})=>{
      const tablet=Math.min(w,h)>=768,compact=Math.min(w,h)<=375;
      return [w,h,tablet?24:w>h?0:compact?20:w===390?47:59,tablet?20:compact?0:w>h?21:34,tablet||compact||h>w?0:44];
    }):dims;
    for(const dim of (process.argv.includes('--short')?[dims[4]]:probe?requested.slice(0,6):requested)){
      const insets=await configure(dim);
      for(const scale of (probe?[1.5]:full?[1,1.25,1.5]:[1,1.25])){
        if(matrix.some(r=>r.scale===scale&&r.dim.join()===dim.join()&&r.rows.length===95))continue;
        const rows=[],fail=[];
        for(let offset=0;offset<ids.length;offset+=5){
          const group=ids.slice(offset,offset+5);
          const part=await run('(()=>{failures.length=0;const rows='+JSON.stringify(group)+'.flatMap(id=>cycle191(id,'+JSON.stringify(insets)+','+scale+'));return {rows,fail:failures}})()');
          rows.push(...part.rows);fail.push(...part.fail);
        }
        if(process.argv.includes('--short'))console.log(rows.filter(r=>r.phase==='warning').map(r=>[r.id,r.caption,r.art]));
        matrix.push({dim,scale,rows,fail});
        if(full)fs.writeFileSync(path.join(out,'actions48.json'),JSON.stringify(matrix));
        console.log(dim.join('/'),scale,'states',rows.length,'scroll',rows.filter(r=>r.scroll).length,'issues',fail.length,JSON.stringify(fail.slice(0,4)));
      }
      await send('HeapProfiler.collectGarbage');
    }
    assert.equal(ids.filter(id=>first11.has(id.slice(0,2))).length,11);
    if(full&&!probe&&!process.argv.includes('--short'))assert.equal(matrix.length,responsiveCases.length);
    if(!process.argv.includes('--short'))fs.writeFileSync(path.join(out,full?'actions48.json':'actions.json'),JSON.stringify(matrix,null,2));
    if(!process.argv.includes('--diagnose'))assert.equal(matrix.flatMap(r=>r.fail).length,0,'layout errors');
  }else{
    await run('window.fast191=false;document.getElementById("fast191").remove();true');
    const shot=async name=>{
      await sleep(160);
      const image=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
      fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(image.data,'base64'));
      console.log(name);
    };
    const point=sel=>run('point(q('+JSON.stringify(sel)+'))');
    const emit=(type,p)=>send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]});
    const tap=async p=>{
      if(typeof p==='string')p=await point(p);
      await emit('touchStart',p);await emit('touchEnd');await sleep(115);
    };
    const swipe=async dir=>{
      const c=await point('.book');
      const a=dir*75;
      await emit('touchStart',{...c,x:c.x-a});
      await emit('touchMove',c);await sleep(25);
      await emit('touchMove',{...c,x:c.x+a});
      await emit('touchEnd');await sleep(1150);
    };
    const button=choice=>'[data-choice="'+choice+'"]';
    await configure(dims[1]);
    await run('open191("01-yellow-room","resume",1,true);true');await sleep(700);
    await tap('.fold');await sleep(1180);
    assert.equal(await run('document.querySelectorAll("#sb .turned").length'),1);
    await swipe(-1);
    assert.equal(await run('document.querySelectorAll("#sb .turned").length'),2);
    await tap('.skip');await sleep(1200);
    await shot('resume-390');
    await tap(button('restart'));await shot('warning-390');
    await configure(dims[3]);
    assert.ok(await run('!choice("cancel").hidden&&choice("cancel").contains(document.elementFromPoint(point(choice("cancel")).x,point(choice("cancel")).y))&&log191.length===0'));
    await configure(dims[1]);
    await swipe(1);
    assert.ok(await run('!q(".fold").hidden&&q(".gos").hidden&&log191.length===0'));
    await tap('.fold');await sleep(1200);
    assert.ok(await run('choice("erase").hidden&&!choice("restart").hidden'));
    await tap(button('restart'));await tap(button('cancel'));
    await shot('cancelled-390');
    await tap(button('resume'));await sleep(1450);
    assert.ok(await run('log191.join()==="resume"&&G.Save.data.themes["01-yellow-room"].at===4'));
    for(const index of [4,5,3,0,2]){
      const dim=dims[index];
      const z=index===0||index===2?150:125;
      await configure(dim);
      await run('open191("01-yellow-room","resume",'+z+'/100,true);true');await sleep(750);
      await tap('.skip');await sleep(1200);
      await shot('resume-'+dim[0]+'-'+z);
      const prev=await point(button('restart'));
      await tap(prev);await shot('warning-'+dim[0]+'-'+z);
      assert.ok(await run('q(".pcap").getBoundingClientRect().x>=0&&getComputedStyle(q(".pcap")).animationName==="none"'));
      await tap(prev);
      assert.ok(await run('log191.length===0&&choice("erase").hidden&&G.Save.data.themes["01-yellow-room"].at===4'));
      await tap(button('restart'));await tap(button('erase'));await sleep(1460);
      assert.ok(await run('log191.join()==="restart"&&!G.Save.data.themes["01-yellow-room"]&&G.Save.data.themes.other.at===3'));
    }
    await configure(dims[0]);
    await run('open191("01-yellow-room","start",1.25,true);true');await sleep(750);
    await tap('.skip');await sleep(1250);await shot('start-320-125');
    await tap(button('start'));await sleep(1460);
    assert.equal(await run('log191.join()'),'start');
    for(const index of [0,2]){
      await configure(dims[index]);
      await run('open191("01-yellow-room","start",1.5,true);true');await sleep(750);
      await tap('.fold');await sleep(1180);
      await run('(()=>{const c=q(".pcast");if(c)c.style.setProperty("font-size",parseFloat(getComputedStyle(c).fontSize)*1.5+"px","important")})()');
      const drag=await run('(()=>{const e=q(".pcap"),r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.bottom-16,d:r.height-32,overflow:e.scrollHeight-e.clientHeight}})()');
      assert.ok(drag.overflow>1);
      const pt=i=>({id:1,x:drag.x,y:drag.y-drag.d*i/6});
      await emit('touchStart',pt(0));
      for(let i=1;i<=6;i++){await emit('touchMove',pt(i));await sleep(25)}
      await emit('touchEnd');await sleep(250);
      assert.ok(await run('q(".pcap").scrollTop>0&&document.querySelectorAll("#sb .turned").length===1&&log191.length===0'));
      await shot('scroll-'+dims[index][0]+'-150');
      await tap('.tolib');await sleep(500);
    }
    console.log('PASS CDP touches, double tap, skip, fold, swipe, cancel, resume, restart, start');
  }
  assert.deepEqual(errors,[]);
}finally{
  if(ws?.readyState===1)ws.send(JSON.stringify({id:9999999,method:'Browser.close'}));
  await sleep(700);ws?.close();
  if(edge.exitCode===null)edge.kill();
}
