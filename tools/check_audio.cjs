const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
(async()=>{
const edition=process.argv.includes('--first11')?(await import('./edition.mjs')).first11:null;
const roots=process.argv.slice(2).filter(value=>value!=='--first11');
for(const root of roots.length?roots:['app']){
  const handlers={},nodes=[],loops=new Set(),elements=[];
  let fail=true,vibes=0;
  const G={Save:{data:{},persist(){}}};
  class Audio{
    constructor(){elements.push(this);this.src='';this.currentTime=0;this.readyState=1;}
    play(){if(fail&&/\/01(?:-nocturne)?\./.test(this.src)){fail=false;return Promise.reject(Error('blocked'))}this.paused=false;return Promise.resolve()}
    pause(){this.paused=true}
    addEventListener(){}
  }
  class AudioContext{
    constructor(){this.currentTime=0;this.state='running'}
    createGain(){
      const node={gain:{cancelScheduledValues(){},setTargetAtTime(x){this.value=x},setValueAtTime(x){this.value=x},linearRampToValueAtTime(x){this.value=x}},connect(){}};
      nodes.push(node);return node
    }
    createMediaElementSource(){return {connect(){}}}
  }
  const env={G,Audio,AudioContext,document:null,navigator:{vibrate(){vibes++}},performance:{now:()=>200},
    setInterval(fn){loops.add(fn);return fn},clearInterval(fn){loops.delete(fn)},
    addEventListener(k,f){(handlers[k]??=[]).push(f)},fetch:()=>new Promise(()=>{}),hidden:false};
  env.document=env.window=env;
  vm.createContext(env);
  for(const name of ['sound','music','fx'])vm.runInContext(fs.readFileSync(root+'/js/'+name+'.js','utf8'),env);
  const send=k=>handlers[k].forEach(f=>f());
  send('pointerdown');send('click');await Promise.resolve();G.Music.scene('01-yellow-room');await Promise.resolve();await Promise.resolve();
  assert.equal(G.Music.state.lead,null);send('click');assert.equal(G.Music.state.lead,'01');
  const active=()=>elements.filter(e=>!e.paused);
  active()[0].currentTime=12;G.Music.setMuted(true);assert.equal(active().length,0);
  G.Music.setMuted(false);assert.equal(active().length,1);assert.equal(active()[0].currentTime,12);
  G.Sound.setMute(true);assert(nodes.slice(0,2).every(x=>x.gain.value===0));
  G.Sound.setMute(false);assert(nodes.slice(0,2).every(x=>x.gain.value>0));
  env.hidden=true;send('visibilitychange');assert.equal(active().length,0);assert.equal(loops.size,0);
  G.FX.tick();assert.equal(vibes,0);assert.equal(nodes[0].gain.value,0);
  env.hidden=false;send('visibilitychange');assert.equal(active().length,1);assert.equal(active()[0].currentTime,12);
  assert.equal(loops.size,1);
  assert.match(G.Music.state.source,/01-nocturne\.m4a$/);
  G.Music.useClassic(true);assert.match(G.Music.state.source,/01\.m4a$/);
  assert(G.Save.data.classicMusic);G.Music.setMuted(true);
  assert.equal(active().length,0);
  G.Music.useClassic(false);assert.equal(active().length,0);
  G.Music.setMuted(false);assert.equal(active().length,1);
  for(let i=1;i<=19;i++){
    const id=String(i).padStart(2,'0');
    if(edition&&!edition.has(id)){
      assert(!fs.existsSync(root+'/music/'+id+'-nocturne.m4a'),id+' outside first11');
      continue;
    }
    G.Music.scene(id+'-track');
    const path='music/'+id+'-nocturne.m4a';
    assert.equal(G.Music.state.source,path);
    assert(fs.statSync(root+'/'+path).size>1e5);
    G.Music.scene(id+'-same');assert.equal(G.Music.state.source,path);
    assert(active().length<=3);
  }
  G.Music.scene('library');assert.equal(G.Music.state.source,'music/library.m4a');
  console.log('PASS',root,'audio retry, mute, background, single-track resume');
}
})().catch(e=>{console.error(e);process.exitCode=1})
