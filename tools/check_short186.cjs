// Exercise the same room definitions, condition parser, study actions, notebook,
// hint routing and lock-open handoff as the app. No browser, account or disk save.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../app');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const G={},ctx={G,console,matchMedia:()=>({matches:false}),setTimeout:()=>0,clearTimeout(){},
  document:{getElementById:()=>null,addEventListener(){},createElement:()=>({set innerHTML(v){this.textContent=String(v).replace(/<[^>]+>/g,' ')}})}};
ctx.self=ctx.window=ctx;ctx.addEventListener=()=>{};vm.createContext(ctx);
const run=f=>vm.runInContext(read(f),ctx,{filename:f});
['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/guidance.js','js/instruments186.js','js/studies186.js','js/fieldwork.js'].forEach(run);
let save,modal,opened,demonstrated;
G.Space={nameOf:p=>p.name||p.id||'',refresh(){}};
G.Save={theme:()=>save,data:{},persist(){}};
G.Tutorial={id:'00-tutorial'};
G.Breakthrough={record(){},valid:()=>false};
G.Sampler={demo:(c,p)=>{demonstrated=p.lock.id;return {label:'demo'}},canEnter:()=>true};
G.Post={isCase:()=>false};G.Honors={hint:()=>''};G.Shop={has:()=>false,adFree:()=>true};
G.UI={modal:m=>{modal=m},toast(){},josa:(w,a)=>a,esc:String};
G.Locks={open:o=>{opened=o.lock;G.Guidance.focus(G.Play.cur,o.lock.id)}};
const src=read('js/screens.js');
vm.runInContext(src.slice(src.indexOf('G.Play = (() => {'))
  .replace('get cur() { return cur; }','probe(c){cur=c}, apply, get cur() { return cur; }')
  .replace('function refresh() {','function refresh() {return;')
  .replace('showPlace(phaseLabel(st.phase))','void 0'),ctx);
