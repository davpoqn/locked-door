// Run sequentially with node tools/check_desk186.mjs [--before] [--quick].
// Only mounts the puzzle modal. No user profile, game backend, or rendering loop.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {first11,trimInstruments186,trimStudies186,trimRecon187,trimExperience186} from './edition.mjs';
const before=process.argv.includes('--before'),quick=process.argv.includes('--quick');
const levels=process.argv.includes('--levels');
const audit=process.argv.includes('--audit187'),baseline=process.argv.includes('--baseline187');
const enlarged=process.argv.includes('--large');
const drafted=process.argv.includes('--draft189');
const out=levels?path.join(process.env.XP186_OUTPUT||'outputs/reports/186-04b','desk'):path.join(process.env.DESK186_OUTPUT||(audit?'outputs/reports/187-04':'outputs/reports/186-04'),before||baseline?'before':'after');
fs.mkdirSync(out,{recursive:true});
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'desk186-'));
const browser=spawn(process.env.EDGE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--disable-gpu','--enable-unsafe-swiftshader','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1',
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
    const limit=setTimeout(()=>rej(Error('timeout '+method+' '+(params.type||''))),audit?210000:30000);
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
    G.Play.engine={unfocus(){},focus(){}};G.Input={clear(){}};G.Post={isCase:()=>false};G.Shop={showAd(){throw Error('unexpected ad')}};
    document.body.insertAdjacentHTML('beforeend','<div id="toast" hidden></div>');true`);
  await run(read('js/screens.js').split('G.Themes =')[0]+'\n;true');
  for (const f of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/studies186.js','js/instruments186.js','js/reconstruction187.js','js/fieldwork.js','js/field185.js','js/retries-a.js','js/retries-b.js','js/retries-c.js','js/workbench.js','js/locks.js','js/studio.js','js/breakthrough.js','js/lesson.js','js/visual-evidence.js','js/hands.js','js/typeset.js']){
    await run(read(f)+'\n;true');
  }
  if(html.includes('js/experience186.js'))await run(read('js/experience186.js')+'\n;true');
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
        cases186[key]={key,id,r,n:+n,prop};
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
      const c=G.Play.cur={themeId:t,n,st,stage:r,metric:true};
      if(window.testTier){
        const all=G.CATALOG.filter(t=>!t.tutorial),ids=[t,...all.map(x=>x.id).filter(x=>x!==t).slice(0,2)];
        G.Themes={all:()=>all,chosen:()=>ids};
        G.Save.data={experience186:{level:testTier}};
        G.Experience.seal(all.map(x=>x.id).sort().join('|'),ids);
        if(G.Experience.level(c)!==testTier)throw Error('tier '+key);
      }
      G.Locks.open(prop);return [key,!!q186('.i186,.r187,.f-lab')];
    };true
  `);
  const ids=await run("Object.keys(cases186).sort()");
  assert.equal(ids.length,288);
  const photos=['02.4.glue','05.0.wire','01.1.route','10.6.tsurube','12.8.letter','14.6.shadow','15.7.train','11.4.drawer','04.0.note','07.10.kami','13.2.knights','08.3.knot3','12.8.bar','17.0.who','03.5.lamp121'];
  if(audit)photos.splice(0,photos.length,'01.1.route','09.0.plan','19.5.genko','11.4.drawer','04.13.last','03.1.report','05.16.final','07.4.item','15.1.down','02.2.night','03.8.argument','01.3.gap');
  const capture=async name=>{
    await sleep(230);
    const {data}=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(data,'base64'));
  };
  await run(`
    window.measure186=(key,demo)=>{
      load186(key,true);
      const q=q186,m=document.querySelector('#modal'),body=q('#modal-body');
      const list=s=>Array.from(m.querySelectorAll(s)), area=n=>n.getBoundingClientRect();
      if(${enlarged})large187();
      const visible=n=>area(n).height>0&&area(n).width>0&&getComputedStyle(n).visibility!=='hidden';
      const hit=n=>{
        const r=area(n),x=r.left+r.width*.5,y=r.top+r.height*.5;
        return n.contains(document.elementFromPoint(x,y));
      };
      const controls=list('.fw-field :is(button,input,[role=button],[tabindex="0"]),.i186 :is(button,input),.r187 :is(button,input),.f-lab :is(button,input),.dial,.lock-slot input').filter(visible);
      const clue=[...list('.wb-summary,.wb-content>p,.dial-paper>p,#modal-body>p')].find(visible);
      const p=clue?.getClientRects()[0];
      const line=clue&&parseFloat(getComputedStyle(clue).lineHeight);
      const record={key,tool:q('.fw-work')?.dataset.tool||'classic',controls:controls.length,shown:controls.filter(hit).length,
        prompt:!!(p&&clue.contains(document.elementFromPoint(p.left+6,p.top+Math.min(p.height/2,line*.5)))),
        cropped:!!(clue&&clue.clientHeight<clue.scrollHeight-2),device:!!q('.i186,.r187,.f-lab')};
      if(${audit}){
        const head=area(q('.modal-head'));
        if(head.top<-.5||head.bottom>innerHeight)record.headEdge=[head.top,head.bottom];
        const edge=n=>{
          let clip=innerHeight;
          for(let el=n.parentElement;el;el=el.parentElement)
            if(getComputedStyle(el).overflowY!=='visible')clip=Math.min(clip,area(el).bottom);
          return Math.ceil(area(n).bottom-clip);
        };
        record.spill=Math.max(...controls.map(edge),0);
        record.full=controls.filter(n=>edge(n)<=1&&hit(n)).length;
        if(record.spill||${JSON.stringify(photos)}.includes(key)){
          record.sizes=list('.modal-head,.modal-body,.modal-actions,.dial-paper,.lock-row,.lock-divider,.dial,.wb-tray,.wb-file,.wb-content,.wb-fold,.fw-top,.fw-field,.fw-field>*,.fw-foot,.i186,.fw-tip')
            .filter(visible).map(n=>[n.className||n.nodeName,...['x','y','width','height'].map(b=>Math.round(area(n)[b]))]);
        }
      }
      const over=n=>n.clientWidth>4&&n.scrollWidth>n.clientWidth+2&&visible(n);
      const problem=n=>n.className+' '+(n.textContent||n.getAttribute('aria-label')).slice(0,16);
      if(${audit&&!baseline}){
        const extra=list('.desk-compare,.dial-index button,.fw-pages button,.dial-question').filter(visible);
        record.auxCount=extra.length;
        record.auxShown=extra.filter(hit).length;
        const shortReels=new Set();
        const checkWidths=()=>{
          for(const b of list('.dial:not([hidden]) .dial-neutral b,.dial:not([hidden]) .dial-reel b'))
            if(b.clientWidth>0&&b.scrollWidth>b.clientWidth+2)shortReels.add(b.textContent);
        };
        checkWidths();
        const accessible=n=>{
          if(!hit(n))n.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
          if(!hit(n))throw Error(key+' unreachable '+n.outerHTML.slice(0,120));
        };
        const checkPanel=(btn,targets)=>{
          const all=list(targets).filter(visible);
          const item={label:btn.innerText,shown:all.filter(hit).length,controls:all.length};
          if(!all.length)throw Error(key+' missing '+btn.innerText);
          for(const target of all)accessible(target);
          (record.panels??=[]).push(item);
        };
        const initial=JSON.stringify(G.Play.cur.st);
        for(const btn of extra){
          if(!hit(btn))(record.navBelow??=[]).push(btn.innerText);
          accessible(btn);
          if(btn.matches('.desk-compare')){
            btn.click();checkPanel(btn,'.i186-controls button');
            if(visible(q('.fw-field'))||visible(q('.fw-tip')))throw Error('mixed controls '+key);
            q('.lesson-open').click();q('.lesson-back').click();
            if(!visible(q('.i186')))throw Error('secondary not restored '+key);
            btn.click();
            if(!visible(q('.fw-field')))throw Error('primary lost '+key);
          }else if(btn.matches('.dial-index button')){
            btn.click();checkPanel(btn,'.dial');
            checkWidths();
            if(!visible(q('.dial[data-i="'+btn.dataset.dialIndex+'"]')))throw Error('wrong wheel '+key);
          }else if(btn.matches('.fw-pages button')){
            btn.click();checkPanel(btn,'.fw-fold:not([hidden]) button');
          }else{
            btn.click();
            if(!visible(q('.dial-paper>p')))throw Error('missing prompt '+key);
            btn.click();
          }
        }
        if(JSON.stringify(G.Play.cur.st)!==initial)throw Error('navigating changes state '+key);
        if(extra.length){load186(key,true);if(${enlarged})large187()}
        if(shortReels.size)record.shortReel=[...shortReels];
      }
      const wide=list('.modal-head,#modal-title,.wb-file,.wb-tray,.fw-field,.i186,.r187,#modal-body,.modal-actions,button,summary,.fw-tip,.wb-content p,.dial-paper,.dial-entry,.dial-lab').filter(over).map(problem);
      if(wide.length)record.wide=wide;
      if(demo){
        const open=q('.lesson-open');
        if(!open||!hit(open)||!open.getAttribute('aria-label')||area(open).height<40)throw Error('demo button '+key+' '+JSON.stringify([area(m),area(q('.modal-head')),area(open),area(body),m.scrollTop,document.elementFromPoint(area(open).x+25,area(open).y+20)?.outerHTML?.slice(0,100)]));
        const switcher=q('.desk-switch');
        if(switcher){
          const lab=q('.i186'),field=q('.fw-field');
          if(!visible(lab)||visible(field)||!hit(switcher))throw Error('two models '+key);
          const st=JSON.stringify(G.Play.cur.st);
          switcher.click();
          if(visible(lab)||!visible(field)||over(field))throw Error('two entries '+key);
          open.click();q('.lesson-back').click();
          if(visible(lab)||!visible(field))throw Error('lost record mode '+key);
          switcher.click();
          if(st!==JSON.stringify(G.Play.cur.st)||!visible(lab)||visible(field))throw Error('switch changed state '+key);
          record.paired=true;
        }
        const test=list('.i186-controls button:not(.i186-stamp),.r187 input,.fw-field input[type=range],.dial,.lock-slot input,.fw-field button').find(n=>visible(n)&&!n.disabled);
        if(test?.matches('input[type=range]')){
           test.value=+test.min+Math.round((test.max-test.min)/3);
           test.dispatchEvent(new Event('input',{bubbles:true}));
        }else if(test?.matches('.lock-slot input')){test.value='가';test.dispatchEvent(new Event('input',{bubbles:true}))}
        else if(test?.matches('.dial'))test.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp',bubbles:true}));
        else if(test&&visible(test)&&!test.disabled)test.click();
        body.scrollTop=45;
        if(q('.wb-tray'))q('.wb-tray').scrollTop=45;
        const state=()=>JSON.stringify([G.Play.cur.st,body.scrollTop,q('.wb-tray')?.scrollTop,list('#modal-body input').map(n=>n.value)]);
        const hold=state(),original=q('.fw-field,.lock-slots');
        open.click();
        const dlg=q('.lesson-sheet');
        if(!dlg||!dlg.contains(document.activeElement)||!hit(q('.lesson-back'))||over(dlg)||over(q('.lesson-paper')))throw Error('demo sheet '+key);
        if(key.length%3===0)G.UI.dismiss();
        else if(key.length%3===1)q('.lesson-back').click();
        else document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
        if(q('.lesson-sheet')||document.activeElement!==open||state()!==hold||!original?.isConnected)throw Error('restore '+key);
        record.restored=true;
        load186(key,true);if(${enlarged})large187();
      }
      const more=list('.fw-field :is(button,input,[role=button],[tabindex="0"]),.i186 :is(button,input),.r187 :is(button,input),.f-lab :is(button,input),.dial,.lock-slot input,.fw-foot button,.modal-actions button,.wb-fold,.desk-switch,.desk-compare,.modal-head button,.dial-index button,.dial-question').filter(visible);
      const miss=more.filter(n=>{
        if(n.disabled||hit(n))return false;
        n.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
        return !hit(n);
      }).map(problem);
      if(miss.length)record.miss=miss;
      if(${drafted}){
        const report=q('.wb-file.desk-brief');
        if(report&&visible(report.querySelector('.wb-fold'))){
          const fold=report.querySelector('.wb-fold'),content=report.querySelector('.wb-content');
          const original=content.innerText||content.textContent;
          const saved=JSON.stringify(G.Play.cur.st);
          fold.click();
          if(!visible(content)||!content.innerText.trim()||!original||fold.getAttribute('aria-expanded')!=='true')throw Error('unreadable question '+key);
          fold.click();
          if(visible(content)||saved!==JSON.stringify(G.Play.cur.st))throw Error('fold changed draft '+key);
          record.unfolded=true;
        }
        const l=cases186[key].prop.lock;
        if(l.type==='choice'&&l.labels?.length>1&&q('.fw-field')&&visible(q('.fw-field'))&&!q('.i186,.r187,.f-lab')){
          // Use the longest selectable labels for every slot except the last,
          // selecting strictly from the alternatives, never from the answer.
          const hand=l.labels.map((_,i)=>i===l.labels.length-1?null:
            [...(l.slotOptions?.[i]||l.options||[])].sort((a,b)=>String(b).length-String(a).length)[0]??null);
          const saved=JSON.parse(JSON.stringify(G.Play.cur.st));
          saved.locks[l.id]={wrong:0,heats:0,until:0,total:0,hand:hand.slice()};
          load186(key,true,saved);
          if(${enlarged})large187();
          const area=q('.fw-field');
          const affected=list('.fw-field :is(input,button),.fw-field,.fw-tabs,.fw-field button small').filter(visible);
          if(visible(area)&&affected.length){
            const missing=affected.filter(b=>{
              if(b.disabled||!b.matches('button,input')||hit(b))return false;
              b.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});return !hit(b)
            });
            record.draft={tested:affected.length,wide:affected.filter(over).length,missing:missing.length};
            if(record.draft.wide)console.warn('draft width',key,affected.filter(over).map(b=>[b.className,b.clientWidth,b.scrollWidth]));
            if(record.draft.wide)record.draft.widths=affected.filter(over).map(b=>[b.tagName,b.className,b.clientWidth,b.scrollWidth]);
          }
        }
      }
      const raw=list('.wb-summary,.wb-content p,.dial-paper p,.fw-tip,.i186-help,.i186-note,.r187-instruction,.r187-results,.fw-field button,.dial-lab,.modal-head h3,.modal-actions button,.dial-index button,.desk-compare').filter(visible);
      const words=new Set();
      for(const node of raw){
        const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
          const text=walker.currentNode;
          if(text.parentElement.closest('.ve-genko .fw-rack.books button small'))continue; // visually hidden ordinal, printed by a counter
          for(const match of text.nodeValue.matchAll(/[가-힣]{2,}/g)){
            const range=new Range();range.setStart(text,match.index);range.setEnd(text,match.index+match[0].length);
            if(new Set(Array.from(range.getClientRects(),r=>Math.round(r.y))).size>1)words.add(match[0]);
          }
        }
      }
      if(words.size)record.wrap=[...words];
      G.UI.hide();return record;
    };
    window.large187=()=>{
      // Persistent title and close controls are shared across openings.
      for(const el of document.querySelectorAll('#modal [data-test-scaled]'))el.style.removeProperty('font-size');
      const scaling=Array.from(document.querySelectorAll('#modal :is(.modal-head button,#modal-title,.wb-content p,.wb-summary,.fw-tip,.i186-help,.i186-note,.r187-instruction,.r187-results,.dial-lab,.dial-paper p,.dial-index button,.fw-field button,.fw-tabs small,.fw-foot button,.i186-controls button,.desk-compare,.desk-switch,.modal-actions button)'),
        n=>[n,parseFloat(getComputedStyle(n).fontSize)]);
      scaling.forEach(([el,px])=>{el.dataset.testScaled='true';el.style.setProperty('font-size',(px*1.25)+'px','important')});
    };true`);
  await run('load186("02.4.glue",true);document.fonts.ready.then(()=>true)');
  const trial190=process.argv.includes('--trial190');
  if(!trial190&&!before&&!(audit&&(quick||enlarged))){
    // Real touch, keyboard return, a half-assembled model, and reduced motion.
    await send('Emulation.setFocusEmulationEnabled',{enabled:true});
    const tap=async selector=>{
      await send('Page.captureScreenshot',{format:'jpeg',quality:30});
      const [x,y]=await run('(()=>{const r=q186('+JSON.stringify(selector)+').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()');
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:3,x,y}]});
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await sleep(110);
    };
    await size(390,844,3);
    await sleep(250);
    await tap('.i186-stamp');
    assert.equal(await run('G.Play.cur.st.locks.glue.hand.filter(Boolean).length'),1);
    const snapshot=await run('JSON.stringify(G.Play.cur.st)');
    await tap('.lesson-open');
    assert.ok(await run('!!q186(".lesson-sheet[open]")'));
    await tap('.lesson-again');
    await size(844,390,2);await sleep(170);
    await tap('.lesson-back');
    assert.equal(await run('JSON.stringify(G.Play.cur.st)'),snapshot);
    assert.equal(await run('document.activeElement===q186(".lesson-open")'),true);
    await run('q186("[data-undo]").click();true');
    assert.equal(await run('G.Play.cur.st.locks.glue.hand.filter(Boolean).length'),0);
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await run('load186("05.0.wire",true);q186(".lesson-open").click();true');
    assert.equal(await run('!!q186(".lesson-again,.lesson-sheet animate,.lesson-sheet animateTransform")'),false);
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});
    assert.ok(await run('!q186(".lesson-sheet")&&G.UI.isOpen()'));
    await send('Emulation.setEmulatedMedia',{features:[]});
    await run('load186("03.5.lamp121",true);q186(".i186-stamp").click();true');
    assert.ok(await run('q186(".fw-work").classList.contains("manual-input")&&G.Play.cur.st.locks.lamp121.hand.filter(Boolean).length===1'));
    await run('load186("01.10.final",true);q186(".dial").dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowUp",bubbles:true}));true');
    assert.ok(await run('+q186(".dial").getAttribute("aria-valuenow")>0&&q186(".dial").getAttribute("aria-valuetext")!=="선택 전"'));
    await run('load186("02.4.glue",true);q186(".lesson-open").click();G.UI.hide();true');
    assert.ok(await run('!q186(".lesson-covered,.lesson-sheet,.lesson-open")'));
    console.log('PASS touch, replay, rotation, retained undo, keyboard, reduced motion, partial stamp');
    if(audit&&!baseline){
      await size(320,568,2);await sleep(140);
      await run('load186("01.1.route",true)');
      await tap('.fw-route [data-node="덤불"]');
      await tap('.fw-route [data-node="자갈길"]');
      const drawn=await run('JSON.stringify(G.Play.cur.st.locks.route.hand)');
      assert.equal(JSON.parse(drawn).filter(Boolean).length,2);
      await tap('.desk-compare');
      await tap('.i186-controls button:nth-child(2)');
      const traced=await run('JSON.stringify(G.Play.cur.st.locks.route)');
      assert.ok(JSON.parse(traced).model186[0]>0);
      if(!process.argv.includes('--no-photos'))await capture('route-traced-320');
      await tap('.lesson-open');
      assert.ok(await run('q186(".lesson-sheet").innerText.includes("보폭")'));
      await size(844,390,1);await sleep(140);
      await tap('.lesson-back');
      assert.equal(await run('JSON.stringify(G.Play.cur.st.locks.route)'),traced);
      assert.equal(await run('q186(".desk-compare").getAttribute("aria-expanded")'),'true');
      if(!process.argv.includes('--no-photos'))await capture('route-traced-844');
      await tap('.desk-compare');
      assert.equal(await run('JSON.stringify(G.Play.cur.st.locks.route.hand)'),drawn);
      await size(320,568,2);await sleep(140);
      await run('load186("05.16.final",true)');
      await tap('.fw-pages [data-page="2"]');
      await tap('.fw-fold:not([hidden]) [data-slot]');
      assert.ok(await run('G.Play.cur.st.locks.final.hand[8]&&!G.Play.cur.st.locks.final.hand.slice(0,8).some(Boolean)'));
      await run('load186("04.13.last",true)');
      await tap('.dial-index [data-dial-index="4"]');
      await tap('.dial:not([hidden]) .dial-win');
      const choices=await run('G.Play.cur.st.locks.last.draft');
      assert.ok(choices[4]&&choices.filter(Boolean).length===1);
      await run('load186("04.13.last",true,G.Play.cur.st)');
      assert.deepEqual(await run('G.Play.cur.st.locks.last.draft'),choices);
      await tap('.dial-index [data-dial-index="4"]');
      assert.equal(await run('q186(".dial-index [aria-pressed=true] b").textContent'),choices[4]);
      if(!process.argv.includes('--no-photos'))await capture('choice-return-320');
      await run('load186("02.2.night",true);large187();true');
      await tap('.wb-fold');
      assert.equal(await run('q186(".wb-fold").getAttribute("aria-expanded")'),'true');
      if(!process.argv.includes('--no-photos'))await capture('question-expanded-large-320');
      const swipeY=y=>send('Input.dispatchTouchEvent',{type:y===446?'touchStart':'touchMove',touchPoints:[{id:3,x:160,y}]});
      for(let y=446;y>190;y-=24){await swipeY(y);await sleep(23)}
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(350);
      const y=await run('q186("#modal-body").scrollTop');assert.ok(y>40,'scroll '+y);
      await tap('.lesson-open');await tap('.lesson-back');
      assert.equal(await run('q186("#modal-body").scrollTop'),y);
      await run('for(const el of document.querySelectorAll("#modal [data-test-scaled]"))el.style.removeProperty("font-size");G.UI.hide();true');
      console.log('PASS stride and rotation, third page stamp, wheel and reload, enlarged question scroll and return',y);
    }
  }
  for(const limit of (before||quick?[19]:[19,11])){
    if(process.env.DESK_EDITION&&Number(process.env.DESK_EDITION)!==limit)continue;
    if(limit===11){
      if(levels)await run(trimExperience186(read('js/experience186.js').replaceAll('\r',''))+'\n;true');
      await run(trimStudies186(read('js/studies186.js').replaceAll('\r',''))+'\n;true');
      await run(trimInstruments186(read('js/instruments186.js').replaceAll('\r',''))+'\n;true');
      await run(trimRecon187(read('js/reconstruction187.js').replaceAll('\r',''))+'\n;true');
      await run('G.CATALOG=G.CATALOG.filter(t=>'+JSON.stringify([...first11])+'.includes(t.id.slice(0,2)));true');
    }
    const keys=ids.filter(k=>limit===19||first11.has(k.slice(0,2)));
    assert.equal(keys.length,limit===19?288:152);
    if(trial190){
      const {checkTrial190}=await import('./check_trial190.mjs');
      await checkTrial190({run,size,sleep,send,capture,limit,keys,out});
      continue;
    }
    if(levels){
      const num=await run(`(()=>{
        let n=0;
        for(const key of ${JSON.stringify(keys)}){
          if(!G.Instruments186.info(key))continue;
          const guide=[],feedback=[];
          for(const tier of [1,2,3,4]){
            window.testTier=tier;
            load186(key,true);
            const fake={id:cases186[key].prop.lock.id,type:cases186[key].prop.lock.type,get answer(){throw Error('read solution '+key)}};
            const g=G.Experience.guide(G.Play.cur,fake,q186('.fw-work').dataset.tool);
            if(!g||!g.model&&tier!==4||g.tier!==tier)throw Error('model '+key);
            guide.push(g.model);
            feedback.push(G.Experience.retry(g,'authored feedback'));
          }
          if(new Set(guide).size!==4||new Set(feedback).size!==4)throw Error('identical tiers '+key);
          n++;
        }
        window.testTier=1;
        return n
      })()`);
      assert.equal(num,limit);console.log('PASS',num,'device-specific instructions and retries across four tiers');
    }
    for(const [w,h,dpr] of [[320,568,2],[390,844,3],[844,390,1]]){
      if(process.env.DESK_WIDTH&&Number(process.env.DESK_WIDTH)!==w)continue;
      await size(w,h,dpr);await sleep(120);
      assert.deepEqual(await run('[innerWidth,innerHeight,devicePixelRatio]'),[w,h,dpr]);
      const checks=process.env.DESK_ONLY?keys.filter(k=>process.env.DESK_ONLY.split(',').includes(k)):quick?[...new Set([...keys.filter(k=>photos.includes(k)),...keys.filter((k,i)=>i%15===0)])]:keys;
      const rows=[];
      for(let i=0;i<checks.length;i+=12){
        rows.push(...await run(JSON.stringify(checks.slice(i,i+12))+'.map(k=>measure186(k,'+!before+'))'));
      }
      const pathName=limit+'-'+w+(quick?'-quick':'')+(enlarged?'-large':'');
      fs.writeFileSync(path.join(out,pathName+'.json'),JSON.stringify(rows,null,1));
      if(drafted)console.log('questions',rows.filter(x=>x.unfolded).length,'drafts',rows.filter(x=>x.draft).length,'issues',rows.filter(x=>x.draft?.wide||x.draft?.missing).map(x=>x.key));
      console.log(pathName,rows.length,'all visible',rows.filter(x=>x.shown&&x.shown===x.controls).length,'at least one',rows.filter(x=>x.shown).length,
        ...['prompt','cropped','wide','miss','wrap','device','restored'].map(k=>k+'='+rows.filter(x=>x[k]).length));
      if(levels&&limit===19&&!process.argv.includes('--no-photos')){
        for(const tier of [1,2,3,4]){
          const k=w===320?'02.4.glue':w===390?'14.6.shadow':'10.6.tsurube';
          await run('window.testTier='+tier+';load186('+JSON.stringify(k)+',true)');
          await capture(k+'-tier'+tier+'-'+w);
          if(w===390){
            await run('q186(".i186-stamp").click();true');
            await sleep(150);
            assert.ok(await run('!!q186(".wb-trial")&&!(G.Play.cur.st.hints||G.Play.cur.st.wrong)'));
            await capture(k+'-retry'+tier+'-'+w);
            await run('for(let n=0;n<10;n++)q186(".i186-controls button:nth-child(3)").click();q186(".i186-stamp").click();true');
            await sleep(90);
            assert.equal(await run('q186(".wb-help[aria-expanded]")?.getAttribute("aria-expanded")'),String(tier===1));
            assert.ok(await run('!(G.Play.cur.st.hints||G.Play.cur.st.wrong)&&!!q186(".lesson-open")'));
            if(tier===1)await capture(k+'-comparison-'+w);
          }
        }
        await run('window.testTier=1;true');
      }else if(limit===19&&!process.argv.includes('--no-photos')){
        const take=process.env.DESK_ONLY?checks:quick?photos.slice(0,3):[...photos,rows.find(x=>x.tool==='classic')?.key].filter(Boolean);
        for(const k of take){
          await run('load186('+JSON.stringify(k)+',true)'+(enlarged?';large187()':''));
          await capture(k+'-'+w+(enlarged?'-large':''));
          if(audit&&!baseline&&await run('!!q186(".desk-compare")')){
            await run('q186(".desk-compare").click();true');
            await capture(k+'-compare-'+w+(enlarged?'-large':''));
          }
          if(!before&&!enlarged&&['02.4.glue','05.0.wire'].includes(k)){
            await run('q186(".lesson-open").click()');await capture(k+'-demo-'+w);
          }
        }
      }
      assert.deepEqual(errors.slice(0,3),[]);
      if(drafted&&!process.argv.includes('--diagnose'))assert.deepEqual(rows.filter(x=>x.draft?.wide||x.draft?.missing).map(x=>x.key),[]);
      if(!before&&!process.argv.includes('--diagnose'))assert.deepEqual(rows.filter(x=>!x.shown||!x.prompt||x.cropped||x.miss||x.wrap||x.wide||!x.restored||audit&&!baseline&&(x.shortReel||x.headEdge)),[]);
    }
  }
}finally{
  if(ws?.readyState===1){
    ws.send(JSON.stringify({id:987654,method:'Browser.close'}));
    for(let i=0;i<24&&browser.exitCode===null;i++)await sleep(120);
  }
  ws?.close();if(browser.exitCode===null)browser.kill();
  await sleep(900);
  if(path.dirname(profile)===os.tmpdir()&&path.basename(profile).startsWith('desk186-'))
    await fs.promises.rm(profile,{recursive:true,force:true,maxRetries:10,retryDelay:230});
}
