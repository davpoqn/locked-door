const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
for(const dir of process.argv.length>2?process.argv.slice(2):['app']){
  const nodes={small:{},p:{},button:{}};
  let card,opened=0;
  const document={createElement:()=>({appendChild(el){this.lastElementChild=el},querySelector(k){return nodes[k]}}),getElementById:()=>({appendChild(x){card=x}})};
  const G={UI:{blocking:()=>false},Play:{},Space:{stand:[2.4,3.95,0]},Inquiry:{open(){opened++}}};
  vm.runInNewContext(fs.readFileSync(dir+'/js/post.js','utf8'),{G,window:{G},document});
  const c=G.Play.cur={themeId:'00-tutorial',n:2,st:{px:4,py:6.6,seen:{}}};
  G.Post.tick(c);
  assert.match(nodes.p.innerHTML,/벤치/);
  c.st.seen.slip=true; G.Post.tick(c);
  assert.match(nodes.p.innerHTML,/분류실/);
  c.n=3;G.Post.tick(c);
  assert.match(nodes.p.innerHTML,/책상/);
  assert.equal(card.lastElementChild.hidden,true);
  c.st.seen.ledger=true;G.Post.tick(c);
  assert.equal(card.lastElementChild.hidden,false);
  card.lastElementChild.onclick();
  assert.equal(opened,1);
  c.st.deductions={'slip ledger':true};G.Post.tick(c);
  assert.equal(card.lastElementChild.hidden,true);
  assert.match(nodes.p.innerHTML,/서랍/);
  G.UI.blocking=()=>true;G.Post.tick(c);
  assert.equal(card.hidden,true);
  console.log('PASS',dir,'stationary investigation, earned notebook shortcut, hidden guide');
}
