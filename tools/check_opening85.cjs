const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
for(const dir of process.argv.length>2?process.argv.slice(2):['app']){
  const nodes={small:{},p:{},button:{}};
  let card,modal,room,solved=0;
  const document={createElement:()=>({querySelector(k){return nodes[k]}}),getElementById:()=>({appendChild(x){card=x}})};
  const saved={states:{}};
  const G={Space:{},UI:{blocking:()=>false,modal:m=>{modal=m}},Play:{start:(id,n)=>{room=n}},Save:{theme:()=>saved,persist(){}}};
  vm.runInNewContext(fs.readFileSync(dir+'/js/post.js','utf8'),{G,window:{G},document});
  const c=G.Play.cur={themeId:'00-tutorial',n:2,st:{seen:{}}};
  saved.states[2]=c.st;
  const tap=id=>{c.st.seen[id]=true;assert(G.Post.interact(c,{id,look:'test'},()=>solved++))};
  G.Post.tick(c);
  assert.match(nodes.p.innerHTML,/벤치/);
  tap('entry');assert(!room);
  tap('slip');assert.match(modal.html,/열쇠/);
  G.Post.tick(c);assert.match(nodes.p.innerHTML,/분류실/);
  tap('entry');assert.equal(room,3);
  c.n=3;c.st={seen:{}};
  G.Post.tick(c);assert.match(nodes.p.innerHTML,/책상/);
  tap('ledger');assert.match(modal.actions[0].label,/황동 열쇠/);
  assert(!solved);modal.actions[0].onClick();assert.equal(solved,1);
  G.UI.blocking=()=>true;G.Post.tick(c);assert.equal(card.hidden,true);
  console.log('PASS',dir,'first interaction, retained key, direct use, guided handoff');
}
