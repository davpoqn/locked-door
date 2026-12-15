// Local-only order lifecycle tests. No account, plugin, network or real clock delays.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {first11} from './edition.mjs';
const root=process.argv[2]||'app',read=f=>fs.readFileSync(root+'/'+f+'.js','utf8');
const source=read('js/screens'),themes=source.slice(source.indexOf('G.Themes ='),source.indexOf('G.Screens ='));
const modules=['themes/catalog','js/save','js/store','js/pricing-kr','js/shop'].map(f=>new vm.Script(read(f),{filename:f}));
const tick=()=>new Promise(r=>setImmediate(r));
const defer=()=>{let resolve,reject;const promise=new Promise((res,rej)=>{resolve=res;reject=rej});return {promise,resolve,reject}};
const clock=n=>new Date(Date.UTC(2032,1,1)+n*1000).toISOString();
const pid=id=>'com.detectivestudy.app.'+id;
function info(id,t,active=true){
 const entry={productIdentifier:pid(id),isActive:active};
 return {customerInfo:{requestDate:clock(t),allPurchasedProductIdentifiers:[pid(id)],
   entitlements:{all:{one:entry},active:active?{one:entry}:{},verification:'VERIFIED'}}};
}
function install(short,storage=new Map(),timers={}){
 const s={orders:0,restores:0,history:{customerInfo:{allPurchasedProductIdentifiers:[]}},mode:'ok',storage,callbacks:new Map(),alerts:[]};
 const G={RELEASE:true,KEYS:{rc:{ios:'mock'}},UI:{esc:String,isOpen:()=>!!s.view,toast:v=>s.alerts.push(v),
   modal:m=>{G.UI.hide();s.view=m},hide:()=>{const v=s.view;s.view=null;v?.close?.()}}};
 const shop={
    configure:async()=>{},getCustomerInfo:async()=>{if(s.down)throw Error('offline');return s.history},
    restorePurchases:async()=>{s.restores++;if(s.restorePending)return s.restorePending.promise;if(s.down)throw Error('offline');return s.history},
    getProducts:async({productIdentifiers})=>{
      if(s.priceFails)throw Error('offline');
      return {products:productIdentifiers.map(identifier=>{const sku=G.Store.skuOf(identifier)||'hint',price=G.Shop.price(sku);
        return {identifier,price,priceString:price+'원',currencyCode:'KRW'}})};
    },
    purchaseStoreProduct:async({product})=>{
      s.orders++;
      if(s.wait)return s.wait.promise;
      if(s.mode==='pending')throw {code:'20',userCancelled:false};
      if(s.mode==='already')throw {code:'6'};
      if(s.mode==='offline')throw {code:'10'};
      if(s.mode==='cancel')throw {userCancelled:true};
      return {productIdentifier:product.identifier,transaction:{transactionIdentifier:'receipt-'+s.orders},
        ...info(product.identifier.slice('com.detectivestudy.app.'.length),s.time||4)};
    },
    addCustomerInfoUpdateListener:async fn=>{s.listener=fn;return 'mock-listener'}
 };
 const addEventListener=(id,fn)=>s.callbacks.set(id,fn);
 const c=vm.createContext({console,G,Capacitor:{isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{Purchases:shop}},
   localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>{if(s.full)throw Error('full');storage.set(k,v)},removeItem:k=>storage.delete(k)},
   addEventListener,document:{addEventListener,readyState:'loading',hidden:false,querySelector:()=>null},clearTimeout,
   setTimeout:(fn,ms)=>setTimeout(fn,ms>=10000?45:Math.min(ms,4)),...timers});
 c.window=c;modules.forEach(m=>m.runInContext(c));if(short)G.CATALOG=G.CATALOG.filter(t=>first11.has(t.id.slice(0,2)));
 vm.runInContext(themes,c);G.Save.load();
 const ids=G.Themes.all().map(t=>t.id);
 if(!G.Themes.chosen().length)assert(G.Themes.choose(ids.slice(0,3)));
 const buy=async sku=>{let ok;await G.Shop.buy(sku,v=>ok=v);s.last=s.view;G.UI.hide();return ok};
 const restore=async data=>{s.history=data;await G.Shop.restore();s.last=s.view;G.UI.hide()};
 const resume=async()=>{s.callbacks.get('visibilitychange')?.();await tick();await tick()};
 return {G,s,ids,buy,restore,resume,relaunch:()=>install(short,storage,timers)};
}
export {install,info,clock,defer,tick,pid};
if(process.argv[1]?.endsWith('check_store189.mjs')){
let total=0,fail=0;
for(const short of install(false).ids.length===19?[false,true]:[true]){
 const n=short?11:19;
 const check=async(name,fn)=>{total++;try{await fn(install(short));console.log('PASS',n,name)}
   catch(e){fail++;console.log('FAIL',n,name,e.message.slice(0,110))}};
 await check('pending approval blocks repeated orders across restarts',async({G,s,buy,relaunch})=>{
   s.mode='pending';assert.equal(await buy('outfit:1'),false);assert(!G.Shop.has('outfit:1'));
   assert.match(s.last?.title||'',/승인/);assert(!G.Shop.canBuy('outfit:1'));
   const next=relaunch();await next.G.Store.refresh();assert(!next.G.Shop.canBuy('outfit:1'));
   await next.buy('outfit:1');assert.equal(next.s.orders,0);assert(await next.buy('outfit:2'));
   next.s.history=info('outfit_1',7);await next.resume();assert(next.G.Shop.has('outfit:1'));
   assert(next.relaunch().G.Shop.has('outfit:1'));
 });
 await check('native call interrupted before JS result',async({s,buy,relaunch})=>{
   s.wait=defer();const buying=buy('outfit:1');await tick();assert.equal(s.orders,1);
   const next=relaunch();await next.G.Store.refresh();
   const protectedOrder=!next.G.Shop.canBuy('outfit:1');
   s.wait.reject({userCancelled:true});await buying;assert(protectedOrder);
 });
 await check('already purchased response triggers reconciliation, no charge again',async({s,buy,G,resume})=>{
   s.mode='already';await buy('outfit:3');await buy('outfit:3');assert.equal(s.orders,1);
   assert(!G.Shop.has('outfit:3'));s.history=info('outfit_3',4);await resume();assert(G.Shop.has('outfit:3'));
 });
 await check('ambiguous network interruption after order',async({s,buy,relaunch})=>{
   s.mode='offline';await buy('outfit:2');const next=relaunch();await next.buy('outfit:2');assert.equal(next.s.orders,0);
 });
 await check('explicit cancel releases only that order',async({s,buy,G})=>{
   s.mode='cancel';assert.equal(await buy('outfit:3'),false);assert(G.Shop.canBuy('outfit:3'));
   s.mode='ok';assert(await buy('outfit:3'));assert.equal(s.orders,2);
 });
 await check('confirmation via customer info listener without resume',async({s,buy,G})=>{
   s.mode='pending';await buy('outfit:1');s.listener?.(info('outfit_1',6).customerInfo);await tick();
   assert(G.Shop.has('outfit:1'));assert(!G.Shop.canBuy('outfit:1'));assert.equal(s.orders,1);
 });
 await check('long native wait, late response and unrelated restoration',async({s,buy,G})=>{
   s.wait=defer();const pending=buy('outfit:5');await new Promise(r=>setTimeout(r,75));
   s.history=info('outfit_1',10);await G.Shop.restore();G.UI.hide();
   const restored=G.Shop.has('outfit:1');s.wait.resolve({productIdentifier:pid('outfit_5'),transaction:{transactionIdentifier:'ok'},...info('outfit_5',11)});
   await pending;await tick();assert(restored);assert(G.Shop.has('outfit:5'));assert.equal(s.orders,1);
 });
 await check('price failure shows holdings and retry, no old price',async({G,s,restore})=>{
   await restore(info('outfit_3',1));await G.Store.refresh();s.priceFails=true;G.KR19.holdings();await tick();
   assert.equal(G.Store.priceText('outfit:4'),'');assert(G.Shop.has('outfit:3'));
   assert(s.view.actions.some(a=>a.label.includes('다시')));assert(!s.view.actions.some(a=>a.label==='소장 안내'));
   s.priceFails=false;s.view.actions.find(a=>a.label.includes('다시')).onClick();await tick();assert(s.view.actions.some(a=>a.label==='소장 안내'));
 });
 await check('new device restore and repeated restore preserve free books and ads',async({G,ids,restore,relaunch})=>{
   const key=G.Store.pidOf('theme:'+ids[3]).split('.').at(-1);
   await restore(info(key,2));await restore(info(key,2));assert.equal(G.Themes.chosen().length,3);assert(G.Shop.adFree(ids[3]));
   assert(!G.Shop.adFree(ids[0]));assert(relaunch().G.Shop.owns(ids[3]));
 });
 await check('restore closed, interruption and retry do not drop existing rights',async({G,s,restore,relaunch})=>{
   await restore(info('outfit_1',1));s.restorePending=defer();const restoring=G.Shop.restore();await tick();
   G.UI.hide();G.UI.modal({title:'선택 화면'});await restoring;assert.equal(s.view.title,'선택 화면');
   const next=relaunch();assert(next.G.Shop.has('outfit:1'));await next.restore(info('outfit_2',4));assert(next.G.Shop.has('outfit:2'));
   assert(next.G.Shop.has('outfit:1'));assert.equal(next.s.orders,0);
 });
 await check('restored entitlement comes back after refund',async({G,restore,relaunch})=>{
   await restore(info('outfit_4',1));await restore(info('outfit_4',4,false));assert(!G.Shop.has('outfit:4'));
   await restore(info('outfit_4',2));assert(!G.Shop.has('outfit:4'));await restore(info('outfit_4',5));
   assert(G.Shop.has('outfit:4'));assert(relaunch().G.Shop.has('outfit:4'));
 });
 await check('explicit refund before a delayed confirmation cannot be replayed',async({G,s,buy,resume})=>{
   s.wait=defer();const waiting=buy('outfit:2');await tick();s.history=info('outfit_2',5,false);await resume();
   s.wait.resolve({productIdentifier:pid('outfit_2'),transaction:{transactionIdentifier:'late'},...info('outfit_2',4)});
   await waiting;assert(!G.Shop.has('outfit:2'));assert(G.Shop.canBuy('outfit:2'));
 });
 await check('no new native order if durable local marker cannot be written',async({s,buy})=>{
   s.full=true;await buy('outfit:4');assert.equal(s.orders,0);
 });
 await check('pending survives progress reset and does not unlock a hint',async({G,s,buy,relaunch})=>{
   s.mode='pending';await buy('outfit:5');G.Save.reset();const next=relaunch();
   assert(!next.G.Shop.canBuy('outfit:5'));assert(!next.G.Shop.has('outfit:5'));assert(next.G.Shop.canBuy('hint:01-yellow-room:1:2'));
 });
 await check('inactive history cannot cancel a pending repurchase',async({s,G,buy,restore})=>{
   await restore(info('outfit_1',1));await restore(info('outfit_1',2,false));
   assert.deepEqual([...G.Shop.ended()],['outfit:1']);s.mode='pending';await buy('outfit:1');
   await restore(info('outfit_1',3,false));assert(!G.Shop.canBuy('outfit:1'));assert(!G.Shop.has('outfit:1'));
   await restore(info('outfit_1',4,true));assert(G.Shop.has('outfit:1'));assert.equal(G.Shop.pending().length,0);assert.equal(G.Shop.ended().length,0);
 });
 await check('missing receipt never presented as a refund',async({G,restore})=>{
   await restore(info('outfit_1',1));await restore({customerInfo:{allPurchasedProductIdentifiers:[]}});
   assert(G.Shop.has('outfit:1'));assert.equal(G.Shop.ended().length,0);
   await restore(info('outfit_4',8,false));assert.equal(G.Shop.ended().length,0);
 });
 await check('store result does not replace a later window',async({G,s})=>{
   s.wait=defer();let active=true;const order=G.Shop.buy('outfit:1',()=>{},undefined,'',()=>active);
   await tick();active=false;G.UI.modal({title:'다른 창'});s.wait.reject({code:'20'});await order;
   assert.equal(s.view.title,'다른 창');assert(!G.Shop.canBuy('outfit:1'));
 });
 await check('status action reconciles a delayed grant without a second order',async({G,s,buy})=>{
   s.mode='pending';await buy('outfit:1');G.KR19.holdings();await tick();
   s.history=info('outfit_1',6);await s.view.actions.find(a=>a.label==='상태 확인').onClick();await tick();
   assert(G.Shop.has('outfit:1'));assert.equal(s.orders,1);assert.equal(G.Shop.pending().length,0);
 });
 await check('retry restoration preserves previous purchases',async({G,s,restore})=>{
   await restore(info('outfit_1',2));s.down=true;await G.Shop.restore();
   s.down=false;s.history=info('outfit_2',3);s.view.actions.find(a=>a.label==='다시 복원').onClick();await tick();
   assert(G.Shop.has('outfit:1'));assert(G.Shop.has('outfit:2'));assert.equal(s.orders,0);
 });
 if(short)continue;
 await check('pending pack blocks just its books, crossing packs and whole editions',async({G,s,buy})=>{
   s.mode='pending';await buy('pack:3:06_09_18');
   for(const id of G.Store.packBooks('pack:3:06_09_18'))assert(!G.Shop.canBuy('theme:'+id));
   for(const sku of ['all19','master','pack:3:06_09_18'])assert(!G.Shop.canBuy(sku));
   for(const sku of ['adfree','pack:3:04_11_16','outfit:3'])assert(G.Shop.canBuy(sku));
 });
 await check('pending master guards access and ad removal until approved',async({G,s,buy,ids})=>{
   s.mode='pending';await buy('master');assert(!G.Shop.owns(ids[4])&&!G.Shop.adFree());
   for(const sku of ['all19','adfree','theme:'+ids[4]])assert(!G.Shop.canBuy(sku));
   assert(G.Shop.canBuy('record:'+ids[4]));
 });
}
console.log({total,fail});if(fail)process.exitCode=1;
}
