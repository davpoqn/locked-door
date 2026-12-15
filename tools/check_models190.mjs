// No DOM, accounts, device state or runtime access to solutions.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {trimRecon187} from './edition.mjs';
const file=fs.readFileSync('app/js/reconstruction187.js','utf8').replaceAll('\r','');
const pad=x=>String(x).padStart(2,'0');
const hm=x=>pad(Math.floor(x/60))+pad(x%60);
const stamp=t=>[5,6,10,11][Math.floor(t/4)]+'시'+pad((t%4)*15)+'분';
const specs={
  '01.3.gap':[[1,10],[4,5],([a,b])=>a<b?stamp(a)+stamp(b):null],
  '03.3.lastSample':[[0,5,2],[8,8,4],([a,b,c])=>hm(630+a+b*(c-1))],
  '05.10.depart':[[100,25],[126,20],([a,b])=>hm((1830-Math.round(a*60/b))%1440)],
  '12.7.height':[[40,0,0],[66,-43,11],([a,b,c])=>{
    const q=2*a+b+c;return q%2||q<0||q>198?null:pad(q/2);
  }],
  '14.15.wait':[[2,7],[8,16],([a,b])=>a===b?null:pad(((b-a+16)%16||16)*5)]
};
for(const count of [19,11]){
  const G={UI:{esc:String}},ctx=vm.createContext({G,matchMedia:()=>({matches:true})});
  ctx.window=ctx.self=ctx;
  const code=count===19?file:trimRecon187(file);
  assert.ok(!/\.answer\b/.test(code));
  vm.runInContext(fs.readFileSync('app/themes/catalog.js','utf8'),ctx);
  vm.runInContext(code.replace('return {modeOf,info,mount,lesson};','return {modeOf,info,mount,lesson,model};'),ctx);
  const R=G.Recon187;let boards=0,probes=0,poses=0;
  for(const [key,[old,solution,expected]]of Object.entries(specs)){
    if(!R.info(key))continue;
    boards++;
    const [id,n,lid]=key.split('.'),theme=G.CATALOG.find(t=>t.id.startsWith(id+'-')).id;
    vm.runInContext(fs.readFileSync('app/themes/'+theme+'/room'+pad(n)+'.js','utf8'),ctx);
    const room=G.ROOMS[theme][n],L=room.props.find(p=>p.lock?.id===lid).lock;
    const target=Array.from(L.answer).join(''),axes=R.info(key)[3];
    const seen={seen:Object.fromEntries(room.props.filter(p=>p.id).map(p=>[p.id,true])),inv:Object.keys(room.items||{})};
    const model=(v,st=seen)=>R.model(key,v,0,st,()=>[]);
    const base=axes.map(t=>t[3]),start=model(base);
    const facts=start.marks.join(' ');
    assert.ok(facts);assert.equal(model(base,{}).marks.length,0);
    assert.ok(!/animate|undefined|NaN|Infinity/.test(R.lesson(key)));
    assert.equal(model(solution).record?.join(''),target);
    const inspect=v=>{
      const m=model(v);
      assert.equal(m.record?.join('')??null,expected(v),key+' values '+v);
      assert.equal(m.marks.join(' '),facts);
      assert.ok(!/undefined|NaN|Infinity|정답|오답|정확|일치|성공|실패/.test(m.trial+m.art));
      poses++;
    };
    inspect(old);
    const walk=(p=[])=>{
      if(p.length===axes.length){inspect(p);return}
      const [,lo,hi]=axes[p.length];
      // Sample the large cross-section at boundaries, interior values and
      // half-metre transitions. Enumerate every position for the other four.
      const step=id==='12'?[7,9,3][p.length]:1;
      for(let i=lo;i<hi;i+=step)walk([...p,i]);
      walk([...p,hi]);
    };
    walk();
    const test=([i,n])=>{
      const v=base.slice();
      v[i]=Math.max(axes[i][1],Math.min(axes[i][2],Math.round(n)));
      assert.ok(Number.isFinite(v[i]));
      assert.notEqual(expected(v),target,key+' single action '+v);probes++;
    };
    for(const [,i,inc,wrap] of start.tool.actions){
      const n=base[i]+inc;
      test([i,wrap&&n>axes[i][2]?axes[i][1]:n]);
    }
    for(const x of [4,31,78,146,157,190,245,301])for(const y of [8,38,75,110,147]){
      test(start.tool.move({x,y,drag:false},x,y));
      for(const u of [0,50,104,150,214,278,320])for(const v of [0,42,80,118,160])
        test(start.tool.move({x,y,drag:true},u,v));
    }
    console.log('PASS',count,key);
  }
  assert.equal(boards,count===19?5:2);
  console.log(count,{boards,probes,poses});
}
