// node tools/check_graphics188.mjs app [--first11]
// Headless rig probe. Read the joint transforms from each actual GLB.
// The viewer, textures and skinned surfaces need separate WebGL checks.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {first11} from './edition.mjs';
const app=process.argv[2]||'app',compact=process.argv.includes('--first11');
const read=f=>fs.readFileSync(path.join(app,f));
const G={Play:{cur:{n:1}}},ctx=vm.createContext({G,console});
ctx.window=ctx;ctx.self=ctx;
const exec=f=>vm.runInContext(read(f).toString(),ctx,{filename:f});
exec('vendor/three.min.js');exec('themes/catalog.js');
const T=ctx.THREE;
const ids=G.CATALOG.map(t=>t.id).filter(k=>/^[01]\d-/.test(k)&&!k.startsWith('00-')&&(!compact||first11.has(k.slice(0,2))));
assert.equal(ids.length,compact?11:19);
vm.runInContext(read('js/npc3d.js').toString().replace('G.Npc3D = {','G.fixture={base,live};G.Npc3D = {'),ctx);
function rig(k){
  const buf=read('models/npc_'+k+'.vrm');
  const g=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)));
  const nodes=g.nodes.map(n=>{
    const bone=new T.Bone();bone.name=n.name||'';
    if(n.translation)bone.position.fromArray(n.translation);
    if(n.rotation)bone.quaternion.fromArray(n.rotation);
    if(n.scale)bone.scale.fromArray(n.scale);
    return bone;
  });
  const root=new T.Group();
  g.nodes.forEach((n,i)=>{for(const j of n.children||[])nodes[i].add(nodes[j])});
  for(const n of nodes)if(!n.parent)root.add(n);
  const keys=g.meshes.find(m=>m.name.startsWith('Face')).extras.targetNames;
  const geo=new T.BufferGeometry();
  geo.morphAttributes.position=keys.map(name=>{let a=new T.Float32BufferAttribute([0,0,0],3);a.name=name;return a});
  const f=new T.Mesh(geo,new T.MeshBasicMaterial());
  f.name='FaceProbe';f.morphTargetDictionary=Object.fromEntries(keys.map((n,i)=>[n,i]));
  f.morphTargetInfluences=keys.map(()=>0);
  root.add(f);
  G.fixture.base[k]={vrm:{scene:root},meta:JSON.parse(read('models/npc_'+k+'.json'))};
}
rig('m');rig('f');
let cases=0,frames=0,study=0,blink=0,attentive=0;
const pos=b=>b.getWorldPosition(new T.Vector3());
for(const theme of ids){
  if(fs.existsSync(path.join(app,'js/npclooks/'+theme+'.js')))exec('js/npclooks/'+theme+'.js');
  const cast=Object.entries(G.NpcLooks?.[theme]||{});
  if(!cast.length)cast.push(['guest',{sex:'m'}],['visitor',{sex:'f'}]);
  const actors=cast.filter(([id])=>/^akechi2?$/.test(id)||/police|miner|waiter/.test(id));
  for(const k of ['m','f']){
    const row=cast.find(([,c])=>c.sex===k);
    if(row&&!actors.includes(row))actors.push(row);
  }
  for(const [id,s] of actors){
    const special=theme==='16-d-zaka'&&/^akechi2?$/.test(id);
    G.Play.cur.n=special?9:1;
    const parent=new T.Group(),h=G.Npc3D.make({sex:s.sex,height:s.height},{id,theme});
    parent.add(h);h.rotation.y=special?-Math.PI/2:0;
    const a=h.userData.npc;
    assert(a,id);assert(a.B.lH&&a.B.rH&&a.B.head,id);
    const box=h.children.find(n=>n.userData.npcBox),geom=box.geometry;
    const feet=a.model.getObjectByName('J_Bip_R_Foot');assert(feet);
    const base=pos(feet),f=a.model.getObjectByName('FaceProbe');
    a.blinkT=.7;
    for(let i=0;i<96;i++){
      const target=i<56?new T.Vector3(special?-.4:.45,1.6,.95):null;
      G.Npc3D.tick(1/30,i*1000/30,target);parent.updateMatrixWorld(true);
      assert.equal(box.geometry,geom);assert(base.distanceTo(pos(feet))<1e-6,id+' slipping foot');
      for(const side of ['l','r']){
        const u=pos(a.B[side+'UA']),e=pos(a.B[side+'LA']),p=pos(a.B[side+'H']);
        assert(u.y>e.y&&e.y>p.y,id+' arm fold');
        const bend=e.clone().sub(u).angleTo(p.clone().sub(e));
        assert(bend>.04&&bend<1.4,id+' elbow '+bend);
      }
      for(const b of [a.B.head,a.B.neck,...a.B.fing.map(row=>row[0])])assert(Math.abs(b.quaternion.length()-1)<1e-5,id+' rotation');
      assert(f.morphTargetInfluences.every(v=>v>=0&&v<=1&&Number.isFinite(v)),id+' morph');
      if(i===22){
        const changed=re=>Object.entries(f.morphTargetDictionary).some(([key,index])=>re.test(key)&&f.morphTargetInfluences[index]>.01);
        if(changed(/Fcl_EYE_Close$/))blink++;
        if(changed(/Fcl_BRW_/))attentive++;
      }
      frames++;
    }
    cases++;if(special)study++;G.fixture.live.delete(h);parent.remove(h);
  }
}
assert.equal(study,ids.includes('16-d-zaka')?2:0);assert(cases>10);assert.equal(blink,cases);assert(attentive>0);
// Interior origins are local to the rectangular room. Check from above
// that no perimeter vertex/triangle seals the navigable opening. The
// Lambert apron also needs real upward normals to avoid a black border.
ctx.document={createElement:()=>({getContext:()=>new Proxy({
  createLinearGradient:()=>({addColorStop(){}})
},{get:(obj,key)=>obj[key]??(()=>{})})})};
exec('js/surround.js');
let aprons=0;
for(const [theme,title] of [['03-koki','갱내 사무소'],['07-kotou-no-oni','기자키의 집'],['11-shinri-shiken','판사의 서재']]){
  if(!ids.includes(theme))continue;
  const root=new T.Group(),w=8.2,d=6.4;
  G.surround(root,{theme,title},w,d);
  assert.equal(root.children.length,1);
  const surface=root.children[0];
  assert(surface.userData.noPick && surface.userData.noMeasure);
  const attrs=surface.geometry.attributes;
  assert.equal(attrs.position.count,24);
  if(theme==='03-koki'){
    assert(surface.material.isMeshLambertMaterial && surface.receiveShadow);
    assert.equal(attrs.normal.count,attrs.position.count);
    for(let i=0;i<attrs.normal.count;i++)assert(attrs.normal.getY(i)>.999);
  }
  const hits=(x,z)=>new T.Raycaster(new T.Vector3(x,1,z),new T.Vector3(0,-1,0)).intersectObject(surface).length;
  for(const [x,z] of [[w*.5,d*.5],[.01,.01],[w-.01,d-.01]])assert(!hits(x,z));
  for(const [x,z] of [[w*.5,-1],[w*.5,d+1],[-1,d*.5],[w+1,d*.5]])assert(hits(x,z));
  aprons++;
}
assert.equal(aprons,compact?2:3);
console.log('PASS',ids.length,'themes',{cases,frames,study,blink,attentive,aprons});
