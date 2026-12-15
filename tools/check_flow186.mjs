// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=process.argv[3]&&path.resolve(process.argv[3]);
if(out)fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'flow186-'));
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),30000);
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
  const shot=async name=>{
    if(!out)return;
    await run('s.draw(performance.now());true');await sleep(180);
    const png=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };
  const check=async(expr)=>{assert.ok(await run('!!('+expr+')'),expr)};
  const tap=async(x,y)=>{
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await sleep(70);
  };
  await send('Page.enable');
  // Manually tick movement. Keep actual rendering for the captured frames.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:
    'const rawRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>f.name==="frame"?0:rawRAF(f)'});
  await send('Page.navigate',{url:pathToFileURL(path.resolve('app/index.html')).href});
  for(let i=0;i<120&&!await run('!!(window.G?.Play && G.Save.data && G.Hero3D.ready)');i++)await sleep(120);
  await run('G.Intro3D.stop();G.UI.hide();const cv=document.getElementById("space");cv.replaceWith(cv.cloneNode());true');
  await run(read('js/space.js').replace('entries, room, W, D };','entries, room, W, D, blocked, inspectHere, walkTo, busy:()=>!!target };')+'\nG.Space.init(document.getElementById("space"));true');
  await run(`(async()=>{
    G.Intro3D.stop();G.UI.hide();G.Sampler.canEnter=()=>true;G.Themes.locked=()=>false;G.Save.data.postLesson='done';
    G.Sound.ambience=()=>{};
    window.id='01-yellow-room';
    await new Promise(r=>G.loadRooms(id,r));
    await new Promise(r=>G.loadPropTheme(id,r));
    window.room=n=>{
      G.UI.hide();const stage=G.Themes.roomData(id,n);
      G.Save.stageState(id,n,stage).introShown=true;G.Save.theme(id).chapter=100;
      G.Play.start(id,n);
    };
    window.q=s=>document.querySelector(s);
    window.ck=s=>{if(!q(s))throw Error('missing '+s+' in '+q('#modal').innerText.slice(0,140));q(s).click()};
    window.s=G.Space;
    window.pos=()=>JSON.stringify([s.mode,s.stand,s.zoom,G.Play.cur.st.px,G.Play.cur.st.py,s.debug.camera.matrixWorld.elements]);
    window.look=id=>{
      G.UI.hide();
      const e=s.debug.entries.find(e=>e.id===id);
      if(!s.canInspect(e.p))throw Error('blocked '+id);
      s.debug.inspectHere(e);
      if(!G.UI.isOpen())throw Error('no observation '+id);
    };
    room(1);
    await document.fonts.ready;
  })()`);
  await sleep(200);
  await run('G.UI.hide();s.resize();s.update(1/30,false);s.draw(performance.now());true');
  const pt=await run(`(()=>{
    const d=s.debug,r=s.canvas.getBoundingClientRect(),e=d.entries.find(e=>e.id==='steps');
    const p=d.roomG.localToWorld(e.center.clone()).project(d.camera);
    const cx=r.x+(1+p.x)*r.width/2,cy=r.y+(1-p.y)*r.height/2;
    for(let k=0;k<100;k+=5)for(let i=0;i<12;i++){
      const x=Math.round(cx+k*Math.cos(i*Math.PI/6)),y=Math.round(cy+k*Math.sin(i*Math.PI/6));
      if(x>0&&x<innerWidth&&y>0&&y<innerHeight&&document.elementFromPoint(x,y)===s.canvas&&s.pick(x,y)?.e===e)return [x,y];
    }
    return null;
  })()`);
  assert.ok(pt,'visible steps');await tap(...pt);
  await check('G.Play.cur.st.seen.steps&&G.Cards.list(id).length===1&&q(".hand-open")');
  console.log('single touch steps',pt);
  await run(`look('pdoor');window.before=pos();ck('.hand-open');true`);
  await check('q(".hand-sheet")&&document.querySelectorAll(".hand-sheet [data-print]").length===2&&!q("[data-resume]")');
  await shot('01-notes');
  await run(`ck('[data-tab=cards]');ck('.hand-sheet [data-sheet=cards] summary');true`);
  await check('document.querySelectorAll(".hand-sheet [data-sheet=cards] summary").length===1 && !q(".hand-sheet").textContent.includes("피 흘리며 뛴 자국")');
  await shot('02-found');
  await run(`ck('[data-tab=notes]');ck('[data-print=steps]');ck('.ev-actions button');ck('[data-return]');true`);
  await check('!q(".hand-sheet")&&q("#modal-title").textContent.includes("현관문")&&pos()===before&&G.Play.cur.st.pinned[0]==="steps"');
  await run(`G.UI.hide();G.Hands.notes();true`);
  await check('q(".ev-board")&&!q(".inq-focus")&&document.querySelectorAll(".ev-gallery .ev-print").length===2');
  await run(`look('pin');ck('.hand-open');ck('[data-tab=items]');ck('[data-try="0"]');true`);
  await check('q(".hand-sheet [role=status]").textContent&&!G.Play.cur.st.held');
  await run(`ck('[data-try="1"]');true`);
  await check('!q(".hand-sheet")&&G.Play.cur.st.held==="tpl_boot"&&G.Play.cur.st.flags.bootSource==="pin"');
  await run(`look('pout');true`);
  await check('q(".fw-print")');
  await run(`ck('#modal-actions button:first-child');window.paper=q('.fw-sole').getAttribute('transform');G.UI.dismiss();true`);
  await check('q(".hand-open")&&!q(".fw-print")&&G.Play.cur.st.held==="tpl_boot"&&!G.Play.cur.st.flags.bootPair');
  await run(`look('pout');true`);
  await check('q(".fw-sole").getAttribute("transform")===paper');
  await run(`ck('#modal-actions button:nth-child(2)');true`);
  const target=await run(`(()=>{const r=q('.fw-print svg').getBoundingClientRect();return [r.x+201*r.width/290,r.y+98*r.height/202]})()`);
  await tap(...target);
  await run(`ck('#modal-actions button:nth-child(2)');true`);
  await check('G.Play.cur.st.flags.bootPair');
  await sleep(1400);
  await run(`look("bush");ck("#modal-actions button");look("pdoor");true`);
  await check('G.Cards.list(id).length===4&&!q("#modal-body").innerText.includes("마른 도랑")&&!q(".fw-work")');
  await shot('03-before-proof');
  await run(`G.Bag.open();ck('[data-item="tpl_boot"]');look("hedge");look("pdoor");ck("#modal-actions button");true`);
  await check('q(".fw-route")&&G.Cards.list(id).length===5');
  await run(`ck('[data-node="덤불"]');ck('[data-node="자갈길"]');window.puzzle=q('.fw-route');window.draft=JSON.stringify(G.Play.cur.st.locks.route);before=pos();ck('.hand-open');true`);
  await check('!q("[data-resume]")&&JSON.parse(draft).hand?.filter(Boolean).length===2');
  await run(`ck('[data-print=pin]');ck('.ev-actions button');G.UI.dismiss();true`);
  await check('q(".fw-route")===puzzle&&draft===JSON.stringify(G.Play.cur.st.locks.route)&&pos()===before&&q("[data-desk-pins]").textContent.includes("자국")');
  await shot('04-return');
  await run(`ck('.desk-compare');true`);
  await check('q(".desk-compare").getAttribute("aria-expanded")==="true"&&q(".i186").offsetWidth>0&&q(".fw-route").hidden');
  await shot('04-stride');
  await run(`ck('.lesson-open');true`);
  await check('q(".lesson-sheet").innerText.includes("보폭")');
  await shot('04-stride-practice');
  await run(`ck('.lesson-back');ck('.hand-open');ck('.hand-sheet [data-pins]');true`);
  await check('q("#held-records").innerText.includes("자국")&&q("#held-records").querySelectorAll("article").length===2&&["steps","pin"].every(k=>G.Play.cur.st.pinned.includes(k))');
  await shot('04-pinned');
  await run(`ck('[data-return]');true`);
  await check('q(".i186").offsetWidth>0&&draft===JSON.stringify(G.Play.cur.st.locks.route)&&pos()===before');
  await run(`ck('.desk-compare');true`);
  await check('q(".fw-route")===puzzle&&!puzzle.hidden&&draft===JSON.stringify(G.Play.cur.st.locks.route)&&pos()===before');
  await run(`look("wall");ck(".hand-open");true`);
  await check('q("[data-resume]")&&!q(".hand-sheet").textContent.includes("정답")');
  await shot('05-resume');
  await run(`ck('[data-return]');window.gate=s.debug.entries.find(e=>e.id==='pdoor');gate.behindDoor=true;ck('.hand-open');true`);
  await check('!q("[data-resume]")');
  await run(`ck('[data-return]');gate.behindDoor=false;G.Play.cur.st.flags.route_open=true;ck('.hand-open');true`);
  await check('!q("[data-resume]")');
  await run(`ck('[data-return]');delete G.Play.cur.st.flags.route_open;ck('.hand-open');true`);
  await run('ck("[data-resume]");true');
  await check('q(".fw-route")&&draft===JSON.stringify(G.Play.cur.st.locks.route)');
  for(const entry of ['G.Bag.open()','G.Hands.notes()']){
    await run('G.UI.hide();'+entry+';true');
    await check('q("#modal-actions button:last-child").textContent.includes("이전 장치로")');
    await run('ck("#modal-actions button:last-child");true');
    await check('q(".fw-route")&&draft===JSON.stringify(G.Play.cur.st.locks.route)');
  }
  await size(844,390);
  await run(`ck('.hand-open');true`);await shot('06-landscape');
  await check('q(".hand-sheet").scrollWidth<=q(".hand-sheet").clientWidth+1');
  await run(`G.UI.hide();true`);
  await size(390,844);
  console.log('yellow start: observation, pin, rubbing, 4/5, draft, resume passed');
  const walk=await run(`(()=>{
    const d=s.debug,c=G.Play.cur,st=c.st;let frames=0,inside=0,missing=[];
    for(const e of d.entries.filter(x=>x.interactive&&x.visible&&!x.behindDoor))if(!s.canInspect(e.p))missing.push(e.id);
    for(const [x,z] of [[.75,12.5],[3.1,12.1],[.9,11.5],[6.85,12.1]]){
      d.walkTo({x,z});
      for(let i=0;i<600&&d.busy();i++){
        s.update(1/30,false);frames++;if(d.blocked(st.px,st.py))inside++;
      }
    }
    return {frames,inside,missing,xy:[st.px,st.py]};
  })()`);
  console.log('garden movement',walk);
  assert.ok(walk.frames>10&&walk.inside===0&&!walk.missing.length);
  await run(`room(5);true`);
  await sleep(200);
  const views=await run(`(()=>{
    const result=[];
    for(const mode of ['top','fp']){
      s.switchView(mode);s.update(1/30,false);
      const props=s.debug.entries.filter(e=>e.interactive&&e.visible&&!e.behindDoor);
      const blocked=props.filter(e=>!s.canInspect(e.p)).map(e=>e.id);
      const prop=props.find(e=>e.p.look&&!e.p.lock&&e.p._clue!==false);
      look(prop.id);
      const coord=pos();ck('.hand-open');if(q('[data-resume]'))throw Error('old room');
      ck('[data-return]');if(pos()!==coord)throw Error('camera drift');
      G.UI.hide();result.push({mode:s.mode,total:props.length,blocked});
    }
    return result;
  })()`);
  console.log('room 5 views',views);assert.deepEqual(views.map(v=>v.mode),['top','fp']);assert.ok(views.every(v=>!v.blocked.length));

  // Exercise both inventories of rooms without rebuilding 3D scenes. Seed a
  // single observed journal row, a stale row and a card from another room.
  await run(`(async()=>{
    G.UI.hide();s.stop();s.evidencePhoto=()=>'';G.Save.persist=()=>{};
    const ids=G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id);
    for(const t of ids)await new Promise(done=>G.loadRooms(t,done));
    window.sweep=t=>{
      const save=G.Save.theme(t),c=G.Play.cur;
      let rooms=0,count=0,wide=[];
      for(const n of G.ROOM_INDEX[t]){
        const stage=G.ROOMS[t][n];rooms++;
        const st={seen:{found:true},flags:{},inv:[],locks:{},pinned:['lost'],phase:stage.phase0||stage.phases?.[0]?.id};
        Object.assign(c,{themeId:t,n,stage,st,metric:true});
        save.states={[n]:st};
        save.journal=[{k:n+':found:',name:'살펴본 물건',n,text:'기록 하나'},{k:n+':lost:',name:'stale',text:'stale',n}];
        st.seen['common:item#5']=true;
        save.journal.push({k:n+':common:item#5:night',name:'둘째 물건',n,text:'기록 둘'});
        save.cards=[{n:999,id:'other',title:'other',text:'other'},{n,id:'sample',title:'찾은 카드',text:'확인한 문장'}];
        for(const [i,p] of stage.props.entries())p._id=p.id||p.model+'#'+i;
        for(const p of stage.props.filter(p=>p.lock)){
          const ident=t+'.'+n+'.'+p.lock.id;
          try{
            G.Locks.open({id:p._id,_id:p._id,name:p.name||p.id,model:p.model,lock:p.lock});
            const a=q('#modal-body .fw-work'),b=q('.hand-open'),h=q('.modal-head');
            if(!b)throw Error('button missing');
            if(q('[data-desk-pins]').textContent.includes('stale'))throw Error('stale pin');
            if(h.scrollWidth>h.clientWidth+1)wide.push(ident);
            const state=JSON.stringify(st);
            b.click();
            const r=q('.hand-sheet');
            if(!r||r.querySelectorAll('[data-print]').length!==2||r.querySelectorAll('summary').length!==1||r.innerText.includes('stale')||r.textContent.includes('other')||r.querySelector('[data-resume]'))throw Error('leaked or lost records');
            ck('[data-return]');
            if(a!==q('#modal-body .fw-work')||state!==JSON.stringify(st)||q('.hand-sheet'))throw Error('state changed');
            G.UI.hide();if(q('.hand-open'))throw Error('obsolete button');
            count++;
          }catch(e){throw Error(ident+' '+e.stack)}
        }
      }
      return {rooms,count,wide};
    };
  })()`);
  const sweep=async(k)=>{
    const themes=await run('G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id)');assert.equal(themes.length,k);
    let rooms=0,count=0;const wide=[];
    for(const t of themes){
      const result=await run('sweep('+JSON.stringify(t)+')');rooms+=result.rooms;count+=result.count;wide.push(...result.wide);
    }
    console.log('locks',k,rooms,count,'header overflow',wide);assert.equal(wide.length,0);
    if(k===19)assert.equal(count,288);
  };
  await size(320,640);await sweep(19);
  await run(trimStudies186(read('js/studies186.js').replaceAll('\r',''))+'\n;true');
  await run(trimInstruments186(read('js/instruments186.js').replaceAll('\r',''))+'\n;true');
  await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
  await size(844,390);await sweep(11);

  assert.deepEqual(errors.slice(0,3),[]);
}finally{
  ws?.close();
  browser.kill();

  await sleep(800);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('flow186-'))
    fs.rmSync(profile,{recursive:true,force:true,maxRetries:12,retryDelay:200});
}
