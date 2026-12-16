// Node 22+, one disposable Edge, no account. Run from the work/entry directory.
// Read local app sources with a read-only debugger for the reach/collision test.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const out=path.resolve(process.env.PHONE_DIR||'temp/first192');
if(out)fs.mkdirSync(out,{recursive:true});
fs.mkdirSync('temp',{recursive:true});const profile=fs.mkdtempSync(path.join(path.resolve('temp'),'walk187-'));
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
    if(msg.method==='Runtime.consoleAPICalled'&&['warning','error'].includes(msg.params.type)){
      const line=msg.params.args.map(x=>x.value||x.description||'').join(' ');
      if(/Object contact|Shader Error|VALIDATE_STATUS|WebGL: INVALID/.test(line))errors.push(line);
    }
    if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.exception?.description);
    if(!msg.id||!queue.has(msg.id))return;
    const [res,rej]=queue.get(msg.id);queue.delete(msg.id);
    if(msg.error)rej(Error(msg.error.message));else res(msg.result);
  };
  const send=(method,params={})=>new Promise((res,rej)=>{
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),/^(Runtime.evaluate|Page.navigate|HeapProfiler.collectGarbage)$/.test(method)?150000:65000);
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
    if(!out||process.argv.includes('--no-photos'))return;
    await run('d.renderer.render=paint;s.draw(performance.now());d.renderer.render=light;true');await sleep(180);
    const png=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.data,'base64'));
  };
  const check=async(expr)=>{assert.ok(await run('!!('+expr+')'),expr)};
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
  await run('G.Intro3D.stop();G.UI.hide();const cv=document.getElementById("space");cv.replaceWith(cv.cloneNode());true');
  const debug=`entries,room,W,D,FP,pickAt,contactPoint,examineFp,approachObject,aim:()=>aimE,isClose:e=>canReach(e,...(fpMode()?[FP.stand.x,FP.stand.z,FP_REACH]:[st.px,st.py,.9])),blocked,findPath,clearLine,inspectHere,walkTo,camT,PAN,project,stopApproach,lensCam,
    pending:()=>fpMode()?FP.target:target,
    reset(x,z){
      stopApproach();FP.stand.x=st.px=x;FP.stand.z=st.py=z;
      window.hitID=null;onExamine=p=>window.hitID=p._id;
    },
    force(e){e.visible=e.group.visible=true;e.behindDoor=false},
    colliders:()=>solids
  };`;
  const src=read('js/space.js').replace('entries, room, W, D };',debug);
  assert.ok(src.includes('window.hitID'));
  await run(src+'\nG.Space.init(document.getElementById("space"));true');
  await run(`(()=>{
    G.Sampler.canEnter=()=>true;G.Themes.locked=()=>false;G.Save.data.postLesson='done';G.Sound.ambience=()=>{};
    window.q=s=>document.querySelector(s);
    window.ck=s=>{if(!q(s))throw Error('no '+s);q(s).click()};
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
    window.xy=()=>s.mode==='fp'?s.stand.slice(0,2):[st.px,st.py];
    window.tick=(count=1)=>{for(let i=0;i<count;i++)s.update(1/30,false);s.draw(performance.now());};
  })()`);
  await run(`(()=>{
    window.frame=()=>{s.resize();s.update(1/30,false);d.FP.pickAt=-1e6;s.draw(performance.now());d.roomG.updateMatrixWorld(true)};
    window.label=()=>{
      const el=q('#obj-label');if(el.hidden||!el._entry?.interactive)return null;
      const b=el.getBoundingClientRect();return [Math.round(b.x+b.width/2),Math.round(b.y+b.height/2),el._entry.id];
    };
    window.hit=(which)=>{
      for(let v=innerHeight*.49;v<innerHeight*.96;v+=13)for(let u=innerWidth*.84;u>15;u-=18){
        if(document.elementFromPoint(u,v)!==s.canvas)continue;
        const h=d.pickAt(u,v);
        if(which==='floor'?Number.isFinite(h.x):h.e?.interactive&&(!which||h.e.id===which))return [Math.round(u),Math.round(v),h.e?.id];
      }
    };
    window.stick=()=>{const b=q('#field-stick').getBoundingClientRect();return [Math.round(b.left+b.width/2),Math.round(b.top+b.height/2)]};
    window.focusOn=(id,x,z)=>{
      const e=d.entries.find(e=>e.id===id);
      if(!e)throw Error(id);
      if(x!=null){if(d.blocked(x,z))throw Error('blocked '+[x,z]);d.reset(x,z)}
      const [u,v]=xy();
      d.FP.yaw=d.FP.yawT=Math.atan2(u-e.center.x,v-e.center.z);
      d.FP.pitch=d.FP.pitchT=Math.atan2(e.center.y-d.FP.stand.y,Math.hypot(u-e.center.x,v-e.center.z));
      frame();frame();
    };
    window.motion=(id,phase)=>{
      const e=d.entries.find(e=>e.id===id);
      G.Contact194.end(d.FP.gesture);
      const g=d.FP.gesture=G.Contact194.begin(e.p,e.group,d.contactPoint(e));g.entry=e;
      g.start-=g.duration*phase;
      return g.style;
    };
  })()`);
  const enter=async(key)=>{
    const args=await run('load('+JSON.stringify(key)+')');
    await run('window.args='+JSON.stringify(args)+';delete G.Save.data.themes[args[0]];start(...args);true');
    await sleep(200);await run('frame();frame();frame();true');
    await check("s.mode==='fp'&&!s.canSwitch&&q('#field-stick').offsetWidth>=90&&q('#btn-view').hidden");
    console.log(key,await run('({stand:s.stand,label:label(),item:hit(),floor:hit("floor")})'));
  };
  const dir=(type,...pts)=>send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
  async function prove(key){
    await enter(key);
    await run('d.reset(...xy());true');
    const floor=await run('hit("floor")');
    if(floor){const last=await run('xy()');await tap(...floor);await run('tick(18);true');assert.deepEqual(await run('xy()'),last);await check('!d.pending()&&!d.FP.gesture&&!window.hitID')}
    const [x,y]=await run('stick()'),start=await run('s.stand');
    const up=[x,y-36],loc=await run('[innerWidth*.64,innerHeight*.45]');
    await dir('touchStart',[x,y]);await dir('touchMove',up);
    await run('tick(8);true');await check('G.Input.fp().y<-.75');
    await dir('touchStart',up,loc);await dir('touchMove',up,[loc[0]+56,loc[1]-15]);
    await run('tick(4);true');await dir('touchEnd');await sleep(75);
    const end=await run('s.stand');
    console.log('two fingers',start,end);
    assert.ok(Math.abs(end[2]-start[2])>.075);assert.ok(Math.hypot(start[0]-end[0],start[1]-end[1])>.03);
    await check('!G.Input.fp().x&&!G.Input.fp().y&&!d.pending()&&!d.FP.gesture&&!hitID');
    await dir('touchStart',up);await dir('touchCancel');
    await check('!G.Input.fp().y');
    await enter(key);await run('d.reset(...xy());true');
    for(const target of ['object','label']){
      await run('frame();frame();window.hitID=null;true');
      const pt=await run(target==='label'?'label()':'hit()');
      if(!pt)throw Error('could not test '+target);
      await tap(...pt);
      await run('for(let i=0;d.pending()&&i<1700;i++)s.update(1/30,false);true');
      await sleep(750);const result=await run('window.hitID');
      console.log(key,target,pt,result);
      assert.equal(result,pt[2]);
    }
  }
  if(process.argv.includes('--stride')){
    const {checkStride}=await import('./check_stride193.mjs');
    await checkStride({run,enter,send,out,sleep});
  }else if(process.argv.includes('--entrances')){
    await size(568,320);
    for(const key of process.argv.filter(s=>/^\d+\.\d+$/.test(s))){
      await enter(key);await shot('entry-'+key);
    }
  }else if(process.argv.includes('--actions')){
    await enter('1.1');
    await run(`(async()=>{
      const link=document.createElement('link');
      link.rel='stylesheet';link.href='vendor/fonts-gowun.css';
      await new Promise((ok,fail)=>{link.onload=ok;link.onerror=fail;document.head.append(link)});
      await Promise.all([400,700].map(w=>document.fonts.load(w+' 16px "Gowun Batang"')));
      if(!document.fonts.check('700 16px "Gowun Batang"'))throw Error('font');
    })()`);
    for(const [w,h] of [[320,568],[568,320],[390,844],[844,390]]){
      await size(w,h);
      for(const scale of [1,1.25]){
        const issue=await run(`(()=>{
          frame();frame();const el=q('#obj-label'),pad=q('#field-stick');
          el.style.fontFamily='"Gowun Batang"';el.style.fontSize=14*${scale}+'px';
          const names=['현관 창 밑까지','그 밤','네 장의 사건 기록이 다섯 쪽의 삽화로 남는다.','두 쪽이 채워진다.','세 권을 한 번 12 분간',...d.entries.filter(e=>e.interactive).map(e=>e.p.name)];
          const check=()=>{
            const r=el.getBoundingClientRect(),b=pad.getBoundingClientRect();
            if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight||el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)return 'bounds';
            if(r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top)return 'stick';
            const it=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
            while(it.nextNode()){
              const node=it.currentNode,range=document.createRange();
              for(const m of node.textContent.matchAll(/[^ ]+/g)){
                range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length);
                if(new Set(Array.from(range.getClientRects(),x=>Math.round(x.top))).size>1)return node.textContent;
              }
            }
            for(const item of el.querySelectorAll('.ko-group'))if(item.getClientRects().length!==1)return item.textContent;
          };
          for(const name of names){
            el.hidden=false;el.style.left=(innerWidth/2)+'px';el.style.top=(innerHeight/2)+'px';
            el.textContent=name;G.Typeset.apply(el);
            const err=check();if(err)return [name,err];
          }
          return null;
        })()`);
        assert.equal(issue,null,JSON.stringify(issue));console.log('label geometry',w,h,scale);
      }
    }
    await size(390,844);
    await run('q("#obj-label").style.cssText="";frame();frame();true');
    const title=await run('label()');
    await tap(...title);
    await check('!!d.pending()');
    const [x,y]=await run('stick()');
    await dir('touchStart',[x,y-30]);await run('tick(3);true');await dir('touchEnd');await check('!d.pending()&&!d.FP.gesture&&!G.UI.blocking()');
    await enter('1.1');
    const door=await run('label()');await tap(...door);
    await run('for(let i=0;d.pending()&&i<1700;i++)s.update(1/30,false);tick();true');
    await sleep(840);
    console.log('actual tap',await run('({begun:c.beganSearch,seen:st.seen,blocking:G.UI.blocking()})'));
    await check('c.beganSearch');
    await run('G.UI.hide();G.Inspect.close();true');await enter('1.1');
    await run(`window.played=[];const draw=G.Contact194.draw;
      G.Contact194.draw=(...args)=>{const ok=draw(...args);if(args[0]?.cmd&&!args[0].failed)played.push(args[0].cmd);return ok};
      G.Inspect.show({model:'01-yellow-room:pavilion-door',kind:'wall',opts:{},title:'별채 현관문',html:'현관 창 밑까지'});true`);
    for(const kind of ['knock','rub','shake','lift','push','flick','dbl']){
      await run('G.Inspect.gesture("'+kind+'",190,230,1);true');await sleep(625);
    }
    const played=await run('Array.from(new Set(played))');
    console.log('close-up',played);assert.equal(played.length,7);
    await run('G.Inspect.close();true');
  }else if(process.argv.includes('--film')){
    // Capture the in-engine contact frames at fixed intervals on the software renderer.
    // Match the timeline to elapsed in-game time, not screenshot readback time.
    fs.mkdirSync(path.join(out,'frames'),{recursive:true});
    await run(`G.Save.data.how2={field192:true};
      const original=G.Contact194.draw;window.framesOK=0;
      G.Contact194.draw=(...args)=>{const ok=original(...args);if(args[0]?.failed)throw Error("contact failed");if(args[0])framesOK++;return ok};
      window.sampleMotion=(id,f)=>{
        d.renderer.render=paint;
        if(f<0)d.stopApproach();else motion(id,f);
        s.draw(performance.now());d.renderer.render=light;
        return framesOK;
      };true`);
    let count=0;
    async function take(id,name){
      const base=await run('framesOK');
      const capture=async f=>{
        await run('sampleMotion("'+id+'",'+f+')');
        await sleep(80);
        const png=await send('Page.captureScreenshot',{format:'png'});
        const data=Buffer.from(png.data,'base64');
        fs.writeFileSync(path.join(out,'frames',String(count++).padStart(4,'0')+'.png'),data);
        if(Math.abs(f-.58)<.025)fs.writeFileSync(path.join(out,name+'.png'),data);
      };
      await capture(-1);
      for(let j=0;j<7;j++){fs.copyFileSync(path.join(out,'frames',String(count-1).padStart(4,'0')+'.png'),path.join(out,'frames',String(count++).padStart(4,'0')+'.png'))}
      for(let i=1;i<=15;i++)await capture(i/16);
      await capture(-1);
      assert.equal((await run('framesOK'))-base,15);
      console.log(name,count);
    }
    await enter('1.1');
    await run('focusOn("astra2",2.75,6.35);true');await take('astra2','bench-action');
    await run('focusOn("bush",9.83,12.1);true');await take('bush','leaves-action');
    await run('G.Avatar.save("f");G.Hero3D.load("f")');await enter('1.1');
    await run('focusOn("pdoor",7.78,12.53);true');await take('pdoor','handle-action');
    await run('focusOn("pmess",7.78,12.53);true');await take('pmess','trail-action');
    await enter('1.2');await run('focusOn("lavdoor",2.4,3.03);true');await take('lavdoor','glass-action');
    await enter('1.3');await run('focusOn("deskW",1.88,4.0);true');await take('deskW','drawer-action');
  }else if(!process.argv.includes('--photos')){
    await prove('1.1');await size(844,390);await prove('1.2');
  }else{
    await enter('1.1');
    await shot('garden');
    await run('focusOn("astra2",2.75,6.35);true');
    await shot('bench');
    const poseShot=async(id,phase,name)=>{
      console.log(id,phase,await run('motion("'+id+'",'+phase+')'));await shot(name);
      await run('d.stopApproach();true');
    };
    for(const p of [.25,.45,.68])await poseShot('astra2',p,'seat-'+Math.round(p*100));
    await run('focusOn("bush",9.83,12.1);true');
    await poseShot('bush',.63,'leaf');
    await enter('1.2');await shot('indoors');
    console.log(await run('d.entries.map(e=>[e.id,e.p.name,e.p.at,G.Contact194.kind(e.p)])'));
    await size(844,390);await run('frame();frame();true');await shot('inside-wide');
    await enter('6.2');await shot('hall');
  }
  assert.deepEqual(errors,[]);

}finally{
  if(ws?.readyState===1){
    ws.send(JSON.stringify({id:987654,method:'Browser.close'}));
    for(let i=0;i<24&&browser.exitCode===null;i++)await sleep(120);
  }
  ws?.close();if(browser.exitCode===null)browser.kill();
  await sleep(1100);
  if(path.dirname(profile)===path.resolve('temp')&&path.basename(profile).startsWith('walk187-'))
    await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:10,retryDelay:250});
}
