// Run from repo root: node tools/check_inquiry.mjs [mobile/www]
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root = process.argv[2] || 'app';
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const G = {};
let modal, storage = {}, earned = 0, traces = 0, rooms = 0, locks = 0;
const paint = new Proxy({ createRadialGradient: () => ({ addColorStop() {} }) }, { get: (obj,key) => obj[key] || (()=>{}) });
const ctx = {G, document:{createElement:()=>({getContext:()=>paint})}, matchMedia:()=>({matches:true}), requestAnimationFrame(){}, setTimeout(){}, clearTimeout(){}};
ctx.window = ctx; ctx.self = ctx;
function run(file) { vm.runInNewContext(read(file),ctx,{filename:file}); }
const page = read('index.html');
for(const [,file] of page.matchAll(/<script src="([^"?]+)/g)) new vm.Script(read(file),{filename:file});
assert(page.includes('data-tool="inquiry"'));
for (const f of ['vendor/three.min.js','js/proplib.js','js/field-props.js','js/field-notes.js','js/field-set.js','js/inquiry.js','js/closing-notes.js','js/locks.js','themes/catalog.js']) run(f);
G.Save = {theme:()=>storage,persist(){}};
G.UI = {modal:opt=>{modal=opt;},esc:String};
let current;
for (const t of G.CATALOG) {
  const prefix='themes/'+t.id+'/';
  run(prefix+'index.js');
  if(!t.id.startsWith('01-')) assert.equal(G.closingNotes[t.id.slice(0,2)].length,3);
  for(const n of G.ROOM_INDEX[t.id]){
    run(prefix+'room'+String(n).padStart(2,'0')+'.js');
    const room=G.ROOMS[t.id][n];
    rooms++;
    storage={journal:[],states:{},cleared:{}};
    const c={themeId:t.id,n,metric:true,stage:room,st:{locks:{},flags:{},seen:{},wrong:0}};
    G.Play={cur:c};
    if(!current)current=c;
    const ids=new Set(room.props.map(x=>x.id));
    if(G.ROOM_INDEX[t.id][0]===n) {
      assert(room.props.some(p=>p.trace),t.id);
      assert(G.Inquiry.rules(c).length>0);
    }
    for(const link of G.Inquiry.rules(c)){
      const keys=link[0].split(' ');
      for(const id of keys) assert(ids.has(id),t.id+' '+id);
      assert.equal(G.Inquiry.match(c,keys.reverse()),link);
      if(link[3]) assert(!G.Inquiry.available(c.st,link[3]));
      earned++;
    }
    room.theme=t.id;
    if(room.props.some(p=>p.trace)) for(const fp of [true,false]){
      const group=new ctx.THREE.Group();
      G.dress(group,room,...room.size,room.height||2.8,fp);
      group.updateMatrixWorld();
      group.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
    }
    for(const p of room.props){
      if(p.lock) locks++;
      if(!p.trace)continue;
      traces++;
      assert.equal(room.props.filter(x=>x.id===p.id).length,1);
      assert(p.at.every((v,i)=>v>=0 && v<room.size[i]));
      assert(G.PropLib.get(p.model).build().children.length);
      G.traceExamine(c,p,()=>{});
      modal.actions[0].onClick();
      modal.actions[1-Number(p.trace[8])].onClick();
      assert(!c.st.astra[p.id].done);
      modal.actions[+p.trace[8]].onClick();
      assert(c.st.astra[p.id].done);
      assert(storage.journal.some(x=>x.name===p.name && x.text.includes(p.trace[9])));
      assert.equal(Object.keys(c.st.flags).length,0);
      assert.equal(Object.keys(c.st.seen).length,0);
    }
  }
}
assert.equal(G.CATALOG.length,19);
assert.equal(rooms,219);assert.equal(locks,288);assert.equal(traces,53);
G.Play.cur=current;
G.Themes={get:G.catalog};
storage={states:{},cleared:{},journal:['pin','pout','steps','wall'].map(id=>({n:1,k:'1:'+id+':',name:id,text:'fact '+id}))};
const inputs=storage.journal.map(e=>({value:e.name,checked:true}));
const msg={scrollIntoView(){}};
G.Inquiry.open();
assert(!modal.html.includes('긴 보폭'));
modal.after({querySelector:()=>msg,querySelectorAll:()=>inputs});
inputs[0].onchange();inputs[1].onchange();
modal.actions[0].onClick();
assert(current.st.deductions['pin pout']);
assert(G.Inquiry.pinned(current).includes('fact pin'));
assert(modal.html.includes('긴 보폭'));
inputs[2].onchange();inputs[3].onchange();
assert.equal(current.st.pinned.length,3);
assert.equal(inputs[3].checked,false);
const L={id:'test',type:'choice',labels:['a','b','c'],options:['Y','N'],answer:['Y','Y','Y'],prompt:'test'};
current.st.locks.test = {wrong:0,total:0,heats:3,until:Date.now()+900000,draft:['Y','Y','N']};
const dials=L.labels.map(()=>({classList:{add(){}},querySelector:()=>({style:{},classList:{add(){}}}),setAttribute(){},addEventListener(){}}));
const message={};G.Locks.open({lock:L});
modal.after({querySelectorAll:()=>dials,querySelector:q=>q==='.lock-msg'?message:q==='.lock-tries'?{}:null});
for(let i=0;i<6;i++)modal.actions[0].onClick();
assert.equal(current.st.locks.test.until,0);
assert.equal(current.st.wrong,6);
assert.match(message.textContent,/거의/);
console.log({rooms,locks,traces,links:earned,oldCooldown:'cleared',draft:'restored'});

// 마지막 우편마차는 19편 통계와 분리한다. 실내에서는 운행표만 마당에서 가져온다.
run('js/post.js');
run('themes/00-tutorial/index.js');
const lessonId='00-tutorial';
for (const n of G.ROOM_INDEX[lessonId]) run('themes/'+lessonId+'/room0'+n+'.js');
const roomsPost=G.ROOMS[lessonId];
assert(roomsPost[2].outdoor && !roomsPost[3].outdoor);
const post={themeId:lessonId,n:3,stage:roomsPost[3],st:{seen:{ledger:true}}};
G.Play.cur=post;
storage={states:{},cleared:{},journal:['entry','slip','clock','ledger'].map((id,i)=>{
  const n=i<2?2:3, p=roomsPost[n].props.find(p=>p.id===id);
  return {k:n+':'+id+':',n,name:p.name,text:p.look};
})};
const checks=['slip','clock','ledger'].map(value=>({value,checked:true}));
G.Inquiry.open();
assert(!modal.html.includes('value="entry"') && modal.html.includes('초록 벤치'));
modal.after({querySelector:()=>msg,querySelectorAll:()=>checks});
checks[0].onchange();checks[1].onchange();modal.actions[0].onClick();
assert(!G.Post.linked(post));
checks[1].checked=false;checks[1].onchange();checks[2].onchange();modal.actions[0].onClick();
assert(G.Post.linked(post));
assert(G.Inquiry.pinned(post).includes('7시 20분') && G.Inquiry.pinned(post).includes('10분 전'));
assert.equal(roomsPost[3].props.find(p=>p.lock).lock.answer,'710');
console.log('우편마차 연습 · 실외 기록 이동, 오인, 연결, 고정 확인');
