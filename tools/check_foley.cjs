const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
for(const dir of process.argv.slice(2)){
  const log=[],G={Space:{mode:'top'}},doc={hidden:false};
  let quiet=false,coldStart=0;
  const ctx={currentTime:0,
    createBuffer:(n,len,rate)=>{elapsed+=coldStart;coldStart=0;const a=new Float32Array(len);return {rate,getChannelData:()=>a}},
    createBufferSource:()=>({playbackRate:{},connect(){},disconnect(){},start(){log.push(this.buffer)},stop(){this.onended()}}),
    createGain:()=>({gain:{},connect(){},disconnect(){}})
  };
  G.Sound={context:()=>ctx,foleyBus:()=>quiet?null:{ctx,out:{},buffers:{}}};
  // Use the same logical time for the input and the mocked audio context.
  // Emulating a long render should not make two same-frame calls 300 ms apart.
  let elapsed=0;
  vm.runInNewContext(fs.readFileSync(dir+'/js/foley.js','utf8'),{window:{G},G,performance:{now:()=>ctx.currentTime*1000+elapsed},document:doc});
  const f=G.Foley;const kinds=['step:earth','step:boards','step:grass','step:tile','step:carpet','step:gravel','glass','birds','paper','metal','wood','drawer','door','cloth','unlock','verdict'];
  for(const k of kinds){
    const d=f.render(k,1,'room'),mine=f.render(k,1,'mine');
    assert(Math.max(...d)>.01&&Math.max(...d)<1&&Math.min(...d)>-1,k);
    assert(d.some((v,i)=>v!==mine[i]),k);
    const second=f.render(k,2,'room');
    assert(d.some((v,i)=>v!==second[i]),k);
  }
  const c={themeId:'01-yellow-room',n:1,st:{px:7.8,py:12},stage:{outdoor:true}},d={entries:[]};
  f.start(c,d);
  function move(z){c.st.py=z;ctx.currentTime+=.25;f.frame(c,d,.1)}
  move(12);move(12);move(12.25);
  assert.equal(log.length,1);
  const gravel=f.render('step:gravel',0,'outdoor');
  assert(log[0].getChannelData().every((v,i)=>v===gravel[i]));
  c.st.px=3;move(12.25);assert.equal(log.length,1);
  move(12.68);assert.equal(log.length,2);
  quiet=true;f.event('birds');assert.equal(log.length,2);
  quiet=false;f.inspect(c,{model:'vase'});assert.equal(log.length,3);
  coldStart=340;
  f.act(c,{model:'drawer'},{});assert.equal(log.length,4);assert.equal(coldStart,0);
  elapsed+=299;f.inspect(c,{model:'drawer'});assert.equal(log.length,4);
  f.solve(c,null,true);assert.equal(log.length,5);
  f.event('birds');assert.equal(log.length,6);
  f.clear();move(13);assert.equal(log.length,6);
  d.roomG={traverse(visitor){visitor({userData:{foley:'carpet'},position:{x:3,z:13},geometry:{parameters:{width:2,height:2}}})}};
  f.start(c,d);move(13);move(13.3);
  const carpet=f.render('step:carpet',6,'outdoor');
  assert(log[6].getChannelData().every((v,i)=>v===carpet[i]));
  const target={model:'drawer'};
  f.act(c,target,{});assert.equal(log.length,8);
  elapsed+=301;f.inspect(c,target);assert.equal(log.length,9);
  f.clear();
  console.log('PASS',dir,kinds.length,'foley voices, reverb, travel, mute, action suppression, teardown');
}
