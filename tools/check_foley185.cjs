// node tools/check_foley185.cjs app [another/build]
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
for(const root of process.argv.length>2?process.argv.slice(2):['app']){
  const rooms=[],G={Space:{mode:'top'},Play:{},UI:{isOpen:()=>false},
    registerRoom:(theme,n,r)=>{r.theme=theme;r.n=n;rooms.push(r)}};
  let time=0;
  const gradient={addColorStop(){}};
  const proxy=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},
    {get:(obj,k)=>obj[k]||(()=>{})});
  const document={hidden:false,createElement:()=>({getContext:()=>proxy})};
  const ctx=vm.createContext({window:{G},G,document,performance:{now:()=>time},
    THREE:require(path.resolve(root,'vendor/three.min.js'))});
  const run=f=>vm.runInContext(fs.readFileSync(root+'/'+f,'utf8'),ctx,{filename:f});
  for(const m of ['toon','proplib','reactions','foley','roomtone'])run('js/'+m+'.js');
  for(const f of fs.readdirSync(root+'/js/props').filter(f=>f.endsWith('.js')))run('js/props/'+f);
  for(const theme of fs.readdirSync(root+'/themes').filter(x=>/^\d\d-/.test(x)&&!x.startsWith('00-'))){
    for(const file of fs.readdirSync(root+'/themes/'+theme).filter(x=>/^room\d+\.js$/.test(x)))run('themes/'+theme+'/'+file);
  }
  const f=G.Foley,R=G.RoomTone;
  const surfaces=new Set(),spaces=new Set(),materials=new Set();
  let props=0,actions=0,walkable=0,silent=0,admissions=0,checks=0;
  for(const room of rooms){
    const [w,d]=room.size;
    const c=G.Play.cur={themeId:room.theme,n:room.n,st:{px:w/2,py:d/2},stage:room};
    const sc=G.Space.debug={room,entries:room.props.map(p=>{
      const id=p.model.includes(':')?p.model:room.theme+':'+p.model;
      assert(G.PropLib.get(id),id);
      const e={p,visible:!p.if,opts:p.opts};
      if(f.overlay(p)){
        walkable++;
        const obj=G.PropLib.build(id,p.opts||{});
        obj.position.set(p.at[0],p.y||0,p.at[1]);obj.rotation.y=(p.rot||0)*Math.PI/180;
        obj.scale.setScalar(p.scale||1);if(p.sx)obj.scale.x=p.sx;
        e.box=new ctx.THREE.Box3().setFromObject(obj);
        assert(!e.box.isEmpty(),id);
      }
      return e;
    })};
    f.start(c,sc);spaces.add(f.profile(room));
    for(const p of room.props){
      props++;
      const mat=f.material(p);
      if(!mat)silent++;else materials.add(mat);
      assert.equal(f.material({...p,look:'unseen',name:'spoiler',lock:{id:'answer'},_clue:!p._clue}),mat);
      if(p.model==='common:person')assert.equal(mat,'');
      for(const a of p.actions||[]){
        const k=f.material(p,a);actions++;if(k)materials.add(k);
      }
    }
    for(const k of R.forRoom(room)){
      const field=R.field(k);
      assert(Number.isFinite(field.level+field.pan+field.cut));
      assert(field.level>=0&&field.level<=1.12&&Math.abs(field.pan)<=.55&&field.cut<=16000);
      admissions++;
    }
    for(let z=.11;z<d;z+=.22)for(let x=.11;x<w;x+=.22){
      const floor=f.ground(c,sc,x,z);assert(floor);surfaces.add(floor);checks++;
    }
    f.clear();
  }
  const scenario={size:[8,6],height:3,floorStyle:'tile'};
  const cur=G.Play.cur={themeId:'01-yellow-room',n:2,stage:scenario,st:{px:1,py:1}};
  const obj={model:'sash-window',at:[2,1]},clock={model:'hall-clock',at:[2,1]};
  const d=G.Space.debug={room:scenario,roomG:{parent:{rotation:{y:0}},traverse(){}},
    entries:[{visible:true,p:obj,opts:{}},{visible:true,p:clock,opts:{}}]};
  const a=R.field('wind');
  assert(a.pan>0);
  d.entries[0].opts.open=true;
  assert(R.field('wind').cut>a.cut);
  cur.st.px=7;
  assert(R.field('clock').pan<0);assert(R.field('clock').level<1);
  d.roomG.parent.rotation.y=Math.PI;assert(R.field('clock').pan>0);
  G.Space.mode='fp';cur.st.fpx=1;cur.st.fpz=1;cur.st.yaw=Math.PI;
  assert(R.field('clock').pan<0);
  d.entries[1].visible=false;assert.equal(R.field('clock').level,0);
  d.entries[1].visible=true;d.entries[1].opts.stopped=true;assert.equal(R.field('clock').level,0);
  d.entries[0].visible=false;assert.equal(R.field('wind').pan,0);
  d.entries.push({visible:true,p:{model:'kamado',at:[4,4]}});
  assert.equal(R.field('wind').pan,0);
  d.roomG.traverse=fn=>fn({userData:{foley:'carpet'},geometry:{parameters:{width:2,height:2}},position:{x:1,z:1,y:.006}});
  const tatami={visible:true,p:{model:'tatami-mat'},box:{min:{x:.5,z:.5,y:0},max:{x:1.5,z:1.5,y:.055}}};
  d.entries.push(tatami);
  f.start(cur,d);assert.equal(f.ground(cur,d,1,1),'tatami');
  tatami.visible=false;assert.equal(f.ground(cur,d,1,1),'carpet');
  f.clear();
  let plays=0,nodes=0;
  const node=()=>{nodes++;return {gain:{},frequency:{},Q:{},delayTime:{},pan:{},playbackRate:{},connect(){},disconnect(){nodes--},
    start(){plays++},stop(){this.onended()}}};
  const audio={currentTime:0,createGain:node,createDelay:node,createBiquadFilter:node,createStereoPanner:node,
    createBufferSource:node,createBuffer:(n,len)=>{const a=new Float32Array(len);return {getChannelData:()=>a}}};
  G.Sound={foleyBus:()=>({ctx:audio,out:{},buffers:{}})};
  f.start(cur,d);f.inspect(cur,obj);f.act(cur,obj,{label:'창문을 연다'});assert.equal(plays,0);
  d.entries[0].visible=true;time+=1200;f.inspect(cur,obj);f.inspect(cur,obj);assert.equal(plays,1);
  G.Inspect={open:true,debug:{obj:{children:[{userData:{propDef:{themeId:'01-yellow-room',key:'vestibule-window'}}}]}}};
  assert(f.gesture('knock'));assert.equal(plays,3);
  document.hidden=true;time+=1200;f.inspect(cur,obj);assert.equal(plays,3);document.hidden=false;
  f.clear();assert.equal(nodes,0);
  assert.equal(f.material({model:'common:person'}, {label:'묻는다'}),'');
  assert.equal(f.material({model:'vestibule-window'}, {label:'덧문 틈으로 들여다본다'}),'');
  assert.equal(f.material({model:'vestibule-window'}, {label:'창문을 연다'}),'hinge');
  assert.equal(f.material({model:'cuckoo-clock'}, {label:'바늘을 돌린다'}),'clockwork');
  // Compare against the packaged catalogue. A full build with missing room
  // files must still fail, even if exactly eleven directories are present.
  const catalog={G:{}};
  catalog.window=catalog;
  vm.runInNewContext(fs.readFileSync(root+'/themes/catalog.js','utf8'),catalog);
  const books=Array.from(catalog.G.CATALOG,t=>t.id).filter(id=>/^\d\d-/.test(id)&&!id.startsWith('00-')).sort();
  const small=books.length===11;
  const ids=small?[...require('./edition.mjs').first11].sort():Array.from({length:19},(_,i)=>String(i+1).padStart(2,'0'));
  assert.deepEqual(books.map(id=>id.slice(0,2)),ids,root+' catalogue');
  assert.deepEqual([...new Set(rooms.map(r=>r.theme))].sort(),books,root+' room sets');
  const expected=['tatami','boards','gravel','carpet','stone','mud','snow','earth','tile','sand','grass'];
  // Train rails and pine needles occur only in stories outside first11.
  if(!small)expected.push('rail','pine');
  for(const k of expected)assert(surfaces.has(k),k);
  const cues=[...materials,...Array.from(surfaces,s=>'step:'+s)];
  for(const k of cues){
    const data=f.render(k,1,'room'),variant=f.render(k,2,'hall');
    assert(data.every(v=>Number.isFinite(v)&&Math.abs(v)<.98),k);
    assert(data.some((v,i)=>Math.abs(v)>.02&&v!==variant[i]),k);
    assert(Math.abs(data.at(-1))<.001,k);
  }
  assert.equal(rooms.length,small?118:219);
  console.log('PASS',root,{rooms:rooms.length,props,actions,silent,walkable,checks,admissions,
    surfaces:[...surfaces],spaces:[...spaces],materials:[...materials]});
}
