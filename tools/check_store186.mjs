// Local stubs only. node tools/check_store186.mjs [app|mobile/www]
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {first11} from './edition.mjs';
const root=process.argv[2]||'app', read=f=>fs.readFileSync(root+'/'+f,'utf8');
const plan=JSON.parse(execFileSync(process.execPath,['tools/asc_iap.mjs','--dry','--json'],{encoding:'utf8'}));
const prefix='com.detectivestudy.app.';
const tick=()=>new Promise(r=>setImmediate(r));
const when=n=>new Date(Date.UTC(2032,1,1)+n*60000).toISOString();
function receipt(ids,n=0,states={}){
  const all=Object.fromEntries(Object.entries(states).map(([id,active])=>['test_'+id,{productIdentifier:prefix+id,isActive:active,latestPurchaseDate:when(0)}]));
  const active=Object.fromEntries(Object.entries(all).filter(([,entry])=>entry.isActive));
  return {customerInfo:{requestDate:when(n),allPurchasedProductIdentifiers:ids.map(id=>prefix+id),
    nonSubscriptionTransactions:ids.map(id=>({productIdentifier:prefix+id,purchaseDate:when(0)})),entitlements:{all,active,verification:'VERIFIED'}}};
}
function run(subset){
  const storage=new Map(),listeners=new Map(),adEvents=new Map();
  let modal;
  const test={history:receipt([]),restore:receipt([]),orders:0,restores:0,adCount:0,mode:'ok',rev:0};
  const Purchases={configure:async()=>{},getProducts:async({productIdentifiers})=>{
    if(test.mode==='offline')throw Error('offline');
    return {products:plan.filter(p=>productIdentifiers.includes(p.productId)&&p.productId!==test.omit).map(p=>({identifier:p.productId,priceString:p.won+'원',price:p.won,currencyCode:'KRW'}))};
  },getCustomerInfo:async()=>test.history,restorePurchases:async()=>{test.restores++;if(test.mode==='offline')throw Error('offline');return test.restore},
  purchaseStoreProduct:async({product})=>{
    test.orders++;
    if(test.mode==='cancel')throw {userCancelled:true};
    if(test.mode==='offline')throw Error('offline');
    if(test.mode==='empty')return {};
    const id=product.identifier;
    if(test.mode==='inactive')return {productIdentifier:id,...receipt([id.slice(prefix.length)],2,{[id.slice(prefix.length)]:false})};
    return {productIdentifier:id,transaction:{productIdentifier:test.mode==='wrong'?prefix+'bogus':id,transactionIdentifier:test.tx||'order_'+test.orders}};
  }};
  const AdMob={initialize:async()=>{},requestConsentInfo:async()=>({canRequestAds:true}),
    trackingAuthorizationStatus:async()=>({status:'denied'}),prepareInterstitial:async()=>{},prepareRewardVideoAd:async()=>{},
    addListener:(k,fn)=>{adEvents.set(k,fn);return Promise.resolve({remove(){adEvents.delete(k)}})},
    showRewardVideoAd:async()=>{
      test.adCount++;
      if(test.mode==='reject')throw Error('network');
      if(test.mode==='reward')adEvents.get('onRewardedVideoAdReward')?.({amount:1,type:'reward'});
      adEvents.get('onRewardedVideoAdDismissed')?.();
      return {};
    }
  };
  const G={RELEASE:true,KEYS:{rc:{ios:'mock'}},UI:{esc:String,modal:m=>{modal=m},hide:()=>{const m=modal;modal=null;m?.close?.()}}};
  const context=vm.createContext({G,console,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    Capacitor:{isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{Purchases,AdMob}},
    document:{readyState:'loading',addEventListener:(k,fn)=>listeners.set(k,fn)},
    setTimeout:(f,n)=>setTimeout(f,n>=500?Math.min(n,600):Math.min(n,5)),clearTimeout});
  context.window=context;
  for(const f of ['themes/catalog','js/save','js/store','js/pricing-kr','js/shop','js/sampler'])vm.runInContext(read(f+'.js'),context);
  if(subset)G.CATALOG=G.CATALOG.filter(t=>first11.has(t.id.slice(0,2)));
  const screens=read('js/screens.js');
  vm.runInContext(screens.slice(screens.indexOf('G.Themes ='),screens.indexOf('G.Screens =')),context);
  G.Save.load();
  const buy=async sku=>{
    let ok;
    await G.Shop.buy(sku,v=>ok=v);
    if(ok===undefined)G.UI.hide();
    return ok;
  };
  const restore=async (r)=>{test.restore=r;G.Shop.restore();await tick();return modal?.html};
  return {G,test,buy,restore,adEvents,listeners};
}
const full=run(false).G.CATALOG.length===19;
const subset=run(true);
const fail=[];
async function scenario(id,fn){
  try{await fn();console.log('PASS',id)}catch(e){console.error('FAIL',id,e.message);fail.push(id)}
}
await scenario('first11 mixed pack rights',async()=>{
 const {G,restore}=subset;
 await restore(receipt(['pack3_02_05_09','pack3_04_11_16','pack3_03_10_15']));
 assert.deepEqual([...G.Themes.all().filter(t=>G.Shop.owns(t.id)).map(t=>t.id.slice(0,2))],['02','04','09','11','16']);
 assert.equal(G.Themes.picksLeft(),3);assert(!G.Shop.adFree('01-yellow-room'));
 assert.equal(G.Store.skuOf(prefix+'pack3_01_01_05'),null);
 assert.equal(G.Store.skuOf(prefix+'pack3_01_04_20'),null);
 assert.equal(G.Store.skuOf(prefix+'pack3_09_05_02'),null);
 assert.equal(G.Store.allPids().length,28);
 assert(!G.Store.allPids().some(id=>id.includes('pack3_')||id.endsWith('master')||id.endsWith('theme_all_19')));
});
await scenario('ad empty reward result',async()=>{
 const {G,test}=run(false);
 assert.equal(await G.Store.showAd('hint',500),false);
 assert.equal(test.adCount,1);
});
await scenario('ad in flight + practice bypass',async()=>{
 const {G,test,adEvents}=run(false);
 test.mode='reward';
 const out=await Promise.all([G.Store.showAd('hint',500),G.Store.showAd('hint',500)]);
 assert.equal(out.filter(Boolean).length,1);assert.equal(test.adCount,1);assert.equal(adEvents.size,0);
 assert.equal(await G.Store.showAd('demo',100),true);assert.equal(test.adCount,1);
});
await scenario('stale price after failed refresh',async()=>{
 const {G,test}=run(false);assert(await G.Store.refresh());assert(G.Store.priceText('outfit:1'));
 test.mode='offline';assert(!await G.Store.refresh());assert.equal(G.Store.priceText('outfit:1'),'');
});
await scenario('transaction mismatch and replay',async()=>{
 const {test,buy,G}=run(false);test.mode='wrong';assert.equal(await buy('outfit:1'),false);
 assert(!G.Shop.canBuy('outfit:1'));
 test.mode='inactive';assert.equal(await buy('outfit:2'),false);assert.equal(test.orders,2);
 test.mode='ok';test.tx='replay';
 assert.equal(await buy('hint:01-yellow-room:1:2'),true);assert.equal(await buy('hint:01-yellow-room:1:3'),false);
 assert(!G.Shop.has('hint:01-yellow-room:1:3'));
});
await scenario('explicit inactive, historical and active status',async()=>{
 const {G,restore,test}=run(false);
 const ids=['master','outfit_1','theme_01_yellow_room'];
 await restore(receipt(ids,1,{master:true,outfit_1:true}));
 assert(G.Shop.has('master'));assert(G.Shop.has('outfit:1'));
 test.mode='offline';await restore(receipt([],2));assert(G.Shop.has('master'));
 test.mode='ok';await restore(receipt([],3));assert(G.Shop.has('master'));
 await restore(receipt(ids,4,{master:false,outfit_1:true}));
 assert(!G.Shop.has('master'));assert(!G.Shop.adFree());
 assert(G.Shop.adFree('01-yellow-room'));assert(G.Shop.has('outfit:1'));
 G.Save.reset();G.Save.load();
 await restore(receipt(ids,1,{master:true}));assert(!G.Shop.has('master'));
 await restore(receipt(ids,5));assert(!G.Shop.has('master'));
 await restore(receipt(ids,6,{master:true}));assert(G.Shop.has('master'));
});
await scenario('failed verification',async()=>{
 const {G,restore}=run(false);const r=receipt(['master'],1,{master:true});
 r.customerInfo.entitlements.verification='FAILED';await restore(r);
 assert(!G.Shop.has('master'));
 r.customerInfo.entitlements.verification='VERIFIED';
 r.customerInfo.entitlements.all.test_master.verification='FAILED';await restore(r);
 assert(!G.Shop.has('master'));
});
await scenario('ignore outdated inactive and foreground refresh',async()=>{
 const {G,restore,test,listeners}=run(false);const ids=['outfit_2'];
 await restore(receipt(ids,4,{outfit_2:true}));assert(G.Shop.has('outfit:2'));
 await restore(receipt(ids,3,{outfit_2:false}));assert(G.Shop.has('outfit:2'));
 test.history=receipt(ids,5,{outfit_2:false});listeners.get('visibilitychange')();await tick();
 assert(!G.Shop.has('outfit:2'));
 test.history=receipt(ids,6,{outfit_2:true});listeners.get('visibilitychange')();await tick();
 assert(G.Shop.has('outfit:2'));
});
await scenario('unavailable product and failed ad',async()=>{
 const {G,test,buy}=run(true);
 test.omit=prefix+'outfit_1';assert.equal(await buy('outfit:1'),false);
 assert.equal(test.orders,0);
 test.mode='reject';assert.equal(await G.Store.showAd('hint',500),null);
 assert.equal(await G.Store.showAd('unsupported',500),null);assert.equal(test.adCount,1);
});
await scenario('manual restore double tap',async()=>{
 const {G,test}=run(false);G.Shop.restore();G.Shop.restore();await tick();assert.equal(test.restores,1);
});
await scenario('active entitlement without a history row',async()=>{
 const {G,restore}=run(false);
 await restore(receipt([],1,{outfit_1:true}));assert(G.Shop.has('outfit:1'));
 await restore(receipt([],2,{outfit_1:false}));assert(!G.Shop.has('outfit:1'));
 await restore(receipt([],1,{outfit_1:true}));assert(!G.Shop.has('outfit:1'));
});
await scenario('approved KR prices',async()=>{
 const prices={theme_all_19:44900,master:49000,adfree:6600,hint:1100};
 assert.equal(new Set(plan.map(p=>p.productId)).size,54);
 for(const row of plan){
   assert(row.productId.startsWith(prefix));
   const tail=row.productId.slice(prefix.length);
   const price=prices[tail]??(/^theme_\d\d_/.test(tail)?3300:/^pack3_/.test(tail)?8900:/^(outfit_|record_)/.test(tail)?1100:0);
   assert(price>0);assert.equal(row.won,price,tail);
 }
});
await scenario('edition catalogue and orders',async()=>{
 for(const use11 of full?[false,true]:[true]){
   const all=run(use11).G.Store.allPids();assert.equal(all.length,use11?28:54);
   for(const pid of all){
     const p=plan.find(x=>x.productId===pid);assert(p);
     const {G,buy,test}=run(use11);const sku=p.sku==='hint'?'hint:01-yellow-room:1:2':p.sku;
     assert.equal(G.Shop.price(sku),p.won,sku);
     assert(await buy(sku),sku);assert(await buy(sku));assert.equal(test.orders,1);
     G.Save.reset();G.Save.load();assert(G.Shop.has(sku));
   }
   const {G,restore}=run(use11);
   const old=receipt([...all.map(id=>id.slice(prefix.length)),'theme_all','answer','hint','unknown']);
   await restore(old);const saved=Object.keys(G.Save.data.purchases||{}).length;
   assert.equal(saved,all.length);await restore(old);assert.equal(Object.keys(G.Save.data.purchases||{}).length,saved);
   assert(G.Shop.has('all')&&G.Shop.adFree());assert(!G.Shop.has('answer')&&!G.Shop.has('hint'));
 }
});
if(fail.length){console.error(fail);process.exitCode=1}
