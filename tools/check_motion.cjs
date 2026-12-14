const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const root of process.argv.length>2?process.argv.slice(2):['app']){
 const read=f=>fs.readFileSync(root+'/js/'+f+'.js','utf8');
 const src=read('space'), begin=src.indexOf('const fades='), end=src.indexOf('function fadeOccluders',begin);
 assert(begin>=0&&end>begin);
 const {fadeObject,releaseFade}=vm.runInNewContext(src.slice(begin,end)+';({fadeObject,releaseFade})');
 const fadeAt=fps=>{
   let freed=0;
   const mat={opacity:.4,transparent:true,depthWrite:false,clone(){return {...this,dispose(){freed++}}}};
   const leaf={isMesh:true,userData:{canopy:true},material:[mat,mat]};
   const trunk={isMesh:true,userData:{},material:mat};
   const outline={isMesh:true,userData:{hull:true},parent:leaf,visible:false};
   const group={traverse(fn){[leaf,trunk,outline].forEach(fn)}},e={group,fade:1};
   const original=leaf.material;
   for(let i=0;i<fps/5;i++)fadeObject(e,.12,1/fps,false);
   const f=e.fade;
   assert.equal(leaf.material[0],leaf.material[1]);
   assert.notEqual(leaf.material[0],mat);assert.equal(leaf.material[0].opacity,.4*f);
   assert.equal(trunk.material,mat);assert.equal(trunk.material.opacity,.4);
   for(let i=0;i<fps;i++)fadeObject(e,1,1/fps,false);
   assert.equal(leaf.material,original);assert.equal(outline.visible,false);assert(!e.faded);
   fadeObject(e,.12,0,true);assert.equal(e.fade,.12);
   releaseFade(group);releaseFade(group);assert.equal(freed,1);assert.equal(leaf.material,original);
   return f;
 };
 const control=fadeAt(60);
 for(const fps of [15,30,90,120])assert(Math.abs(fadeAt(fps)-control)<1e-8);
 const callbacks={},host={addEventListener(k,v){callbacks[k]=v}},G={UI:{blocking:()=>false}};
 vm.runInNewContext(read('input'),{window:{...host,G},document:host,G});
 const key=(extra={})=>callbacks.keydown({target:{},code:'KeyW',preventDefault(){},...extra});
 for(const flag of ['ctrlKey','altKey','metaKey','isComposing','defaultPrevented'])key({[flag]:true});
 assert.equal(G.Input.dir().y,0);key();assert.equal(G.Input.dir().y,-1);callbacks.blur();
 G.UI.blocking=()=>true;key();assert.equal(G.Input.dir().y,0);
 console.log('PASS',root,'15/30/60/90/120 fps occlusion, canopy, shared materials, disposal, shortcuts and focus');
}
