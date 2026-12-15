// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Use the actual library screen. Call afterDoor() at the intro boundary.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {first11,trimExperience186} from './edition.mjs';
const out=path.resolve(process.env.XP186_OUTPUT||'outputs/reports/186-04d');
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'xp186-'));
const browser=spawn(process.argv[2]||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),method==='Page.navigate'?90000:30000);
    queue.set(++count,[result=>{clearTimeout(limit);res(result)},err=>{clearTimeout(limit);rej(err)}]);
    ws.send(JSON.stringify({id:count,method,params}));
  });
  const run=async expression=>{
    const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  const read=f=>fs.readFileSync('app/'+f,'utf8');
  const size=(width,height,deviceScaleFactor=1)=>send('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor});
  await send('Runtime.enable');await size(390,844);
  const shot=async name=>{
    if(!out)return;
    await run('tickLibrary();true');await sleep(180);
    const png=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };
  const check=async(expr)=>{assert.ok(await run('!!('+expr+')'),expr)};
  const tap=async(x,y)=>{
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await sleep(70);
  };
  await send('Page.enable');await send('Page.bringToFront');
  await send('Emulation.setFocusEmulationEnabled',{enabled:true});
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  // Manually tick movement. Keep actual rendering for the captured frames.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>{if(f.name!=="frame")return rawRAF(f);if(String(f).includes("renderer.render(scene, camera)"))window.libTick=f;return 0};window.tickLibrary=()=>window.libTick?.()'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve('app/index.html')).href});
  for(let i=0;i<120&&!await run('!!(window.G?.Play && G.Save.data && G.Hero3D.ready)');i++)await sleep(120);
  const hit=async selector=>{
    const [x,y]=await run('(()=>{const el=q('+JSON.stringify(selector)+'),b=el.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;if(!el.contains(document.elementFromPoint(x,y)))throw Error("obstructed "+el.outerHTML.slice(0,120));return [x,y]})()');
    await send('Page.captureScreenshot',{format:'jpeg',quality:24});
    await tap(x,y);await sleep(120);
  };
  await run(`
    window.q=s=>document.querySelector(s);window.$xp=()=>G.Save.data.experience186;
    window.profileKey='lockeddoor.save.v1';window.firstIds=()=>G.Themes.all().slice(0,3).map(t=>t.id);
    G.Intro3D.stop();G.UI.hide();G.Screens.afterDoor();true`);
  await sleep(420);
  await check('G.Experience.asking()&&$xp().pending&&!!window.libTick');
  await run('G.Screens.afterDoor();G.UI.dismiss();G.Screens.pickBooks();true');
  await check('document.querySelectorAll("#experience186").length===1&&q("#study-guide").hidden&&q("#study-move").hidden&&!G.Save.data.postLesson');
  const title='본인의 수준을 선택해주세요',notice='한 번 선택하시면 되돌릴 수 없습니다';
  await send('Accessibility.enable');
  await run('document.fonts.ready.then(()=>true)');
  for(const [w,h,dpr] of [[320,568,2],[844,390,1],[390,844,3]]){
    await size(w,h,dpr);await sleep(240);
    await shot('survey-'+w);
    await check(`(()=>{const d=q('#experience186'),btns=[...d.querySelectorAll('button')];
      const panel=d.querySelector('section'),r=panel.getBoundingClientRect();
      const copy=[q('#xp186-title'),q('#xp186-notice')];
      if(copy[0].innerText!=='${title}'||copy[1].innerText!=='${notice}'||d.textContent!=='${title}${notice}초보중수고수마니아'||btns.map(b=>b.innerText).join('/')!=='초보/중수/고수/마니아')throw Error('unexpected copy');
      for(const line of copy){
        const range=document.createRange();range.selectNodeContents(line);
        const text=range.getBoundingClientRect();
        if(range.getClientRects().length!==1||text.left<r.left||text.right>r.right||text.top<r.top||text.bottom>btns[0].getBoundingClientRect().top)throw Error('wrapped or cropped '+line.innerText);
      }
      if(r.top<8||Math.abs(r.left+r.width/2-innerWidth/2)>1||r.bottom>innerHeight*.49||r.bottom<innerHeight*.44)throw Error('off center or blocking detective');
      if(btns.length!==4||document.activeElement!==panel||d.scrollHeight>d.clientHeight+2||d.scrollWidth>d.clientWidth+2)return false;
      return btns.every(b=>{const p=b.getBoundingClientRect();return p.top>=0&&p.bottom<=innerHeight&&p.width>=88&&p.height>=52&&b.scrollWidth<=b.clientWidth+1&&b.contains(document.elementFromPoint(p.x+p.width/2,p.y+p.height/2))})})()`);
    const ax=(await send('Accessibility.getFullAXTree')).nodes.find(n=>n.role?.value==='dialog'&&!n.ignored);
    assert.equal(ax?.name?.value,title);assert.equal(ax?.description?.value,notice);
    await run('q("#xp186-notice").click();G.UI.dismiss();true');
    await check('G.Experience.asking()&&!G.Save.data.studyEntered&&document.activeElement===q("#experience186 section")');
    await tap(4,4);
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});
    await check('G.Experience.asking()&&q("#study-guide").hidden&&q("#study-move").hidden&&!G.Save.data.studyEntered');
    console.log('PASS two lines, four words, accessible dialog, outside, back',w,h,dpr,await run('Array.from(q("#experience186").querySelectorAll("button"),b=>[b.offsetWidth,b.offsetHeight])'));
  }
  const tab=async(modifiers=0)=>{
    for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key:'Tab',code:'Tab',windowsVirtualKeyCode:9,modifiers});
  };
  await tab(8);await check('document.activeElement.dataset.level==="4"');
  await tab();await check('document.activeElement.dataset.level==="1"&&$xp().pending');
  await hit('#experience186 button[data-level="1"]');
  await check('JSON.parse(localStorage.getItem(profileKey)).experience186.level===1&&!q("#experience186")');
  await check('!G.UI.isOpen()&&!q("#study-guide").hidden&&!q("#study-move").hidden&&q("#study-guide").dataset.at==="shelf"&&$xp().level===1&&!$xp().ids');
  await shot('shelf-guide');
  await hit('#study-shelf');
  await run('tickLibrary();true');
  await sleep(500);
  await check('G.Save.data.postLesson==="started"&&!q(".book-picker")&&!G.Themes.chosen().length');
  await run('G.UI.hide();G.Post.exit(false);tickLibrary();true');
  await check('!G.Experience.asking()');
  await run('G.Screens.pickBooks();true');
  await check('G.Save.data.postLesson==="started"&&!q(".book-picker")');
  // Completion of the practice is simulated at its real exit boundary.
  await run('G.UI.hide();G.Post.exit(true);q("#modal-actions .primary").click();true');
  await check('G.Save.data.postLesson==="done"&&!!q(".book-picker")');
  await run('for(let i=0;i<3;i++)q(".book-picker [data-pick=\\""+i+"\\"]").click();true');
  await shot('three-before-confirm');
  await check('!$xp().ids&&G.Themes.chosen().length===0');
  await run('q("#modal-actions .primary").click();q("#modal-actions .primary").click();true');
  await check('JSON.stringify($xp().ids)===JSON.stringify(firstIds())&&G.Themes.picksLeft()===0');
  await run('G.Save.load();G.Screens.afterDoor();true');
  await check('!G.Experience.asking()&&$xp().level===1&&q("#study-guide").hidden&&q("#study-move").hidden');
  console.log('PASS choice, guide, forced practice, interrupted practice, book grid, confirmation and reentry');
  // Issue successive real taps at two different levels. The second tap
  // lands after dismissal and must not overwrite the saved level.
  const pair=await run(`(()=>{
    localStorage.removeItem(profileKey);G.Save.load();window.calls186=0;
    G.Experience.ask(()=>calls186++);
    return [2,4].map(i=>{const b=q('#experience186 button[data-level="'+i+'"]').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})
  })()`);
  await send('Page.captureScreenshot',{format:'jpeg',quality:24});
  for(const pos of pair)await tap(...pos);
  await check('calls186===1&&!G.Experience.asking()&&$xp().level===2&&JSON.parse(localStorage.getItem(profileKey)).experience186.level===2');
  await run('G.Save.load();G.Screens.afterDoor();true');
  await check('!G.Experience.asking()&&$xp().level===2&&!q("#experience186")');
  console.log('PASS tab wrap, successive touches, immediate persistence and reentry before first book');
  await run(`
    window.historyChecks=limit=>{
      const expect=(v,label)=>{if(!v)throw Error(limit+' '+label)};
      const ids=G.Themes.all().map(t=>t.id),[a,b,c,d,e]=ids;
      const active=themeId=>G.Experience.level({themeId,n:1});
      const done=id=>{
        const state=G.Save.theme(id);
        for(const r of G.Themes.get(id).rooms)state.cleared[r.n]={stars:5};
        G.Experience.complete(id);G.Save.persist();
      };
      expect(ids.length===limit,'edition');
      for(const old of [{},{themes:{}},{studyHints:0},{studyEntered:true},{introSeen:true,last:{theme:a}},{postLesson:'done'},{books:[a]}]){
        localStorage.setItem(profileKey,JSON.stringify(old));G.Save.load();
        expect(!G.Experience.ask(()=>{})&&!active(a),'old profile');
      }
      localStorage.removeItem(profileKey);G.Save.load();G.Save.persist();G.Save.load();
      expect(G.Experience.ask(()=>{}),'interrupted before survey');
      G.Experience.detach();
      G.Save.data.purchases={restored:{at:1}};
      expect(!G.Experience.ask(()=>{}),'restored purchases');
      for(let tier=1;tier<=4;tier++){
        localStorage.removeItem(profileKey);G.Save.load();
        let events=0;expect(G.Experience.ask(()=>events++),'ask');
        const old=q('#experience186 button:nth-child('+tier+')');
        const other=q('#experience186 button:nth-child('+(tier%4+1)+')');
        old.click();other.click();old.click();G.Save.load();other.click();
        expect(events===1&&$xp().level===tier&&!G.Experience.ask(()=>{}),'single choice');
        expect(!G.Themes.choose([a,a,b])&&!$xp().ids,'rejected picks');
        expect(G.Themes.choose([b,a,c]),'first confirmed');
        expect(active(a)===tier&&active(b)===tier&&active(c)===tier&&!active(d),'only first books');
        const original=JSON.stringify($xp().ids);
        G.Save.data.chapterPass={[e]:true};
        expect(!active(e),'trial');
        const backup=JSON.stringify(G.Save.data);
        done(b);expect(G.Themes.picksLeft()===1&&G.Themes.choose([d]),'fourth');
        expect(JSON.stringify($xp().ids)===original&&!active(d)&&active(a)===tier&&active(c)===tier,'fourth default');
        done(d);expect(active(a)===tier&&active(c)===tier,'unrelated clear');
        G.Save.resetTheme(b);G.Save.load();
        done(a);expect(active(c)===tier,'replay while reading');
        done(c);G.Save.resetTheme(c);G.Save.load();
        expect($xp().retired&&!active(c)&&!active(b)&&!active(a),'retired');
        G.Save.replace(JSON.parse(backup));
        expect(active(a)===tier&&active(b)===tier&&!G.Experience.ask(()=>{}),'restored profile');
        G.Save.replace({themes:{}});expect(!active(a)&&!G.Experience.ask(()=>{}),'import legacy');
      }
      return limit
    };true`);
  console.log('PASS tiers and persisted cohorts',await run('historyChecks(19)'));
  await run(trimExperience186(read('js/experience186.js').replaceAll('\r',''))+'\n;true');
  await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
  console.log('PASS tiers and persisted cohorts',await run('historyChecks(11)'));
  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  ws?.close();
  browser.kill();

  await sleep(800);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('xp186-'))
    fs.rmSync(profile,{recursive:true,force:true,maxRetries:4,retryDelay:100});
}
