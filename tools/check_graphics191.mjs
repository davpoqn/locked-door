// Room-data triage only. No GPU frames, actual occlusion or subjective scores.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {first11} from './edition.mjs';
const app=process.argv[2]||'app',small=process.argv.includes('--first11');
const G={},ctx=vm.createContext({G,console,document:{createElement(){return {getContext(){return {fillRect(){}}}}}},matchMedia:()=>({matches:false})});
ctx.window=ctx;ctx.self=ctx;
const load=f=>vm.runInContext(fs.readFileSync(path.join(app,f),'utf8'),ctx,{filename:f});
for(const f of ['vendor/three.min.js','js/toon.js','js/proplib.js','themes/catalog.js','js/artisan.js','js/props/common.js'])load(f);
const rows=[],rad=Math.PI/180;
for(const {id} of G.CATALOG){
  if(!/^[01]\d-/.test(id)||id.startsWith('00-')||(small&&!first11.has(id.slice(0,2))))continue;
  load('themes/'+id+'/index.js');load('js/props/'+id+'.js');
  const look='js/npclooks/'+id+'.js';
  if(fs.existsSync(path.join(app,look)))load(look);
  for(const n of G.ROOM_INDEX[id]){
    load('themes/'+id+'/room'+String(n).padStart(2,'0')+'.js');
    const stage=G.ROOMS[id][n],rm={...stage,theme:id};
    const [w,d]=rm.size,open=G.Artisan.shot(rm,n),key=parseInt(id)+'.'+n;
    const [x,z]=rm.stand||rm.start;
    const sleeves=[],signs=[],boxes=[];
    for(const p of rm.props){
      const def=G.PropLib.get(p.model.includes(':')?p.model:id+':'+p.model);
      const [a,b,c]=def?.size||[];
      const [px,pz]=p.at;
      if(p.model==='common:person'){
        const look=G.NpcLooks?.[id]?.[p.id]||G.NpcLooks?.[id]?.[p.name];
        const top=[].concat(look?.top||p.opts?.top||[])[0];
        if(/kimono|happi|coat|hanbok|kappogi/.test(top)&&Math.hypot(px-x,pz-z)<3)
          sleeves.push({id:p.id,top,distance:+Math.hypot(px-x,pz-z).toFixed(2)});
      }
      if(!p.deco&&/명패|표찰|문패|방 번호|팻말|간판|표지판|nameplate|placard|signboard/.test([p.model,p.name,def?.name].join(' ')))
        signs.push({id:p.id,w:a,h:b});
      if(!a||!b||!c||b<.09||p.y>1.5||def.kind==='wall')continue;
      const angle=rad*(p.rot||0);
      boxes.push([px,pz,a*.5,c*.5,Math.cos(angle),Math.sin(angle)]);
    }
    // A 4 x 4 m square around the authored start, intersected with room
    // limits. Nominal prop footprints exclude overhead/wall decoration.
    let total=0,empty=0;
    for(let u=x-1.95;u<x+2;u+=.1)for(let v=z-1.95;v<z+2;v+=.1){
      if(u<0||v<0||u>w||v>d)continue;
      total++;
      if(!boxes.some(([a,b,hw,hd,co,si])=>Math.abs((u-a)*co-(v-b)*si)<hw&&Math.abs((v-b)*co+(u-a)*si)<hd))empty++;
    }
    const floor=total?Math.round(100*empty/total):null;
    const damp=/습기|축축|곰팡|눅눅|물때|젖은|젖어|물자국|벽의 얼룩|지하|갱도|욕실|우물|빗물/.test([rm.title,rm.intro,...rm.props.map(p=>p.name)].join(' '));
    const flags=[];
    if(open?.angle>0&&!rm.outdoor&&floor>=80)flags.push('F');
    if(sleeves.length)flags.push('S');
    if(damp)flags.push('W');
    if(signs.length)flags.push('P');
    rows.push({id,n,key,title:rm.title,floor,flags,sleeves,signs});
  }
}
assert.equal(rows.length,small?118:219);
const counts=Object.fromEntries(['F','S','W','P'].map(k=>[k,rows.filter(r=>r.flags.includes(k)).length]));
console.log('room scan',rows.length,counts,rows.filter(r=>['1.5','16.1','12.9','19.2'].includes(r.key)).map(r=>[r.key,r.flags,r.floor]));
const dest=process.argv.find(p=>p.startsWith('--output='))?.slice(9);
if(dest)fs.writeFileSync(dest,JSON.stringify({counts,rows},null,2));
