// Lightweight contract check. It exercises the game's actual JS handlers
// but deliberately does not claim to model browser layout or pointer capture.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {setTimeout as delay} from 'node:timers/promises';
import {trimRecon187} from './edition.mjs';
import {plates191} from './check_plates191.mjs';
const raw=fs.readFileSync('app/js/reconstruction187.js','utf8').replaceAll('\r','');
const plain=x=>JSON.parse(JSON.stringify(x));
const make=tag=>({
  dataset:{},classList:{add(){}},children:tag==='details'?[{},{}]:[],
  setAttribute(k,v){this[k]=v},remove(){this.removed=true},append(el){this.children.push(el)},
  before(){},setPointerCapture(){},getScreenCTM:()=>({inverse:()=>({a:1,d:1,e:0,f:0})}),
  querySelector(){return null},click(){if(!this.disabled)this.onclick()}
});
for(const edition of [19,11]){
  let saves=0;
  const G={Save:{persist:()=>saves++},UI:{esc:String}},ctx=vm.createContext({G,document:{createElement:make},matchMedia:()=>({matches:true})});
  ctx.window=ctx.self=ctx;
  const src=edition===19?raw:trimRecon187(raw);
  vm.runInContext(fs.readFileSync('app/themes/catalog.js','utf8'),ctx);
  vm.runInContext(src,ctx);
  const R=G.Recon187;let checked=0,pairs=0;
  for(const key of Array.from(src.matchAll(/^    '(\d\d\.\d+\.\w+)':/gm),m=>m[1])){
    const [id,n,lid]=key.split('.'),theme=G.CATALOG.find(t=>t.id.startsWith(id+'-')).id;
    vm.runInContext(fs.readFileSync('app/themes/'+theme+'/room'+n.padStart(2,'0')+'.js','utf8'),ctx);
    const room=G.ROOMS[theme][n],lock=room.props.find(p=>p.lock?.id===lid).lock;
    const axes=R.info(key)[3],base=Array.from(axes,a=>a[3]);
    const st={seen:Object.fromEntries(room.props.filter(o=>o.id).map(o=>[o.id,true])),
      inv:Object.keys(room.items||{}),flags:Object.fromEntries(room.props.flatMap(o=>(o.actions||[]).filter(x=>x.set).map(x=>[x.set,true])))};
    const mount=(state={})=>{
      const nodes=new Map();
      const find=name=>{if(!nodes.has(name))nodes.set(name,make(name));return nodes.get(name)};
      find('.fw-field').querySelector=find;
      const entries=[];
      const ctl=R.mount({querySelector:find},key,{st},state,i=>lock.slotOptions?.[i]||[],rows=>entries.push(Array.from(rows,r=>r[1])));
      ctl.sync();
      assert.ok(find('.r187-adjust').removed);
      const svg=find('svg'),buttons=find('.r187-axes').children;
      const evt=(name,x,y,pointerId=1)=>svg['on'+name]({clientX:x,clientY:y,button:0,pointerId});
      const down=([x,y,u,v])=>{evt('pointerdown',x,y);if(u!=null)evt('pointermove',u,v)};
      const up=([x,y,u,v])=>evt('pointerup',u??x,v??y);
      function turn(values){
        for(const [i,n] of values.entries()){
          const value=()=>state.trial187?.values[i]??base[i];
          for(let step=0;step<32&&value()!==n;step++){
            const b=(value()>n&&buttons.find(b=>b.dataset.change===i+':-1'))||buttons.find(b=>b.dataset.change===i+':1');
            assert.ok(b&&!b.disabled,key+' disabled button');b.click();
          }
          assert.equal(value(),n,key+' button position');
        }
      }
      return {state,ctl,entries,evt,down,up,svg,buttons,turn,record:find('[data-ink]'),undo:find('[data-unroll]')};
    };
    let ui=mount();const initial=ui.svg.innerHTML;
    const path=plates191[id]?.[0][0]||[100,62,145,97],prior=saves;
    ui.down(path);
    if(plates191[id])await delay(560);
    ui.record.click();ui.buttons[0].click();ui.evt('pointerdown',50,80,2);
    assert.equal(saves,prior,key+' saved before release');assert.equal(ui.entries.length,0);
    ui.evt('pointercancel');assert.equal(ui.svg.innerHTML,initial,key+' cancel');
    ui.down(path);ui.evt('lostpointercapture');assert.equal(ui.svg.innerHTML,initial,key+' lost capture');
    ui.down(path);ui.evt('pointerup',-15,164);assert.equal(ui.svg.innerHTML,initial,key+' outside');
    ui.down(path);ui.ctl.dispose();ui.up(path);assert.equal(saves,prior,key+' closing while held');
    ui=mount();ui.buttons.find(b=>!b.disabled).click();
    assert.notEqual(ui.svg.innerHTML,initial,key+' tap');
    assert.equal(mount(plain(ui.state)).svg.innerHTML,ui.svg.innerHTML,key+' saved button');
    ui.undo.click();assert.equal(ui.svg.innerHTML,initial,key+' undo');
    checked++;
    if(!plates191[id])continue;
    const [paths,poses,wrongs]=plates191[id],goal=Array.from(lock.answer);
    ui=mount();
    for(let j=0;j<paths.length;j++){
      ui.down(paths[j]);ui.up(paths[j]);
      assert.deepEqual(plain(ui.state.trial187.values),poses[j],key+' movement');
      const next=mount(plain(ui.state));assert.equal(next.svg.innerHTML,ui.svg.innerHTML,key+' drag restore');ui=next;
    }
    const picture=ui.svg.innerHTML;ui.record.click();assert.deepEqual(ui.entries[0],goal,key+' record');
    for(const v of wrongs){
      ui=mount();ui.turn(v);ui.record.click();assert.notDeepEqual(ui.entries[0],goal,key+' wrong');
      ui=mount(plain(ui.state));ui.turn(poses.at(-1));assert.equal(ui.svg.innerHTML,picture,key+' tap / drag mismatch');
      ui.record.click();assert.deepEqual(ui.entries[0],goal);
      pairs++;
    }
    console.log('PASS',edition,key);
  }
  assert.equal(checked,edition);
  assert.equal(pairs,edition===19?8:4);
  console.log('PASS isolated handlers',{edition,checked,pairs});
}
