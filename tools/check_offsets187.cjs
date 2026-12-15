const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
// Probe the model in an isolated VM. No in-game access to solutions.
for(const root of process.argv.length>2?process.argv.slice(2):['app']){
 const G={UI:{esc:String}},ctx=vm.createContext({G});ctx.window=ctx;ctx.self=ctx;
 const run=f=>vm.runInContext(fs.readFileSync(root+'/'+f,'utf8').replace('return {modeOf,info,mount,lesson};','return {modeOf,info,mount,lesson,model};'),ctx,{filename:f});
 run('themes/catalog.js');run('js/reconstruction187.js');
 const results=[];let probes=0;
 for(const {id} of G.CATALOG.filter(t=>!t.tutorial&&!t.legacy)){
  for(const f of fs.readdirSync(root+'/themes/'+id).filter(x=>/^room\d+\.js$/.test(x)))run('themes/'+id+'/'+f);
  for(const [n,r]of Object.entries(G.ROOMS[id]))for(const p of r.props){
   const L=p.lock;if(!L)continue;
   const R=G.Recon187,key=id.slice(0,2)+'.'+n+'.'+L.id,axes=R.info(key)?.[3];if(!axes)continue;
   const opt=j=>L.slotOptions?.[j]||L.options||[...'0123456789'];
   const states={initial:axes.map(a=>a[3]),min:axes.map(a=>a[1]),max:axes.map(a=>a[2]),mid:axes.map(a=>Math.round((a[1]+a[2])/2))};
   for(const k of [-1,1]){
    states['sameStep'+k]=axes.map(a=>Math.max(a[1],Math.min(a[2],a[3]+k)));
    for(let i=0;i<axes.length;i++)states['oneStep'+k+'@'+i]=axes.map((a,j)=>Math.max(a[1],Math.min(a[2],a[3]+(i===j?k:0))));
   }
   const correct=[],observations=new Set(),target=Array.isArray(L.answer)?Array.from(L.answer).join(''):String(L.answer);
   const device=R.model(key,states.initial,0,{},opt).tool;
   if(device){
     // An arbitrary single motion must not hit the target from the starting pose.
     // Every input detector returns only one changed axis per gesture.
     const check=([i,value])=>{
       const v=states.initial.slice();
       v[i]=Math.max(axes[i][1],Math.min(axes[i][2],value));
       const hit=R.model(key,v,i,{},opt).record?.join('');
       assert.notEqual(hit,target,key+' single gesture '+v);
       probes++;
     };
     for(const [,i,n,wrap] of device.actions){
       const value=states.initial[i]+n;
       check([i,wrap&&value>axes[i][2]?axes[i][1]:value]);
     }
     for(const x of [16,50,96,135,185,235,285])for(const y of [22,66,119,139]){
       check(device.move({x,y,drag:false},x,y));
       for(const u of [2,90,198,318])for(const w of [3,80,151])
         check(device.move({x,y,drag:true},u,w));
     }
   }
   for(const [s,v]of Object.entries(states)){
    const result=R.model(key,v,0,{},opt);
    if(result.record&&result.record.join('')===target)correct.push(s);
    if(result.record)observations.add(result.record.join(''));
   }
   results.push([key,correct,observations.size]);
  }
 }
 assert.equal(results.length,G.CATALOG.length);
 assert.deepEqual(results.filter(r=>r[1].length),[], 'The initial settings or a repeated gesture solved a model');
 assert.deepEqual(results.filter(r=>r[2]===1),[],'Model with no visible effect');
 console.log(root,results.length,'cases, immediate matches',JSON.stringify(results.filter(r=>r[1].length)),'unchanged',JSON.stringify(results.filter(r=>r[2]===1).map(r=>r[0])),probes,'gesture probes');
}
