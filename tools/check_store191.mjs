// No network, accounts, wall-clock delays or native orders. Use the shared store fixture,
// the actual shelf and outfit modules, and explicit timeout callbacks.
import {install,info,defer,tick,pid} from './check_store189.mjs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const app=process.argv[2]||'app';
const atelier=new vm.Script(fs.readFileSync(app+'/js/atelier.js','utf8'));
const empty=()=>({customerInfo:{allPurchasedProductIdentifiers:[]}});
const invalid=(id='outfit_1')=>{
 const r=info(id,7);r.customerInfo.entitlements.verification='FAILED';
 r.customerInfo.originalAppUserId='hidden-example-person';r.transaction={transactionIdentifier:'hidden-example-order'};
 return r;
};
const outfit='outfit:1',receipt=t=>info('outfit_1',t);
const item=(G,sku)=>G.Store.pidOf(sku).split('.').at(-1);
const privacy=s=>assert.doesNotMatch(s.view.html,/hidden-example|com\.detectivestudy\.app|transactionIdentifier|originalAppUserId/);
function setup(short,storage=new Map()){
 const timers=new Map();
 const z=install(short,storage,{setTimeout:(fn,n)=>{timers.set(fn,n);return fn},clearTimeout:fn=>timers.delete(fn)});
 const {G,s}=z;
 const c={G,addEventListener(){},document:{addEventListener(){}},setTimeout(){},clearTimeout(){}};
 c.window=c;atelier.runInNewContext(c);
 return {...z,reload:()=>setup(short,storage),expire:n=>{
   const hit=[...timers].filter(([,t])=>t===n);
   assert.equal(hit.length,1,'timer '+n);timers.delete(hit[0][0]);hit[0][0]();
 }};
}
const button=(s,name)=>{const b=s.view.actions.find(a=>a.label===name);assert(b,'missing '+name);return b.onClick()};
async function hold(z,sku=outfit){
 z.s.mode='pending';assert.equal(await z.buy(sku),false);
 assert(!z.G.Shop.has(sku));assert(!z.G.Shop.canBuy(sku));
}
async function shelf(z){z.G.KR19.holdings();await tick();privacy(z.s)}
async function delayedRestore(z){
 z.s.restorePending=defer();const op=z.G.Shop.restore();await tick();z.expire(20000);await op;
 return async r=>{z.s.restorePending.resolve(r);await tick();await tick()};
}
async function baseline(z){
 const {G,s,ids}=z;
 const book='theme:'+ids[3];await z.restore(info(item(G,book),1));await z.restore(info('outfit_2',2));
 G.Save.data.detectiveDress={f:2};G.Save.persist();s.history=empty();
 return book;
}
function intact(z){
 const {G,ids}=z;
 assert.deepEqual([...G.Themes.chosen()],[...ids.slice(0,3)]);
 for(const id of ids.slice(0,3)){assert(!G.Themes.locked(id));assert(!G.Shop.owns(id));assert(!G.Shop.adFree(id))}
 assert(!G.Themes.locked(ids[3]));assert(G.Shop.adFree(ids[3]));assert.equal(G.Themes.picksLeft(),0);
 assert(G.Atelier.unlocked());assert.equal(G.Atelier.selected('f'),2);assert.equal(G.Atelier.selected('m'),0);
}
let total=0,fail=0;
for(const short of install(false).ids.length===19?[false,true]:[true]){
 const run=async(name,fn)=>{
   total++;try{await fn(setup(short));console.log('PASS',short?11:19,name)}
   catch(e){fail++;console.log('FAIL',short?11:19,name,e.message.split('\n')[0],e.stack.split('\n').find(l=>l.includes('check_store191')))}
 };
 await run('every non-consumable pending against every catalogue offer',async z=>{
   const {G,ids}=z;
   const products=G.Store.allPids().map(id=>G.Store.skuOf(id)||'hint:'+ids[0]+':1:2');
   assert.equal(products.length,short?28:54);
   const grants=sku=>{
     if(sku==='master')return [...ids,'ads'];
     if(sku==='all19')return ids;
     if(sku==='adfree')return ['ads'];
     if(sku.startsWith('theme:'))return [sku.slice(6)];
     if(sku.startsWith('pack:'))return sku.slice(7).split('_').map(num=>ids.find(id=>id.startsWith(num+'-')));
     return [sku];
   };
   let pairs=0;
   for(const order of products.filter(s=>!s.startsWith('hint:'))){
     const journal=JSON.stringify({[order]:{kind:'approval',at:1234}});
     const check=setup(short,new Map([['lockeddoor.pending.nonconsumables.v1',journal]]));
     const guard=new Set(grants(order));
     assert(!check.G.Shop.has(order));
     for(const offer of products){
       const expected=G.Shop.canBuy(offer)&&!grants(offer).some(g=>guard.has(g));
       assert.equal(check.G.Shop.canBuy(offer),expected,order+' / '+offer);
       pairs++;
     }
     for(const id of ids.slice(0,3))assert(!check.G.Themes.locked(id));
     assert.equal(check.s.orders,0);
   }
   console.log('Pending pairs',short?11:19,pairs);
 });
 await run('free shelf, owned book, equipped coat and a different purchase survive approval hold',async z=>{
   await baseline(z);await hold(z,'theme:'+z.ids[4]);const fresh=z.reload();intact(fresh);
   await fresh.buy('theme:'+z.ids[4]);assert.equal(fresh.s.orders,0);
   fresh.s.down=true;await fresh.G.Store.checkOwned();intact(fresh);
   fresh.s.down=false;assert(await fresh.buy('outfit:3'));assert.equal(fresh.s.orders,1);
   assert(fresh.G.Shop.has('outfit:3'));intact(fresh.reload());
 });
 await run('lost checkout callback at restart keeps exact guard across empty reads',async z=>{
   await baseline(z);z.s.wait=defer();const op=z.buy(outfit);await tick();assert.equal(z.s.orders,1);
   const next=z.reload();await next.restore(empty());await next.buy(outfit);
   assert.equal(next.s.orders,0);assert(!next.G.Shop.has(outfit));intact(next);
   z.expire(45000);await op;
 });
 for(const mode of ['empty','mismatch','unknown','verification']){
   await run('ambiguous checkout response retained '+mode,async z=>{
     z.s.wait=defer();const op=z.buy(outfit);await tick();
     if(mode==='unknown')z.s.wait.reject({code:'UNKNOWN'});
     else z.s.wait.resolve(mode==='empty'?{}:mode==='mismatch'?{productIdentifier:pid('outfit_5')}:
       {productIdentifier:pid('outfit_1'),...invalid()});
     await op;const next=z.reload();await next.buy(outfit);assert.equal(next.s.orders,0);
     assert(!next.G.Shop.has(outfit));assert(!next.G.Shop.canBuy(outfit));
     await next.restore(receipt(9));assert(next.G.Shop.has(outfit));assert.equal(next.G.Shop.pending().length,0);
   });
 }
 await run('failed verification then late verified restore without listener replay',async z=>{
   await baseline(z);await hold(z);const next=z.reload();next.s.history=invalid();await shelf(next);
   await button(next.s,'상태 확인');await tick();intact(next);assert(!next.G.Shop.canBuy(outfit));
   const deliver=await delayedRestore(next);await next.buy(outfit);assert.equal(next.s.orders,0);
   await deliver(receipt(10));assert(next.G.Shop.has(outfit));assert.equal(next.G.Shop.pending().length,0);
   assert(next.reload().G.Shop.has(outfit));assert.doesNotMatch(next.s.view?.html||'',/연결하지 못/);intact(next);
 });
 await run('late status while a different page is open delivers access silently',async z=>{
   await hold(z);const next=z.reload();await next.G.Store.refresh();
   const late=defer();next.s.history=late.promise;const op=next.G.Store.checkOwned();await tick();
   next.expire(12000);assert.equal(await op,false);
   next.G.UI.modal({title:'다른 책'});late.resolve(receipt(18));await tick();
   assert.equal(next.s.view.title,'다른 책');assert(next.G.Shop.has(outfit));assert.equal(next.s.orders,0);
 });
 await run('failed verification, missing entitlement or older approval cannot revive refund',async z=>{
   await hold(z);const next=z.reload();const deliver=await delayedRestore(next);
   next.s.listener(receipt(17));next.s.listener(info('outfit_1',18,false));await deliver(receipt(14));
   assert(!next.G.Shop.has(outfit));assert.deepEqual([...next.G.Shop.ended()],[outfit]);
   await next.restore(invalid());assert(!next.G.Shop.has(outfit));
 });
 await run('late unsuccessful or unrelated response cannot cancel a pending order',async z=>{
   await baseline(z);await hold(z);const fresh=z.reload();
   for(const reply of [empty(),invalid(),info('outfit_1',8,false),info('outfit_5',12)]){
     const late=await delayedRestore(fresh);await late(reply);
     assert(!fresh.G.Shop.canBuy(outfit));assert(!fresh.G.Shop.has(outfit));intact(fresh);fresh.G.UI.hide();
   }
   assert.equal(fresh.s.orders,0);
 });
 await run('manual status and restore records retained separately after restart',async z=>{
   await hold(z);z.s.history=invalid();await shelf(z);await button(z.s,'상태 확인');await tick();
   await z.restore(empty());const next=z.reload();await shelf(next);
   assert.match(next.s.view.html,/상태 확인.{0,35}실패/);assert.match(next.s.view.html,/구매 복원.{0,35}미확정/);
   assert.match(next.s.view.html,/\d+월 \d+일/);assert(!next.G.Shop.canBuy(outfit));
   assert(![...next.s.storage.values()].some(v=>v.includes('hidden-example')));
   await next.restore(receipt(9));await shelf(next);assert.doesNotMatch(next.s.view.html,/미확정|확인 중인 주문/);
 });
 await run('restart during restore shows no final verdict, protects the same order',async z=>{
   await hold(z);z.s.restorePending=defer();const op=z.G.Shop.restore();await tick();
   const next=z.reload();await shelf(next);assert.match(next.s.view.html,/구매 복원.{0,35}응답 대기/);
   assert(!next.G.Shop.canBuy(outfit));z.s.restorePending.resolve(empty());await op;
 });
 await run('restore failure followed by listener success replaces stale retry only in same sheet',async z=>{
   await hold(z);await z.G.Store.refresh();z.s.down=true;await z.G.Shop.restore();
   z.s.listener(receipt(11));await tick();assert(z.G.Shop.has(outfit));
   assert(!z.s.view?.actions.some(a=>a.label==='다시 복원'));assert.equal(z.s.orders,1);
 });
 await run('late approval for one pending item does not clear another',async z=>{
   await hold(z);await hold(z,'outfit:4');const next=z.reload();
   const late=await delayedRestore(next);await late(receipt(23));
   assert(next.G.Shop.has(outfit));assert.deepEqual(next.G.Shop.pending().map(p=>p.sku).join(''),'outfit:4');
   assert(!next.G.Shop.canBuy('outfit:4'));assert(next.G.Shop.canBuy('outfit:5'));assert.equal(next.s.orders,0);
 });
 if(!short)await run('pack blocks only overlapping offers after restart, full access to free picks',async z=>{
   await baseline(z);const pack='pack:3:06_09_18';await hold(z,pack);const next=z.reload();intact(next);
   for(const id of next.G.Store.packBooks(pack))assert(!next.G.Shop.canBuy('theme:'+id));
   for(const sku of [pack,'all19','master','pack:3:01_06_08'])assert(!next.G.Shop.canBuy(sku));
   assert(next.G.Shop.canBuy('adfree'));assert(next.G.Shop.canBuy('outfit:5'));assert(next.G.Shop.canBuy('pack:3:07_12_17'));
   const late=await delayedRestore(next);await late(info(item(next.G,pack),20));intact(next);
   for(const id of next.G.Store.packBooks(pack))assert(next.G.Shop.owns(id));
 });
}
console.log({total,fail});if(fail)process.exitCode=1;
