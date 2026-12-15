// Run at repository root. Both catalogues are exercised without an actual save.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
const roots=process.argv.slice(2);
for(const root of roots.length?roots:['app']){
  const read=f=>fs.readFileSync(root+'/'+f,'utf8');
  const G={},context=vm.createContext({G});context.window=context;
  for(const file of ['themes/catalog.js','js/frontrow-art.js','js/frontrow.js'])vm.runInContext(read(file),context);
  const orig=G.CATALOG,short=orig.filter(t=>first11.has(t.id.slice(0,2)));
  const f=G.FrontRow;
  assert.equal(Object.keys(G.FrontArt.pieces).length,orig.length);
  for(const t of orig){
    const id=t.id.slice(0,2),a=G.FrontArt.item(id,false),b=G.FrontArt.item(id,true);
    assert.ok(a!==b&&![a,b].some(x=>/undefined|NaN/.test(x)),id);
  }
  assert.equal(short.length,11);
  let outcomes=0;
  for(let a=0;a<15;a++)for(let b=0;b<15;b++){
    const pass=f.aligned([a,b]);
    assert.equal(pass,(a===4&&b===10)||(b===4&&a===10));
    if(pass)outcomes++;
  }
  assert.equal(outcomes,2);
  let flowers=0,stubs=0;
  for(let a=0;a<3;a++){
    for(let b=0;b<5;b++)for(let c=0;c<3;c++)if(f.flowerMatch(a,b,c))flowers++;
    for(const b of [true,false])if(f.ticketMatch(a,b))stubs++;
  }
  assert.equal(flowers,1);assert.equal(stubs,1);
  let count=0;
  G.Save={persist(){count++},data:{themes:{},purchases:{all:true,master:true}}};
  G.Themes={solved(id){
    const t=G.CATALOG.find(t=>t.id===id);
    return t.rooms.every(r=>G.Save.data.themes[id]?.cleared?.[r.n]);
  }};
  const done=(t,at)=>G.Save.data.themes[t.id]={cleared:Object.fromEntries(t.rooms.map(r=>[r.n,{at}]))};
  const sequence=orig.length===19?[orig,short]:[short];
  for(const list of sequence){
    G.CATALOG=list;
    assert.equal(f.collect(),undefined,'purchase alone');
    G.Save.data.themes[list[0].id]={cleared:{[list[0].rooms[0].n]:{at:4}},solved:{at:3}};
    assert.equal(f.collect(),undefined,'incomplete theme');
    let n=0;
    for(const a of list)for(const b of list)for(const c of list){
      if(a===b||a===c||b===c)continue;
      G.Save.data.themes={};delete G.Save.data.frontRow;
      done(c,100);done(a,1);done(b,2);
      const old=JSON.stringify(G.Save.data.themes);
      const p=f.collect();
      assert.equal(p.list.map(x=>x.id).join(','),[a.id,b.id,c.id].join(','));
      assert.equal(p.state.reached,1);assert.equal(p.state.done,0);assert.equal(old,JSON.stringify(G.Save.data.themes));
      n++;
    }
    delete G.Save.data.frontRow;G.Save.data.themes={};
    const rev=[...list].reverse();
    for(const [i,t] of rev.entries()){
      done(t,2000-i);
      const p=f.collect(),prev=count;
      assert.equal(p.state.reached,(i+1===list.length?3:i+1>=(list.length===19?9:6)?2:i+1>=3?1:0));
      assert.equal(p.list.at(-1).id,t.id);
      f.collect();assert.equal(count,prev);
    }
    G.Save.data.frontRow.done=3;
    G.Save.data=JSON.parse(JSON.stringify(G.Save.data));
    delete G.Save.data.themes[rev[0].id];
    assert.equal(f.collect().state.done,3);assert.equal(f.collect().list.length,list.length);
    done(rev[0],9999);assert.equal(f.collect().list.length,list.length);
    if(list.length===11&&orig.length===19){
      G.CATALOG=orig;assert.equal(f.collect().state.done,3,'upgrade keeps completed side story');
      assert.equal(f.collect().list.length,11);
    }
    assert.deepEqual(G.Save.data.purchases,{all:true,master:true});
    delete G.Save.data.frontRow;G.Save.data.themes={};
    console.log('PASS',root,list.length,'books,',n,'ordered starting triples, thresholds, migration, replay, lamp/flower/ticket outcomes');
  }
}
