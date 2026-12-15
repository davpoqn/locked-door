// No browser, credentials, network or real purchases. Run from repository root.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
import {compare,sample} from './check_registration188.mjs';
import {first11} from './edition.mjs';
const root=process.argv[2]||'app';
const read=f=>fs.readFileSync(root+'/'+f+'.js','utf8');
const plan=JSON.parse(execFileSync(process.execPath,['tools/asc_iap.mjs','--dry','--json'],{encoding:'utf8'}));
const [a,r]=sample(plan);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
let checks=0;
for(const edition of ['full19','first11']){
 const audit=(mutate,problem)=>{
  const x=structuredClone(a),y=structuredClone(r);
  mutate(x,y);const d=compare(edition,x,y,plan);
  assert.equal(d.expected,edition==='full19'?54:28);
  if(problem)assert(d.errors.some(e=>e.problem.includes(problem)),problem);else assert.equal(d.errors.length,0);
  assert(!d.liveVerified);checks++;
 };
 audit(()=>{});
 audit(x=>x.products.shift(),'Apple 누락');
 audit((x,y)=>y.products.shift(),'RevenueCat 누락');
 audit(x=>x.products[0].won=1,'가격');
 audit(x=>x.products[0].type='NON_CONSUMABLE','유형');
 audit((x,y)=>y.products[0].type='NON_CONSUMABLE','유형');
 audit(x=>x.products.push({...x.products[0]}),'중복');
 audit((x,y)=>y.products.push({...y.products[0]}),'중복');
 audit(x=>x.products[0].state='PENDING','승인');
 audit(x=>x.products[0].available=false,'판매');
 audit(x=>x.currency='USD','원화');
 audit((x,y)=>y.store='PLAY_STORE','앱스토어');
 audit((x,y)=>y.complete=false,'전체 페이지');
 audit((x,y)=>y.bundleId='wrong','번들');
 audit((x,y)=>y.products[0].entitlements=['wrong'],'소모성');
 audit((x,y)=>{const rows=y.products.filter(q=>q.store_identifier.includes('outfit_'));rows[0].entitlements=rows[1].entitlements},'고유 권한');
 audit(x=>x.products.push({productId:'com.detectivestudy.app.theme_all',available:true}),'구형 상품');
 audit((x,y)=>y.source='export','섞임');
}
console.log('PASS local registration files',checks);
const scripts=['themes/catalog','js/save','js/store','js/pricing-kr','js/shop'].map(f=>new vm.Script(read(f),{filename:f}));
const screens=read('js/screens'),themes=new vm.Script(screens.slice(screens.indexOf('G.Themes ='),screens.indexOf('G.Screens =')));
function open(short){
 const env={view:null,history:[],reads:0,orders:[],omit:new Set(),bad:'',failing:false};
 const G={RELEASE:true,KEYS:{rc:{ios:'mock'}},UI:{esc:String,modal:m=>{G.UI.hide();env.view=m},
   hide:()=>{const old=env.view;env.view=null;old?.close?.()},isOpen:()=>!!env.view}};
 const store={
   configure:async()=>{},getCustomerInfo:async()=>{
      if(env.failing)throw Error('offline');
      return {customerInfo:{allPurchasedProductIdentifiers:env.history.map(G.Store.pidOf)}};
   },
   getProducts:async({productIdentifiers})=>{
     env.reads++;
     const products=plan.filter(p=>productIdentifiers.includes(p.productId)&&!env.omit.has(p.sku)).map(p=>({
       identifier:p.productId,price:p.won,priceString:p.won.toLocaleString('ko-KR')+'원',currencyCode:'KRW'
     }));
     const p=products[0];
     if(p)switch(env.bad){
       case 'zero':p.price=0;break;case 'none':p.priceString='';break;case 'negative':p.price=-1;break;
       case 'divergent':p.priceString='1원';break;case 'duplicate':products.push({...p});break;case 'currency':delete p.currencyCode;break;
     }
     return {products};
   },
   purchaseStoreProduct:async({product})=>{
     env.orders.push(product.identifier);return {productIdentifier:product.identifier,transaction:{transactionIdentifier:'mock'+env.orders.length}};
   }
 };
 const c=vm.createContext({G,console,setTimeout,clearTimeout,
   localStorage:{getItem:()=>null,setItem:()=>{}},document:{readyState:'loading',addEventListener(){}},
   Capacitor:{isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{Purchases:store}}});
 c.window=c;scripts.forEach(s=>s.runInContext(c));
 if(short)G.CATALOG=G.CATALOG.filter(t=>first11.has(t.id.slice(0,2)));
 themes.runInContext(c);G.Save.load();
 const ids=G.Themes.all().map(t=>t.id);
 const skus=plan.filter(p=>G.Store.allPids().includes(p.productId)).map(p=>p.sku==='hint'?'hint:'+ids[0]+':1:2':p.sku);
 const buy=async(sku,...args)=>{let answer;await G.Shop.buy(sku,ok=>answer=ok,...args);if(answer===undefined)G.UI.hide();return answer};
 return {G,env,ids,skus,buy};
}
for(const short of open(false).ids.length===19?[false,true]:[true]){
 const {G,env,ids,skus,buy}=open(short);
 const all=ids.map(id=>'theme:'+id),packs=short?[]:G.KR19.packs;
 const selected=()=>assert(G.Themes.choose(ids.slice(0,3)));
 const reset=()=>{G.Save.data.purchases={};G.Save.data.shelvesV2={};env.history=[]};
 const hold=skus=>{reset();for(const sku of skus)G.Save.addPurchase(sku,{restored:true})};
 assert.equal(skus.length,short?28:54);
 await G.Store.refresh();
 for(const s of skus)assert.equal(G.Shop.offerPrice(s),'');
 G.KR19.preview();assert(!env.view);
 G.KR19.holdings();assert(!env.view.actions.some(a=>a.label==='소장 안내'));
 assert(!/광고|결제|구매|원\s/.test(env.view.html));
 selected();G.KR19.holdings();await tick();assert(env.view.actions.some(a=>a.label==='소장 안내'));
 assert(!/구매|결제|3,300|44,900|49,000/.test(env.view.html));
 env.omit=new Set(plan.map(p=>p.sku));G.KR19.holdings();await tick();
 assert(!env.view.actions.some(a=>a.label==='소장 안내'));for(const sku of skus)assert(!G.Shop.offerPrice(sku));
 for(const sku of skus)assert.equal(await buy(sku),false);
 env.omit.clear();
 for(env.bad of ['zero','negative','none','divergent','currency','duplicate'])assert.equal(await buy('outfit:1'),false);
 env.bad='';
 for(const invalid of ['record:bad','record:'+ids[0]+':oops','outfit:9','all','pack:3:02_02_03','bogus','hint','hint::1:2','hint:'+ids[0]+':1:1','hint:'+ids[0]+':99:2'])assert(!G.Shop.canBuy(invalid),invalid);
 assert.equal(env.orders.length,0);
 let triples=0;
 for(let i=0;i<ids.length-2;i++)for(let j=i+1;j<ids.length-1;j++)for(let k=j+1;k<ids.length;k++){
   reset();const picks=[ids[i],ids[j],ids[k]];assert(G.Themes.choose(picks));triples++;
   for(const id of ids)assert.equal(G.Shop.canBuy('theme:'+id),!picks.includes(id));
   for(const pack of packs)assert.equal(G.Shop.canBuy(pack),G.Store.packBooks(pack).every(id=>!picks.includes(id)));
 }
 // Independently check all ordered pairs, including both directions of every overlapping bundle.
 let pairs=0;
 for(const have of skus){
   hold([have]);const bundled=have.startsWith('pack:')?G.Store.packBooks(have):have.startsWith('theme:')?[have.slice(6)]:[];
   const global=['adfree','master'].includes(have),full=['master','all19'].includes(have);
   for(const want of skus){
     let ok=want!==have;
     if(want.startsWith('theme:'))ok=!full&&!bundled.includes(want.slice(6));
     if(want.startsWith('pack:'))ok=!full&&G.Store.packBooks(want).every(id=>!bundled.includes(id));
     if(want==='adfree')ok=!global;
     if(want==='master')ok=!global&&!full;
     if(want==='all19')ok=!full;
     if(want.startsWith('hint:'))ok=ok&&!global&&!bundled.includes(ids[0]);
     assert.equal(G.Shop.canBuy(want),ok,have+' -> '+want);
     if(!ok)await buy(want);
     pairs++;
   }
 }
 assert.equal(env.orders.length,0);
 for(const old of ['master','all19','all','adfree']){
   hold([old]);for(const id of ids){assert.equal(G.Shop.owns(id),old!=='adfree');assert.equal(G.Shop.adFree(id),old!=='all19')}
 }
 hold(['all19','adfree']);assert(!G.Shop.canBuy('master'));assert(G.Shop.adFree());
 hold([all[1],'all19']);assert(G.Shop.adFree(ids[1]));assert(!G.Shop.adFree(ids[2]));
 // A remote grant after displaying a price must invalidate all affected orders before the native call.
 reset();selected();const single=all[3];
 env.history=[single];assert(await buy(single));assert(G.Shop.has(single));assert.equal(env.orders.length,0);
 reset();selected();env.failing=true;assert.equal(await buy(single),false);assert.equal(env.orders.length,0);env.failing=false;
 if(!short){
   hold(all.slice(3));selected();
   assert(!G.Shop.canBuy('all19'));assert(!G.Shop.canBuy('master'));assert(G.Shop.canBuy('adfree'));
   assert.equal(await buy('all19'),false);assert.equal(await buy('master'),false);assert.equal(env.orders.length,0);
   reset();selected();env.history=[single];assert.equal(await buy('all19'),false);assert.equal(env.orders.length,0);
   reset();selected();env.history=['adfree'];assert.equal(await buy('master'),false);assert.equal(env.orders.length,0);
   reset();selected();env.history=['pack:3:04_11_16'];assert.equal(await buy(single),false);assert.equal(env.orders.length,0);
   reset();selected();env.omit.add('all19');G.KR19.preview();await tick();assert(!env.view.html.includes('2,500원'));env.omit.clear();
 }
 reset();selected();assert(await buy(single));assert(await buy(single));assert.equal(env.orders.length,1);
 console.log('PASS',ids.length,'books',skus.length,'products',triples,'free selections',pairs,'ordered pairs, invalid/absent, other-device grants, no duplicate orders');
}
