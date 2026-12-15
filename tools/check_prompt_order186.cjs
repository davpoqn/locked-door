// A glossary must not list answer phrases in the order the player must infer.
// node tools/check_prompt_order186.cjs app [mobile/www] [dist/web]
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const clean=x=>String(x??'').normalize('NFKC').replace(/<[^>]*>/g,' ').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
for (const root of process.argv.length>2?process.argv.slice(2):['app']){
 const G={},ctx=vm.createContext({G});ctx.window=ctx;ctx.self=ctx;
 const run=f=>vm.runInContext(fs.readFileSync(root+'/'+f,'utf8'),ctx,{filename:f});
 run('themes/catalog.js');
 let locks=0,ordered=0,glossary=false;
 const alarms=[];
 for(const {id}of G.CATALOG){
   if(!/^\d\d-/.test(id)||id.startsWith('00-'))continue;
   for(const f of fs.readdirSync(root+'/themes/'+id).filter(x=>/^room\d+\.js$/.test(x)))run('themes/'+id+'/'+f);
   for(const [n,room]of Object.entries(G.ROOMS[id]))for(const p of room.props){
      const L=p.lock;if(!L)continue;
      const k=id.slice(0,2)+'.'+n+'.'+L.id;
      locks++;
      if(!Array.isArray(L.answer)||L.answer.length<3)continue;
      const answer=Array.from(L.answer,clean);
      if(new Set(answer).size!==answer.length||answer.some(x=>x.length<2))continue;
      ordered++;
      const text=clean(L.prompt),indices=answer.map(x=>text.indexOf(x));
      const copyable=indices.every((v,i)=>v>=0&&(!i||v>indices[i-1]));
      if(copyable)alarms.push(k);
      if(k==='02.2.night'){
        glossary=true;
        const words=L.prompt.split(/<br\s*\/?>/).filter(x=>x.includes(' — ')).map(x=>x.split(' — ')[0]);
        assert.deepEqual(words,Array.from(L.options).sort((a,b)=>a.localeCompare(b,'ko')),k+' glossary order');
      }
   }
 }
 assert(glossary,'missing Leavenworth glossary');
 assert.equal(locks,G.CATALOG.length===11?152:288);
 assert.deepEqual(alarms,[],'Review answer order in prompt '+alarms.join(', '));
 console.log('PASS',root,locks,'prompts,',ordered,'distinct multi-word sequences; alphabetical glossary');
}
