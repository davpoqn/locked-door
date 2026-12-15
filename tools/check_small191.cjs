// node tools/check_small191.cjs app p191.json [result.json] [prior.json] [audience-trial/data.json]
// Keep the hand-off free of answers. Distinguish one shared pool from N assignments.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const base=process.argv[2]||'app', G={},ctx={G,console,matchMedia:()=>({matches:false})};ctx.window=ctx.self=ctx;vm.createContext(ctx);
const read=file=>fs.readFileSync(path.join(base,file),'utf8'),run=f=>vm.runInContext(read(f),ctx,{filename:f});
['themes/catalog.js','js/guidance.js','js/studies186.js','js/instruments186.js','js/reconstruction187.js','js/field185.js','js/fieldwork.js','js/retries-a.js','js/retries-b.js','js/retries-c.js','js/lesson.js'].forEach(run);
let modal;G.UI={modal:m=>modal=m,esc:String,josa:(w,a)=>a};G.Play={cond:()=>true};G.Space={nameOf:p=>p.name};G.Save={theme:()=>({})};
const plain=x=>String(x||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const clean=x=>plain(x).normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
const rows=[];
for(const {id} of G.CATALOG.filter(t=>!t.tutorial&&!t.legacy)){
 const theme=id.slice(0,2),folder='themes/'+id+'/';
 for(const file of fs.readdirSync(base+'/'+folder).filter(x=>/^room\d+\.js$/.test(x)))run(folder+file);
 for(const [n,r] of Object.entries(G.ROOMS[id]))for(const p of r.props){
  if(!p.lock)continue;const l=p.lock,k=theme+'.'+n+'.'+l.id;
  const c={themeId:id,stage:r,n:+n,metric:true,st:{seen:{},flags:{},inv:[],locks:{}}};G.Play.cur=c;
  G.Guidance.focus(c,l.id);const h=G.Guidance.forRoom(c),mode=G.Fieldwork.modeOf(c,l)||'classic';
  const ans=Array.isArray(l.answer)?Array.from(l.answer):[l.answer],a=ans.map(clean);
  const opt=(i)=>l.slotOptions?.[i]||l.options||[];
  const retry=G.RetryLines[k],why=typeof retry==='function'?retry(c,[]):retry;
  const test={k,n:+n,id,r,p,l,c,ans,a,opt,h,mode,theme,why,file:folder+'room'+String(n).padStart(2,'0')+'.js'};
  rows.push(test)
 }
}

const json=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const passage=json(process.argv[3]),prior=process.argv[5]?json(process.argv[5]):null;
const reference=process.argv[6]?json(process.argv[6]):null;
const product=sets=>sets.reduce((v,s)=>v*s.length,1);
const numberOf=(r)=>r.l.slotOptions?product(r.l.slotOptions):r.l.options.length;
const subset=rows.filter(r=>r.l.type==='choice'&&numberOf(r)<=8);
const expected=reference?.filter(r=>r.combinations&&r.combinations<=8&&rows.some(x=>x.k===r.k));
if(expected)assert.deepEqual(subset.map(r=>r.k).sort(),expected.map(r=>r.k).sort());
const out=[];
let attempts=0;
for(const row of subset){
  const {k,l,c,p,ans,mode,opt,h,why}=row;
  const key=k.slice(0,k.lastIndexOf('.'));
  const first=(trace,route)=>trace[route].find(s=>s.key===key).first.includes(l.id);
  const initial=first(passage,'thorough');
  for(const path of ['reverse','rush'])assert.equal(first(passage,path),initial,k+' first');
  if(expected)assert.equal(numberOf(row),expected.find(r=>r.k===k).combinations,k);
  const pools=l.labels.map((_,i)=>Array.from(new Set(opt(i))));
  assert.ok(pools.every((a,i)=>a.includes(ans[i])),k+' missing option');
  assert.equal(pools.length,ans.length,k);
  const n=product(pools);
  function count(i,used){
    if(i===pools.length)return 1;
    return pools[i].reduce((v,x)=>v+(used.includes(x)?0:count(i+1,[...used,x])),0);
  }
  const assignments=l.distinct?count(0,[]):n;
  // Every legal hand for small inputs and a fixed probe for larger shared pools.
  // Retry text cannot consult an answer or add a new verdict after repeated failures.
  const desc=Object.getOwnPropertyDescriptor(l,'answer');
  let probed=0;
  G.Play.cur=c;
  try{
    Object.defineProperty(l,'answer',{configurable:true,get(){throw Error(k+' looked up answer')}});
    const text=G.RetryLines[k],verify=hand=>{
      const retry=text(c,hand);
      assert.ok(retry&&!/undefined|NaN|정답은|오답은/.test(retry),k);
      for(const times of [1,2,4,10]){
        c.st.wrong=times;c.st.locks[l.id]={wrong:times,total:times,draft:hand.slice()};
        assert.equal(text(c,hand.slice()),retry,k+' verdict changed');
        assert.deepEqual(G.Guidance.forRoom(c),h,k+' hints changed');
      }
      if(assignments===2)assert.equal(retry,why,k+' repeats binary verdict');
      probed++;attempts++;
    };
    function visit(hand){
      if(hand.length===pools.length)return verify(hand);
      for(const v of pools[hand.length])if(!l.distinct||!hand.includes(v))visit([...hand,v]);
    }
    if(assignments<=8){visit([]);assert.equal(probed,assignments,k)}
    else verify(pools.map((s,i)=>s[i%s.length]));
    if(assignments===2){
      for(const candidate of pools[0]){
        const cues=clean([G.Guidance.place(c,p),...h,why,l.need?.say].join(' '));
        assert.ok(!cues.includes(clean(candidate)),k+' binary cue');
      }
    }
  }finally{Object.defineProperty(l,'answer',desc)}
  const info={k,mode,raw:numberOf(row),size:pools.map(s=>s.length),distinct:!!l.distinct,assignments,
    entry:initial,prior:prior?first(prior,'thorough'):null,probed,conclusion:!l.then};
  out.push(info);
}
const count=fn=>out.filter(fn).length;
const raw4=count(x=>x.raw<=4),small=count(x=>x.assignments<=8),tiny=count(x=>x.assignments<=4);
if(rows.length===288){
  assert.deepEqual([out.length,raw4,small],[53,25,29]);
  assert.equal(count(x=>['14','12','15','05'].includes(x.k.slice(0,2))),29);
  assert.deepEqual(out.filter(x=>x.assignments===2).map(x=>x.k).sort(),['14.14.trapl','14.18.cut']);
  if(prior)assert.ok(!out.some(x=>x.entry&&!x.prior));
}
console.log('small191',rows.length,'raw <=8',out.length,'raw <=4',raw4,'assignments <=8',small,
  'assignments <=4',tiny,'first',count(x=>x.prior),'->',count(x=>x.entry),'retry hands',attempts);
if(process.argv[4])fs.writeFileSync(process.argv[4],JSON.stringify(out,null,2));
