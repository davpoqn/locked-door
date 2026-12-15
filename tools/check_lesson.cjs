const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
for(const root of process.argv.slice(2)){
  let modal, room, screen;
  const data = {themes:{},tutorial:'skipped'};
  const G = {
    UI:{modal:m=>{modal=m}},
    Play:{start:(id,n)=>{room=n}},
    Screens:{show:id=>{screen=id}},
    Save:{data, persist(){}, resetTheme(id){delete data.themes[id]},
      theme(id){return data.themes[id] ||= {states:{}}}},
    Themes:{chosen:()=>['existing-book'],picksLeft:()=>3}
  };
  const ctx={G,window:{G}};
  for(const f of ['post','tutorial'])vm.runInNewContext(fs.readFileSync(root+'/js/'+f+'.js','utf8'),ctx);
  for(const step of [undefined,0,1,2]){
    data.mailStep=step;
    assert(G.Tutorial.offer());assert.equal(room,2);
    assert.equal(data.postLesson,'started');assert.equal(data.mailStep,undefined);
  }

  assert(G.Tutorial.offer());assert.equal(room,2);
  const rooms=G.Save.theme('00-tutorial').states;
  rooms[2]={seen:{slip:true}};
  rooms[3]={seen:{ledger:true}};
  G.Post.exit(false);assert.equal(screen,'library');
  assert(G.Tutorial.offer());assert.equal(room,3);
  assert.equal(rooms[3].seen.ledger,true);
  G.Post.exit(true);assert.equal(data.postLesson,'done');
  assert.equal(G.Tutorial.offer(),false);assert.equal(data.mailStep,undefined);
  modal.close();assert.equal(G.Screens.afterPractice,true);
  console.log('PASS',root,'mandatory lesson, interrupted return, completion, repeat visits');
}
