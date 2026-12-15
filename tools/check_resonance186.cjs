// node tools/check_resonance186.cjs app [dist/web]
// Behavioural coverage; use check_resonance186.mjs separately for the real prop artwork.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict');
for(const root of process.argv.length>2?process.argv.slice(2):['app']){
  const G={Play:{},Space:{mode:'top'},UI:{isOpen:()=>true},Music:{mix(){}},Themes:{get:()=>({rooms:[]})}};
  const listeners=[],warnings=[],played=[];let now=1,reduced=false;
  const T=require(path.resolve(root,'vendor/three.min.js'));
  const gr={addColorStop(){}};
  const canvas=new Proxy({createLinearGradient:()=>gr,createRadialGradient:()=>gr},{get:(o,k)=>o[k]||(()=>{})});
  const env={G,console:{warn:(...a)=>warnings.push(a.join(' ')),error:(...a)=>warnings.push(a.join(' '))},performance:{now:()=>now},THREE:T,
    document:{hidden:false,addEventListener:(type,fn)=>listeners.push(fn),createElement:()=>({getContext:()=>canvas})},
    setTimeout:()=>{},matchMedia:()=>({matches:reduced})};
  env.window=env;env.self=env;vm.createContext(env);
  const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),env,{filename:f});
  for(const f of ['js/proplib.js','themes/catalog.js','js/mechanism.js','js/fieldwork.js','js/foley.js','js/direction.js','js/resonance.js'])run(f);
  const sound=G.Foley.solve;
  G.Foley.solve=(c,p,phys,impact)=>{played.push(impact);sound(c,p,phys,impact)};
  const empty=()=>G.Resonance.state.last===null&&!G.Resonance.state.running;
  const themes=G.CATALOG.filter(t=>!t.tutorial);
  const effects=[];let rooms=0,count=0;
  for(const t of themes){
    const base='themes/'+t.id+'/';run(base+'index.js');
    for(const n of G.ROOM_INDEX[t.id]){
      run(base+'room'+String(n).padStart(2,'0')+'.js');
      const stage=G.ROOMS[t.id][n];rooms++;
      const entries=stage.props.map((p,i)=>{const id=p._id=p.id||p.model+i;
        const group=new T.Group();
        group.add(new T.Mesh(new T.BoxGeometry(.1,.2,.1),new T.MeshPhongMaterial({color:0x8b7259})));
        return {p,id,group,visible:true,opts:p.opts}});
      const d={room:stage,entries};
      for(const {p} of entries.filter(e=>e.p.lock)){
        count++;
        const c=G.Play.cur={stage,themeId:t.id,n,st:{flags:{},seen:{},inv:[],locks:{}}};
        G.Direction.start(c,d);
        assert(empty());const original=JSON.stringify(c.st);
        G.Direction.cue(c,'doubt');assert(empty());played.length=0;
        G.Direction.solve(c,p,false);G.Direction.solve(c,p,false);G.Direction.conclude(c,p);
        assert.equal(played.length,1);assert.equal(G.Resonance.state.last.target,p._id);
        assert.equal(JSON.stringify(c.st),original);
        G.Direction.clear();assert(empty());
        // The same state can be revisited without rescheduling an already committed event.
        c.st.flags[p.lock.id+'_open']=true;
        G.Direction.start(c,d);G.Direction.solve(c,p,false);assert(empty());assert.equal(played.length,1);G.Direction.clear();
        c.st.flags={};c.st.seen=Object.fromEntries(entries.map(x=>[x.id,true]));
        const before=JSON.stringify(c.st);
        G.Direction.start(c,d);G.Direction.solve(c,p,false);
        const event=G.Resonance.state.last;
        if(event.staged){
          effects.push(event);assert.equal(played.at(-1).source._id,event.target);
          const a=G.Foley.render(event.sound,1,'room');
          assert(a.every(x=>Number.isFinite(x)&&Math.abs(x)<1)&&a.some(x=>Math.abs(x)>.009));
        }
        now+=236;G.Direction.frame(.04,now);
        env.document.hidden=true;listeners.forEach(f=>f());assert.equal(G.Resonance.state.running,false);
        env.document.hidden=false;listeners.forEach(f=>f());
        G.Direction.clear();assert(empty());
        // Once a source is hidden by story progression, no motion or sound may point at it.
        const anchor=entries.find(e=>e.id===event.target);
        if(anchor.p!==p){anchor.visible=false;G.Direction.start(c,d);G.Direction.solve(c,p,false);
          assert.notEqual(G.Resonance.state.last.target,anchor.id);G.Direction.clear();anchor.visible=true}
        reduced=true;G.Direction.start(c,d);G.Direction.solve(c,p,false);
        assert.equal(G.Resonance.state.running,false);G.Direction.clear();reduced=false;
        assert.equal(JSON.stringify(c.st),before);
      }
    }
  }
  const first=themes.length===11;assert.equal(count,first?152:288);
  const keys=[...fs.readFileSync(path.join(root,'js/resonance.js'),'utf8').matchAll(/^    '([\w.]+)':\[/gm)].map(m=>m[1]);
  assert.deepEqual(effects.map(x=>x.key).sort(),keys.sort());
  assert.equal(new Set(effects.map(x=>x.key.slice(0,2))).size,themes.length);
  assert.deepEqual(warnings.slice(0,3),[]);
  console.log('PASS',root,themes.length,'themes',rooms,'rooms',count,'locks',effects.length,'specific responses',new Set(effects.map(x=>x.sound)).size,'sound kinds; disclosure, no replays, restored flags, reduced motion, hide/clear');
}
