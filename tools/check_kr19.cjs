const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const G = { WEBTEST:true, Themes:{ all:()=>G.CATALOG } };
const ctx = vm.createContext({G,window:{G}});
for(const file of ['pricing-kr','shop']) vm.runInContext(fs.readFileSync('app/js/'+file+'.js','utf8'),ctx);
G.CATALOG = Array.from({length:19},()=>({}));
assert.ok(G.KR19.available());
for (const [id,amount,base,percent] of [['theme',3300,3300,0],['pack:3',8900,9900,10],['all',44900,62700,28],['adfree',6600,6600,0],['master',49000,69300,29]]) {
  const q = G.KR19.quote(id);
  assert.deepEqual([q.amount,q.base,q.percent,q.saved],[amount,base,percent,base-amount]);
  assert.equal(G.Shop.price(id==='theme'?'theme:01-yellow-room':id),amount);
}
assert.equal(G.Shop.price('pack:5'),undefined);
assert.equal(G.Shop.price('hint:01:1:3'),1100);
assert.equal(G.Shop.price('answer:01:2:a'),2200);
G.RELEASE=true;
assert.equal(G.KR19.available(),false);
G.RELEASE=false;G.CATALOG.length=11;
assert.equal(G.KR19.available(),false);
assert.equal(G.Shop.price('master'),undefined);
assert.equal(G.Shop.price('all'),undefined); // 11편판에는 19편 상품을 판매하지 않는다.
assert.equal(G.Shop.price('all19'),undefined);
console.log('PASS KR19 pricing, savings, edition and release guards');
