// node tools/check_mechanism.cjs app dist/web mobile/www
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const dir of process.argv.slice(2).length?process.argv.slice(2):['app']){
  let reduced=false;
  const G={};
  const env={G,matchMedia:()=>({matches:reduced}),console};
  env.window=env;env.self=env;
  const ctx=vm.createContext(env);
  function run(file){vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx,{filename:file})}
  for(const file of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/mechanism.js','js/fieldwork.js'])run(file);

  let rooms=0,locks=0,kinds=new Set(),themes=new Set(),counts={};
  for(const theme of G.CATALOG.filter(t=>!t.tutorial)){
    const prefix='themes/'+theme.id+'/';
    run(prefix+'index.js');
    for(const n of G.ROOM_INDEX[theme.id]){
      run(prefix+'room'+String(n).padStart(2,'0')+'.js');
      const room=G.ROOMS[theme.id][n];
      const c={themeId:theme.id,n}; rooms++;
      for(const p of room.props.filter(p=>p.lock)){
        const k=G.Mechanism.type(c,p,G.Fieldwork.modeOf(c,p.lock));
        kinds.add(k);themes.add(theme.id);locks++;counts[k]=(counts[k]||0)+1;
        const art=G.Mechanism.plate(k,parseInt(theme.id,10));
        assert(!/undefined|NaN|<script/.test(art));
        assert(art.includes("data-part="));
        const moves=[];
        const frame={style:{},setAttribute(){},remove(){},animate(){},querySelector(q){
          const id=q.split(String.fromCharCode(34))[1];
          if(!art.includes("data-part="+JSON.stringify(id)))return null;
          return {style:{},animate:(steps,opts)=>{assert(opts.duration>0);moves.push(id)}};
        }};
        env.document={body:{appendChild(){}},createElement:()=>frame};
        env.setTimeout=()=>{};
        const body={clientHeight:180,getBoundingClientRect:()=>({width:320,height:180,left:20,top:96})};
        const bar={querySelector:()=>({replaceWith(){}})};
        assert(G.Mechanism.show(body,bar,c,p,false)<=850);
        assert(moves.length>0,k);
        env.matchMedia=()=>({matches:true});
        assert.equal(G.Mechanism.show(body,bar,c,p,false),0);
        env.matchMedia=()=>({matches:false});
      }
    }
  }
  assert.equal(themes.size,G.CATALOG.filter(t=>!t.tutorial).length);
  assert(kinds.size>=15);
  assert(Math.max(...Object.values(counts))<locks*.35,'excess repetition');
  console.log("PASS",dir,themes.size,"themes",rooms,"rooms",locks,"puzzles",counts);
}
