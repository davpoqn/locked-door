// Play through the investigation logic, using real room files, inventory, observation
// menus and save round trips. The lock boundary assumes a correct submission. No
// rendering, human solving, entitlement flows or actual server access in this test.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'app');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const G={},store=new Map();
let modal,opened,cleared,checked;
const ctx={G,console,localStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)??null},
matchMedia:()=>({matches:false}),clearTimeout(){},setTimeout(f){if(String(f).includes('cur===owner)solve()'))f();return 0},
document:{getElementById:()=>null,addEventListener(){},createElement:()=>({set innerHTML(v){this.textContent=String(v).replace(/<[^>]*>/g,' ')}})}};
ctx.self=ctx.window=ctx;ctx.addEventListener=()=>{};vm.createContext(ctx);
const run=file=>vm.runInContext(read(file),ctx,{filename:file});
for(const f of ['themes/catalog.js','js/save.js','js/cards.js','js/guidance.js','js/instruments186.js','js/studies186.js','js/experience186.js'])run(f);
G.Tutorial={id:'00-tutorial'};G.Post={isCase:()=>false};G.Space={nameOf:p=>p.name||p.id,refresh(){}};
G.Breakthrough={record(){},valid:()=>false};G.Thumb={url:()=>''};
G.Locks={open:o=>{opened=o.lock}};
G.UI={esc:s=>String(s??''),toast(){},josa:()=>'',modal:m=>{modal=m}};
G.Fieldwork={comparePrint:(p,done,log)=>{log();done()}};
const src=read('js/screens.js');
vm.runInContext(src.slice(src.indexOf('G.Themes = (() => {'),src.indexOf('G.Screens = (() => {')),ctx);
run('js/sampler.js');run('js/honors.js');
const status=vm.runInContext('(()=>{'+src.slice(src.indexOf('  function roomStatus('),src.indexOf('  function spent('))+'return roomStatus;})()',ctx);
ctx.arrived=L=>{cleared=L?.id||'action'};
vm.runInContext(src.slice(src.indexOf('G.Play = (() => {'))
.replace('function moveOn(themeId, n, stage, first, finalLock) {','function moveOn(themeId, n, stage, first, finalLock) {G.Save.persist();arrived(finalLock);return;')
.replace('get cur() { return cur; }','visit(c){cur=c;linkBag(c.themeId)}, todoOf, get cur() { return cur; }')
.replace('function refresh() {','function refresh() {return;')
.replace('showPlace(phaseLabel(st.phase))','void 0')
.replace("const wrap = $('stage-wrap'); wrap.classList.remove('phase-flash'); void wrap.offsetWidth; wrap.classList.add('phase-flash');","")
,ctx);
const bag=read('js/tools.js');vm.runInContext(bag.slice(bag.indexOf('G.Bag = (() => {'),bag.indexOf('return { open };'))+'return {combine};})();',ctx);
const themes=G.CATALOG.filter(t=>!t.tutorial&&!t.legacy);
for(const {id} of themes){
 const dir='themes/'+id+'/';run(dir+'index.js');
 for(const n of G.ROOM_INDEX[id]){
   run(dir+'room'+String(n).padStart(2,'0')+'.js');
   const r=G.ROOMS[id][n];
   for(const [i,p] of r.props.entries()){
     p._id=p.id||p.model+'#'+i;p._clue=!p.deco&&!!(p.name||p.look||p.looks||p.actions||p.take||p.lock||p.use);
   }
 }
}
let saves=0;
const roundTrip=()=>{G.Save.persist();const raw=JSON.stringify(G.Save.data);G.Save.load();assert.equal(JSON.stringify(G.Save.data),raw);saves++};
const ok=o=>!o.if||G.Play.cond(o.if);
function enter(id,n){
 const t=G.Themes.get(id),r=t.rooms.find(x=>x.n===n);
 assert.ok(['current','cleared'].includes(status(t,r)),'access '+id+'.'+n);
 G.Save.setLast(id,n);
 const stage=G.ROOMS[id][n],st=G.Save.stageState(id,n,stage);
 const c={stage,st,themeId:id,n,metric:true};G.Play.visit(c);return c;
}
const stepKey=(o,k)=>o._id+':'+k;
function visible(c,p){
 const sealed=c.themeId==='02-leavenworth'&&c.stage.props.some(e=>e.model==='pine-door'&&e.state?.locked&&G.Play.cond(e.state.locked));
 return p._clue&&ok(p)&&!(p.take&&c.st.flags['got_'+p.take])&&!(sealed&&p.at[0]<3.1&&p.at[1]<2.2);
}
let usedByRoom;
function search(id,n,strategy,review=false){
 let c=enter(id,n),save=G.Save.theme(id);const events=[],used=usedByRoom[n]??=new Set(),locks=new Set(),key=id.slice(0,2)+'.'+n,first=[],returns=[];
 const reverse=strategy==='reverse',fast=strategy==='rush';
 cleared=null;
 const order=arr=>reverse?[...arr].reverse():arr;
 function menu(p){opened=null;modal=null;c.st.held=null;G.Play.examine(p);return modal?.actions||[]}
 function lock(p){
   const actions=menu(p);
   if(!opened)actions.find(a=>a.label===(G.Studies186.info(key+'.'+p.lock.id)?'관찰 대조하기':p.lock.button||'자물쇠 풀기'))?.onClick();
   assert.equal(opened,p.lock,'lock menu '+key+' '+p.lock.id);
   locks.add(p.lock.id);
   if(p.lock.then)G.Play.unlocked(p);else G.Play.solve(p);
 }
 for(let tick=0;tick<300&&!cleared;tick++){
   const {stage,st}=c,choices=[];
   const add=(priority,k,cb)=>{if(!used.has(k)&&!(review&&priority===10))choices.push({priority,k,cb})};
   const stateId=()=>Object.entries({...st.flags,...save.flags}).filter(([,v])=>v).map(([k])=>k).sort().join('/')+'|'+(st.phase||'')+'|'+st.inv.join(',');
   for(const p of order(stage.props)){
     if(!visible(c,p))continue;
     const keyOf=k=>stepKey(p,k);
     const live=G.Play.lockReady(p);
     if(p.lock?.need?.after){
       const gate=p.lock.need.after,tag=key+'.'+p.lock.id;
       if(!st.flags[gate+'_open']&&!st.flags[p.lock.id+'_open']&&!st.locks[p.lock.id]){
         assert.equal(live,false,tag+' premature conclusion');
         if(!checked.has(tag)){
           menu(p);
           assert.ok(!opened && modal?.html?.includes(p.lock.need.say),tag+' no response while waiting');
           assert.ok(!modal.actions.some(a=>a.label===(p.lock.button||'자물쇠 풀기')||a.label==='관찰 대조하기'),tag+' has shortcut');
           assert.notEqual(G.Guidance.target(c),p.lock.id,tag+' future hint');
           checked.add(tag);
         }
       }
     }
     if(live&&tick===0)first.push(p.lock.id);
     if(live)add(p.lock.then?6:10,keyOf('lock:'+p.lock.id),()=>lock(p));
     add(1,keyOf('see:'+(st.phase||'')),()=>menu(p));
     if(p.take&&!live&&!st.flags['got_'+p.take])add(2,keyOf('take'),()=>{
       const a=menu(p).find(a=>a.label==='가져가기');assert.ok(a,'missing take '+key);a.onClick();
     });
     for(const [i,a] of (p.actions||[]).entries()){
       if(a.revisit!=null||!ok(a))continue;
       add(a.solve?10:a.unset&&!a.set?11:a.phase?(used.has(keyOf('phase:'+a.phase))?12:8):a.toggle?7:3,keyOf('do:'+i+(a.phase?'#'+stateId():'')),()=>{
         const b=menu(p).find(b=>b.label===a.label);
         assert.ok(b,'missing action '+key+' '+p._id+' '+i);
         b.onClick();if(a.phase)used.add(keyOf('phase:'+a.phase));
       });
     }
     for(const [item,u] of Object.entries(p.use||{})){
       if(!st.inv.includes(item)||!ok(u)||item==='tpl_boot'&&(p.id===st.flags.bootSource||p.id==='bush'&&!st.flags['bush.open']))continue;
       add(u.solve?10:4,keyOf('use:'+item+'#'+stateId()),()=>{assert.ok(G.Play.tryItem(p,item),key+' use '+item);st.held=null});
     }
   }
   for(const item of st.inv){
     for(const [i,a] of (stage.items?.[item]?.actions||[]).entries())if(ok(a))
       add(a.solve?10:a.phase?8:4,'item:'+item+':'+i+(a.phase?'#'+stateId():''),()=>G.Play.itemAct(item,a));
   }
   for(const pair of G.Play.combos())if(st.inv.includes(pair.a)&&st.inv.includes(pair.b))
     add(9,'combine:'+pair.a+':'+pair.b,()=>G.Bag.combine(pair.a,pair.b));
   choices.sort((a,b)=>fast?Number(b.priority===10)-Number(a.priority===10)||Number(b.priority===6)-Number(a.priority===6)||a.priority-b.priority:a.priority-b.priority);
   if(!choices.length){
     if(review||returns.length>8)break;
     const previous=Object.keys(save.cleared).map(Number).reverse();
     roundTrip();
     let progress=false;
     const before=JSON.stringify([save.bag.inv,save.flags]);
     for(const m of previous){
       const back=search(id,m,'thorough',true);
       if(back.events.length)returns.push([m,back.events,back.locks]);
       const now=G.Save.theme(id);
       if(JSON.stringify([now.bag.inv,now.flags])!==before){progress=true;break}
     }
     roundTrip();c=enter(id,n);save=G.Save.theme(id);cleared=null;
     if(!progress)break;
     continue;
   }
   const act=choices[0];act.cb();events.push(act.k.split('#')[0]);used.add(act.k);
   if(!cleared&&tick%7===6){
     roundTrip();c=enter(id,n);save=G.Save.theme(id);
   }
 }
 const missing=c.stage.props.filter(p=>p.lock&&!locks.has(p.lock.id)).map(p=>[p.lock.id,p.if||'',p.lock.if||'']);
 const result={key,n,events,first,locks:[...locks],cleared,missing,returns};
 if(review)return result;
 if(!cleared){
   result.conditions=c.stage.props.flatMap(p=>(p.actions||[]).filter(a=>a.solve).map(a=>[p._id,p.if||'',a.if||'']));
   result.flags=Object.keys(c.st.flags).filter(k=>c.st.flags[k]);result.items=[...c.st.inv];
 }else{
   roundTrip();assert.ok(G.Save.theme(id).cleared[n],key+' not saved');
   assert.equal(G.Save.data.last.stage,n,key+' did not return');
 }
 return result;
}
const report={};
const totals=themes.flatMap(t=>Array.from(G.ROOM_INDEX[t.id],n=>G.ROOMS[t.id][n]));
assert.ok([11,19].includes(themes.length));
const count=totals.flatMap(r=>r.props.filter(p=>p.lock)).length;
assert.equal(count,themes.length===19?288:152);
for(const strategy of ['thorough','reverse','rush']){
 saves=0;checked=new Set();
 const audit=report[strategy]=[];
 for(const {id} of themes){
  store.clear();G.Save.load();usedByRoom={};
  assert.ok(G.Themes.choose([id,...themes.filter(t=>t.id!==id).slice(0,2).map(t=>t.id)]));
  assert.deepEqual(Array.from(G.ROOM_INDEX[id]),Array.from(G.catalog(id).rooms,r=>r.n));
  for(const n of G.ROOM_INDEX[id]){
    const result=search(id,n,strategy);audit.push(result);
    if(!result.cleared)break;
  }
 }
 const broken=audit.filter(r=>!r.cleared),optional=audit.filter(r=>r.cleared&&r.missing.length);
 const found=new Set(audit.flatMap(r=>[...r.locks.map(l=>r.key+'.'+l),...r.returns.flatMap(([m,ev,ls])=>ls.map(l=>r.key.slice(0,3)+m+'.'+l))]));
 const totalGates=totals.flatMap(r=>r.props.filter(p=>p.lock?.need?.after)).length;
 console.log(strategy,'rooms',audit.length,'locks',found.size,'round trips',saves,'with revisits',audit.filter(r=>r.returns.length).length,'checks',checked.size,'of',totalGates,'broken',broken.map(r=>r.key));
 assert.equal(checked.size,totalGates);
 assert.equal(broken.length,0);
 assert.equal(audit.length,totals.length);
 if(strategy!=='rush')assert.equal(found.size,count);
}
if(process.argv.includes('--evidence')){
  require('./check_evidence189.cjs').audit({G,themes,store,enter,roundTrip,
    readModal:()=>modal,opened:()=>opened,reset(){modal=opened=null}});
}
if(process.argv[3] && !process.argv[3].startsWith('--'))fs.writeFileSync(process.argv[3],JSON.stringify(report,null,2));
