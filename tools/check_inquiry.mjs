// Run from repo root: node tools/check_inquiry.mjs [mobile/www]
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root = process.argv[2] || 'app';
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const G = { Space: { debug: { entries: [] } } };   // 3D 화면 없이 돌린다(breakthrough.js 가 보이는 물건을 G.Space.debug 에서 찾는다)
let modal, storage = {}, earned = 0, traces = 0, rooms = 0, locks = 0;
const paint = new Proxy({ createRadialGradient: () => ({ addColorStop() {} }) }, { get: (obj,key) => obj[key] || (()=>{}) });
const ctx = {G, document:{createElement:()=>({getContext:()=>paint})}, matchMedia:()=>({matches:true}), requestAnimationFrame(){}, setTimeout(){}, clearTimeout(){}};
ctx.window = ctx; ctx.self = ctx;
function run(file) { vm.runInNewContext(read(file),ctx,{filename:file}); }
const page = read('index.html');
for(const [,file] of page.matchAll(/<script src="([^"?]+)/g)) new vm.Script(read(file),{filename:file});
assert(page.includes('data-tool="inquiry"'));
for (const f of ['vendor/three.min.js','js/proplib.js','js/field-props.js','js/field-notes.js','js/field-set.js','js/case-data.js','js/honors.js','js/casebook.js','js/rebuild.js','js/breakthrough.js','js/inquiry.js','js/closing-notes.js','js/locks.js','themes/catalog.js']) run(f);
G.Save = {theme:()=>storage,persist(){}};
G.UI = {modal:opt=>{modal=opt;},esc:String};
let current, voices=0;
const modes=new Set(); G.Themes={get:G.catalog};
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
    G.Play={cur:c,cond:()=>true};
    if(!current)current=c;
    const ids=new Set(room.props.map(x=>x.id));
    if(G.ROOM_INDEX[t.id][0]===n) {
      assert(room.props.some(p=>p.trace),t.id);
      assert(G.Inquiry.rules(c).length>0);
    }
    for(const link of G.Inquiry.rules(c)){
      const keys=link[0].split(' ');
      for(const id of keys) assert(ids.has(id),t.id+' '+id);
      assert.equal(G.Inquiry.match(c,keys.reverse())[0],link[0]);
      if(link[3]) assert(!G.Inquiry.available(c.st,link[3]));
      earned++;
    }
    room.theme=t.id;
    assert(G.Casebook.data(c)?.focus,t.id+' '+n);assert.equal(G.Inquiry.rules(c).length,1);
    const d=G.Casebook.data(c);
    if(d?.voice){
      const [speaker,proof]=d.voice;
      assert(ids.has(speaker)&&ids.has(proof)&&speaker!==proof);

      const wrong=room.props.find(p=>p.id&&p.id!==speaker&&p.id!==proof&&p.look);
      const idsWitness=[speaker,...(wrong?[wrong.id]:[]),proof];
      const original=G.FX;
      G.FX={noted(){},tick(){}};
      storage.journal=idsWitness.map(id=>({n,name:id,k:n+':'+id+':',text:'관찰'}));
      for(const id of idsWitness)c.st.seen[id]=true;
      G.Casebook.interview(c);
      const btn=idsWitness.slice(1).map(()=>({}));
      modal.after({querySelectorAll:()=>btn,querySelector:()=>({scrollIntoView(){}})});
      if(wrong){btn[0].onclick();assert(!c.st.interview)}
      btn.at(-1).onclick();assert(c.st.interview);assert(modal.html.includes(d.voice[5]));
      G.FX=original;
      c.st.seen={};storage.journal=[];delete c.st.interview;
      voices++;
    }
    if(d?.pair)for(const k of d.pair)assert(room.props.some(p=>p.id===k&&p.look&&!p.deco),t.id+' '+k);
    modes.add(G.Rebuild.mode(c));
    const firstPair=G.Inquiry.rules(c)[0]?.[0].split(' ');
    for(const link of G.Inquiry.rules(c)){
      const vals=link[0].split(' ');
      assert.equal(new Set(vals).size,vals.length);
      assert([2,3].includes(vals.length));
      assert(d.focus.yes!==d.focus.no && d.focus.f && d.focus.h && d.focus.q);
      for(const id of vals)assert(room.props.some(p=>p.id===id&&p.look&&!p.deco),t.id+' '+n+' '+id);
      const distractor=room.props.find(p=>p.id&&p.look&&!p.deco&&!vals.includes(p.id));
      if(distractor){
        c.st.pinned=[...vals.slice(1),distractor.id];
        storage.journal=c.st.pinned.map(id=>({n,name:id,k:n+':'+id+':',text:'관찰'}));
        G.Inquiry.open();modal.actions[0].onClick();
        modal.actions.find(b=>b.label===d.focus.yes).onClick();
        assert(!c.st.deductions[link[0]],'wrong evidence received credit');
        delete c.st.pinned;
      }
      storage.journal=vals.map(id=>({n,name:id,k:n+':'+id+':',text:'관찰'}));
      for(const id of vals)c.st.seen[id]=true;
      const choices=vals.map(value=>({value,checked:true}));
      G.Inquiry.open();modal.after({querySelector:sel=>sel==='.inq-msg'?{scrollIntoView(){}}:null,querySelectorAll:()=>choices});
      choices.forEach(b=>b.onchange());modal.actions[0].onClick();
      assert.equal(modal.title,'결론 검토');
      assert(!c.st.deductions[link[0]]);
      modal.actions.find(b=>b.label===d.focus.no).onClick();
      assert(!c.st.deductions[link[0]]);
      assert.deepEqual([...c.st.pinned],vals);
      modal.actions[0].onClick();
      modal.actions.find(b=>b.label===d.focus.yes).onClick();
      if(link[3]){
        assert(!c.st.deductions[link[0]]);
        if(link[3].startsWith('@'))c.st.astra={[link[3].slice(1)]:{done:true}};else c.st.flags[link[3]]=true;
        modal.actions[0].onClick();
      }
      assert(c.st.deductions[link[0]],t.id+' '+n+' '+link[0]);
      assert(G.Inquiry.pinned(c).includes('관찰'));
      c.st.seen={};storage.journal=[];c.st.flags={};delete c.st.deductions;delete c.st.astra;delete c.st.pinned;delete c.st.lastPair;
    }
    if(firstPair){
    const svg=G.Rebuild.drawing(c,firstPair);
    assert(!/NaN|undefined/.test(svg));
    assert(G.Casebook.panel(c,G.Inquiry.rules(c)).includes('해결 '))   // 수첩 진행 줄(shelf-full19: '해결 n / n곳 · 현재 n점');
    }
    if(room.props.some(p=>p.trace)) assert(room.props.filter(p=>p.trace).every(p=>!p.trace.join('').includes('???')));
    for(const fp of [true,false]){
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
const compact=G.CATALOG.length===11;
assert.equal(G.CATALOG.length,compact?11:19);
assert.equal(voices,G.CATALOG.length);
assert.equal(modes.size,3);
assert.equal(rooms,compact?118:219);assert.equal(locks,compact?152:288);
assert.equal(earned,rooms);
for(const t of G.CATALOG)assert.equal(Object.entries(G.caseData).filter(([id,v])=>id.startsWith(t.id.slice(0,2)+'.')&&v.focus).length,G.ROOM_INDEX[t.id].length);if(!compact)assert.equal(traces,53);
if(compact)for(const num of ['03','05','10','13','14','15','18','19']){
  assert(!G.CATALOG.some(t=>t.id.startsWith(num)));
  assert(!fs.readdirSync(path.join(root,'themes')).some(p=>p.startsWith(num)));
  assert(!fs.existsSync(path.join(root,'music',num+'.m4a')));
  assert(!Object.keys(G.caseData).some(id=>id.startsWith(num)));
}
console.log({voices,modes:modes.size});
G.Play.cur=current;
G.Themes={get:G.catalog};
storage={states:{},cleared:{},journal:['pin','pout','steps','wall'].map(id=>({n:1,k:'1:'+id+':',name:id,text:'fact '+id}))};
const inputs=storage.journal.map(e=>({value:e.name,checked:true}));
const msg={scrollIntoView(){}};
G.Inquiry.open();
assert(!modal.html.includes('긴 보폭'));
modal.after({querySelector:s=>s==='.inq-msg'?msg:null,querySelectorAll:()=>inputs});
inputs[0].onchange();inputs[1].onchange();
modal.actions[0].onClick();
modal.actions.find(b=>b.label===G.Casebook.data(current).focus.yes).onClick();
assert(current.st.deductions['pin pout']);
assert(G.Inquiry.pinned(current).includes('fact pin'));
assert(!modal.html.includes('긴 보폭'));
assert(modal.html.includes('data-reading'));
G.Save.data={};
let completed=false, count=0;
G.Shop={adFree:()=>false,showAd:(kind,cb)=>{assert.equal(kind,'interpretation');count++;cb(completed)}};
G.UI.hide=()=>{const m=modal;modal=null;m?.close?.()};
function readInterpretation(){
  const b={dataset:{reading:'pin pout'}};
  modal.after({querySelector:()=>null,querySelectorAll:q=>q==='[data-reading]'?[b]:[]});
  assert(!modal.html.includes('조사 후보'));
  b.onclick();
}
readInterpretation();
assert(!modal.html.includes('긴 보폭'));
assert.equal(current.st.deductions['pin pout'],true);
completed=true;
readInterpretation();
assert(modal.html.includes('긴 보폭'));
G.Inquiry.open();
assert(!modal.html.includes('data-reading'));
assert(modal.html.includes('긴 보폭'));
assert.equal(count,2);
assert(!G.Inquiry.canRead(current,'bush steps'));
assert(!G.Inquiry.canRead({...current,n:2},'pin pout'));
G.Shop.adFree=()=>true;
assert(G.Inquiry.canRead(current,'bush steps'));
G.Shop.adFree=()=>false;
assert(G.Inquiry.canRead({...current,themeId:'00-tutorial'},'slip ledger'));
console.log('PASS interpretation cancel, reward, reopen, scope and exemptions');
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
modal.after({querySelector:s=>s==='.inq-msg'?msg:null,querySelectorAll:()=>checks});
checks[0].onchange();checks[1].onchange();modal.actions[0].onClick();
assert(!G.Post.linked(post));
checks[1].checked=false;checks[1].onchange();checks[2].onchange();modal.actions[0].onClick();
assert(G.Post.linked(post));
assert(G.Inquiry.pinned(post).includes('7시 20분') && G.Inquiry.pinned(post).includes('10분 전'));
assert.equal(roomsPost[3].props.find(p=>p.lock).lock.answer,'710');
console.log('우편마차 연습 · 실외 기록 이동, 오인, 연결, 고정 확인');
