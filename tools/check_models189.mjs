// Validate the old transcription contract at every position of the five new
// mechanisms. Only this isolated VM exposes the private model.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {trimRecon187} from './edition.mjs';
const source=fs.readFileSync('app/js/reconstruction187.js','utf8').replaceAll('\r','');
const pad=(v,n=2)=>String(v).padStart(n,'0');
const stamp=v=>Math.floor(v/60)+pad(v%60);
const expected={
  '06.9.window':([a,b,c])=>{
    const lo=300+5*(a+c),hi=360+5*(b-c);
    return lo<=hi?stamp(lo)+stamp(hi):null;
  },
  '09.3.report':([a,b,c,d,e],o)=>[a,b<=4?0:b<=8?1:2,c,d,e].map((k,i)=>o(i)[k]).join(''),
  '11.6.shokai':([,m])=>m?pad([4800,440,4500,790,5240].reduce((s,x,i)=>s+(m&(1<<i)?x:0),0),5):null,
  '16.1.when':([a,b,c],o)=>{
    const idx=[60,45,30,20,15,10].indexOf(a*b*5);
    return idx<0?null:o(0)[idx]+o(1)[1-c];
  },
  '18.7.route':([a,b,c])=>String((a?18:35)+(b?18:39)+c)
};
const read=f=>fs.readFileSync('app/'+f,'utf8');
for(const count of [19,11]){
  const G={UI:{esc:String}},ctx=vm.createContext({G,matchMedia:()=>({matches:true})});
  ctx.window=ctx.self=ctx;
  const code=count===19?source:trimRecon187(source);
  assert.ok(!/\.answer\b/.test(code),'no answer access');
  vm.runInContext(read('themes/catalog.js'),ctx);
  vm.runInContext(code.replace('return {modeOf,info,mount,lesson};','return {modeOf,info,mount,lesson,model};'),ctx);
  const R=G.Recon187;
  let countAll=0,boards=0;
  for(const [key,calc] of Object.entries(expected)){
    if(!R.info(key))continue;
    const [id,n,lid]=key.split('.');
    const theme=G.CATALOG.find(t=>t.id.slice(0,2)===id).id;
    vm.runInContext(read('themes/'+theme+'/room'+pad(n)+'.js'),ctx);
    const room=G.ROOMS[theme][n],lock=room.props.find(p=>p.lock?.id===lid).lock;
    const opt=i=>lock.slotOptions?.[i]||[...'0123456789'];
    const target=Array.from(lock.answer).join('');
    const axes=R.info(key)[3],base=axes.map(row=>row[3]);
    const st={seen:Object.fromEntries(room.props.filter(p=>p.id).map(p=>[p.id,true])),
      inv:Object.keys(room.items||{}),flags:{'m.done':true,'o.look':true,'in.look':true,matched:true}};
    const original=JSON.stringify(st),model=(v,s=st)=>R.model(key,v,0,s,opt);
    const demo=R.lesson(key);
    assert.ok(!/animate|undefined|NaN|Infinity/.test(demo),key+' reduced motion');
    const init=model(base),marks=init.marks.join('/');
    assert.ok(init.tool&&marks,key);
    const hidden=model(base,{});
    assert.equal(hidden.marks.length,0,key);
    if(id==='16')assert.equal(model([3,2,1],{}).record,null);
    if(id==='18'){
      const old=model([1,1,5],{inv:['stopwatch']});
      assert.equal(old.record,null);
      assert.equal(old.art,model([0,1,5],{inv:['stopwatch']}).art);
      assert.equal(old.tool.locked[0],true);
      assert.ok(!old.art.includes('샛길'));
    }
    if(id==='11')for(const [seen,sum]of [[{},null],[{hyaku:true},'04800'],[{hara:true},'05290'],[{juu:true},'00440'],[{uketori:true},'05240'],[{daicho:true},'05240']]){
      const m=model([3,31],{seen});
      assert.equal(m.record?.join('')??null,sum);
      if(!seen.uketori)assert.ok(!m.art.includes('수령증'));
    }
    if(id==='09'){
      assert.ok(!model(base,{seen:{walk:true}}).art.includes('31.5'));
      assert.ok(model(base,{inv:['pattern']}).art.includes('31.5'));
    }
    const solved=[];
    let total=0;
    const enumerate=(p=[])=>{
      if(p.length<axes.length){
        const [,lo,hi]=axes[p.length];
        for(let j=lo;j<=hi;j++)enumerate([...p,j]);
        return;
      }
      const m=model(p),actual=m.record?.join('')??null;
      assert.equal(actual,calc(p,opt),key+' '+p);
      assert.equal(m.marks.join('/'),marks);
      assert.ok(!/undefined|NaN|Infinity|정답|오답|정확|일치|성공|실패/.test(m.trial+m.art));
      if(actual===target)solved.push(p);
      total++;
    };
    enumerate();
    assert.equal(JSON.stringify(st),original);
    assert.ok(solved.length>0);
    for(const p of solved){
      // The ledger has one binary switch per paper. A pointer operation
      // toggles a single bit, never an arbitrary numeric mask.
      const changed=id==='11'?(p[1]^base[1]).toString(2).split('1').length-1:
        p.filter((x,i)=>base[i]!==x).length;
      assert.ok(changed>=2,key+' single input '+p);
    }
    console.log(count,key,total,'poses, equivalent solutions',solved.length);
    boards++;countAll+=total;
  }
  assert.equal(boards,count===19?5:4);
  console.log('PASS',count,'boards',boards,'poses',countAll);
}
