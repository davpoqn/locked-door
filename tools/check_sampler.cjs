// Node only. From repository root: node tools/check_sampler.cjs app [dist/web mobile/www]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

async function check(root,subset) {
  const read = f => fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r','');
  const G = { RELEASE:true, STAGES:{} };
  const storage = new Map();
  const env = {G, localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}};
  env.window=env;
  const run = f => vm.runInNewContext(read(f),env,{filename:f});
  const page=read('index.html'), screens=read('js/screens.js');
  assert.match(page,/js\/sampler\.js/);
  for(const file of ['themes/catalog.js','js/save.js','js/shop.js','js/lesson.js','js/sampler.js','js/storybook.js']) run(file);
  // Run the real catalogue access and chapter-transition logic without mounting 3D screens.
  const block=(start,end)=> {
    const i=screens.indexOf(start),j=screens.indexOf(end,i+1);
    assert(i>=0 && j>i,'Missing screens.js section '+start);
    return screens.slice(i,j);
  };
  vm.runInNewContext(block('G.Themes =','G.Screens ='),env);
  env.cur={};env.entryTicket=0;
  const move=vm.runInNewContext('('+block('function moveOn(', 'function leave()').trim()+')',env);
  assert.match(block('function start(themeId, n, tried = false)', 'let stage = G.Themes.roomData'),/Sampler\.canEnter/);
  assert.match(block('function roomStatus(', 'const data = G.Themes.roomData'),/Sampler\.canEnter/);
  assert.match(screens,/FREE_HINTS\s*=\s*1;/);
  if(subset)G.CATALOG=G.CATALOG.filter(t=>t.tutorial||subset.has(t.id.slice(0,2)));
  const books=G.Themes.all();
  if(subset)assert.equal(books.length,11);
  assert([11,19].includes(books.length));
  for(const t of books) {
    const sub='themes/'+t.id+'/';
    run(sub+'index.js');run(sub+'story.js');
    for(const n of G.ROOM_INDEX[t.id]) run(sub+'room'+String(n).padStart(2,'0')+'.js');
  }
  let modal,entered,leaves=0,outcome,ads=[],reward;
  const hide=()=>{const old=modal;modal=null;old?.close?.()};
  G.UI={esc:String,modal:m=>{modal=m},hide,toast:s=>assert.fail(s)};
  G.Store={ads:true,showAd:async kind=>{ads.push(kind);if(outcome==='fail')throw Error('offline');return outcome}};
  G.Honors={result:()=>''};G.Breakthrough={book:()=>''};
  G.Storybook.truth=(id,ch,go)=>go();
  G.loadRooms=(id,go)=>go();
  G.Play={start:(id,n)=>{entered=[id,n]}};
  env.start=G.Play.start;env.leave=()=>{leaves++};
  const settle=()=>new Promise(resolve=>setImmediate(resolve));
  async function click(pattern) {
    const action=modal?.actions?.find(a=>pattern.test(a.label));
    assert(action,'Missing '+pattern+' in '+modal?.title);
    if(!action.keep)hide();
    action.onClick?.();
    await settle();
  }
  let rooms=0;
  for(const t of books) {
    const id=t.id,chapters=G.Themes.stages(id);
    const a=chapters[0].rooms,b=chapters[1].rooms;
    assert.deepEqual([...chapters.flatMap(c=>c.rooms)],[...t.rooms.map(r=>r.n)],id);
    G.Save.reset();ads=[];entered=null;
    G.Save.data.books=books.map(t=>t.id);G.Save.data.free=true;
    G.Save.setLast(id,b[0]);
    G.Save.theme(id).cleared[b[0]]={at:1};
    assert(!G.Sampler.canEnter(id,b[0]));
    assert(!G.Sampler.canEnter(id,a[0]));
    let preview=null;
    G.Screens={pickBooks:book=>{preview=book}};
    G.Sampler.lockedBook(t);
    assert.equal(preview,id);
    assert.equal(ads.length,0);
    assert.equal(G.Themes.picksLeft(),3);
    const starters=books.filter(x=>x!==t).slice(0,3);
    assert(G.Themes.choose(starters.map(x=>x.id)));
    G.Sampler.lockedBook(t);
    assert(!modal.actions.some(action=>action.primary&&action.label.includes('광고')));
    await click(/삽화/);
    assert.match(modal.html,/<svg\b/,id);
    assert.equal(ads.length,0);
    await click(/책으로/);
    for(outcome of [false,null,'fail']){
      await click(/광고.*1장/);
      hide();
      assert(!G.Sampler.pass(id));assert.equal(entered,null);
    }
    outcome=true;
    await click(/광고.*1장/);
    assert.deepEqual(entered,[id,a[0]]);
    assert.deepEqual(ads,['hint','hint','hint','hint']);
    G.Save.load();
    assert.equal(G.Themes.picksLeft(),0);
    assert(G.Themes.locked(id));
    for(const r of t.rooms){
      rooms++;
      assert.equal(G.Sampler.canEnter(id,r.n),a.includes(r.n),id+' / '+r.n);
    }
    assert(!G.Sampler.canEnter(id,9999));
    G.Save.theme(id).cleared[a[0]]={at:2};
    G.Sampler.lockedBook(t);await click(/1장/);
    assert.deepEqual(entered,[id,a[1]??a[0]]);
    const prevLeaves=leaves;
    entered=null;
    move(id,a.at(-1),{},true);
    assert.equal(entered,null);assert.equal(ads.length,4);
    hide();assert.equal(leaves,prevLeaves+1);
    for(const r of starters[0].rooms)G.Save.theme(starters[0].id).cleared[r.n]={at:3};
    assert.equal(G.Themes.picksLeft(),1);
    assert(G.Themes.choose([id]));
    assert(G.Sampler.canEnter(id,b[0]));
    // A failed interstitial still continues. Revisiting the boundary must not request another ad.
    outcome='fail';
    move(id,a.at(-1),{},true);await settle();
    assert.deepEqual(entered,[id,b[0]]);
    move(id,a.at(-1),{},false);await settle();
    assert.deepEqual(ads.slice(4),['stage']);
  }
  // Three initial choices, then one additional slot per distinct solved book.
  G.Save.reset();
  const ids=books.map(t=>t.id);
  assert(books.every(t=>t.teaser?.length>10));
  assert(!G.Themes.choose(ids.slice(0,2)));
  assert(G.Themes.choose(ids.slice(0,3)));
  for(let i=0;i<books.length;i++){
    assert.equal(G.Themes.picksLeft(),0);
    const t=books[i];
    for(const r of t.rooms) G.Save.theme(t.id).cleared[r.n]={at:5};
    G.Save.persist();G.Save.load();
    if(i+3>=books.length)continue;
    assert.equal(G.Themes.picksLeft(),1);
    assert(!G.Themes.choose([t.id]));
    if(i+4<books.length)assert(!G.Themes.choose(ids.slice(i+3,i+5)));
    assert(G.Themes.choose([ids[i+3]]));
  }
  assert.equal(G.Themes.picksLeft(),0);
  assert.equal(G.Themes.chosen().length,books.length);
  const c={themeId:books[0].id,st:{hints:1}}, gate={lock:{id:'example',type:'choice'}};
  G.Play.cur=c;ads=[];G.Save.reset();
  const demo=()=>G.Sampler.demo(c,gate,()=>{}).onClick();
  for(outcome of [false,true,'fail']){
    const snapshot=JSON.stringify(c.st);
    assert.equal(G.Sampler.demo(c,gate,()=>{}).label,'조작 시범');
    demo();await settle();assert.match(modal.title,/조작 시범/);hide();
    assert.equal(JSON.stringify(c.st),snapshot);
    await G.Shop.showAd('demo',ok=>assert(ok));
  }
  assert.equal(ads.length,0);assert.equal(c.st.hints,1);
  for(outcome of [true,false]){
    reward=null;
    await G.Shop.showAd('hint',ok=>{reward=ok});hide();
    assert.equal(reward,outcome);
  }
  // An individual book never consumes a free slot. Ownership survives progress reset.
  G.Save.addPurchase('theme:'+books[0].id,{});
  assert(!G.Themes.locked(books[0].id));
  assert.equal(G.Themes.picksLeft(),3);
  assert(!G.Themes.choose(books.slice(0,3).map(t=>t.id)));
  assert(G.Themes.choose(books.slice(1,4).map(t=>t.id)));
  assert(G.Themes.locked(books[4].id));
  G.Save.reset();
  assert(!G.Themes.locked(books[0].id));
  G.Save.data.purchases={};G.Save.reset();
  for(const sku of ['adfree','master','all']){
    ads=[];G.Save.addPurchase(sku,{});
    if(sku==='adfree'){
      assert(G.Themes.choose(books.slice(1,4).map(t=>t.id)));
      assert(G.Themes.locked(books[0].id));
      G.Sampler.lockedBook(books[0]);await click(/1장/);
      assert(G.Sampler.pass(c.themeId));
    }else{
      assert.equal(G.Themes.picksLeft(),0);
      assert.equal(G.Themes.chosen().length,0);
      for(const t of books){
        assert(!G.Themes.locked(t.id));
        assert(G.Sampler.canEnter(t.id,t.rooms.at(-1).n));
        assert(G.Shop.owns(t.id));
      }
    }
    G.Shop.betweenStages(c.themeId,0,1,()=>{});
    assert.equal(ads.length,0);
    G.Save.data.purchases={};G.Save.reset();
  }
