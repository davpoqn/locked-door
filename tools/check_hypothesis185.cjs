// node tools/check_hypothesis185.cjs [app|mobile/www]
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.argv[2]||'app';
const G={};let modal;
const C={G,console,matchMedia:()=>({matches:true}),document:{},requestAnimationFrame(){},setTimeout(){},clearTimeout(){}};
C.window=C;C.self=C;vm.createContext(C);
const run=file=>vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),C,{filename:file});
for(const file of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/fieldwork.js','js/retries-a.js','js/retries-b.js','js/retries-c.js','js/workbench.js','js/locks.js'])run(file);
run('js/lesson.js');
const seen=new Set(),modes=new Set(),skeletons=new Set();
G.UI={modal:opts=>modal=opts};
let total=0;
const sensitive=/정답|맞는 칸|나머지 칸|절반 이상|거의 맞|undefined|NaN|\[object|누락|#(?:\d|[a-z])|…/;
const test=(t,n,l)=>{
  const key=t.slice(0,2)+'.'+n+'.'+l.id, f=G.RetryLines[key];
  const mode=G.Fieldwork.modeOf({themeId:t,n},l)||'dial';
  const c={themeId:t,n,st:{seen:{},flags:{}}};
  const demo={id:l.id,type:l.type,get answer(){throw Error('answer in demo '+key)}};
  G.Lesson(c,{lock:demo},()=>{});
  assert(!modal.title.includes('기록 대조')&&!/undefined|NaN/.test(modal.html),key+' missing demo');
  if(key==='11.4.drawer') assert.match(modal.title,/글자 맞춤/);
  if(key==='10.6.tsurube') assert.match(modal.title,/두레박/);
  if(mode==='splice') assert.match(modal.html,/이어 붙이기/);
  if(mode==='thread') assert.match(modal.html,/붉은 핀/);
  if(mode==='press') assert.match(modal.html,/도장/);
  modes.add(mode);
  assert.equal(typeof f,'function',key);
  seen.add(key);
  const opt=i=>l.type==='choice'?l.slotOptions?.[i]||l.options:l.type==='text'?[...'ABCDEFGH']:[...'0123456789'];
  const vars=new Set();
  for(let k=0;k<12;k++){
    const v=l.labels.map((_,i)=>opt(i)[(i+k)%opt(i).length]);
    const out=f(c,v);
    assert.equal(out,f(c,v.slice()),key+' inconsistent');
    assert(out.length>=8&&!sensitive.test(out),key+' '+out);
    vars.add(out);
    if(!k)skeletons.add(out);
    total++;
  }
  // These comparisons must not single out a true statement or echo a binary answer.
  if(['01.6.larsan6','14.14.trapl','14.18.cut'].includes(key)){
    assert.equal(vars.size,1,key+' must keep the question neutral');
    assert(!/참|거짓|#\d/.test([...vars][0]),key+' highlights one verdict');
  }else assert(vars.size>1,key+' does not react to choices');
};
for(const t of G.CATALOG.filter(t=>!t.tutorial&&!t.legacy)){
  const pre='themes/'+t.id+'/';
  run(pre+'index.js');
  for(const n of G.ROOM_INDEX[t.id]){
    run(pre+'room'+String(n).padStart(2,'0')+'.js');
    for(const p of G.ROOMS[t.id][n].props)if(p.lock)test(t.id,n,p.lock);
  }
}
const limited=G.CATALOG.filter(t=>!t.tutorial&&!t.legacy).length===11;
assert.equal(seen.size,limited?152:288);
assert.equal(skeletons.size,seen.size);
assert.equal(modes.size,limited?25:30);
const route=G.RetryLines['01.1.route'],trial=['덤불','떡갈나무','현관문','정문 쪽','산울타리'];
assert.doesNotMatch(route({st:{seen:{}}},trial),/무른 흙|계단|핏|피가/);
assert.match(route({st:{seen:{oaks:true}}},trial),/무른 흙/);
assert.match(route({st:{seen:{pmess:true}}},trial),/계단/);
assert.doesNotMatch(route({st:{seen:{pout:true}}},['연못 쪽',...trial.slice(1)]),/피가/);
// End-to-end classic wrong submissions. Vary the correct answer behind the
// same user's choices. The retry text must not disclose the changed truth.
G.Inquiry={pinned:()=>'',compare(){throw Error('Distance score leaked')}};
G.Save={persist(){}};
G.UI={esc:String,modal:opts=>modal=opts};
G.Play={};
G.Breakthrough={valid:()=>false};
const choice={id:'motive',labels:['질문','누구','시각'],options:['甲','乙','丙'],type:'choice',prompt:''};
function wrong(answer){
  const hand=['甲','乙','丙'];
  const s={draft:hand.slice(),wrong:0,total:0},st={wrong:0,locks:{motive:s}};
  G.Play.cur={themeId:'03-koki',n:9,st};
  G.Locks.open({lock:{...choice,answer}});
  const msg={};
  const dials=hand.map(()=>({classList:{add(){}},addEventListener(){},setAttribute(){},querySelector:()=>({style:{}})}));
  modal.after({querySelector:q=>q==='.lock-msg'?msg:{},querySelectorAll:()=>dials});
  let out=[];
  for(let i=0;i<4;i++){modal.actions[0].onClick();out.push(msg.textContent)}
  assert.deepEqual(s.draft,hand);
  assert.equal(s.until,0);assert.equal(st.wrong,4);
  const again=modal.actions[0];
  modal.close();again.onClick();assert.equal(st.wrong,4);
  return out;
}
assert.deepEqual(wrong(['乙','丙','甲']),wrong(['甲','乙','甲']));
const old=['12','12','3'],hand=['12','21','3'];
const doc={createElement:()=>({ownerDocument:doc,style:{},children:[],append(...v){this.children.push(...v)},setAttribute(k,v){this[k]=v},replaceChildren(...v){this.children=v}})};
const note=doc.createElement();note.textContent='현재의 가설';
G.Workbench.echo(note,'dial',hand,()=>[],old,['첫째','둘째','셋째']);
const [slip,btn,list]=note.children;
assert.equal(btn.getAttribute?.('aria-expanded')??btn['aria-expanded'],'false');
assert.equal(list.hidden,true);btn.onclick();
assert.equal(list.hidden,false);assert.equal(list.children.length,1);
assert.equal(list.children[0].children[1],'12 → 21');
btn.onclick();assert.equal(list.hidden,true);
console.log('PASS',seen.size,'individual challenges,',modes.size,'modes,',total,'trials, unseen evidence, answer independence, partial draft, no cooldown, self-comparison');