const evidence=require('./check_evidence189.cjs');
G.Thumb={url:()=>''};
const bag=read('js/tools.js');
vm.runInContext(bag.slice(bag.indexOf('G.Bag = (() => {'),bag.indexOf('return { open };'))+'return {combine};})();',ctx);
const all=[],themes=G.CATALOG.filter(t=>!t.tutorial);
for(const {id} of themes){
  const dir='themes/'+id+'/';run(dir+'index.js');
  for(const n of G.ROOM_INDEX[id]){
    run(dir+'room'+String(n).padStart(2,'0')+'.js');
    const stage=G.ROOMS[id][n];
    for(const [i,p] of stage.props.entries()){
      p._id=p.id||p.model+'#'+i;
      if(p.lock?.type!=='choice')continue;
      const l=p.lock,key=id.slice(0,2)+'.'+n+'.'+l.id;
      const space=l.labels.reduce((x,_,i)=>x*(l.slotOptions?.[i]||l.options).length,1);
      if(space<20)all.push({key,n:+n,id,stage,p,l,space});
    }
  }
}
assert.equal(all.length,83);assert.equal(all.filter(t=>t.space<=6).length,20);
let conditions=0,observations=0,count=0;
const data=[];
for(const {key,n,id,stage,p,l,space} of all){
  const st={seen:{},flags:{},inv:[...(stage.startItems||[])],locks:{},phase:stage.phase0||stage.phases?.[0]?.id,wrong:0,hints:0};
  const c={st,stage,n,themeId:id,metric:true};
  save={states:{[n]:st},flags:{},journal:[],cleared:{}};
  G.Play.probe(c);
  const visible=()=>!p.if||G.Play.cond(p.if);
  const prop=(name,v=n)=>G.ROOMS[id][v].props.find(o=>o.id===name);
  const apply=a=>{
    assert.ok(a&&(!a.if||G.Play.cond(a.if)),key+' action '+a?.if);
    G.Play.apply(a);
  };
  const take=o=>{assert.ok(!o.if||G.Play.cond(o.if));apply({give:o.take})};
  const travel=(m,fn)=>{
    const next=G.ROOMS[id][m],state=save.states[m]={flags:{},seen:{},inv:st.inv,locks:{},wrong:0};
    G.Play.probe({...c,stage:next,n:m,st:state});fn();G.Play.probe(c);
  };
  if(!visible()){
    conditions++;
    switch(key){
      case '12.0.placard':take(prop('keys'));break;
      case '12.8.letter':
        travel(3,()=>{
          apply(prop('desk',3).actions.find(a=>a.set==='drawer'));
          assert.ok(G.Play.cond(prop('receipts',3).if)&&G.Play.cond('has:rousselot'));
          apply(prop('receipts',3).use.rousselot);
        });break;
      case '17.4.kimi':
        take(prop('coin'));apply(prop('mado').use.nisen);apply(stage.items.nisen.actions[0]);break;
      case '14.14.trapl':
        apply(stage.props.flatMap(x=>x.actions||[]).find(a=>a.phase==='past'));
        assert.ok(!visible());apply(prop('trap0').actions[0]);break;
      case '14.17.och':apply(prop('paper').lock.then);break;
      case '15.4.why':apply(stage.props.find(o=>o.lock?.id==='days').lock.then);break;
      case '15.7.shop':
        travel(4,()=>apply(prop('ando',4).actions.find(a=>a.give==='ando-reply')));
        assert.ok(st.inv.includes('ando-reply'));apply(prop('phone0').use['ando-reply']);break;
      case '19.9.date':
        apply(prop('report').actions[0]);take(prop('gogai'));
        travel(3,()=>apply(G.ROOMS[id][3].props.flatMap(o=>o.actions||[]).find(a=>a.give==='tsutsumi')));break;
      case '13.11.kuss':
        travel(9,()=>apply(G.ROOMS[id][9].props.find(o=>o.lock?.id==='holbein').lock.then));
        travel(3,()=>apply(prop('hearth',3).actions.find(a=>a.set==='$tunnel')));break;
      default:
        // The other chapters are entered with fixtures representing past progress.
        assert.ok(space>6&&!G.Studies186.info(key),key+' needs an actual action path');
        for(const token of p.if.split('&')){
          if(token.startsWith('!'))continue;
          if(token.startsWith('has:'))apply({give:token.slice(4)});
          else apply({set:token});
        }
    }
  }
  if (evidence.paths[key]) {
    evidence.walk(G,key,()=>modal,()=>assert.equal(G.Play.lockReady(p),false,key+' early conclusion'));
  }
  if (l.need?.after) {
    const before=stage.props.find(o=>o.lock?.id===l.need.after);
    assert.ok(before?.lock.then && (!before.if||G.Play.cond(before.if)) && G.Play.lockReady(before),key+' evidence unavailable');
    assert.equal(G.Play.lockReady(p),false,key+' early question');
    G.Play.examine(p);
    assert.ok(modal.html.includes(l.need.say),key+' missing investigation response');
    G.Play.unlocked(before);
  }
  assert.ok(visible()&&G.Play.lockReady(p),key+' not reachable');
  opened=modal=demonstrated=null;
  G.Play.examine(p);
  const mode=G.Fieldwork.modeOf(c,l)||'classic';
  if(mode==='study'){
    const actions=(p.actions||[]).filter(a=>a.set&&(!a.if||G.Play.cond(a.if)));
    for(const a of actions){
      assert.equal(modal.actions[0].label,a.label,key+' first investigation');
      assert.ok(modal.actions[0].primary);modal.actions[0].onClick();observations++;
      assert.ok(st.flags[a.set]);assert.equal(opened,null);
    }
  }
  if(!opened)modal.actions.find(x=>x.primary).onClick();
  assert.equal(opened,l,key+' wrong action');
  assert.equal(G.Guidance.target(c),l.id,key+' wrong focus');
  st.hints=3;G.Play.hint();assert.equal(demonstrated,l.id,key+' demo');
  for(const line of G.Guidance.forRoom(c))assert.ok(modal.html.includes(line),key+' hint missing');
  assert.equal(st.wrong,0);assert.ok(!st.flags[l.id+'_open']);
  data.push([key,space,G.Instruments186.info(key)?'01':mode==='study'?'02':'kept',mode]);
  count++;
}
const tally=i=>Object.fromEntries(Object.entries(Object.groupBy(data,r=>r[i])).map(([k,g])=>[k,g.length]));
console.log('PASS',count,'rooms/locks reached, hints and demos',conditions,'initially hidden',observations,'study actions',tally(2));
if(process.argv.includes('--baseline')){
  // Read the baseline from git without checking it out or touching the index.
  const git=(...args)=>require('node:child_process').execFileSync('git',args,{
    cwd:path.dirname(root),encoding:'utf8',env:{...process.env,GIT_OPTIONAL_LOCKS:'0'}
  });
  const rev='c90457b27920455353d52a2d120c5527e2254a7c';
  const changed=git('diff','--name-only',rev,'--','app/themes').split(/\r?\n/).filter(Boolean);
  const rows=new Map(),probe={G:{registerRoom:(id,n,r)=>rows.set(id+'.'+n,r)},console,matchMedia:()=>({matches:false})};
  probe.window=probe.self=probe;vm.createContext(probe);
  for(const file of [...changed,'app/js/fieldwork.js']){
    vm.runInContext(git('show',rev+':'+file),probe,{filename:file});
  }
  let checked=0;
  for(const {id} of themes)for(const [n,room] of Object.entries(G.ROOMS[id])){
    const signature=r=>r.props.filter(p=>p.lock).map(({lock:l})=>[l.id,l.type,l.answer,l.options,l.slotOptions,l.labels,l.need,l.if,l.then?.set,l.then?.give]);
    const current=signature(room);
    assert.equal(JSON.stringify(current),JSON.stringify(signature(rows.get(id+'.'+n)||room)),id+'.'+n);
    checked+=current.length;
  }
  assert.equal(checked,288);
  for(const entry of data){
    const {id,n,l}=all.find(o=>o.key===entry[0]);
    const before=probe.G.Fieldwork.modeOf({themeId:id,n},l)||'classic';
    entry.push(before);
  }
  console.log('PASS baseline',checked,'lock definitions, changed rooms',rows.size,'185 modes',tally(4));
}
if(process.argv.includes('--list'))console.log(data.sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0])).map(row=>row.join(' ')).join('\n'));
