// Feed this the fast-path snapshots from check_resonance189.cjs. This is
// the real prop graph with a simulated renderer. It is not a GPU benchmark.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'app');
const cases=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const T=require(path.resolve(root,'vendor/three.min.js'));
let at=100,reduce=false,stage,frames=[],releases=0,dispatches=0,passes=0;
const errors=[],listeners=[],timers=new Set(),photos=new Set();
const doc={hidden:false,body:{appendChild:o=>{o.isConnected=true;photos.add(o)}},
  createElement:()=>({style:{},remove(){this.isConnected=false;photos.delete(this)},
    getContext:()=>new Proxy({measureText:s=>({width:String(s).length*9}),
      createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
      getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]??(()=>{})})}),
  addEventListener:(k,f)=>{if(k==='visibilitychange')listeners.push(f)}};
const panel={isConnected:true,closest:()=>null,querySelector:()=>null,
  getBoundingClientRect:()=>({width:512,height:230,top:50,bottom:280,left:3,right:515})};
const allocations=new Set(),borrowed=new Set();
function track(asset){
  if(!asset||borrowed.has(asset)||allocations.has(asset))return;
  allocations.add(asset);
  asset.addEventListener('dispose',()=>{allocations.delete(asset);releases++});
}
const lensRenderer={domElement:{width:512,height:512},getContext:()=>({isContextLost:()=>false}),
  render(s){
    track(s.background);
    const transforms=[];
    for(const m of s.children)if(m.geometry){
      track(m.geometry);
      assert(m.matrix.elements.every(Number.isFinite),'invalid transform');
      transforms.push(m.matrix.elements,m.geometry.attributes.position?.version);
    }
    frames.push(JSON.stringify(transforms));
  }};
const G={Play:{},registerRoom:(id,n,r)=>stage=r};
const ctx={G,THREE:T,document:doc,performance:{now:()=>at},matchMedia:()=>({matches:reduce}),
  innerHeight:320,setTimeout:f=>{timers.add(f);return f},clearTimeout:f=>timers.delete(f),
  console:{warn:(...e)=>errors.push(e.join(' ')),error:(...e)=>errors.push(e.join(' '))}};
ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
function run(file){vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file})}
for(const f of ['js/toon.js','js/proplib.js','js/resonance.js'])run(f);
const R=G.Resonance;
const keys={
  '08.4.pack':'retie','12.8.bar':'bendBar','14.19.yuseo':'matEnvelope','15.7.fruit':'matchPod',
  '16.9.accuse':'stripeGap','17.7.henso':'outfitSale','18.8.scene':'handPlan','19.5.genko':'collate'
};
const all=!!cases.rush['14.19.final'];
const protectedKeys=['03.3.lastSample','09.3.report','10.3.memo','10.5.ledger','10.8.truth',
  '11.6.shokai','15.5.how','16.1.when','17.1.amount','18.10.cup'].filter(k=>cases.rush[k]);
assert.equal(protectedKeys.length,all?10:4);
for(const k of protectedKeys)assert.equal(cases.rush[k].chosen.staged,false,k+' unseen evidence');
function pose(g){
  const records=[];
  g.traverse(o=>records.push([o.uuid,o.position.toArray(),o.quaternion.toArray(),o.scale.toArray(),o.visible]));
  return JSON.stringify(records);
}
for(const [key,kind] of Object.entries(keys)){
  const row=cases.rush[key];if(!row)continue;
  for(const route of ['thorough','reverse','rush']){
    const result=cases[route][key];
    assert.equal(result.chosen.kind,kind);assert.equal(result.chosen.target,row.source);
    assert(result.seen.includes(row.source));
  }
  const [num,n,id]=key.split('.');
  const themeId=fs.readdirSync(path.join(root,'themes')).find(f=>f.startsWith(num+'-'));
  run('js/props/'+themeId+'.js');run('themes/'+themeId+'/room'+n.padStart(2,'0')+'.js');
  const p=stage.props.find(v=>v.lock?.id===id);
  const opts=row.props.find(v=>v[0]===row.source)[4];
  const st={inv:[...row.inventory],flags:Object.fromEntries(row.flags.map(k=>[k,true])),seen:Object.fromEntries(row.seen.map(k=>[k,true]))};
  const c=G.Play.cur={themeId,n:+n,stage,st};
  const group=p.model==='common:person'?new T.Group():G.PropLib.build(themeId+':'+p.model,opts);
  const e={p,id:row.source,visible:true,group,opts},d={entries:[e],lensRenderer};
  const rest=pose(group),before=JSON.stringify(st);
  group.traverse(m=>{if(m.geometry)borrowed.add(m.geometry)});
  const cleanup=()=>{
    assert.equal(photos.size+timers.size,0,'photo/timer leak '+key);
    assert.equal(allocations.size,0,'geometry/background leak '+key);
    assert.equal(pose(group),rest,key+' pose');
    assert(!R.state.running,key+' still running');
    assert.equal(JSON.stringify(st),before,'unexpected save '+key);
  };
  R.start(c,d);
  assert.equal(R.show(panel,c,p,550),false);cleanup();
  e.visible=false;assert.equal(R.hit(c,p),null);e.visible=true;
  reduce=true;assert(R.hit(c,p).staged);assert(!R.show(panel,c,p,550));reduce=false;
  R.clear();cleanup();
  for(const end of ['expire','hide','swap','reduced','exit','restart']){
    R.start(c,d);frames=[];
    const impact=R.hit(c,p);
    assert.equal(impact.source,p);assert(impact.sound&&Number.isFinite(impact.delay));
    assert(R.show(panel,c,p,550),key+' no close-up '+errors);
    for(let j=0;j<24;j++){
      assert.equal(R.hit(c,p),null);assert.equal(R.show(panel,c,p,550),false);dispatches++;
    }
    at+=260;R.frame(c,d);
    assert(frames.length>=2&&frames[0]!==frames.at(-1),key+' no moving geometry');
    assert.equal(photos.size,1);
    if(end==='expire')at+=510;
    if(end==='hide'){
      doc.hidden=true;listeners.forEach(f=>f());cleanup();
      doc.hidden=false;listeners.forEach(f=>f());assert.equal(R.hit(c,p),null);
    }
    if(end==='swap')e.group=new T.Group();
    if(end==='reduced')reduce=true;
    if(end==='exit')R.clear();
    if(end==='restart')R.start(c,d);
    R.frame(c,d);cleanup();reduce=false;e.group=group;R.clear();
    st.flags[id+'_open']=true;R.start(c,d);
    assert.equal(R.hit(c,p),null);assert(!R.show(panel,c,p,550));
    delete st.flags[id+'_open'];R.clear();cleanup();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',key,kind);passes++;
}
assert.equal(passes,all?8:4);
console.log({passes,dispatches,releases,unreleased:allocations.size,photos:photos.size,timers:timers.size});
