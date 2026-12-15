// node tools/check_resonance189.cjs app temp09/pass.json
// node tools/check_resonance190.cjs app temp09/pass.json
// Use actual inventory snapshots and actual Three.js prop geometry. This
// checks timing, ownership and disposal, not rasterization or audibility.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'app');
const cases=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const T=require(path.resolve(root,'vendor/three.min.js'));
const cache={},errors=[],listeners=[];
let at=100,reduce=false;
const pen=()=>new Proxy({measureText:s=>({width:String(s).length*9}),
  createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
  getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]??(()=>{})});
const G={Play:{item:k=>cache[G.Play.cur.themeId][k]},registerRoom:(id,n,r)=>Object.assign(cache[id],r.items||{})};
const doc={hidden:false,createElement:()=>({getContext:pen}),addEventListener:(k,fn)=>{if(k==='visibilitychange')listeners.push(fn)}};
const ctx={G,THREE:T,document:doc,performance:{now:()=>at},matchMedia:()=>({matches:reduce}),
  console:{warn:(...e)=>errors.push(e.join(' ')),error:(...e)=>errors.push(e.join(' '))}};
ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
function run(file){vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file})}
for(const f of ['js/toon.js','js/proplib.js','js/resonance.js'])run(f);
const R=G.Resonance;
const checks={
  '02.6.paper':['unfoldSheet','confession'],
  '10.6.tsurube':['takeStrain','measured'],
  '11.9.wana':['pledgeDate','kashikin','kyojutsu'],
  '16.10.final':['blindAlley','chizu'],
  '14.18.drift':['northwest'],
  '15.12.truth':['lastWreath'],
  '17.6.msg':['readDots'],
  '19.9.date':['datelines']
};
let passed=0,bursts=0,disposed=0;
const transform=group=>{
  const state=[];
  group.traverse(o=>state.push([o.uuid,o.position.toArray(),o.quaternion.toArray(),o.scale.toArray()]));
  return JSON.stringify(state);
};
for(const [key,[kind,item,other]] of Object.entries(checks)){
  const row=cases.rush[key];
  if(!row)continue;
  assert.equal(row.chosen.kind,kind);assert.equal(row.chosen.item,item);
  const [num,n,id]=key.split('.');
  const themeId=fs.readdirSync(path.join(root,'themes')).find(k=>k.startsWith(num+'-'));
  cache[themeId]={};
  run('js/props/'+themeId+'.js');
  if(item){
    if(item==='chizu')run('themes/'+themeId+'/room09.js');
    run('themes/'+themeId+'/room'+n.padStart(2,'0')+'.js');
  }
  const st={inv:[...row.inventory],flags:Object.fromEntries(row.flags.map(f=>[f,true])),seen:Object.fromEntries(row.seen.map(f=>[f,true]))};
  const c=G.Play.cur={n:+n,themeId,st,stage:{cards:[]}};
  const entries=row.props.map(([name,model,visible,seen,opts])=>({
    id:name,visible,opts,p:{model,opts,_id:name,lock:name===row.source?{id}:null},
    group:name===row.chosen.target&&!item&&kind!=='lastWreath'?G.PropLib.build(themeId+':'+model,opts):new T.Group()
  }));
  if(kind==='lastWreath'){
    const opts={hang:true,last:true};
    entries.push({id:row.chosen.detail,p:{model:'wreath-small',opts},group:G.PropLib.build(themeId+':wreath-small',opts),visible:true});
  }
  const d={entries},source=entries.find(e=>e.id===row.source),target=entries.find(e=>e.id===(row.chosen.detail||row.chosen.target));
  const before=JSON.stringify(st),idle=transform(target.group);
  R.start(c,d);
  if(item){
    for(const k of [item,other].filter(Boolean)){
      st.inv=row.inventory.filter(v=>v!==k);
      assert.equal(R.hit(c,source.p)?.staged,false,key+' without '+k);
      R.start(c,d);
    }
    st.inv=[...row.inventory];
    if(kind==='blindAlley'){
      delete st.flags.talk_open;
      assert.equal(R.hit(c,source.p)?.staged,false,key+' before statement');
      st.flags.talk_open=true;R.start(c,d);
    }
  }
  target.group.visible=false;
  assert(!R.hit(c,source.p)?.staged,key+' hidden');target.group.visible=true;
  R.start(c,d);reduce=true;
  assert(R.hit(c,source.p)?.staged);assert(!R.state.running);reduce=false;
  R.clear();
  for(const end of ['expire','hide','remove','reduced','leave']){
    let view,geometry=new Set(),released=0;
    const build=G.PropLib.build;
    if(item)G.PropLib.build=(...args)=>{
      view=build(...args);
      view.traverse(m=>{if(m.geometry)geometry.add(m.geometry)});
      for(const shape of geometry)shape.addEventListener('dispose',()=>released++);
      return view;
    };
    R.start(c,d);
    assert(R.hit(c,source.p)?.staged,key+' '+errors.join('\n'));
    G.PropLib.build=build;
    const shape=view||target.group;
    const sample=()=>{
      let json=transform(shape);
      shape.traverse(o=>{if(o.geometry)json+=JSON.stringify(o.geometry.attributes.position?.array)});
      assert(!json.includes('null'),'nonfinite '+key);
      return json;
    };
    const start=sample();at+=270;R.frame(c,d);
    assert(R.state.running);assert.notEqual(sample(),start,key+' did not move');
    for(let i=0;i<24;i++){assert.equal(R.hit(c,source.p),null);bursts++}
    if(end==='expire')at+=700;
    if(end==='hide'){doc.hidden=true;listeners.forEach(f=>f())}
    if(end==='remove'){
      if(item)st.inv=row.inventory.filter(v=>v!==item);
      else target.visible=false;
    }
    if(end==='reduced')reduce=true;
    if(end==='leave')R.clear();
    R.frame(c,d);
    assert(!R.state.running,key+' '+end);
    target.visible=true;st.inv=[...row.inventory];doc.hidden=false;reduce=false;
    R.clear();
    assert.equal(released,geometry.size);disposed+=released;
    assert.equal(transform(target.group),idle,key+' unrestored');
    assert.equal(JSON.stringify(st),before);
    st.flags[id+'_open']=true;
    R.start(c,d);assert.equal(R.hit(c,source.p),null);assert(!R.state.running);
    delete st.flags[id+'_open'];R.clear();
  }
  console.log('PASS',key,kind);passed++;
}
// Later releases can add other reactions without changing these eight.
assert.equal(passed,cases.rush['10.6.tsurube']?8:4);
assert.deepEqual(errors,[]);
console.log({passed,bursts,disposed});
