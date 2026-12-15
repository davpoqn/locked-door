// node tools/materials190.cjs app [inventory.csv]
// Classify static interactive objects, including their alternate states.
// A classification is not a claim that a prop has already been seen.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(process.argv[2]||'app');
const props={},G={registerRoom:(tid,n,stage)=>{stage.theme=tid;(props[tid]??=[]).push(stage)}};
const gradient={addColorStop(){}},canvas=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]||(()=>{})});
const env=vm.createContext({G,THREE:require(path.join(base,'vendor/three.min.js')),document:{createElement:()=>({getContext:()=>canvas})}});
env.window=env;env.self=env;
const read=f=>fs.readFileSync(path.join(base,f),'utf8');
const run=f=>vm.runInContext(read(f),env,{filename:f});
for(const x of ['toon','proplib','reactions'])run('js/'+x+'.js');
for(const name of fs.readdirSync(path.join(base,'js/props')).filter(n=>n.endsWith('.js')))run('js/props/'+name);
for(const name of fs.readdirSync(path.join(base,'themes')).filter(n=>/^(0[1-9]|1\d)-/.test(n))){
  for(const r of fs.readdirSync(path.join(base,'themes',name)).filter(n=>/^room\d+\.js$/.test(n)))run('themes/'+name+'/'+r);
}
new Function('G','window','document',read('js/foley.js'))(G,{G},{hidden:false});
const f=G.Foley, rows=[],spaces=new Set();
const family={paper:'paper',pencil:'paper',book:'paper',slip:'paper',glass:'glass',pane:'glass',tubeTap:'glass',
  wood:'wood',bead:'wood',drawer:'wood',metal:'metal',clockwork:'metal',key:'metal',switch:'metal',plate:'metal',cloth:'cloth'};
const required={orsat:'tubeTap',soroban:'bead',denpyo:'slip',shikishima:'slip','maryland-packet':'slip'};
const seen=new Set();
for(const [theme,rooms] of Object.entries(props)){
  const counts={theme,rooms:rooms.length,interactive:0,paper:0,glass:0,wood:0,metal:0,cloth:0,other:0,quiet:0};
  for(const room of rooms){
    const scene={room,entries:room.props.map(p=>({p,visible:true,opts:p.opts}))};
    f.start({stage:room,themeId:theme},scene);
    spaces.add(f.profile(room));
    for(const p of room.props.filter(p=>!p.deco)){
      const m=f.contactMaterial(p),model=p.model.split(':').pop();
      if(required[model]){
        assert.equal(m,required[model],theme+' '+model);seen.add(model);
      }
      if(model==='yang-deulchang'&&p.opts?.curtain==='closed')assert.equal(m,'cloth');
      if(model==='person')assert.equal(m,'');
      if(!m)assert.equal(f.material(p),'');
      for(const a of p.actions||[])if(!f.material(p,a))assert.equal(f.contactMaterial(p,a),'','silent intent');
      counts.interactive++;counts[family[m]||(m?'other':'quiet')]++;
    }
  }
  rows.push(counts);
}
f.clear();
assert([11,19].includes(rows.length));
if(rows.length===19)for(const key of Object.keys(required))assert(seen.has(key),key);
if(process.argv[3])fs.writeFileSync(process.argv[3],Object.keys(rows[0]).join(',')+'\n'+rows.map(r=>Object.values(r).join(',')).join('\n')+'\n');
const explicit={tube:['glass','orsat'],beads:['wood','soroban'],punch:['metal','ticket-gate'],drape:['cloth','yang-deulchang'],receipts:['paper','yotaku'],sleeve:['paper','shikishima']};
for(const [kind,[sound,model]] of Object.entries(explicit)){
  assert.equal(f.resolvedSound(sound,{model:'test:'+model}),kind);
  assert.equal(f.resolvedSound('bell',{model}),'bell');
  assert.equal(f.resolvedSound(sound,{}),sound);
}
let total=0,peak=0;
for(const name of [...Object.keys(explicit),'lever','ink','tubeTap','bead','fingerGlass','fingerMetal','fingerWood','verdict']){
  for(const space of spaces){
    const shapes=new Set();
    for(let i=0;i<3;i++){
      const wave=f.render(name,i,space);
      let ss=0;
      for(const v of wave){peak=Math.max(peak,Math.abs(v));ss+=v*v}
      assert(Number.isFinite(ss)&&ss>.001&&Math.abs(wave.at(-1))<.0001,name+' '+space);
      assert.deepEqual(wave,f.render(name,i,space),'seeded waveform');
      shapes.add(ss);total++;
    }
    assert.equal(shapes.size,3,'identical '+name+' '+space);
  }
}
assert(peak<.61);
console.log('PASS',rows.length,'themes',rows.reduce((n,r)=>n+r.rooms,0),'rooms',rows.reduce((n,r)=>n+r.interactive,0),'props',spaces.size,'spaces',total,'versions, peak',peak.toFixed(4));
