// node tools/check_gestures192.mjs [app|mobile/www|dist/web]
// Real prop builders on a mock canvas. Browser rendering is covered by check_first192.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const root=path.resolve(process.argv[2]||'app'),require=createRequire(import.meta.url);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const file of ['js/input.js','js/contact194.js','js/scenery192.js','css/field192.css','js/space.js']){
  assert.ok(html.includes(file)&&fs.existsSync(path.join(root,file)),file);
}
assert(!html.includes('gestures192.js'));
for(const f of ['space','screens','inspect'])
  assert(!/FieldHands|\.fpShot\(|paintHand|Inspect\.hand\(/.test(fs.readFileSync(path.join(root,'js',f+'.js'),'utf8')),f);
const T=require(path.resolve(root,'vendor/three.min.js'));
const gradient={addColorStop(){}};
const proxy=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,
  measureText:()=>({width:12}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},
  {get:(obj,k)=>obj[k]||(()=>{})});
const document={hidden:false,createElement:()=>({getContext:()=>proxy})};
const G={Space:{mode:'fp'},Play:{}},rooms=[];
const ctx=vm.createContext({G,window:{G},performance,document,THREE:T,console});
const read=file=>vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
for(const m of ['toon','proplib','reactions','foley','field-notes','contact194'])read('js/'+m+'.js');
for(const f of fs.readdirSync(root+'/js/props').filter(f=>f.endsWith('.js')))read('js/props/'+f);
read('js/field-props.js');
G.registerRoom=(key,n,room)=>{
  if(!key||key.startsWith('00-'))return;
  G.attachFieldNotes(key,n,room);
  rooms.push({key,n,room});
};
for(const theme of fs.readdirSync(root+'/themes').filter(d=>/^\d\d-/.test(d))){
  for(const file of fs.readdirSync(root+'/themes/'+theme).filter(f=>/^room\d+\.js$/.test(f)))
    read('themes/'+theme+'/'+file);
}
assert([219,118].includes(rooms.length),rooms.length);
const totals={},styles={},C=G.Contact194;
const misses=[];
let frames=0,checked=0;
const renderer={render(scene){
  scene.updateMatrixWorld(true);
  scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
  frames++;
}};
for(const {key,n,room} of rooms){
  const row=totals[key]??={rooms:0,objects:0,motion:0,light:0,speak:0,other:0};
  G.Play.cur={themeId:key,n,stage:room,st:{}};
  row.rooms++;
  for(const p of room.props||[]){
    if(p.deco||!p.model||!(p.name||p.look||p.looks||p.actions||p.take||p.lock||p.use))continue;
    const k=C.kind(p,key),id=p.model.includes(':')?p.model:key+':'+p.model;
    const tag=[key,n,p.id,id,k].join('.');
    const stats=styles[k]??={count:0,motion:0};
    stats.count++;row.objects++;checked++;
    assert.equal(C.kind({...p,look:'secret',lock:{id:'hidden'}},key),k);
    if(k==='speak'){row.speak++;continue;}
    const obj=G.PropLib.build(id,p.opts||{});assert(obj,tag);
    const scene=new T.Group();scene.add(obj);
    obj.position.set(2,1,3);obj.rotation.y=.4;obj.scale.multiplyScalar(.95);scene.updateMatrixWorld(true);
    const rest=[];
    obj.traverse(o=>rest.push([o,o.geometry,o.material,o.matrix.clone(),o.matrixAutoUpdate,o.parent,o.children.length]));
    const a=C.begin(p,obj,null,{theme:key});
    assert(a.duration>0&&a.duration<400,tag);
    for(const t of [.22,.55,.93]){
      C.draw(a,renderer,scene,null,t);assert(!a.failed,tag);
      for(const [o,g,m,mat,auto,pr,num] of rest){
        assert(o.geometry===g&&o.material===m&&o.matrix.equals(mat)&&o.matrixAutoUpdate===auto&&o.parent===pr&&o.children.length===num,tag);
      }
    }
    if(a.plan.moves.length||a.plan.skins.length){stats.motion++;row.motion++;}
    else if(a.plan.lights?.length)row.light++;
    else {misses.push(tag);row.other++;}
    let freed=0;const count=a.plan.privateGeo.length;
    for(const x of a.plan.privateGeo)x.addEventListener('dispose',()=>freed++);
    C.end(a);C.end(a);assert.equal(freed,count);assert.equal(a.plan,null);
  }
}
console.table(totals);
console.log({styles,checked,frames,misses:misses.length},misses.slice(0,12));
assert(Object.keys(styles).length>=20);
assert.deepEqual(misses,[]);
assert.equal(Object.keys(totals).length,rooms.length===219?19:11);