// A preview cannot unlock a coat. Expiry must work across reloads and on both rigs.
  env.addEventListener=()=>{};
  env.document={readyState:'loading',addEventListener:()=>{}};
  env.setTimeout=()=>0;env.clearTimeout=()=>{};
  const fake=G.Store;
  run('js/store.js');run('js/atelier.js');
  assert(fs.statSync(path.join(root,'img/dressing-room.webp')).size>1000);
  for(let i=1;i<=5;i++){
    const sku='outfit:'+i;
    assert.equal(G.Shop.price(sku),1100);
    assert.equal(G.Store.skuOf(G.Store.pidOf(sku)),sku);
    assert(G.Store.allPids().includes(G.Store.pidOf(sku)));
  }
  assert.equal(G.Store.pidOf('outfit:0'),null);
  assert.equal(G.Store.pidOf('outfit:6'),null);
  G.Store=fake;
  for(outcome of [false,'fail',true]){
    reward=null;
    await G.Shop.showAd('outfit',ok=>{reward=ok});hide();
    assert.equal(reward,outcome===true);
  }
  G.Save.data.detectiveDress={m:1,f:1};
  assert.equal(G.Atelier.selected('m'),0);
  G.Save.data.dressUntil={1:Date.now()+21600000};
  G.Save.persist();G.Save.load();
  assert.equal(G.Atelier.selected('f'),1);
  G.Save.data.dressUntil[1]=Date.now()-1;
  G.Atelier.syncDress();
  assert.equal(G.Save.data.detectiveDress.f,0);
  G.Save.addPurchase('outfit:1',{restored:true});
  G.Save.data.detectiveDress.m=1;
  assert.equal(G.Atelier.selected('m'),1);
  assert(G.Atelier.unlocked()); // Restored buyers keep access.
  G.Save.reset();
  assert(G.Atelier.unlocked()); // Purchase survives resetting progress.
  G.Save.data.purchases={}; // Simulate a new player.
  assert(!G.Atelier.unlocked());
  G.Save.theme('00-tutorial').solved={at:1};
  assert(!G.Atelier.awarded());
  const first=books[0];
  for(const r of first.rooms.slice(1)) G.Save.theme(first.id).cleared[r.n]={at:2};
  assert(!G.Atelier.awarded());
  G.Save.theme(first.id).cleared[first.rooms[0].n]={at:3};
  assert(G.Atelier.pending());
  G.Save.data.detectiveDress={m:6,f:6};
  G.Save.data.coatShown=true;
  G.Save.persist();G.Save.load();
  assert(!G.Atelier.pending());
  assert(G.Atelier.unlocked());
  for(const k of ['m','f'])assert.equal(G.Atelier.selected(k),6);
  for(let i=1;i<=5;i++)assert(!G.Shop.has('outfit:'+i));

  console.log('PASS '+root+(subset?' (filtered)':'')+' · '+books.length+' books, '+rooms+' rooms · previews, pass boundaries, rewards, interstitials');
}
(async()=>{
  if(process.argv.length===2){
    await check('app');
    await check('app',(await import('./edition.mjs')).first11);
  }else for(const root of process.argv.slice(2))await check(root);
})()
  .catch(err=>{console.error(err);process.exitCode=1});
