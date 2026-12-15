// node tools/check_resonance189.cjs app [output.json] [reference.json]
// Reuse the exact room traversal. Observe a successful lock *before* its
// inventory/visibility changes. No mass discovery or room state shortcuts.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const original=fs.readFileSync(path.join(__dirname,'check_passage188.cjs'),'utf8');
const at='   locks.add(p.lock.id);';
assert(original.includes(at),'Lock boundary moved');
const patch=original.replace(at,'   onSubmit({G,ctx,run,c,p,strategy,events});\n'+at)
  .replace(/if\(process\.argv\[3\]\)fs\.writeFileSync\(process.argv\[3\].*$/m,'')+'\nreturn report;';
const rules=fs.readFileSync(path.resolve(process.argv[2]||'app','js/resonance.js'),'utf8');
const expected=Object.fromEntries(Array.from(rules.matchAll(/^    '([\w.]+)':\['([\w ]+)'/gm),m=>[m[1],m[2].split(' ')]));
const result={};
function onSubmit({G,ctx,run,c,p,strategy,events}){
  const key=c.themeId.slice(0,2)+'.'+c.n+'.'+p.lock.id;
  if(!expected[key])return;
  if(!G.Resonance)run('js/resonance.js');
  const st=c.st,flags=st.flags,seen=st.seen;
  const entries=c.stage.props.map(prop=>{
    const visible=(!prop.if||G.Play.cond(prop.if))&&!(prop.take&&flags['got_'+prop.take]);
    const opts={...prop.opts};
    for(const [k,v] of Object.entries(prop.state||{}))opts[k]=typeof v==='function'?v(st):G.Play.cond(v);
    return {id:prop._id,visible,group:{visible},p:prop,opts};
  });
  const inspect=(source,candidate)=>{
    const before=JSON.stringify(c.st);
    const prev=ctx.matchMedia;ctx.matchMedia=()=>({matches:true});
    try{
      G.Resonance.start(c,{entries:candidate});
      const impact=G.Resonance.hit(c,source);
      const event=G.Resonance.state.last;
      if(event){
        const e=candidate.find(x=>x.id===event.target);
        assert(e&&e.visible&&e.group.visible,key+' invisible');
        assert(e.p===source||seen[e.id]||e.p.lock&&flags[e.p.lock.id+'_open'],key+' unseen '+e.id);
        assert.equal(impact.source,e.p,key+' sound mismatch');
        assert.equal(G.Resonance.hit(c,source),null,key+' duplicate');
      }
      assert.equal(JSON.stringify(c.st),before,key+' save mutation');
      return event;
    }finally{G.Resonance.clear();ctx.matchMedia=prev}
  };
  const chosen=inspect(p,entries);
  if(strategy==='rush'){
    const substitutes={'02.7.final':'deskEdit','06.1.rise':'threshold','06.11.door':'briefs','09.9.final':'completedTimeline'};
    if(substitutes[key]&&!expected[key].some(id=>seen[id])){
      assert.equal(chosen.kind,substitutes[key],key+' missed observed substitute');
      assert(chosen.staged);
      const hidden=entries.map(x=>x.id===chosen.target?{...x,visible:false}:x);
      assert.notEqual(inspect(p,hidden)?.target,chosen.target,key+' stale target');
    }
    if(key==='11.6.shokai'&&!(seen.hara&&(seen.daicho||seen.hyaku&&seen.juu)))
      assert(!chosen.staged,'No receipt amounts without both sources');
    if(key==='18.10.cup'&&!seen.kayocup){
      // A cup from the opposite place setting would imply the wrong answer.
      const old=seen.pikacup;seen.pikacup=true;
      try{assert(!inspect(p,entries).staged,'wrong cup')}finally{
        if(old===undefined)delete seen.pikacup;else seen.pikacup=old;
      }
    }
  }
  const sources=entries.filter(e=>e.p===p||expected[key].includes(e.id)||e.visible&&seen[e.id]);
  const stats=(result[strategy]??={});
  stats[key]={key,chosen,source:p._id,candidates:expected[key],
    props:sources.map(e=>[e.id,e.p.model,e.visible,!!seen[e.id],e.opts]),
    flags:Object.keys(flags).filter(k=>flags[k]),inventory:[...st.inv],phase:st.phase||'',
    seen:Object.keys(seen).filter(k=>seen[k]),events:events.slice()};
}
const routes=new Function('require','process','onSubmit',patch)(require,process,onSubmit);
if(process.argv[4]){
  const reference=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
  for(const [strategy,rows] of Object.entries(routes)){
    const matches=rows.filter(r=>JSON.stringify(reference[strategy].find(x=>x.key===r.key)?.events)===JSON.stringify(r.events));
    console.log(strategy,'same room actions as reference',matches.length,'of',rows.length);
  }
}
for(const [which,rows] of Object.entries(result)){
  const absent=Object.keys(expected).filter(k=>!rows[k]);
  const fallback=Object.values(rows).filter(x=>!x.chosen?.staged).map(x=>x.key);
  const secondary=Object.values(rows).filter(x=>x.chosen?.staged&&x.chosen.target!==x.candidates[0]).map(x=>x.key+'='+x.chosen.target);
  console.log(which,'available',Object.keys(rows).length,'unplayed',absent.join(' '),'generic',fallback.join(' '),'alternate',secondary.join(' '));
  assert.equal(absent.length,0);
  if(which!=='rush')assert.equal(fallback.length,0);
}
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(result,null,2));
