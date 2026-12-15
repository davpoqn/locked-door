// Run with node tools/check_shots186.mjs app. No GPU, network, build or save writes.
// Check the released title sets against their actual room indices, then compare
// the real partition raycasts with and without the visual cutaway in three.js.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {first11} from './edition.mjs';

const dir = process.argv[2] || 'app';
const read = f => fs.readFileSync(path.join(dir,f),'utf8');
const G = {}, ctx = vm.createContext({G, console, matchMedia:()=>({matches:false})});
ctx.window = ctx;
ctx.self = ctx;
const load = f => vm.runInContext(read(f),ctx,{filename:f});
for (const f of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/artisan.js']) load(f);
const T = ctx.THREE, gradient = {addColorStop(){}};
const fakeCanvas = () => {
  const canvas = {};
  const context = new Proxy({canvas,createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},
    {get:(target,key)=>target[key]??(()=>{})});
  canvas.getContext=()=>context;
  return canvas;
};
ctx.document = {createElement:fakeCanvas};
load('js/toon.js');
// Expose these functions in memory only. In particular no test flags are put
// into the web app or into its externally visible debug object.
const src=read('js/space.js');
const hook = `
    __checkPartitions(rm,take){
      room=rm; shot=take; mode='top'; [W,D]=rm.size;
      roomG=new THREE.Group(); wallBoxes=[]; bldgs=[]; solids=[]; voidBoxes=voidsOf(rm);
      buildPartitions(rm,rm.height||2.8);
      roomG.updateMatrixWorld(true); collectPick();
      const walls=wallBoxes.map(b=>[...b.min.toArray(),...b.max.toArray()]);
      const probe=()=>wallBoxes.map(b=>{
        const c=b.getCenter(new V()),d=b.getSize(new V());
        const n=d.x>d.z?new V(0,0,1):new V(1,0,0);
        const p=c.clone().addScaledVector(n,-.65),q=c.clone().addScaledVector(n,.65);
        const ray=new THREE.Raycaster(p,n,0,1.3);
        return [blocked(c.x,c.z), clearLine(p.x,p.z,q.x,q.z),ray.intersectObjects(pickList,false).length>0];
      });
      const initial=probe();
      for(const p of bldgs)fadeObject(p,.12,0,true);
      const faded=probe();
      for(const p of bldgs)releaseFade(p.group);
      const restored=probe();
      return {initial,faded,restored,walls,panels:bldgs.length};
    },`;
const marker='    evidencePhoto, init, start,';
assert(src.includes(marker));
vm.runInContext(src.replace(marker,hook+'\n'+marker),ctx,{filename:'space-test.js'});
const subset=process.argv.includes('--first11');
const cases = G.CATALOG.filter(t=>!t.tutorial && (!subset || first11.has(t.id.slice(0,2))));
assert.equal(cases.length,subset?11:G.CATALOG.filter(t=>!t.tutorial).length);
const records=[];
for(const {id} of cases){
  const base='themes/'+id+'/';
  load(base+'index.js');
  for(const n of G.ROOM_INDEX[id]){
    load(base+'room'+String(n).padStart(2,'0')+'.js');
    const room = G.ROOMS[id][n], key=id+'.'+n, rm={...room,theme:id};
    const shot=G.Artisan.shot(rm,n);
    assert(shot,key);
    const mode=room.view??(room.outdoor?'top':'fp');
    if(mode==='fp')assert(shot.angle<0 && shot.angle>=-30 && Math.abs(shot.pan)<=35 && !shot.depth,key);
    else assert(shot.angle>=30 && shot.angle<=55 && Math.abs(shot.pan)<25 && Math.abs(shot.depth)<25,key);
    assert(shot.power>=.45 && shot.power<=1.2,key);
    assert(shot.wide>=1 && shot.wide<=2 && Number.isFinite(shot.wideAngle),key);
    if(mode!=='fp')assert(shot.wideAngle>=25 && shot.wideAngle<=55,key);
    assert(shot.zoom===undefined || shot.zoom>=0 && shot.zoom<.75,key);
    for(const intensity of [0,1.3]){
      const sky=new T.HemisphereLight(),amb=new T.AmbientLight(),keyLight=new T.DirectionalLight(),hand=new T.PointLight(0xffe8bb,intensity);
      G.Artisan.illuminate(shot,sky,amb,keyLight,hand);
      for(const lamp of [sky,amb,keyLight,hand]){
        assert([lamp.intensity,...lamp.color.toArray()].every(Number.isFinite),key);
      }
      assert.equal(hand.intensity,intensity*shot.power,key);
    }
    const check=G.Space.__checkPartitions(rm,shot);
    if(check.walls.length){
      const plain=G.Space.__checkPartitions(rm,null);
      assert.deepEqual(check.walls,plain.walls,key);
      for(const p of [check.initial,check.faded,check.restored]){
        assert.deepEqual(p,plain.initial,key);
        assert(p.every(([blocked,pass,hit])=>blocked && !pass && hit),key);
      }
    }
    records.push({id,n,panels:check.panels,wall:check.walls.length,props:room.props.length});
  }
}
assert.equal(G.Artisan.shot({theme:'00-tutorial'},1),null);
assert.equal(G.Artisan.shot({theme:'01-yellow-room'},111),null);
for(const count of [...new Set([cases.length,11])]){
  const selected=records.filter(r=>count!==11||first11.has(r.id.slice(0,2)));
  assert.equal(new Set(selected.map(r=>r.id)).size,count);
  if(count===19)assert.equal(selected.length,219);
  if(count===11){
    assert(selected.every(r=>first11.has(r.id.slice(0,2))));
    assert.equal(selected.length,118);
  }
  const sum=k=>selected.reduce((s,r)=>s+r[k],0);
  console.log('PASS',count,'themes',selected.length,'rooms',sum('props'),'placements',sum('wall'),'wall sections',sum('panels'),'cutaways');
}

// Compare measured extents, not just the placement coordinates. Branches
// and flowers have conditional states. Both sides of a hidden gap must work.
function extent(root){
  root.updateMatrixWorld(true);
  const box=new T.Box3();
  root.traverse(m=>{
    if(!m.isMesh||m.userData.hull||m.userData.noMeasure)return;
    m.geometry.computeBoundingBox();
    box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
  });
  return [...box.min.toArray(),...box.max.toArray()];
}
let checks=0;
for(const [theme,models] of [
  ['05-trent',['road-hedge','small-white-gate','rhododendron-bank','hotel-veranda-bay','veranda-breakfast-set','eighth-green']],
  ['11-shinri-shiken',['ikegaki']],
  ['14-main',['palgeori-uija']]
]){
  if(!cases.some(t=>t.id===theme))continue;
  load('js/props/'+theme+'.js');
  for(const model of models){
    const room=Object.values(G.ROOMS[theme]).find(r=>r?.props.some(p=>p.model===model));
    assert(room,model);
    const prop=room.props.find(p=>p.model===model);
    const brush=G.Artisan.finishes({...room,theme});
    const make=opts=>G.PropLib.build(theme+':'+model,opts);
    const standard=extent(make({}));
    for(const alt of [false,true]){
      const obj=make({open:+alt,gap:alt,flowers:!alt,powder:alt});
      const initial=extent(obj);
      assert(initial.every(Number.isFinite),model);
      brush.apply(obj,prop);
      assert.deepEqual(extent(obj),initial,model);
      if(model==='palgeori-uija')assert.deepEqual(initial,standard,model);
      if(/hedge|ikegaki|rhododendron|white-gate/.test(model)){
        const leaf=obj.children.filter(m=>m.userData.imprint);
        assert.equal(leaf.length,1,model);
        const [m]=leaf;
        assert(m.userData.noMeasure && m.userData.noPick && m.geometry.attributes.position.count>0,model);
        if(model==='small-white-gate'){
          const pts=m.geometry.attributes.position;
          for(let i=0;i<pts.count;i++)assert(Math.abs(pts.getX(i))>=.45,'clear gate opening');
        }
      }
      checks++;
    }
    brush.dispose();
  }
}
console.log('PASS',checks,'prop conditions with unchanged measured bounds');
