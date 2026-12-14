const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
for(const dir of process.argv.slice(2)){
  const log=[],G={Space:{mode:'top'}},doc={hidden:false};
  let quiet=false;
  const ctx={currentTime:0,
    createBuffer:(n,len,rate)=>{const a=new Float32Array(len);return {rate,getChannelData:()=>a}},
    createBufferSource:()=>({playbackRate:{},connect(){},disconnect(){},start(){log.push(this.buffer)},stop(){this.onended()}}),
    createGain:()=>({gain:{},connect(){},disconnect(){}})
  };
  G.Sound={context:()=>ctx,foleyBus:()=>quiet?null:{ctx,out:{},buffers:{}}};
  vm.runInNewContext(fs.readFileSync(dir+'/js/foley.js','utf8'),{window:{G},G,performance,document:doc});
  const f=G.Foley;const kinds=['step:earth','step:boards','step:grass','step:tile','step:carpet','step:gravel','glass','birds','paper','metal','wood','drawer','door','cloth','unlock','verdict'];
  for(const k of kinds){
    const d=f.render(k,1,'room'),mine=f.render(k,1,'mine');
    assert(Math.max(...d)>.01&&Math.max(...d)<1&&Math.min(...d)>-1,k);
    assert(d.some((v,i)=>v!==mine[i]),k);
    assert(d.some((v,i)=>v!==f.render(k,2,'room')[i]),k);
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
  quiet=false;f.inspect(c,{model:'vase'});f.act(c,{model:'drawer'},{});f.inspect(c,{model:'drawer'});
  f.solve(c,null,true);f.event('birds');assert.equal(log.length,6);
  f.clear();move(13);assert.equal(log.length,6);
  d.roomG={traverse(visitor){visitor({userData:{foley:'carpet'},position:{x:3,z:13},geometry:{parameters:{width:2,height:2}}})}};
  f.start(c,d);move(13);move(13.3);
  const carpet=f.render('step:carpet',6,'outdoor');
  assert(log[6].getChannelData().every((v,i)=>v===carpet[i]));
  f.clear();
  console.log('PASS',dir,kinds.length,'foley voices, reverb, travel, mute, action suppression, teardown');
}
