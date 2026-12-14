// Run from repository root after building either edition, e.g. node tools/check_honors.mjs mobile/www
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=process.argv[2]||'app';
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const saved={};
const G={Save:{data:{},theme:id=>saved[id]??={states:{},cleared:{}}},UI:{esc:String}};
const context=vm.createContext({G});context.window=context;
vm.runInContext(read('themes/catalog.js'),context);
G.Themes={solved:id=>G.CATALOG.find(t=>t.id===id).rooms.every(r=>G.Save.theme(id).cleared[r.n])};
for(const f of ['js/medal.js','js/honors.js'])vm.runInContext(read(f),context);
const H=G.Honors,medal=G.Medal.progress;
const list=G.CATALOG.filter(t=>!t.tutorial&&!t.legacy);
assert.ok([11,19].includes(list.length));
assert.equal(medal().total,list.length);
assert.equal(medal().count,0);
for(const [i,t] of list.entries()){
  assert.ok(Number.isInteger(t.diff)&&t.diff>=1&&t.diff<=5);
  assert.ok(H.level(t).includes('★'.repeat(t.diff)));
  const s=G.Save.theme(t.id),n=t.rooms[0].n;
  for(const [h,p] of [5,4.5,4,3,2,1,1].entries()){
    s.states[n]={hints:h,wrong:100};
    assert.equal(H.summary(t).score,p);
    assert.equal(H.summary(t).hints,h);
  }
  for(const r of t.rooms.slice(0,-1))s.cleared[r.n]={hints:0,stars:1,wrong:99};
  assert.equal(medal().count,i);
  s.cleared[n].hints=1;
  s.cleared[t.rooms.at(-1).n]={hints:1};
  assert.equal(H.summary(t).score,4);
  assert.equal(medal().count,i+1);
  assert.ok(medal().earned(i));
  assert.ok(H.record(t).includes('4점'));
  assert.ok(H.result(t,n).includes('완결'));
}
assert.equal(medal().season,false);
G.Save.data.medal={s1:1};
assert.equal(medal().season,true);
console.log('PASS',dir,list.length,'books: ratings, hints, ribbons, season');
