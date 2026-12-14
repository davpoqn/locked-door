const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.argv[2]||'app',THREE=require(path.resolve(root,'vendor/three.min.js')),G={};
const gradient={addColorStop(){}};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:()=>({width:40})},{get:(o,k)=>o[k]||(()=>{})});
const env=vm.createContext({THREE,G,window:{G,THREE},document:{createElement:()=>({getContext:()=>ctx})}});
function load(name){vm.runInContext(fs.readFileSync(root+'/js/'+name+'.js','utf8'),env,{filename:name})}
for(const n of ['toon','proplib','macro','props/common'])load(n);
const files=fs.readdirSync(root+'/js/props').filter(x=>!x.startsWith('00-')&&/^[01]\d-/.test(x));
let count=0,total=0;
const maps=new Set();
for(const f of files){
  const id=f.slice(0,-3);load('props/'+id);
  let n=0;
  for(const d of G.PropLib.list(id)){
    const model=id+':'+d.key,root=G.PropLib.build(model,{}),prior=[];
    total++;
    root.traverse(x=>{if(x.isMesh)prior.push([x,x.material])});
    G.Macro.apply(root,model);
    let decorated=false;
    for(const [x,m] of prior)if(x.material!==m){
      assert(!m.map&&!m.transparent&&!x.userData.hull);assert(x.material.map.isTexture);
      maps.add(x.material.map);decorated=true;
    }
    G.Macro.clear();
    for(const [x,m] of prior)assert.equal(x.material,m);
    if(decorated){n++;count++}
  }
  assert(n>0,id);
}
assert(maps.size<=5&&maps.size>=3);
console.log('Macro props',files.length,count,total,maps.size);
// A real perspective camera with a stubbed WebGL drawing surface.
const listeners={},rect={left:0,top:0,width:320,height:360},els={};
const node=id=>({addEventListener:(k,f)=>{if(id==='inspect-canvas')listeners[k]=f},getBoundingClientRect:()=>rect,
  parentElement:{getBoundingClientRect:()=>rect},classList:{remove(){}},appendChild(){}});
env.document.getElementById=id=>(els[id]||=node(id));
env.window.addEventListener=()=>{};
env.THREE={...THREE,WebGLRenderer:class{
  constructor(o){this.domElement=o.canvas;this.shadowMap={}}
  setPixelRatio(){}setSize(){}render(s,c){s.updateMatrixWorld();c.updateMatrixWorld()}
}};
Object.assign(env,{performance:{now:()=>1000},cancelAnimationFrame(){},requestAnimationFrame(){},setTimeout,clearTimeout});
G.Input={clear(){}};load('inspect');
const theme=files[0].slice(0,-3),o={model:theme+':'+G.PropLib.list(theme)[0].key};
G.Inspect.show(o);
const p=(id,x,y)=>({pointerId:id,clientX:x,clientY:y});
listeners.pointerdown(p(1,180,180));listeners.pointerdown(p(2,220,180));
listeners.pointermove(p(1,60,180));listeners.pointermove(p(2,310,180));
const cam=G.Inspect.debug.camera;
assert(Math.abs(cam.view.width-320/3.5)<1e-6);
assert(cam.view.offsetX>0&&cam.view.offsetX+cam.view.width<=320);
G.Inspect.close();G.Inspect.show(o);
assert.equal(cam.view.width,320);assert.equal(cam.view.offsetX,0);
G.Inspect.close();
console.log('Pinch, pan and re-open passed');
