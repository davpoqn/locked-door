const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const base=process.argv[2]||'app';
let modal,hover,success=0;
const jobs=[];
const G={UI:{esc:String,modal:x=>modal=x},Save:{persist(){}},Inquiry:{pinned:()=>''},Play:{},Breakthrough:{valid:()=>false},Direction:{cue(){},solve(){success++}}};
const ctx=vm.createContext({window:{G,matchMedia:()=>({matches:true})},G,document:{elementFromPoint:()=>hover},queueMicrotask,
  MutationObserver:class{observe(){}disconnect(){}},ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame(){},setTimeout:f=>jobs.push(f),clearTimeout:i=>{jobs[i-1]=null}});
for(const file of ['fieldwork','locks'])vm.runInContext(fs.readFileSync(path.join(base,'js',file+'.js'),'utf8'),ctx);
const step=()=>new Promise(resolve=>setImmediate(resolve));
const cls={add(){},toggle(){},remove(){}};
const nodes=['a','b','c'].map(node=>({dataset:{node},querySelector:()=>({}),closest(s){return s.includes('data-free')?null:this},classList:cls}));
const field={contains:()=>true,querySelectorAll:()=>nodes,querySelector:()=>null};
const foot={querySelector:()=>({})};
const tip={classList:cls,textContent:'',dataset:{}};
const root={isConnected:true,classList:cls,closest:()=>null,querySelector:s=>s==='.fw-field'?field:s==='.fw-foot'?foot:s==='.fw-tip'?tip:{}};
const actions={},msg={},body={closest:()=>({querySelector:()=>actions}),querySelectorAll:()=>[],querySelector:s=>s==='.fw-work'?root:s==='.lock-msg'?msg:s==='.fw-tip'?tip:{style:{}}};
const room=()=>({themeId:'01-test',n:1,st:{locks:{},wrong:0}});
const obj={lock:{id:'route',type:'choice',prompt:'',labels:['시작','끝'],options:['a','b','c'],answer:['a','b']}};
const tap=i=>field.onclick({detail:0,target:nodes[i]});
const drag=()=>{
 field.onpointerdown({isPrimary:true,button:0,pointerId:8,target:nodes[0],clientX:1,clientY:1});
 hover=nodes[1];field.onpointermove({pointerId:8,clientX:50,clientY:40});
};
const open=()=>{G.Locks.open(obj);modal.after(body)};
(async()=>{
 G.Fieldwork.modeOf=()=> 'route';
 G.Play.cur=room();open();assert.equal(actions.hidden,true);
 drag();await step();assert.equal(success,0);
 field.onpointercancel({pointerId:8});await step();assert.equal(success,0);
 tap(2);tap(1);await step();assert.equal(success,0);assert.equal(G.Play.cur.st.wrong,0);assert.equal(G.Play.cur.st.locks.route.total,0);
 tap(2);drag();field.onpointerup({pointerId:8});await step();
 assert.equal(success,0,'editing a retry must not reveal correctness');
 assert.equal(actions.hidden,false);assert.match(tip.textContent,/추리 확인/);
 modal.actions[0].onClick();assert.equal(success,1);
 modal.actions[0].onClick();assert.equal(success,1);modal.close();
 G.Play.cur=room();open();tap(0);tap(1);modal.close();await step();assert.equal(success,1);
 open();await step();assert.equal(success,1);assert.equal(actions.hidden,false);modal.close();
 G.Play.cur=room();open();tap(0);tap(1);G.Play.cur=room();await step();assert.equal(success,1);
 // Number locks settle after momentum. A wheel still being dragged must never commit.
 const events={},slot={isConnected:true,querySelector:()=>null},dial={
   querySelector:()=>({classList:cls,style:{}}),setAttribute(){},classList:cls,
   addEventListener:(name,fn)=>events[name]=fn,focus(){}};
 body.querySelectorAll=()=>[dial];
 body.querySelector=q=>q==='.lock-slots'?slot:q==='.lock-msg'?msg:{};
 G.Fieldwork.modeOf=()=>null;
 const flush=()=>{for(const f of jobs.splice(0))f?.()};
 const key=k=>events.keydown({key:String(k),preventDefault(){}});
 const numeric=(feedback=null)=>{
   G.Play.cur=room();G.Locks.open({lock:{id:'digit',type:'digits',answer:'7',labels:['x'],prompt:'',feedback}});
   modal.after(body)
 };
 jobs.length=0;
 numeric('sb');key(7);flush();assert.equal(success,1);modal.close();
 numeric();key(7);key(5);flush();assert.equal(success,1);assert.equal(G.Play.cur.st.wrong,0);
 key(7);events.pointerdown({pointerId:3,preventDefault(){},clientY:8});flush();
 assert.equal(success,1);events.pointercancel({pointerId:3});modal.close();
 numeric();key(7);modal.close();flush();assert.equal(success,1);
 numeric();key(7);flush();assert.equal(success,2);key(5);assert.equal(success,2);
 console.log('PASS dial settle, rapid input, close, explicit number baseball');
 console.log('PASS direct puzzle, drag, cancel, no penalty, duplicate, close, restore, room switch');
})().catch(e=>{console.error(e);process.exitCode=1});
