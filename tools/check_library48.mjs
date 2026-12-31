// Reused by check_story_layout191.mjs --48 --library. Only the ephemeral Edge
// profile receives test data. Production library code and saves are untouched.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

export async function checkLibrary({run,send,resize,plans,scales,shot,out,probe}){
  if(process.argv.includes('--live'))return live({run,resize,shot});
  if(process.argv.includes('--touch-only'))return touch({run,send,resize,plans,scales,shot,out});
  // Exercise the shipped renderer for each book without rerendering the entire
  // WebGL scene while measuring thousands of DOM layouts. Access the private
  // render functions only inside a second, test-local copy of the closure.
  const source=fs.readFileSync('app/js/library3d.js','utf8').replace(/\r\n/g,'\n');
  const fragment=(start,end)=>{
    const a=source.indexOf(start),b=source.indexOf(end,a);
    assert(a>0&&b>a,start);
    return source.slice(a,b);
  };
  const testCode=source.replace('G.Library3D = (() => {','window.libProbe = (() => {')
    .replace('  return api;',[
      '  api.fill=(t,bookmark)=>{',
      '    list=G.Themes.all(); STEP=TAU/list.length; shownIdx=-1; RING.angle=-list.indexOf(t)*STEP;',
      '    if(list.indexOf(t)<0)RING.angle=-list.findIndex(v=>v.id===t.id)*STEP;',
      '    updateCount(false);showInfo(!bookmark);fillInfo(frontIndex());',
      "    $('lib-bm').hidden=!bookmark;",
      '    if(bookmark){const p=progressOf(t);',
      fragment("$('lib-bm-ch').textContent","try { $('lib-bm-go')"),
      '    }',
      '  };',
      '  api.visit=(hints,gift,w,h)=>{',
      "    const box=$('study-actions'); wide=w>h;",
      '    const scale=Math.min(2.6,Math.max(w/h,1/.6))/panoramaAspect;',
      '    cropX=Math.min(1,scale);',
      fragment("box.style.setProperty('--case-x'","\n  }"),
      "    $('study-move').hidden=!!hints;",
      fragment("const guide=$('study-guide');","    heroYaw=heroYawT=0;").replace('if(reward)firstTour=false;',''),
      '  };',
      '  return api;'
    ].join('\n'));
  await run(testCode+'\n;true');
  await run('new Promise(r=>G.loadAllRoomIndexes(()=>r(true)))');
  async function prepare(){
    const style=document.createElement('style');
    style.textContent='#modal *,#screen-library *,#lib-check *{transition:none!important;animation:none!important}';
    document.head.append(style);
    const states=window.libSamples=[];
    const save=(key,selector)=>{
      const el=q(selector).cloneNode(true);
      el.querySelector('canvas')?.remove();
      states.push({key,el});
    };
    G.Screens.pickBooks(); if(q("#modal [data-answer]"))q("#modal-actions button").click();
    const books=G.Themes.all().filter(t=>!t.legacy&&G.Themes.locked(t.id));
    if(!q('.binding-list')||books.length!==19)throw Error('book list missing');
    save('picker','#modal');
    for(const [i,t] of books.entries()){
      q('[data-read="'+i+'"]').click();
      if(!q('.binding-detail')||q('#modal-title').textContent!==t.title)throw Error(t.id+' synopsis');
      save('detail-'+t.id.slice(0,2),'#modal');
      q('#modal-actions button').click();
    }
    for(const i of [0,5,15])q('[data-pick="'+i+'"]').click();
    if(q('#modal-actions .primary').disabled)throw Error('not ready');
    save('checked','#modal');
    q('#modal-actions .primary').click();
    if(document.querySelectorAll('.binding-row').length!==3)throw Error('confirmation missing');
    save('confirm','#modal');G.UI.hide();
    const lib=q('#screen-library');
    lib.classList.add('active','explore');
    q('#study-actions').hidden=false;
    for(const [i,hints,gift] of [[0,0,false],[1,1,false],[2,1,true]]){
      libProbe.visit(hints,gift,390,844);
      await Promise.resolve();
      save('study-'+i,'#screen-library');
    }
    lib.classList.remove('explore');q('#study-actions').hidden=true;
    const key=books.map(t=>t.id).sort().join('|'),ids=books.map(t=>t.id);
    for(const state of ['locked','fresh','resume','bookmark','solved']){
      G.Save.data.shelvesV2={[key]:state==='locked'?[]:ids};
      for(const t of books){
        const s=G.Save.theme(t.id);
        if(state==='resume'||state==='bookmark'){
          s.at=t.rooms.at(-1).n;s.chapter=Math.max(0,(G.Themes.stages(t.id)?.length||1)-1);
        }
        if(state==='solved'){
          for(const r of t.rooms)s.cleared[r.n]={at:1700000000000};
        }
        libProbe.fill(t,state==='bookmark');
        await Promise.resolve();
        if(q('#lib-name').textContent!==t.title)throw Error(t.id+' metadata');
        if(state==='resume'&&!q('#lib-resume').textContent.includes('이어하기'))throw Error(t.id+' progress');
        save(state+'-'+t.id.slice(0,2),'#screen-library');
      }
    }
    // In this state a newly earned free choice shares the header with stamp count.
    G.Save.data.shelvesV2={[key]:ids.slice(0,3)};
    libProbe.fill(books[3],false);
    await Promise.resolve();
    if(q('#lib-pick').hidden)throw Error('extra choice');
    save('extra','#screen-library');
    lib.classList.remove('active');
    const host=document.createElement('div');host.id='lib-check';document.body.append(host);
    return states.map(s=>s.key);
  }
  const names=await run('('+prepare.toString()+')()');
  console.log('library states',names.length);
  function measure(z,safe){
    const host=q('#lib-check'),bad=[],scroll=[],box=e=>e.getBoundingClientRect();
    const visible=e=>!!e&&e.getClientRects().length&&box(e).width>0&&box(e).height>0;
    const within=(a,b)=>a.top>=b.top-1&&a.right<=b.right+1&&a.bottom<=b.bottom+1&&a.left>=b.left-1;
    const area={left:safe.left,top:safe.top,right:innerWidth-safe.right,bottom:innerHeight-safe.bottom};
    const collide=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
    let buttons=0,words=0,units=0,checked=0;
    for(const {key,el} of libSamples){
      const issue=(...t)=>bad.push([key,...t]);
      const name=e=>e.id||e.className;
      const select=s=>el.querySelector(s);
      if(key.startsWith('study-')){
        libProbe.visit(0,false,innerWidth,innerHeight);
        select('#study-actions').style.cssText=q('#study-actions').style.cssText;
      }
      host.replaceChildren(el);
      const sample=qaScale(z,el);
      if(!sample||Math.abs(sample.actual-sample.expected)>.05)issue('scale',sample);
      const modal=el.id==='modal',bookmark=key.startsWith('bookmark-');
      const panes=modal?['.modal-head','#modal-body','#modal-actions']:
        bookmark?['#lib-bm']:key.startsWith('study-')?['.lib-bar','#study-guide','#study-move']:
        ['.lib-bar','#lib-pick','#lib-count','#lib-prev','#lib-next','.lib-meta','#lib-tools'];
      const pages=panes.map(select).filter(visible);
      const essential=modal?3:bookmark?1:key.startsWith('study-')?2:6;
      if(pages.length<essential)issue('missing panels',pages.map(name));
      for(const [i,pane] of pages.entries()){
        const pr=box(pane),end=pr.top+pane.scrollHeight;
        const canScroll=/auto|scroll/.test(getComputedStyle(pane).overflowY);
        if(!within(pr,area)&&!pane.matches('.lib-bar'))issue('bounds',name(pane),[pr.x,pr.y,pr.width,pr.height]);
        if(pane.scrollWidth>pane.clientWidth+1)issue('horizontal',name(pane),pane.scrollWidth-pane.clientWidth);
        if(pane.scrollHeight>pane.clientHeight+1){
          if(!canScroll||pane.clientHeight<44)issue('vertical',name(pane),[pane.clientHeight,pane.scrollHeight]);
          else{
            pane.scrollTop=pane.scrollHeight;
            if(pane.scrollTop+pane.clientHeight<pane.scrollHeight-1)issue('scroll blocked',name(pane));
            scroll.push([key,name(pane),pane.scrollTop]);
            pane.scrollTop=0;
          }
        }
        for(const other of pages.slice(i+1)){
          if(pane.matches('.lib-bar')&&other.matches('#lib-count,#lib-pick')){
            if([select('.logo'),select('#btn-settings')].some(v=>collide(box(v),box(other))))issue('header collision',name(other));
          }else if(collide(pr,box(other)))issue('collision',name(pane),name(other));
        }
        const walker=document.createTreeWalker(pane,NodeFilter.SHOW_TEXT);
        const word=document.createRange();
        for(let t=walker.nextNode();t;t=walker.nextNode()){
          const parent=t.parentElement;
          if(!visible(parent)||parent.closest('svg'))continue;
          for(const m of t.data.matchAll(/[가-힣]+|[A-Za-z0-9]{2,}/g)){
            words++;
            word.setStart(t,m.index);word.setEnd(t,m.index+m[0].length);
            const rects=Array.from(word.getClientRects()).filter(a=>a.width>.5);
            if(rects.length&&rects.some(a=>Math.abs(a.top-rects[0].top)>2))issue('split',name(parent),m[0]);
            for(const b of rects){
              if(b.left<pr.left-2||b.right>pr.right+2||b.bottom>(canScroll?end:pr.bottom)+2||b.top<pr.top-2)issue('edge',name(pane),m[0]);
              if(parent.closest('button')&&!within(b,box(parent.closest('button'))))issue('outside button',m[0]);
            }
          }
          for(const m of t.data.matchAll(/(?:한|두|세|네|다섯|몇|\d+) (?:권|번|장|쪽|분|개|시|겹)[가-힣]*|그 밤|현관 창 밑까지/gu)){
            units++;
            word.setStart(t,m.index);word.setEnd(t,m.index+m[0].length);
            const rects=[...word.getClientRects()].filter(a=>a.width>.5);
            if(rects.some(a=>Math.abs(a.top-rects[0].top)>2))issue('unit',m[0]);
          }
        }
        for(const b of [pane,...pane.querySelectorAll('button')].filter(e=>e.matches('button')&&visible(e))){
          buttons++;
          const r=box(b);
          if(r.height<43.9||r.width<43.9||b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1)issue('button',name(b),[r.width,r.height,b.scrollWidth,b.scrollHeight]);
          if(canScroll)pane.scrollTop=r.top-pr.top+pane.scrollTop+(r.height-pr.height)/2;
          const a=box(b),x=a.left+a.width/2,y=a.top+a.height/2;
          if(!b.disabled&&!b.contains(document.elementFromPoint(x,y)))issue('hit',name(b),[x,y]);
          if(!canScroll&&!within(a,area))issue('unsafe',name(b));
          if(canScroll)pane.scrollTop=0;
        }
      }
      if(key.startsWith('study-')){
        for(const b of [select('#study-shelf'),select('#study-door')]){
          const a=box(b);
          if(!b.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)))issue('entry hit',name(b));
          buttons++;
        }
      }
      qaResetScale();checked++;
    }
    host.replaceChildren();
    return {checked,words,units,buttons,scroll,bad};
  }
  const cases=[];
  for(const [w,h] of plans){
    const insets=await resize(w,h);
    for(const z of scales){
      const r=await run('('+measure.toString()+')('+z+','+JSON.stringify(insets)+')');
      cases.push({w,h,z,...r});
      console.log(w,h,z,'states',r.checked,'buttons',r.buttons,'scroll',r.scroll.length,'issues',r.bad.length,JSON.stringify(r.bad.slice(0,6)));
      if(out)fs.writeFileSync(path.join(out,'library48.json'),JSON.stringify({names,cases},null,2));
    }
  }
  if(out&&!process.argv.includes('--no-pictures')){
    for(const [w,h,key] of [[320,568,'picker'],[568,320,'checked'],[390,844,'detail-01'],[768,1024,'confirm'],[320,568,'bookmark-19']]){
      await resize(w,h);
      await run('q("#lib-check").replaceChildren(libSamples.find(e=>e.key==='+JSON.stringify(key)+').el);qaScale(150,q("#lib-check"))');
      await shot(key+'-'+w+'-150');
      await run('qaResetScale();q("#lib-check").replaceChildren()');
    }
  }
  if(process.argv.includes('--touch'))await touch({run,send,resize,plans,scales,shot,out});
  assert.equal(cases.flatMap(e=>e.bad).length,0,'library layout errors');
  console.log('PASS library layouts');
}

