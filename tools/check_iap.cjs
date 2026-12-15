// No accounts, store SDKs or network calls. From the repo root: node tools/check_iap.cjs [app]
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const list=JSON.parse(execFileSync(process.execPath,['tools/asc_iap.mjs','--json'],{encoding:'utf8'}));
const root=process.argv[2]||'app';
const run=async()=>{
  let modal, ads=0, calls=0, outcome='success', receipt=[], history=[];
  const storage=new Map();
  const info=pids=>({customerInfo:{allPurchasedProductIdentifiers:pids, nonSubscriptionTransactions:pids.map(productIdentifier=>({productIdentifier}))}});
  const Purchases={
    async configure(){},
    async getProducts({productIdentifiers}) {
      return {products:list.filter(p=>productIdentifiers.includes(p.productId)).map(p=>({
        identifier:p.productId,priceString:'₩'+p.won,price:p.won,currencyCode:'KRW'
      }))};
    },
    async getCustomerInfo(){return info(history);},
    async purchaseStoreProduct({product}) {
      calls++;
      if(outcome==='cancel')throw {userCancelled:true};
      if(outcome==='network')throw new Error('Offline');
      if(outcome==='wrong')return {productIdentifier:'other'};
      if(outcome==='empty')return {};
      return {productIdentifier:product.identifier,transaction:{transactionIdentifier:'test_'+calls}};
    },
    async restorePurchases(){if(outcome==='network')throw new Error('Offline');return info(receipt);}
  };
  function app() {
    const G={RELEASE:true,KEYS:{rc:{ios:'test'}},UI:{
      esc:String,modal:m=>{modal=m},hide:()=>{const m=modal;modal=null;m?.close?.();}
    }};
    const ctx=vm.createContext({G,console,
      document:{readyState:'loading',addEventListener(){}},
      Capacitor:{isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{Purchases}},
      localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
    });
    ctx.window=ctx;
    for (const f of ['themes/catalog','js/save','js/store','js/pricing-kr','js/shop']) {
      vm.runInContext(fs.readFileSync(root+'/'+f+'.js','utf8'),ctx,{filename:f});
    }
    G.Themes={get:G.catalog,chosen:()=>[],all:()=>G.CATALOG};
    G.Save.load();
    return G;
  }
  let G=app();
  const ids=G.CATALOG.map(t=>t.id);
  assert.equal(ids.length,19);
  assert.equal(G.KR19.available(),true);
  assert.equal(G.Shop.price('all19'),44900);
  assert.equal(G.Shop.price('master'),49000);
  assert.equal(G.Shop.price('adfree'),6600);
  assert.equal(G.Shop.price('outfit:5'),1100);
  assert.equal(G.Shop.price('pack:3:01_02_03'),8900);
  const legacy=G.Store.pidOf('all');
  assert.equal(legacy,'com.detectivestudy.app.theme_all');
  assert(!list.find(p=>p.productId===legacy));
  assert.deepEqual([...G.Store.allPids()].sort(),list.map(p=>p.productId).sort());
  assert.equal(list.filter(p=>p.sku.startsWith('outfit:')).length,5);
  assert.equal(list.filter(p=>p.type==='CONSUMABLE').length,1);
  assert(!list.some(p=>p.sku==='answer'));
  assert.equal(G.Store.pidOf('answer:01:1:lock'),null);
  assert(!G.Shop.canBuy('answer:01:1:lock'));
  G.Save.addPurchase('answer:01:1:lock',{tx:'legacy'});
  assert(G.Shop.has('answer:01:1:lock'));
  assert(await G.Store.refresh());
  for(const p of list) {
    assert.equal(G.Store.skuOf(p.productId),p.type==='CONSUMABLE'?null:p.sku);
    assert.equal(G.Shop.priceText(p.sku),'₩'+p.won);
    assert.equal(G.Shop.price(p.sku),p.won);
  }
  let combinations=0;
  for(let i=0;i<17;i++) for(let j=i+1;j<18;j++) for(let k=j+1;k<19;k++) {
    const books=[ids[i],ids[j],ids[k]], sku=G.Store.packSku([...books].reverse());
    const pid=G.Store.pidOf(sku);
    assert.equal(G.Store.skuOf(pid),sku);
    assert.deepEqual([...G.Store.packBooks(sku)],books);
    combinations++;
  }
  assert.equal(combinations,969);
  for(const sku of ['pack:3','pack:3:01_01_02','pack:3:19_18_17','pack:3:01_02_20','pack:3:01_02_00','theme:00-tutorial','outfit:6']){
    assert.equal(G.Store.pidOf(sku),null,sku);
  }
  const buy=async sku=>{
    let result;
    await G.Shop.buy(sku,ok=>{result=ok});
    if(result===undefined)G.UI.hide();
    return result;
  };
  const pack=G.KR19.packs[0];
  for(outcome of ['cancel','network','wrong','empty']){
    // Independent devices: a missing or mismatched result must not invite a retry.
    storage.clear(); G=app();const before=calls;
    assert.equal(await buy(pack),false);
    assert.equal(calls,before+1);
    assert(!G.Shop.has(pack));
    assert.equal(G.Shop.canBuy(pack),outcome==='cancel');
    if(outcome!=='cancel'){
      G=app();assert.equal(await buy(pack),false);assert.equal(calls,before+1);
    }
  }
  storage.clear();G=app();
  outcome='success';
  let n=calls;
  assert.equal(await buy('pack:3:01_02_03'),false); // Unlisted.
  assert.equal(await buy('all'),false);
  assert.equal(calls,n);
  assert.deepEqual(await Promise.all([buy(pack),buy(pack)]),[true,false]);
  assert.equal(calls,n+1);
  assert.equal(await buy(pack),true);
  assert.equal(await buy('theme:'+ids[0]),false);
  assert.equal(calls,n+1);
  assert(G.Shop.adFree(ids[0]));
  assert(!G.Shop.adFree(ids[1]));
  assert.equal(await buy('all19'),true);
  assert(ids.every(id=>G.Shop.owns(id)));
  assert(!G.Shop.adFree(ids[1]));
  assert(G.Shop.adFree(ids[0]));
  assert.equal(await buy('master'),false);
  assert.equal(await buy('adfree'),true);
  assert.equal(await buy('outfit:2'),true);
  G.Save.reset(); G=app();
  assert(G.Shop.has('outfit:2'));
  assert(G.Shop.adFree(ids[1]));
  for(const kind of ['outfit','stage','interpretation','trial','demo','hint']) {
    let got=false;
    await G.Shop.showAd(kind,v=>{got=v;});
    assert(got);
  }
  const restore=async skus=>{
    storage.clear(); G=app(); receipt=skus.map(s=>s==='answer'?'com.detectivestudy.app.answer':G.Store.pidOf(s));
    G.Shop.restore();
    await new Promise(resolve=>setImmediate(resolve));
    return modal.html;
  };
  assert.match(await restore([pack,'outfit:5','hint','answer']),/2건/);
  assert(G.Shop.has('outfit:5'));
  assert.equal(ids.filter(G.Shop.owns).length,3);
  assert(!G.Shop.has('answer') && !G.Shop.has('hint'));
  assert.match(await restore(['all']),/1건/);
  assert(ids.every(id=>G.Shop.adFree(id) && G.Shop.owns(id)));
  await restore(['adfree']);
  assert(!ids.some(G.Shop.owns));assert(G.Shop.adFree());
  await restore(['master']);
  assert(ids.every(id=>G.Shop.owns(id)));assert(G.Shop.adFree());
  await restore(['all19']);
  assert(ids.every(id=>G.Shop.owns(id)));assert(!G.Shop.adFree());
  outcome='network';
  assert.match(await restore(['master']),/연결하지/);assert(!G.Shop.has('master'));
  outcome='success';
  storage.clear(); history=[G.Store.pidOf('master')]; G=app();
  assert(await G.Store.refresh());
  assert(G.Shop.has('master'));
  G.Save.addPurchase('outfit:3',{dev:true});
  assert(!G.Shop.has('outfit:3'));
  console.log('PASS '+root+' · '+list.length+' products, '+combinations+' pack receipt combinations, legacy + new grants, failed purchases, restores and relaunch');
};
run().catch(e=>{console.error(e);process.exitCode=1;});
