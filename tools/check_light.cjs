const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
for(const root of process.argv.slice(2).length?process.argv.slice(2):['app']){
 const THREE=require(path.resolve(root,'vendor/three.min.js')),G={};
 const gradient={addColorStop(){}};
 const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]||(()=>{})});
 const context={THREE,G,window:{G},document:{createElement:()=>({getContext:()=>ctx})}};
 vm.runInNewContext(fs.readFileSync(root+'/js/atmos-light.js','utf8'),context);
 const roomG=new THREE.Group(),pivot=new THREE.Group();pivot.add(roomG);roomG.position.set(-3,0,-3);
 const mat=new THREE.MeshToonMaterial({color:0x944d23});
 const windowMesh=new THREE.Mesh(new THREE.BoxGeometry(1,1,.15),mat);
 roomG.add(windowMesh);
 const light=new THREE.PointLight();light.position.set(-1,1,-1);light.userData.def={};pivot.add(light);
 const pane={visible:true,p:{model:'window'},center:new THREE.Vector3(2,1,0),top:2,box:new THREE.Box3(new THREE.Vector3(1,0,0),new THREE.Vector3(3,2,.05)),group:windowMesh};
 const lamp={p:{model:'lamp'},visible:true,center:new THREE.Vector3(2,1,2)};
 const d={roomG,entries:[pane,lamp],room:{size:[6,6],mood:'day'}},c={themeId:'test',n:1};
 for(let i=0;i<3;i++){
   G.AtmosLight.start(c,d);
   const layer=roomG.getObjectByName('Diffuse light');
   assert.equal(layer.children.length,3);
   assert.equal(mat.map,null);assert(windowMesh.material.map);
   assert.deepEqual(layer.children[2].position.toArray(),[2,1,2]);
   let freed=0;windowMesh.material.map.addEventListener('dispose',()=>freed++);
   light.visible=false;pane.opts={closed:true};
   G.AtmosLight.frame(c,d,.025,1200);assert.ok(layer.children.every(m=>!m.visible));
   G.AtmosLight.clear();G.AtmosLight.clear();assert.equal(freed,1);
   assert.equal(roomG.children.length,1);assert.equal(windowMesh.material,mat);
   light.visible=true;pane.opts={};
 }
 console.log('PASS',root,'lighting, shutters, parent-space lights and disposal');
}
