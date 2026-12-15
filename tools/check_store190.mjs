// Offline only. The clock values below are receipt dates, not local checkout times.
import {install,info,defer,tick,pid} from './check_store189.mjs';
import assert from 'node:assert/strict';
const sku='outfit:1', receipt=(t,active=true)=>info('outfit_1',t,active);
const empty=()=>({customerInfo:{allPurchasedProductIdentifiers:[]}});
// Drive the real timeout handlers explicitly. A slow host must not turn a reordered
// response into an unrelated timeout while the assertions wait for the next tick.
function fixture(short){
  const pending=new Map();
  const ctx=install(short,new Map(),{
    setTimeout(fn,ms){pending.set(fn,ms);return fn},
    clearTimeout(fn){pending.delete(fn)}
  });
  ctx.s.expire=ms=>{
    const list=[...pending].filter(([,limit])=>limit===ms);
    assert.equal(list.length,1,'expected one timer at '+ms);
    for(const [fn] of list){pending.delete(fn);fn()}
  };
  return ctx;
}
async function delayed(s,buy){
  s.wait=defer();const paying=buy(sku);await tick();
  s.expire(45000);await paying;
}
const button=(s,label)=>{const a=s.view.actions.find(a=>a.label===label);assert(a,'action missing '+label);return a.onClick()};
const hold=async({s,buy,G},mode='pending')=>{
  s.mode=mode;assert.equal(await buy(sku),false);assert.equal(s.orders,1);
  assert(!G.Shop.canBuy(sku));assert(!G.Shop.has(sku));
};
const order=async({G,s},kind)=>{
  const d=defer();
  if(kind==='check')s.history=d.promise;else s.restorePending=d;
  const op=kind==='check'?G.Store.checkOwned():kind==='restore'?G.Shop.restore():G.Store.restore();
  await tick();
  return async result=>{d.resolve(result);await op;await tick()};
};
let total=0,fail=0;
for(const short of install(false).ids.length===19?[false,true]:[true]){
 const n=short?11:19;
 async function test(name,fn){
   total++;try{await fn(fixture(short));console.log('PASS',n,name)}
   catch(e){fail++;console.log('FAIL',n,name,e.message.split('\n')[0],e.stack.split('\n').find(l=>l.includes('check_store190.mjs')))}
 }
 for(const first of ['check','restore'])for(const reverse of [false,true])for(const latest of [false,true]){
   await test([first,reverse?'reversed':'in-order',latest?'new approval':'new inactive'].join(' '),async ctx=>{
     const {G,s,relaunch}=ctx;
     await G.Store.refresh();
     const old=await order(ctx,first), recent=await order(ctx,first==='check'?'restore':'check');
     if(reverse){await recent(receipt(8,latest));await old(receipt(3,!latest))}
     else {await old(receipt(3,!latest));await recent(receipt(8,latest))}
     assert.equal(G.Shop.has(sku),latest);assert.equal(relaunch().G.Shop.has(sku),latest);
     assert.equal(s.orders,0);
     if(first==='restore'&&reverse&&latest)assert.doesNotMatch(s.view.html,/복원할 내역이 없/);
   });
 }
 await test('two reads and two restores, explicit newer grant before older failure and revocation',async ctx=>{
   const {G,s,relaunch}=ctx;await G.Store.refresh();
   const a=await order(ctx,'check'), b=await order(ctx,'raw'), c=await order(ctx,'check'), d=await order(ctx,'restore');
   await d(receipt(13));await b(receipt(11,false));await c(null);await a(receipt(10,false));
   assert(G.Shop.has(sku));assert(relaunch().G.Shop.has(sku));assert.equal(s.orders,0);
   assert.equal(s.restores,2);
 });
 await test('one user restore at a time, other UI preserved',async ctx=>{
    const {G,s}=ctx;await G.Store.refresh();const finish=await order(ctx,'restore');
    await G.Shop.restore();assert.equal(s.restores,1);G.UI.modal({title:'서재'});
    await finish(receipt(3));assert(G.Shop.has(sku));assert.equal(s.view.title,'서재');
 });
 await test('no account entitlement is not an order rejection, even after restart',async ctx=>{
   await hold(ctx);const {s,G,buy,relaunch}=ctx;
   s.history=receipt(21,false);await G.Store.checkOwned();
   assert(!G.Shop.canBuy(sku));await buy(sku);assert.equal(s.orders,1);
   const next=relaunch();assert(!next.G.Shop.canBuy(sku));
   await next.restore(receipt(22));assert(next.G.Shop.has(sku));assert.equal(next.s.orders,0);
 });
 await test('pending, expired older row, recheck newer success and delayed restore',async ctx=>{
   const {G,s}=ctx;await hold(ctx);const old=await order(ctx,'restore'),recent=await order(ctx,'check');
   await recent(receipt(20));await old(receipt(12,false));
   assert(G.Shop.has(sku));assert.equal(G.Shop.pending().length,0);assert.equal(s.orders,1);
   assert.doesNotMatch(s.view.html,/복원할 내역이 없|이용 종료|승인 대기/);
 });
 await test('restore cannot report empty while pending',async ctx=>{
   await hold(ctx);await ctx.restore(empty());assert.match(ctx.s.last.html,/확인 중|대기/);
   assert.doesNotMatch(ctx.s.last.html,/내역이 없/);assert(!ctx.G.Shop.canBuy(sku));
 });
 await test('unavailable status preserves previous access, enables direct restore',async ctx=>{
   const {G,s,restore}=ctx;
   await restore(info('outfit_2',2));await hold(ctx);s.down=true;
   G.KR19.holdings();await tick();await button(s,'상태 확인');await tick();
   assert.match(s.view.html,/상태를 확인하지 못/);assert(G.Shop.has('outfit:2'));assert(!G.Shop.canBuy(sku));
   s.down=false;s.history=receipt(9);await button(s,'구매 복원');await tick();
   assert.equal(s.orders,1);assert(G.Shop.has(sku));assert(G.Shop.has('outfit:2'));
 });
 await test('invalid restore payload is a failed read, not empty history',async ctx=>{
   await ctx.restore(receipt(4));await ctx.restore({customerInfo:[]});assert(ctx.G.Shop.has(sku));
   assert(ctx.s.last.actions.some(a=>a.label==='다시 복원'));
 });
 await test('verified inactive ends prior rights, history alone does not undo it',async ctx=>{
   const {G,s,restore}=ctx;await restore(receipt(1));await restore(receipt(4,false));
   assert.match(s.last.html,/종료/);assert.doesNotMatch(s.last.html,/환불 완료/);
   await restore({customerInfo:{allPurchasedProductIdentifiers:[pid('outfit_1')]}});
   assert(!G.Shop.has(sku));await restore(receipt(5));assert(G.Shop.has(sku));
   assert.match(s.last.html,/1건/);
 });
 await test('approval vs already owned vs connection interrupted are distinguishable',async ctx=>{
   const {G,buy,s}=ctx;await hold(ctx);s.mode='already';await buy('outfit:2');s.mode='offline';await buy('outfit:3');
   G.KR19.holdings();await tick();assert.match(s.view.html,/승인 대기/);assert.match(s.view.html,/복원 필요/);
   assert.match(s.view.html,/결과 확인 중/);assert.match(s.view.html,/구입 내역/);
   assert(s.view.actions.some(a=>a.label==='구매 복원'));assert.equal(s.orders,3);
 });
 for(const [kind,error,expected] of [['cancelled',{userCancelled:true},/결제 취소/],
     ['not allowed',{data:{readableErrorCode:'PURCHASE_NOT_ALLOWED_ERROR'}},/결제 제한/]]){
   await test('late '+kind+' persists without blocking a new order',async ctx=>{
     const {s,buy,relaunch}=ctx;await delayed(s,buy);s.wait.reject(error);await tick();
     const next=relaunch();next.G.KR19.holdings();await tick();
     assert.match(next.s.view.html,expected);assert(next.G.Shop.canBuy(sku));assert(!next.G.Shop.has(sku));
     assert(await next.buy(sku));assert.equal(next.s.orders,1);
     next.G.KR19.holdings();await tick();assert.doesNotMatch(next.s.view.html,expected);
   });
 }
 await test('late verification failure keeps uncertainty until positive confirmation',async ctx=>{
   const {s,buy,G}=ctx;await delayed(s,buy);
   const bad=receipt(8);bad.customerInfo.entitlements.verification='FAILED';
   s.wait.resolve({productIdentifier:pid('outfit_1'),...bad});await tick();assert(!G.Shop.canBuy(sku));
   assert(!G.Shop.has(sku));s.history=receipt(9);await G.Store.checkOwned();assert(G.Shop.has(sku));assert.equal(s.orders,1);
 });
 await test('unknown result after the timeout never removes the guard',async ctx=>{
   const {s,buy,G,relaunch}=ctx;await delayed(s,buy);s.wait.reject({code:'UNKNOWN'});await tick();
   assert(!G.Shop.canBuy(sku));assert(!relaunch().G.Shop.canBuy(sku));assert.equal(s.orders,1);
 });
 await test('late cancellation cannot erase a listener grant',async ctx=>{
    const {s,buy,G}=ctx;await delayed(s,buy);s.listener(receipt(9));s.wait.reject({userCancelled:true});await tick();
    assert(G.Shop.has(sku));assert(!G.Shop.canBuy(sku));G.KR19.holdings();await tick();assert.doesNotMatch(s.view.html,/결제 취소/);
 });
 await test('stale query failure cannot replace a later screen',async ctx=>{
   const {s,G}=ctx;await hold(ctx);G.KR19.holdings();await tick();const d=defer();s.history=d.promise;
   const pending=button(s,'상태 확인');await tick();G.UI.modal({title:'내 서재'});d.resolve(null);await pending;await tick();
   assert.equal(s.view.title,'내 서재');assert(!G.Shop.canBuy(sku));
 });
 await test('read and restore timeouts keep pending guard and existing rights',async ctx=>{
   const {G,s,restore}=ctx;await restore(info('outfit_2',4));await hold(ctx);
   const lateCheck=await order(ctx,'check'),lateRestore=await order(ctx,'restore');
   s.expire(12000);s.expire(20000);await tick();
   assert(s.view.actions.some(a=>a.label==='다시 복원'));
   await lateCheck(info('outfit_2',8,false));await lateRestore(receipt(9,false));
   assert(G.Shop.has('outfit:2'));assert(!G.Shop.canBuy(sku));assert.equal(s.orders,1);
   s.listener(receipt(11));assert(G.Shop.has(sku));
 });
 await test('pending + newer active then explicit refund recorded exactly once',async ctx=>{
   const {G,s,relaunch}=ctx;await hold(ctx);
   const q=await order(ctx,'check'),r=await order(ctx,'restore');
   s.listener(receipt(8));s.listener(receipt(11,false));await r(receipt(10));await q(receipt(9));
   assert(!G.Shop.has(sku));assert.equal(G.Shop.pending().length,0);assert.equal(G.Shop.ended().length,1);
   assert(!relaunch().G.Shop.has(sku));assert.equal(s.orders,1);
 });
}
console.log({total,fail});if(fail)process.exitCode=1;