// On the real picker, use a Chromium touch pointer to mark a book, open its
// synopsis and return. A scroll must not change which title is selected.
async function touch({run,send,resize,plans,scales,shot,out}){
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
  await run('G.Screens.pickBooks(); if(q("#modal [data-answer]"))q("#modal-actions button").click();true');
  const results=[];
  const target=async(selector,z,center)=>{
    const p=await run('(()=>{qaScale('+z+',q("#modal"));const b=q('+JSON.stringify(selector)+');if(!b)throw Error("missing button");if('+center+')b.scrollIntoView({block:"center",behavior:"instant"});const r=b.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;return {x,y,hits:b.contains(document.elementFromPoint(x,y))}})()');
    assert.ok(p.hits,'touch blocked '+selector);
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x:p.x,y:p.y}]});
    await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await pause(100);
  };
  for(const [w,h] of plans){
    await resize(w,h);
    for(const z of scales){
      const i=results.length%19;
      const pick='[data-pick="'+i+'"]',read='[data-read="'+i+'"]';
      await target(pick,z,true);
      assert.ok(await run('q('+JSON.stringify(pick)+').getAttribute("aria-pressed")==="true"'));
      await target(read,z,true);
      assert.ok(await run('!!q(".binding-detail")&&q("#modal-title").textContent===G.CATALOG['+i+'].title'));
      if(out&&z===150&&[320,568,390,768].includes(w)){
        await run('qaScale('+z+',q("#modal"))');
        await shot('live-detail-'+w+'-'+z);
      }
      await target('#modal-actions button',z,false);
      assert.ok(await run('q('+JSON.stringify(pick)+').getAttribute("aria-pressed")==="true"'));
      await target(pick,z,true);
      assert.ok(await run('q('+JSON.stringify(pick)+').getAttribute("aria-pressed")==="false"'));
      results.push({w,h,z,book:i+1,taps:4});
      if(out)fs.writeFileSync(path.join(out,'touch48.json'),JSON.stringify(results,null,2));
    }
    console.log('touch',w,h,results.length);
  }
  assert.equal(results.length,plans.length*scales.length);
  console.log('PASS touch',results.length*4);
}

