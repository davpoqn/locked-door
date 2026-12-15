// Local only. Run from repository root with node tools/check_store187.mjs [app|mobile/www].
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
const root=process.argv[2]||'app';
const src=f=>fs.readFileSync(root+'/'+f+'.js','utf8');
const screens=src('js/screens');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const pause=()=>{let finish;const waiting=new Promise(r=>{finish=r});return {finish,waiting}};
const hour=3600000,when=t=>new Date(Date.UTC(2030,1,1)+t*1000).toISOString();
function receipt(pid,t,isActive=true){
 const row={productIdentifier:pid,isActive,latestPurchaseDate:when(0)};
 return {customerInfo:{requestDate:when(t),allPurchasedProductIdentifiers:[pid],entitlements:{
   all:{test:row},active:isActive?{test:row}:{},verification:'VERIFIED'}}};
}
function app(short){
 const state={history:{customerInfo:{}},restores:0,orders:0,reads:0,prices:new Map(),now:Date.now(),notices:[],callbacks:new Map()};
 const storage=new Map(), listeners=new Map();
 const on=(key,fn)=>listeners.set(key,[...(listeners.get(key)||[]),fn]);
 const emit=key=>listeners.get(key)?.forEach(fn=>fn());
 const UI={modal:m=>{UI.hide();state.view=m},hide:()=>{const old=state.view;state.view=null;old?.close?.()},
  esc:String,toast:s=>state.notices.push(s),isOpen:()=>!!state.view};
 const G={RELEASE:true,KEYS:{rc:{ios:'mock'}},UI};
 const Purchases={
   configure:async()=>{},getCustomerInfo:async()=>state.history,
   getProducts:async({productIdentifiers})=>{
     state.reads++;
     if(state.pendingPrices)return state.pendingPrices.waiting;
     if(state.offline)throw Error('offline');
     return {products:productIdentifiers.map(identifier=>{
        const sku=G.Store.skuOf(identifier)||'hint';
        const price=state.prices.get(identifier)||G.Shop.price(sku);
        return {identifier,price,priceString:Number(price).toLocaleString('ko-KR')+'원',currencyCode:'KRW'};
     })};
   },
   restorePurchases:async()=>{state.restores++;if(state.restorePending)return state.restorePending.waiting;
     if(state.offline)throw Error('offline');return state.restore;},
   purchaseStoreProduct:async({product})=>{
     state.orders++;if(state.pending)return state.pending.waiting;
     return state.result||{productIdentifier:product.identifier,transaction:{transactionIdentifier:'order_'+state.orders}};
   }
 };
 const adListeners=new Map();
 const AdMob={initialize:async()=>{},requestConsentInfo:async()=>({canRequestAds:true}),trackingAuthorizationStatus:async()=>({status:'denied'}),
    prepareInterstitial:async()=>{},prepareRewardVideoAd:async()=>state.adPending?.waiting,
    addListener:(k,cb)=>{adListeners.set(k,cb);return {remove:()=>adListeners.delete(k)}},
    showRewardVideoAd:async()=>{state.ads=(state.ads||0)+1;adListeners.get('onRewardedVideoAdReward')?.({amount:1});
      adListeners.get('onRewardedVideoAdDismissed')?.();return {amount:1}}};
 const c=vm.createContext({G,console,Capacitor:{isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{Purchases,AdMob}},
   localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},addEventListener:on,
   document:{readyState:'loading',addEventListener:on,hidden:false},Date:class extends Date{static now(){return state.now}},
   clearTimeout,setTimeout:(fn,ms)=>{const timer=setTimeout(fn,ms>=8000 && ms<120000 ? 35 : ms);if(ms>=120000)timer.unref();return timer}});
 c.window=c;
 for(const name of ['themes/catalog','js/save','js/store','js/pricing-kr','js/shop','js/atelier','js/sampler'])
   vm.runInContext(src(name),c,{filename:name});
 if(short)G.CATALOG=G.CATALOG.filter(t=>first11.has(t.id.slice(0,2)));
 vm.runInContext(screens.slice(screens.indexOf('G.Themes ='),screens.indexOf('G.Screens =')),c);
 G.Save.load();
 const ids=G.Themes.all().map(t=>t.id);
 const solve=id=>{for(const room of G.Themes.get(id).rooms)G.Save.theme(id).cleared[room.n]={at:1}};
 const restore=async(data)=>{state.restore=data;await G.Shop.restore();UI.hide()};
 const buy=async(sku,...args)=>{let granted;await G.Shop.buy(sku,ok=>{granted=ok},...args);if(granted===undefined)UI.hide();return granted};
 return {G,state,ids,emit,solve,buy,restore,view:()=>state.view};
}
let failures=0;
async function check(label,fn){
 try{await fn();console.log('PASS',label)}
 catch(e){console.log('FAIL',label,e.message);failures++}
}
for(const short of app(false).ids.length===19?[false,true]:[true]){
 const n=short?11:19;
 const test=(label,fn)=>check(n+' '+label,()=>fn(app(short)));
 await test('free choices and ownership are independent',async({G,ids,solve,buy})=>{
   assert.equal(G.Themes.picksLeft(),3);
   assert(G.Themes.choose(ids.slice(0,3)));
   assert.equal(G.Themes.picksLeft(),0);
   assert(await buy('theme:'+ids[3]));
   solve(ids[3]);assert.equal(G.Themes.picksLeft(),0);
   solve(ids[0]);assert.equal(G.Themes.picksLeft(),1);
   assert(!G.Themes.choose([ids[3]]));
   assert(G.Themes.choose([ids[4]]));assert.equal(G.Themes.picksLeft(),0);
   solve(ids[1]);solve(ids[2]);assert.equal(G.Themes.picksLeft(),2);
   G.Save.persist();G.Save.load();assert.equal(G.Themes.picksLeft(),2);assert(G.Shop.adFree(ids[3]));assert(!G.Shop.adFree(ids[4]));
 });
 await test('delayed restore never replaces a newer window',async({G,state,view})=>{
   state.restorePending=pause();const pending=G.Shop.restore();await tick();
   G.UI.hide();G.UI.modal({title:'다른 창'});
   state.restorePending.finish(receipt(G.Store.pidOf('outfit:1'),1));
   await pending;assert(G.Shop.has('outfit:1'));assert.equal(view()?.title,'다른 창');
 });
 await test('restore failure returns once, keeps local access',async({G,restore,state,view})=>{
   await restore(receipt(G.Store.pidOf('outfit:1'),1));state.offline=true;
   let returned=0;await G.Shop.restore(()=>returned++);assert.match(view().html,/연결/);G.UI.hide();
   assert.equal(returned,1);assert(G.Shop.has('outfit:1'));
 });
 await test('owned book never charges an already covered hint',async({G,buy,ids,state})=>{
   G.Save.addPurchase('theme:'+ids[0],{restored:true});
   const sku='hint:'+ids[0]+':1:2';assert(await buy(sku));
   assert.equal(state.orders,0);assert(!G.Shop.has(sku));
 });
 await test('dismiss while ad loads does not play over a different screen',async({G,state,view})=>{
   state.adPending=pause();let granted=false;
   const loading=G.Shop.showAd('trial',ok=>granted=ok);await tick();G.UI.hide();G.UI.modal({title:'다른 창'});
   state.adPending.finish(true);await loading;
   assert.equal(state.ads||0,0);assert(!granted);assert.equal(view()?.title,'다른 창');
 });
 await test('restore during ad loading skips the covered hint',async({G,state,ids})=>{
   state.adPending=pause();let granted=false;
   const loading=G.Shop.showAd('hint',ok=>granted=ok,ids[0]);await tick();
   G.Save.addPurchase('theme:'+ids[0],{restored:true});
   state.adPending.finish(true);await loading;
   assert.equal(state.ads||0,0);assert(granted);
 });
 await test('old product request cannot authorize while a newer quote is pending',async({G,state,buy})=>{
   const sku='outfit:1';await G.Store.refresh();
   const early=state.pendingPrices=pause();const order=buy(sku);await tick();
   const next=state.pendingPrices=pause();const newer=G.Store.refresh(sku);await tick();
   early.finish({products:[]});await tick();next.finish({products:[]});await newer;
   assert.equal(await order,false);assert.equal(state.orders,0);
 });
 await test('response without requestDate cannot create a revoked item',async({G,restore})=>{
   const r=receipt(G.Store.pidOf('outfit:1'),2,false);delete r.customerInfo.requestDate;
   await restore(r);assert(!G.Shop.has('outfit:1'));
 });
 await test('refund while checkout is backgrounded wins against late success',async({G,state,buy,emit})=>{
   const sku='outfit:2',pid=G.Store.pidOf(sku);
   await G.Store.refresh();state.pending=pause();const pending=buy(sku);await tick();
   assert.equal(state.orders,1);state.history=receipt(pid,4,false);emit('visibilitychange');await tick();
   state.pending.finish({productIdentifier:pid,transaction:{transactionIdentifier:'stale'},...receipt(pid,3)});
   assert.equal(await pending,false);assert(!G.Shop.has(sku));G.Save.load();assert(!G.Shop.has(sku));
 });
 await test('refunded receipt cannot replay and genuine repurchase works',async({G,state,buy,restore})=>{
   const sku='outfit:1',pid=G.Store.pidOf(sku),tx='old';
   const order=(id,t)=>({productIdentifier:pid,transaction:{transactionIdentifier:id},...receipt(pid,t)});
   state.result=order(tx,1);assert(await buy(sku));await restore(receipt(pid,2,false));assert(!G.Shop.has(sku));
   state.result=order(tx,1);assert.equal(await buy(sku),false);assert(!G.Shop.has(sku));
   state.result=order('new',3);assert(await buy(sku));assert(G.Shop.has(sku));
   await restore(receipt(pid,2,false));assert(G.Shop.has(sku));
 });
 await test('return during order and cancel after successful ownership sync',async({G,state,emit,buy})=>{
   const sku='outfit:5',pid=G.Store.pidOf(sku);
   await G.Store.refresh();state.pending=pause();const pending=buy(sku);await tick();
   assert.equal(await buy(sku),false);state.history=receipt(pid,3,true);emit('visibilitychange');await tick();
   state.pending.finish({});assert.equal(await pending,true);assert.equal(state.orders,1);assert(G.Shop.has(sku));
 });
 await test('displayed price changed before approval',async({G,state,buy})=>{
   const sku='outfit:1';await G.Store.refresh();
   const old=G.Store.priceText(sku);state.prices.set(G.Store.pidOf(sku),2200);
   assert.equal(await buy(sku,old),false);assert.equal(state.orders,0);
   assert.equal(G.Store.priceText(sku),'2,200원');
   assert(await buy(sku,G.Store.priceText(sku)));assert.equal(state.orders,1);
 });
 await test('price timeout, stale completion, recover after reconnect',async({G,state})=>{
   const sku='outfit:1',id=G.Store.pidOf(sku);await G.Store.refresh();state.pendingPrices=pause();
   const pending=G.Store.refresh(sku);const result=await Promise.race([pending,new Promise(r=>setTimeout(()=>r('hung'),85))]);
   const late=state.pendingPrices;state.pendingPrices=null;await G.Store.refresh(sku);
   late.finish({products:[{identifier:id,priceString:'old'}]});await tick();
   assert.equal(result,false);assert.equal(G.Store.priceText(sku),'1,100원');
 });
 await test('restore timeout does not unlock a late purchase',async({G,state,view,buy})=>{
   state.restorePending=pause();const pending=G.Shop.restore();await tick();
   const result=await Promise.race([pending,new Promise(r=>setTimeout(()=>r('hung'),85))]);
   state.restorePending.finish(receipt(G.Store.pidOf('outfit:3'),5));await tick();
   assert.notEqual(result,'hung');assert(!G.Shop.has('outfit:3'));assert.match(view().html,/연결/);
   G.UI.hide();assert(await buy('outfit:1'));
 });
 await test('exact trial expiry and foreground while wearing a purchased outfit',async({G,state,emit,buy,restore})=>{
   const d=G.Save.data;d.detectiveDress={m:2,f:1};d.dressUntil={1:state.now+6*hour,2:state.now+6*hour};
   state.now+=6*hour-1;assert.equal(G.Atelier.selected('m'),2);assert.equal(G.Atelier.selected('f'),1);
   assert(await buy('outfit:1'));state.now++;emit('visibilitychange');await tick();
   assert.equal(d.detectiveDress.m,0);assert.equal(d.detectiveDress.f,1);
   await restore(receipt(G.Store.pidOf('outfit:1'),4,false));assert.equal(d.detectiveDress.f,0);
 });
 await test('locked chapter remains inside first chapter and blocks stale trial button',async({G,ids,view})=>{
   G.Themes.choose(ids.slice(0,3));const id=ids[5];let started=0,ads=0;
   G.THEME_STAGES={[id]:[{rooms:[1]},{rooms:[2]}]};G.ROOMS={[id]:{1:{}}};G.STAGES={};
   G.Play={start:()=>started++};G.loadRooms=(_,fn)=>fn();G.Shop.showAd=(_,fn)=>{ads++;fn(true)};
   G.Sampler.lockedBook(G.Themes.get(id));const action=view().actions.at(-1);
   G.Save.addPurchase('theme:'+id,{});action.onClick();
   assert.equal(ads,0);assert(!G.Sampler.pass(id));assert.equal(started,1);
   delete G.Save.data.purchases['theme:'+id];assert(!G.Sampler.canEnter(id,2));
 });
 if(short)continue;
 await test('all seven bundles respect ownership, free picks and refund',async()=>{
   for(const pack of app(false).G.KR19.packs){
     const {G,ids,restore}=app(false),books=G.Store.packBooks(pack),sku='theme:'+books[0];
     assert(G.Shop.canBuy(pack));await restore(receipt(G.Store.pidOf(sku),1));assert(!G.Shop.canBuy(pack));
     await restore(receipt(G.Store.pidOf(sku),2,false));assert(G.Shop.canBuy(pack));
     G.Themes.choose([books[1],...ids.filter(id=>!books.includes(id)).slice(0,2)]);assert(!G.Shop.canBuy(pack));
   }
 });
 await test('discount hidden for partial ownership and regional price change',async({G,ids,state,view,restore})=>{
   G.Themes.choose(ids.slice(0,3));G.KR19.preview();await tick();
   assert.match(view().html,/51,500원/);assert.match(view().html,/2,500원/);assert(!view().html.includes('29%'));
   state.prices.set(G.Store.pidOf('master'),51000);G.KR19.preview();await tick();assert(!view().html.includes('2,500원'));
   state.prices.clear();await restore(receipt(G.Store.pidOf('theme:'+ids[4]),1));
   G.KR19.preview();await tick();assert(!view().html.includes('29%'));assert(!view().html.includes('69,300'));assert(!view().html.includes('2,500원'));
 });
}
if(failures)process.exitCode=1;
