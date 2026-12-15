// node tools/check_graphics187.mjs app [--first11]
// Traverse the authored prop library with real r128 matrices and empty
// drawing surfaces. Geometry and raycast guards, not a GPU benchmark.
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {first11} from './edition.mjs';

const app=process.argv[2]||'app',small=process.argv.includes('--first11');
const G={Play:{cur:{n:1}}};
function canvas(){
  const c={};
  const gradient={addColorStop(){}};
  const g=new Proxy({canvas:c,createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,
    measureText:()=>({width:30}),getImageData:()=>({data:new Uint8ClampedArray(0)})},
    {get:(o,k)=>o[k]??(()=>{})});
  c.getContext=()=>g;return c;
}
const ctx=vm.createContext({G,console,document:{createElement:canvas},matchMedia:()=>({matches:false})});
ctx.window=ctx;ctx.self=ctx;
function load(file){vm.runInContext(fs.readFileSync(path.join(app,file),'utf8'),ctx,{filename:file})}
for(const f of ['vendor/three.min.js','js/toon.js','js/proplib.js','themes/catalog.js','js/artisan.js','js/props/common.js'])load(f);
load('js/surround.js');
const T=ctx.THREE;
const ids=G.CATALOG.map(t=>t.id).filter(k=>/^[01]\d-/.test(k)&&!k.startsWith('00-')&&(!small||first11.has(k.slice(0,2))));
assert.equal(ids.length,small?11:19);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,390/844,.05,300);
const wall=new T.Group();scene.add(wall);
const oldBefore=scene.onBeforeRender,oldAfter=scene.onAfterRender;
function begin(){scene.updateMatrixWorld(true);scene.onBeforeRender(null,scene,camera)}
function end(){scene.onAfterRender(null,scene,camera)}
const counts={rooms:0,placements:0,batches:0,bindings:0,hinges:0,probes:0,casts:0};
function triangles(m){return m.geometry.index?.count??m.geometry.attributes.position.count}
function rendered(root,stream){
  let a=[0,0,0];
  for(const top of [root,stream].filter(Boolean))top.traverseVisible(m=>{
    if(!m.layers.test(camera.layers)||(!m.isMesh&&!m.isLineSegments))return;
    const n=triangles(m);
    a[m.isLineSegments?1:0]+=n;
    if(m.castShadow)a[2]+=n;
  });
  return a;
}
function hits(root){
  root.updateMatrixWorld(true);
  const shapes=[];
  root.traverse(m=>{if(m.isMesh&&!m.userData.hull&&!m.userData.noPick&&!m.isSkinnedMesh)shapes.push(m)});
  const bb=new T.Box3().setFromObject(root);
  if(bb.isEmpty())return [];
  const mid=bb.getCenter(new T.Vector3()),eye=mid.clone();eye.z=bb.max.z+1;
  const ray=new T.Raycaster(eye,new T.Vector3(0,0,-1));
  counts.casts++;
  return ray.intersectObjects(shapes,false).map(h=>[h.object.id,h.distance]);
}
const used=new Set();
for(const theme of ids){
  load('js/props/'+theme+'.js');load('themes/'+theme+'/index.js');
  for(const n of G.ROOM_INDEX[theme]){
    G.Play.cur.n=n;
    load('themes/'+theme+'/room'+String(n).padStart(2,'0')+'.js');
    const rm={...G.ROOMS[theme][n],theme};
    if((theme==='11-shinri-shiken' && n===9)||(theme==='10-toudaiki' && n===7)){
      const edge=new T.Group(),[w,d]=rm.size;
      G.surround(edge,rm,w,d);
      assert.equal(edge.children.length,1);
      const surface=edge.children[0];
      assert(surface.userData.noMeasure && surface.userData.noPick);
      assert(surface.material.map && surface.material.userData.fieldwork);
      edge.updateMatrixWorld(true);
      const ray=(u,v)=>new T.Raycaster(new T.Vector3(u,5,v),new T.Vector3(0,-1,0)).intersectObject(surface).length;
      assert.equal(ray(w/2,d/2),0,theme+' open core');
      for(const [u,v] of [[w/2,-1],[w+1,d/2],[w/2,d+1],[-1,d/2]])assert(ray(u,v),theme+' exterior');
      if(n===9)for(const u of [.1,w-.1])for(const v of [.1,d-.1])assert.equal(ray(u,v),0);
      else for(let i=0;i<24;i++)assert.equal(ray(w/2+2.62*Math.cos(i),d/2+2.62*Math.sin(i)),0);
      surface.material.map.dispose();surface.material.dispose();surface.geometry.dispose();
    }
    const fin=G.Artisan.finishes(rm,scene);
    assert.equal(typeof fin.batch,'function');
    const stream=scene.getObjectByName('Static surface pass');
    assert(stream);
    counts.rooms++;
    for(const p of rm.props){
      counts.placements++;
      const id=p.model.includes(':')?p.model:theme+':'+p.model;
      if(id.startsWith('common:')||!G.PropLib.get(id)||used.has(id))continue;
      used.add(id);
      const root=G.PropLib.build(id,p.opts||{});
      root.position.set(.3,.1,-.7);root.rotation.y=.71;wall.add(root);
      root.userData.spaceEntry={p,faded:false};
      fin.apply(root,p,p.opts||{});
      root.traverse(m=>{if(m.isMesh&&!m.userData.hull){m.castShadow=!m.userData.imprint;m.receiveShadow=true}});
      const original=[];root.traverse(m=>original.push([m,m.parent,m.visible,m.material,m.layers.mask]));
      const prior=rendered(root),ray=hits(root);
      fin.batch(root);
      const batchCount=stream.children.length;
      if(batchCount){
        counts.batches+=batchCount;
        const copies=stream.children.slice();
        const released=new Set();
        for(const m of copies){
          assert(m.userData.noPick&&m.userData.noMeasure);
          m.geometry.addEventListener('dispose',()=>released.add(m));
          assert(Number.isFinite(m.geometry.boundingSphere.radius));
        }
        begin();
        assert.deepEqual(rendered(root,stream),prior,id+' elements and shadow casters');
        assert(stream.children.some(m=>m.visible),id);
        counts.bindings+=original.filter(([m])=>!m.layers.mask).length;
        const bound=original.map(([m])=>m).find(m=>m.layers.mask===0);
        end();
        assert(bound,id+' batched surface');
        const mt0=bound.material;
        mt0.transparent=true;
        begin();assert.equal(bound.layers.mask,1,id+' translucent material');end();
        mt0.transparent=false;
        const geo=bound.geometry;
        bound.geometry=geo.clone();
        begin();assert.equal(bound.layers.mask,1,id+' replaced geometry');end();
        bound.geometry.dispose();bound.geometry=geo;
        wall.visible=false;
        begin();assert(!stream.children.some(m=>m.visible),id+' hidden ancestor');end();
        wall.visible=true;
        root.userData.spaceEntry.faded=true;
        begin();assert(!stream.children.some(m=>m.visible),id+' cutaway');end();
        root.userData.spaceEntry.faded=false;
        root.rotation.y+=.31;
        begin();assert.deepEqual(rendered(root,stream),prior,id+' root rotation');end();
        root.rotation.y-=.31;
        const hinge=root.children.find(m=>m.isGroup&&m.children.length>2);
        if(hinge){
          const old=hinge.rotation.y;hinge.rotation.y+=.27;
          begin();assert.deepEqual(rendered(root,stream),prior,id+' hinge');end();
          hinge.rotation.y=old;counts.hinges++;
        }
        const child=root.children.find(m=>m.isMesh&&m.visible);
        if(child){
          const old=child.position.x;child.position.x+=.1;
          begin();assert.deepEqual(rendered(root,stream),prior,id+' prop motion');end();
          child.position.x=old;
          const mt=child.material;
          child.material=G.Toon.mat(0xcdb283);
          begin();assert.deepEqual(rendered(root,stream),prior,id+' changing material');end();
          child.material=mt;
        }
        camera.layers.set(1);begin();assert(!stream.visible);end();camera.layers.set(0);
        root.visible=false;begin();assert(!stream.children.some(m=>m.visible),id+' hidden');end();root.visible=true;
        assert.deepEqual(hits(root),ray,id+' picking');
        wall.remove(root);
        assert.equal(released.size,batchCount,id+' release');
        assert.equal(stream.children.length,0);
        counts.probes++;
      }else wall.remove(root);
      for(const [m,parent,visible,material,mask] of original){
        if(m!==root)assert(m.parent===parent,id+' hierarchy');
        assert(m.visible===visible && m.material===material && m.layers.mask===mask,id+' restore');
      }
    }
    fin.dispose();
    assert.equal(scene.onBeforeRender,oldBefore);
    assert.equal(scene.onAfterRender,oldAfter);
    assert.equal(scene.children.length,1);
  }
}
assert.equal(counts.rooms,small?118:219);
assert(counts.probes>100);
console.log('PASS',ids.length,'themes',used.size,'unique room prop models',counts);
