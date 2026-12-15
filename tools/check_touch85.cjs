// Replay public scene controls against the same handlers used by the canvas.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const root of process.argv.length>2?process.argv.slice(2):['app']){
 const src=fs.readFileSync(root+'/js/space.js','utf8').replace(/\r/g,'');
 const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+1));
 for(const fp of [false,true]){
  const target={p:{},visible:true,group:{visible:true},interactive:true,center:{x:2,z:3}};
  const entries=[target],log=[],listeners={},doc={};
  const canvas={addEventListener(k,f){listeners[k]=f},setPointerCapture(){},clientWidth:400,clientHeight:800};
  let blocked=false,route=true;
  const env={G:{UI:{blocking:()=>blocked,toast:()=>log.push('blocked')},Input:{fp:()=>({})}},
   zoom:1,room:{},st:{px:1,py:2},fpMode:()=>fp,FP:{stand:{x:1,z:2}},PAN:{},MAG:{},camT:{},entries,
   window:{addEventListener(){}},document:{addEventListener(k,f){doc[k]=f}},canvas,
   target:null,aimE:null,mark:null,stuck:0,REACH:.78,FP_REACH:1.5,performance,RADIUS:.25,
   W:10,D:10,clamp:x=>x,$:()=>null,stopApproach(){},pickAt:()=>({e:target}),
   V:class {constructor(x,y,z){Object.assign(this,{x,y,z})}},roomG:{localToWorld:p=>p},flat:()=>false,
   pickTap:(x,y,c)=>c,canReach:()=>false,findPath:()=>route?[{x:2,z:2.6}]:null,walkTo:()=>log.push('move'),
   showMark:()=>log.push('move'),onExamine(p){assert.equal(p,target.p);blocked=true;log.push('inspect')}};
  vm.runInNewContext(cut('function bindPointer()', 'function stopApproach()').split('\n  }\n')[0]+'\n  }\n'+
     cut('function mayInspect(', 'const _gp =')+';bindPointer()',env);
  const point={button:0,pointerType:'touch',pointerId:1,clientX:50,clientY:60};
  const tap=(dx=0)=>{listeners.pointerdown(point);listeners.pointerup({...point,clientX:50+dx})};
  tap(10);assert.deepEqual(log,['move']);
  const queued=fp?env.FP.target:env.target;
  assert.equal(queued.e,target);assert.equal(queued.walkOnly,true);
  log.length=0;
  env.target=env.FP.target=null;env.canReach=()=>true;
  tap();assert.deepEqual(log,['inspect']);tap();assert.equal(log.length,1);
  env.canReach=()=>false;
  doc.click({...point,detail:1,target:{},preventDefault(){log.push('protected')},stopImmediatePropagation(){}});
  assert.equal(log.pop(),'protected');
  blocked=false;route=false;tap();assert.equal(log.pop(),'blocked');
  route=true;target.behindDoor=true;tap();assert.equal(log.pop(),'blocked');target.behindDoor=false;
  target.visible=false;tap();target.visible=true;
  listeners.pointerdown(point);listeners.pointercancel(point);listeners.pointerup(point);
  listeners.pointerdown(point);listeners.pointerdown({...point,pointerId:2});
  listeners.pointerup(point);listeners.pointerup({...point,pointerId:2});
  assert.equal(log.length,1);
  env.pickAt=()=>({x:4,z:4});tap();assert.equal(log.pop(),'move');
 }
 console.log('PASS',root,'approach far, inspect near, blocked access, duplicate guard, hidden props, pinch, cancel, walking');
}
