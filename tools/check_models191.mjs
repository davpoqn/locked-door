// Exhaust every pose and flag gate; no production code receives the verdict.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {trimRecon187} from './edition.mjs';
import {plates191} from './check_plates191.mjs';
const source=fs.readFileSync('app/js/reconstruction187.js','utf8').replaceAll('\r','');
for(const count of [19,11]){
  const G={UI:{esc:String}},ctx=vm.createContext({G,matchMedia:()=>({matches:true})});
  ctx.window=ctx.self=ctx;
  const src=count===19?source:trimRecon187(source);
  assert.ok(!/\.answer\b/.test(src));
  vm.runInContext(fs.readFileSync('app/themes/catalog.js','utf8'),ctx);
  vm.runInContext(src.replace('return {modeOf,info,mount,lesson};','return {modeOf,info,mount,lesson,model};'),ctx);
  const R=G.Recon187;
  let devices=0,examined=0,poses=0,draws=0;
  for(const key of Array.from(src.matchAll(/^    '(\d\d\.\d+\.\w+)':/gm),m=>m[1])){
    const [id,n,lid]=key.split('.'),theme=G.CATALOG.find(t=>t.id.startsWith(id+'-')).id;
    vm.runInContext(fs.readFileSync('app/themes/'+theme+'/room'+n.padStart(2,'0')+'.js','utf8'),ctx);
    const r=G.ROOMS[theme][n],lock=r.props.find(p=>p.lock?.id===lid).lock;
    const axes=R.info(key)[3],base=axes.map(t=>t[3]);
    const model=(v,st={},gesture)=>R.model(key,v,0,st,i=>lock.slotOptions?.[i]||[],gesture);
    const device=model(base).tool;
    assert.ok(device&&device.actions.length&&device.demo&&device.move,key);
    devices++;
    if(!plates191[id])continue;
    examined++;
    const [,positions,wrongs,secret]=plates191[id],answer=Array.from(lock.answer);
    const seen=Object.fromEntries(r.props.filter(p=>p.id).map(p=>[p.id,true]));
    const flags=Object.fromEntries(r.props.flatMap(p=>(p.actions||[]).filter(t=>t.set).map(t=>[t.set,true])));
    const earned={seen,flags,inv:Object.keys(r.items||{})};
    const snapshot=JSON.stringify(earned);
    const keys=new Set(),correct=[];
    const walk=(v=[])=>{
      if(v.length<axes.length){
        for(let i=axes[v.length][1];i<=axes[v.length][2];i++)walk([...v,i]);
        return;
      }
      const m=model(v,earned),empty=model(v),a=Array.from(m.record);
      const logical=v.slice();
      if(id==='15')logical[1]=[1,0,2][v[1]];
      assert.deepEqual(a,logical.map((j,i)=>lock.slotOptions[i][j]));
      assert.deepEqual(a,Array.from(empty.record));
      assert.equal(empty.marks.length,0);
      assert.ok(!secret.test(empty.trial+empty.art),key+' unseen '+v);
      assert.ok(!/undefined|NaN|Infinity|정답|오답|정확|일치|성공|실패|<filter|drop-shadow/.test(m.trial+m.art));
      if(a.join('|')===answer.join('|'))correct.push(v);
      keys.add(m.art);
      poses++;
    };
    walk();
    assert.equal(correct.length,1,key+' mapping');
    assert.deepEqual(correct[0],positions.at(-1));
    assert.ok(base.filter((n,i)=>n!==correct[0][i]).length>=2,key+' one move');
    for(const v of wrongs)assert.notDeepEqual(Array.from(model(v,earned).record),answer);
    assert.notEqual(model(wrongs[0],earned).art,model(wrongs[1],earned).art);
    if(count===19&&process.env.RECON191_SAMPLES){
      // Two exact drawings from the model, exported without the modal UI.
      const dest=process.env.RECON191_SAMPLES;
      fs.mkdirSync(dest,{recursive:true});
      const body=wrongs.map((v,i)=>{
        const m=model(v,earned),prefix='pair'+i;
        const pane=(R.lesson(key).match(/<defs><pattern[\s\S]*?<\/pattern><\/defs>/)?.[0]||'')+m.art;
        return '<g transform="translate('+(10+i*406)+' 12)"><rect width="398" height="256" rx="5" fill="#112e30" stroke="#85653f"/>'+
          '<text x="199" y="26" fill="#f0c779" font-size="17">'+R.info(key)[0]+' · '+(i?'B':'A')+'</text>'+
          '<g transform="translate(15 36) scale(1.15)">'+pane.replaceAll('p187',prefix+'grid').replaceAll('peep191',prefix+'clip')+'</g>'+
          '<text x="199" y="241" fill="#faebc9" font-size="14">'+m.trial+'</text></g>';
      }).join('');
      fs.writeFileSync(path.join(dest,'191-'+id+'-pair.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 824 280" width="1236" height="420" font-family="Gowun Batang,Batang,serif" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round"><rect width="824" height="280" fill="#241f19"/>'+body+'</svg>');
    }
    assert.equal(JSON.stringify(earned),snapshot);
    assert.ok(!/animate|undefined|NaN/.test(R.lesson(key)));
    if(id==='04'){
      const pos=[2,1,1];
      assert.equal(model(pos,{seen:{wine:true}}).art,model(pos).art,'no unseen desk location');
      assert.notEqual(model(pos,{seen:{desk:true,wine:true}}).art,model(pos,{seen:{desk:true}}).art);
      assert.notEqual(model(pos,{seen:{futon:true}}).art,model(pos).art);
      assert.notEqual(model(pos,{seen:{ghostR:true}}).art,model(pos).art);
    }else if(id==='08'){
      for(const [j,bell,stop]of [[0,'일 06:00','월 04:10'],[1,'일 18:00','월 16:10'],[2,'월 06:00','화 01:00'],[3,'월 06:00','화 04:10']]){
        const v=[j,0,3,1],m=model(v,{seen:{desk:true}});
        assert.ok(m.art.includes(bell)&&m.art.includes(stop),key+' spring '+j);
        assert.ok(!m.trial.includes('옹이'));
        assert.ok(model(v,{flags:{knocked:true}}).trial.includes('옹이'));
      }
    }else if(id==='10'){
      for(const [j,name]of ['t_barn','t_top','t_rub','t_beach','t_peb'].entries()){
        const m=model([j,0],{flags:{[name]:true}});
        assert.equal(m.marks.length,1);
        assert.equal((m.art.match(/>\?<\/text>/g)||[]).length,4);
        assert.equal(model([(j+1)%5,0],{flags:{[name]:true}}).marks.length,0);
      }
    }else if(id==='15'){
      const v=[1,0,0];
      assert.ok(!model(v).art.includes('#f08676'));
      assert.ok(model(v,{seen:{crumbp:true}}).art.includes('#f08676'));
      assert.notEqual(model(v,{seen:{prints:true}}).art,model(v).art);
    }
    const total=axes.reduce((m,[,l,h])=>m*(h-l+1),1);
    assert.equal(keys.size,total,key+' repeated image');
    draws+=keys.size;console.log('PASS',count,key,total,'distinct diagrams');
  }
  assert.equal(devices,count);assert.equal(examined,count===19?4:2);
  console.log({devices,examined,poses,draws});
}
