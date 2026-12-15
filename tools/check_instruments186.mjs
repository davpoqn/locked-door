// Run sequentially with node tools/check_instruments186.mjs [path/to/msedge.exe].
// Only mounts the puzzle modal. No user profile, game backend, or rendering loop.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186} from './edition.mjs';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'lab186-'));
const browser=spawn(process.argv[2]||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--disable-features=CalculateNativeWinOcclusion','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
  '--disable-background-networking','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-smooth-scrolling','--hide-scrollbars','--no-first-run','--mute-audio','--user-data-dir='+profile,'about:blank'
],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  const active=path.join(profile,'DevToolsActivePort');
  for(let i=0;!fs.existsSync(active)&&i<100;i++)await sleep(100);
  const port=parseInt(fs.readFileSync(active,'utf8'));
  const page=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(e=>e.type==='page');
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||'')+' '+(params.expression||'').slice(0,60))),120000);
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
  await send('Page.enable');await send('Page.bringToFront');await send('Runtime.enable');await size(390,844);
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  const html=read('index.html');
  const css=[...html.matchAll(/href="(css\/[\w.-]+\.css)/g)].map(([,file])=>read(file)).join('\n');
  const fonts=read('vendor/fonts-gowun.css').replace(/url\("fonts\/([^"]+)"\)/g,(_,file)=>'url(data:font/ttf;base64,'+fs.readFileSync('app/vendor/fonts/'+file).toString('base64')+')');
  await run('document.head.innerHTML=' + JSON.stringify('<meta name="viewport" content="width=device-width, initial-scale=1"><style>'+fonts+css+'</style>')+
    ';document.body.innerHTML='+JSON.stringify(html.slice(html.indexOf('<div id="modal"'),html.indexOf('<div id="modal"')+html.split('<div id="modal"')[1].indexOf('\n</div>')+23))+';true');
  await run(`
    window.G={};window.q186=s=>document.querySelector('#modal '+s);
    G.Play={cur:{st:{wrong:0}},solve(){},unlocked(){}};
    G.Save={persist(){}};G.Sound={play(){}};G.Direction={clear(){},cue(){},solve(){}};G.Inquiry={pinned:()=>''};
    G.UI={esc:x=>String(x),isOpen:()=>true,hide(){this.close?.();this.close=null},
      modal({title,cls,focus,html,after,actions,close}){
        this.hide();this.close=close;
        const modal=document.querySelector('#modal');
        modal.className='modal '+(focus?'observe ':'')+(cls||'');modal.hidden=false;
        q186('#modal-title').textContent=title;
        const body=q186('#modal-body');body.innerHTML=html;
        q186('#modal-actions').replaceChildren();
        for(const a of actions){const btn=document.createElement('button');btn.textContent=a.label;btn.onclick=a.onClick;
          btn.className=a.primary?'primary':'';q186('#modal-actions').append(btn)}
        after?.(body)
      }
    };true`);
  for (const f of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/studies186.js','js/instruments186.js','js/fieldwork.js','js/field185.js','js/retries-a.js','js/retries-b.js','js/retries-c.js','js/workbench.js','js/locks.js','js/studio.js','js/breakthrough.js','js/lesson.js','js/visual-evidence.js']){
    await run(read(f)+'\n;true');
  }
  await run('G.loadRooms=(_,cb)=>cb();true');
  for(const t of await run('G.CATALOG.filter(t=>!t.tutorial).map(t=>t.id)')){
    const p='themes/'+t+'/';await run(read(p+'index.js')+'\n;true');
    await run((await run('G.ROOM_INDEX['+JSON.stringify(t)+']')).map(n=>read(p+'room'+String(n).padStart(2,'0')+'.js')).join('\n;\n')+'\n;true');
  }
  await run(`
    window.cases186={};
    for(const {id} of G.CATALOG.filter(t=>!t.tutorial)){
      for(const [n,r] of Object.entries(G.ROOMS[id]))for(const prop of r.props||[])if(prop.lock){
        const key=id.slice(0,2)+'.'+n+'.'+prop.lock.id;
        if(G.Instruments186.info(key))cases186[key.slice(0,2)]={key,id,r,n:+n,prop};
      }
    }
    window.load186=(id,earned=false,restore=null)=>{
      G.UI.hide();const {key,id:t,r,n,prop}=cases186[id];
      const st=restore||{seen:{},flags:{},inv:[],wrong:0,locks:{}};
      if(earned&&!restore){
        st.inv=[...(r.startItems||[])];
        for(const o of r.props){
          if(o.id)st.seen[o.id]=true;
          for(const a of o.actions||[])if(typeof a.set==='string')st.flags[a.set]=true;
        }
      }
      const c=G.Play.cur={themeId:t,n,st,stage:r};
      G.Locks.open(prop);return [key,!!q186('.i186,.f-lab')];
    };true
  `);
  const ids=await run('Object.keys(cases186).sort()');
  assert.equal(ids.length,19);
  const dest=path.resolve(process.env.LAB186_OUTPUT||'outputs/reports/186-01');fs.mkdirSync(dest,{recursive:true});
  const focus187=!!process.env.FOCUS_187;
  if(!focus187)for(const [width,height] of [[320,568],[844,390],[390,844]]){
    await size(width,height);
    for(const id of ids){
      const [key,visible]=await run('load186("'+id+'")');assert.ok(visible,key);
      const result=await run(`(()=>{
        const prop=cases186['${id}'].prop,lock=prop.lock,c=G.Play.cur;
        const no=q186('.i186,.f-lab').textContent;
        const forbidden=['하–121','06:40','하–120','영문 자필','거울 속','Quean','Mr. Hora','커브가 비었다','노부인'];
        for(const word of forbidden)if(no.includes(word))throw Error('undiscovered '+word);
        G.Lesson(c,{lock:{id:lock.id,type:lock.type,get answer(){throw Error('solution read')}}},()=>{});
        if(!q186('#modal-title').textContent.includes(G.Instruments186.info('${key}')[0]))throw Error('lesson');
        load186('${id}',true);
        q186('.desk-compare')?.click();
        const state=G.Play.cur.st,hand=state.locks[lock.id],exp=q186('.i186,.f-lab');
        const before=exp.innerHTML;
        for(const btn of exp.querySelectorAll('.i186-controls button:not(.i186-stamp),.f-steps [data-next]')){
          btn.click();if(before!==exp.innerHTML)break;
        }
        if(JSON.stringify(hand.hand||[])!=='[]'&&hand.hand.some(Boolean))throw Error('preview wrote hand');
        const saved=JSON.parse(JSON.stringify(state));
        const preview=exp.innerHTML;
        load186('${id}',true,saved);
        q186('.desk-compare')?.click();
        const next=q186('.i186,.f-lab');
        if(next.innerHTML!==preview)throw Error('reopen '+next.textContent);
        if(/undefined|NaN|Infinity/.test(next.innerHTML))throw Error('bad render');
        return [next.scrollWidth-next.clientWidth,next.offsetHeight,next.offsetWidth,before!==preview];
      })()`);
      assert.ok(result[0]<=2&&result[1]>50&&result[2]>150,key+' overflow '+result);
      if(!result[3]&&!['01','11'].includes(id))throw Error(key+' stale');
    }
    console.log('PASS',width,height,'×',ids.length,'empty evidence, lesson, preview, restore');
  }
  await size(390,844);
  await send('Page.bringToFront');await send('Emulation.setFocusEmulationEnabled',{enabled:true});
  await sleep(250);
  const open=async id=>{
    await run('load186("'+id+'",true)');await sleep(95);
  };
  const gesture=async(x1,x2,cancel=false,y=55)=>{
    const [left,top,w,h]=await run('(()=>{const el=q186(".i186 svg");el.scrollIntoView({block:"center",behavior:"instant"});const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()');
    await sleep(80);
    await send('Page.captureScreenshot',{format:'jpeg',quality:30});
    assert.ok(top+h<=844 && top>=0,'touch target outside view '+[left,top,w,h]);
    const at=x=>[{x:left+w*x/320,y:top+h*y/112,id:1}];
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:at(x1)});
    await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:at(x2)});
    await send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});
    await sleep(48);
  };
  const capture=async file=>{
    await sleep(120);
    const pic=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(dest,file+'.png'),Buffer.from(pic.data,'base64'));
  };
  if(!focus187){
  for(const id of ids){
    await open(id);
    console.log('touch',id);
    if(id==='01')await run('for(const i of [3,0,5,1])document.querySelectorAll("#modal [data-node]")[i].click();true');
    if(id==='11')await run('for(const i of [0,1])q186("[data-drum=\\""+i+"\\"] [data-step=\\"1\\"]").click();true');
    await run('q186(".desk-compare")?.click();true');
    if(id==='10')await run('q186("[data-next]").click();true');
    else {
      const before=await run('q186(".i186").innerHTML');
      await gesture(65,224,true);
      assert.equal(await run('q186(".i186").innerHTML=== '+JSON.stringify(before)),true,id+' pointercancel');
      await gesture(68,id==='15'?215:184);
      assert.ok(await run('Object.values(G.Play.cur.st.locks)[0].model186?.length===5'),id+' pointerup');
    }
    await capture(id);
  }
  for(const id of ['14','15']){
    await open(id);
    if(id==='14')await gesture(80,240);else await gesture(80,34);
    await run('q186(".i186-stamp").click();true');await sleep(55);
    assert.ok(await run('!!q186(".wb-trial")||!!q186(".wb-miss")'),id+' wrong');
    await run('q186("[data-undo]").click();true');
    assert.ok(await run('!Object.values(G.Play.cur.st.locks)[0].hand[0]'),id+' undo');
    if(id==='14')await gesture(240,160);else await gesture(34,270);
    await run('q186(".i186-stamp").click();true');await sleep(65);
    assert.ok(await run('!!q186(".lock-msg.ok")'),id+' success');
  }
  console.log('PASS touch cancellation, release, wrong, undo, correct');
  const ink=await run(`(()=>{
    const checks=[
      ['02',[3,4],{3:'2장 첫째'}],['03',[70,4],{0:'간타'}],['04',[2],{2:'툇마루 처마'}],
      ['05',[0],{0:'1',1:'9',2:'5',3:'5'}],['06',[20,1,1],{0:'안 잠김',1:'걸림'}],
      ['07',[272,301],{0:'2',1:'7',2:'2',3:'3',4:'0',5:'1'}],['08',[9],{3:'한 치 비낌'}],
      ['09',[2],{2:'에이다',5:'시벨라'},[null,null,'시벨라',null,null,'에이다']],
      ['11',[111,3,0,0],{0:'하'}],['12',[3],{0:'가운데 오른쪽'}],['13',[4,2],{4:'D'}],
      ['16',[80,1],{1:'있다'}],['17',[2,210],{0:'50전 은화'}],
      ['18',[1,1,75],{0:'큰 이 둘·작은 이 둘',1:'가요코'}],
      ['19',[1],{1:'파란 끈',2:'흰 끈'},[null,'흰 끈','파란 끈',null,null]]
    ];
    for(const [id,pos,expected,before] of checks){
      load186(id,true);
      const L=cases186[id].prop.lock,st=G.Play.cur.st,s=st.locks[L.id];
      s.hand=before||L.labels.map(()=>null);s.model186=pos;
      const hand=s.hand.slice();
      load186(id,true,st);
      q186('.desk-compare')?.click();
      const btn=q186('.i186-stamp');
      if(btn.disabled)throw Error(id+' cannot transcribe');
      btn.click();
      for(const [j,value] of Object.entries(expected))if(value!==s.hand[j])throw Error(id+' lost '+j+' got '+s.hand.join(','));
      q186('[data-undo]').click();
      if(JSON.stringify(hand)!==JSON.stringify(s.hand))throw Error(id+' undo');
    }
    return checks.length;
  })()`);
  console.log('PASS',ink,'additional model transcriptions with atomic undo');
  await size(844,390);await open('14');await capture('14-wide');
  }
  await size(390,844);
  const tests=async limit=>{
    const field=await run(fs.readFileSync('tools/check_fieldwork.js','utf8'));
    console.log('PASS field',limit,field);
    const retry=await run(fs.readFileSync('tools/check_retry182.js','utf8'));
    console.log('PASS',limit,field,JSON.stringify(retry).slice(0,420));
    assert.equal(retry.errors.length,0);
  };
  const studies=async limit=>{
    const {checkStudies}=await import('./check_studies186.mjs');
    await checkStudies({run,gesture,size,sleep,capture,limit});
  };
  if(!focus187)await studies(19);
  const {checkRecon187}=await import('./check_reconstruction187.mjs');
  const {trimRecon187}=await import('./edition.mjs');
  const recon=read('js/reconstruction187.js').replaceAll('\r','');
  await run(recon+'\n;true');
  await checkRecon187({run,sleep,send,size,capture,limit:19});
  await tests(19);
  await run(trimRecon187(recon)+'\n;true');
  await run(trimStudies186(read('js/studies186.js').replaceAll('\r',''))+'\n;true');
  await run(trimInstruments186(read('js/instruments186.js').replaceAll('\r',''))+'\n;true');
  await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
  if(!focus187)await studies(11);
  await checkRecon187({run,sleep,send,size,capture,limit:11});
  await tests(11);assert.deepEqual(errors.slice(0,3),[]);
}finally{
  if(ws?.readyState===1)ws.send(JSON.stringify({id:9999999,method:'Browser.close'}));
  await sleep(600);
  ws?.close();
  if(browser.exitCode===null)browser.kill();
  await sleep(900);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('lab186-'))
    await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:12,retryDelay:250});
}