async function live({run,resize,shot}){
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  await run('new Promise(r=>G.loadAllRoomIndexes(()=>r(true)))');
  await resize(390,844);
  await run('G.Save.data.studyHints=0;G.Save.data.studyEntered=false;G.Screens.show("library");true');
  await pause(1200);
  for(const [w,h,z] of [[390,844,100],[844,390,150]]){
    await resize(w,h);
    await run('G.Library3D._advance(.2);qaScale('+z+',q("#screen-library"))');
    await shot('study-'+w+'-'+z);
    await run('qaResetScale();true');
  }
  await run('(()=>{const all=G.Themes.all().map(t=>t.id),key=all.slice().sort().join("|");G.Save.data.shelvesV2={[key]:all.slice(0,3)};const t=G.Themes.all()[0];G.Save.theme(t.id).at=t.rooms.at(-1).n;G.Library3D.show({browse:true,focus:t.id});return true})()');
  for(let i=0;i<120&&!await run('G.Library3D.phase==="ring"');i++)await pause(120);
  assert.equal(await run('G.Library3D.phase'),'ring');
  for(const [w,h,z] of [[320,568,150],[390,844,100],[568,320,150],[844,390,125],[1024,768,150]]){
    await resize(w,h);
    await run('G.Library3D._advance(.2);qaScale('+z+',q("#screen-library"))');
    assert.ok(await run('q("#lib-resume").textContent.includes("이어하기")'));
    await shot('ring-'+w+'-'+z);
    await run('qaResetScale();true');
  }
  await run('G.Library3D.stop();true');
  console.log('PASS live library');
}
