// node tools/check_sound85.cjs app dist/web mobile/www
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
for(const dir of process.argv.slice(2).length?process.argv.slice(2):['app']){
  let now=0,mute=false;
  const played=[],G={},env={G,console,performance:{now:()=>now},document:{hidden:false}};
  env.window=env;env.self=env;vm.createContext(env);
  const run=f=>vm.runInContext(fs.readFileSync(dir+'/'+f,'utf8'),env);
  for(const file of ['vendor/three.min.js','js/proplib.js','themes/catalog.js','js/mechanism.js','js/fieldwork.js','js/foley.js'])run(file);
  const ctx={currentTime:1,
    createBuffer(n,len){const data=new Float32Array(len);return {getChannelData:()=>data}},
    createGain(){return {gain:{},connect(){}}},
    createBufferSource(){return {playbackRate:{},connect(){},stop(){},start(at){played.push({at,data:this.buffer.getChannelData()})}}}};
  G.Sound={foleyBus:()=>mute?null:{ctx,out:{},buffers:{}}};
  const profiles=new Set();
  for(const key of ['bell','screen','bolt','wheel','watch','compass','trace','strips']){
    for(const space of ['room','outdoor','hall','mine']){
      const data=G.Foley.render(key,0,space);
      assert(data.every(v=>Number.isFinite(v)&&Math.abs(v)<.995));
      assert(data.some(v=>Math.abs(v)>.025));
      if(space==='room')profiles.add(data.findIndex(v=>Math.abs(v)>.006)+':'+Math.max(...data));
    }
  }
  assert.equal(profiles.size,8);
  let locks=0,rooms=0;
  for(const theme of G.CATALOG.filter(t=>!t.tutorial)){
    const base='themes/'+theme.id+'/';run(base+'index.js');
    for(const n of G.ROOM_INDEX[theme.id]){
      run(base+'room'+String(n).padStart(2,'0')+'.js');
      const stage=G.ROOMS[theme.id][n],c={themeId:theme.id,n,stage};rooms++;
      G.Foley.start(c,{});
      const obj={model:'glass'};played.length=0;G.Foley.inspect(c,obj);G.Foley.inspect(c,obj);
      assert.equal(played.length,1);now+=1200;G.Foley.inspect(c,obj);assert.equal(played.length,2);
      for(const p of stage.props.filter(x=>x.lock)){
        played.length=0;G.Foley.solve(c,p,false);assert.equal(played.length,1);locks++;
        const key=G.Mechanism.type(c,p,G.Fieldwork.modeOf(c,p.lock));
        assert.equal(played[0].at,key==='drawer'?1.37:1);
        G.Foley.inspect(c,obj);assert.equal(played.length,1);
        mute=true;G.Foley.solve(c,p,false);mute=false;assert.equal(played.length,1);
      }
      G.Foley.clear();
    }
  }
  console.log('PASS',dir,rooms,'rooms',locks,'mechanism cues, 8 new timbres, mute, cooldown');
}
