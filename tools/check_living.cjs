// node tools/check_living.cjs app dist/web mobile/www
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const dir of process.argv.slice(2).length?process.argv.slice(2):['app']){
  let reduced=false,birds=0;
  const G={Foley:{event:()=>birds++}};
  const env={G,matchMedia:()=>({matches:reduced}),console};
  env.window=env;env.self=env;
  const ctx=vm.createContext(env);
  function run(file){vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx,{filename:file})}
  for(const file of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/living.js'])run(file);
  const T=env.THREE,L=G.Living;
  let rooms=0;
  for(const theme of G.CATALOG.filter(t=>!t.tutorial)){
    const prefix='themes/'+theme.id+'/';
    run(prefix+'index.js');
    for(const n of G.ROOM_INDEX[theme.id]){
      run(prefix+'room'+String(n).padStart(2,'0')+'.js');
      const room=G.ROOMS[theme.id][n], [W,D]=room.size;
      const c={themeId:theme.id,n,st:{px:6,py:7}};
      const entries=room.props.map(p=>({p,id:p.id,center:new T.Vector3(p.at[0],p.y||0,p.at[1]),top:1,visible:true,group:new T.Group(),opts:p.opts}));
      const d={entries,room,W,D,roomG:new T.Group()};
      L.start(c,d);
      assert.equal(d.roomG.children.length,1);
      const parts=d.roomG.children[0].children;
      const resources=new Set();
      for(const m of parts){
        for(const r of [m.material,m.geometry,m.material.map,m.isInstancedMesh&&m])if(r&&!resources.has(r)){
          resources.add(r);r.addEventListener('dispose',()=>resources.delete(r));
        }
      }
      const garden=theme.id==='01-yellow-room'&&n===1,tree=entries.find(e=>e.id==='oaks');
      L.solve(c,d,entries[0]?.p);
      for(let j=0;j<35;j++){
        L.frame(c,d,.055,55*j);
        if(garden&&j===19){
          assert(Math.abs(tree.group.rotation.z)>1e-5);
          const flock=parts.find(m=>m.isInstancedMesh&&m.count===3);
          assert(flock.instanceMatrix.array[12]>3&&flock.instanceMatrix.array[12]<6.4);
          assert(flock.instanceMatrix.array[14]>6&&flock.instanceMatrix.array[14]<11);
        }
        for(const m of parts){
          assert(m.position.toArray().every(Number.isFinite),theme.id+' '+n);
          assert(m.scale.toArray().every(Number.isFinite));
          assert(Number.isFinite(m.material.opacity));
          if(m.isInstancedMesh)assert(m.instanceMatrix.array.every(Number.isFinite));
        }
      }
      L.clear();L.clear();assert.equal(resources.size,0);assert.equal(d.roomG.children.length,0);
      if(garden)assert.equal(tree.group.rotation.z,0);
      reduced=true;L.start(c,d);assert.equal(d.roomG.children.length,0);reduced=false;
      rooms++;
    }
  }
  assert(birds>=1);
  console.log('PASS',dir,rooms,'ambient rooms, finite transforms, reduced motion, resource cleanup');
}
