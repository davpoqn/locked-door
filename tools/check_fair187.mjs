// Run from the project root. trimEdition only sees the scratch copy, not app/.
// Literal and order tests complement (but cannot replace) story and clue review.
import {createRequire} from 'node:module';
import {trimEdition} from './edition.mjs';
import {fairness} from './check_fair188.mjs';
const require=createRequire(import.meta.url);
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
function inspect(edition){
const base='app', G={},ctx={G,console,matchMedia:()=>({matches:false})};ctx.window=ctx.self=ctx;vm.createContext(ctx);
const read=file=>fs.readFileSync(path.join(file.startsWith('themes/')&&file!=='themes/catalog.js'?base:edition,file),'utf8'),run=f=>vm.runInContext(read(f),ctx,{filename:f});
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
const group=f=>Object.entries(Object.groupBy(rows,f)).map(([k,v])=>[k,v.length]);
 if(process.argv.includes('--188'))fairness({G,rows,clean,lesson:(c,l)=>{G.Lesson(c,{lock:l},()=>{});return modal.html}});
 let banks=0,classic=0,checks=0;
 const gone=/정답|골라|고르세요|선택하세요|(?:입력|찍으)세요|undefined|NaN/;
 const output={};
 for(const {k,n,id,l,c,ans,a,opt,h,mode,theme,why} of rows){
   G.Play.cur=c;
   assert.equal(G.Guidance.target(c),l.id,k+' focus');
   assert.equal(h.length,3,k);
   assert.equal(new Set(h).size,3,k);
   assert.doesNotMatch(h[2],gone,k+' third hint');
   // A hint, sealed practice plate or blank error message cannot contain the full answer.
   const independent=(s,label)=>assert(!a.every(part=>clean(s).includes(part)),k+' '+label);
   independent(h.join(' '),'hints'); independent(why,'blank retry');
   const fake={id:l.id,type:l.type,get answer(){throw Error(k+' demo reads answer')}};
   const saved=c.st.locks[l.id]={draft:['기록'],hand:['기록'],total:5};
   const initial=JSON.stringify(c.st);
   G.Lesson(c,{lock:fake},()=>{});
   independent(modal.html,'lesson');
   assert.equal(JSON.stringify(c.st),initial,k+' lesson changed old draft');
   const hand=l.labels.map((_,i)=>l.type==='choice'?opt(i).find(q=>q!==ans[i]):l.type==='digits'?'0':'B');
   const again=G.RetryLines[k];
   const line=again(c,hand);
   for(const misses of [1,2,3,4,9,20]){
     c.st.wrong=saved.total=misses;
     assert.equal(again(c,hand.slice()),line,k+' answer exposed after '+misses);
     assert.deepEqual(G.Guidance.forRoom(c),h,k+' hint changed');
     checks++;
   }
   if(['link','timeline'].includes(mode)){
     banks++;
     const original=Array.from(opt(0));
     G.Field185.prepare(l,k,mode,{});
     const visible=Array.from(opt(0));
     if(mode==='timeline'&&l.id!=='genko')visible.sort((x,y)=>x.localeCompare(y,'ko'));
     for(const pool of [original,visible])assert(!ans.every((x,i)=>pool[i]===x),k+' straight sequence');
   }
   if(mode==='stamp'){
     // Even repeated categories can give away the grouping if already sorted.
     const runs=ans.filter((x,i)=>!i||x!==ans[i-1]);
     assert(!runs.every((x,i)=>opt(0)[i]===x),k+' stamps in group order');
   }
   if(mode==='classic'&&l.type==='choice'&&ans.length>=2){
     classic++;
     // The same reel seam as locks.js. Browser tests separately check draft restoration.
     for(const dir of [0,-1])assert(!ans.every((x,i)=>{
       let seed=2166136261;
       for(const ch of id+'.'+n+'.'+l.id+'.'+i)seed=Math.imul(seed^ch.charCodeAt(0),16777619);
       const pool=opt(i);
       return pool[(((seed^(seed>>>16))>>>0)+pool.length+dir)%pool.length]===x;
     }),k+' uniform first motion '+dir);
   }
   output[k]=JSON.stringify({ans,h,why,prompt:l.prompt,labels:l.labels});
 }
 assert.equal(rows.length,edition==='app'?288:152);
 console.log('PASS',rows.length,'locks',rows.length*3,'hints',checks,'repeated errors',banks,'boards',classic,'classic reels');
 return output;
}
const all=inspect('app');
const dir=fs.mkdtempSync(path.resolve('.fair187-'));
try{
 fs.mkdirSync(path.join(dir,'js'));fs.mkdirSync(path.join(dir,'themes'));
 for(const file of ['index.html','themes/catalog.js',...fs.readdirSync('app/js').filter(f=>f.endsWith('.js')).map(f=>'js/'+f)])
   fs.copyFileSync(path.join('app',file),path.join(dir,file));
 trimEdition(dir);
 for(const [k,content] of Object.entries(inspect(dir)))assert.equal(content,all[k],k+' edition mismatch');
}finally{
 if(path.dirname(dir)===process.cwd()&&path.basename(dir).startsWith('.fair187-'))fs.rmSync(dir,{recursive:true,force:true});
}
