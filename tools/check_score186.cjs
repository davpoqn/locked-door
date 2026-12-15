// node tools/check_score186.cjs [--csv=report.csv] [--quick]
// No build required. Opens files one at a time and checks the release selector.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {pieces,tail}=require('./nocturnes.cjs');
const app=path.join(__dirname,'../app');
const ids=pieces.map((row,i)=>String(i+1).padStart(2,'0'));
const quick=process.argv.includes('--quick');
const csv=process.argv.find(s=>s.startsWith('--csv='))?.slice(6);
const db=x=>20*Math.log10(Math.max(1e-9,x));
function decode(rel){
  const proc=spawnSync('ffmpeg',['-hide_banner','-nostats','-threads','1','-filter_threads','1',
    '-i',path.join(app,rel),'-af','ebur128=peak=true:framelog=verbose','-ar','8000',
    '-ac','1','-threads','1','-f','f32le','pipe:1'],{maxBuffer:36e6});
  if(proc.status!==0)throw Error(proc.error||proc.stderr.toString().slice(-800));
  const report=proc.stderr.toString().split('Summary:').at(-1);
  const read=re=>Number(report.match(re)?.[1]);
  const loud=read(/I:\s*(-?[\d.]+) LUFS/),peak=read(/Peak:\s*(-?[\d.]+) dBFS/),range=read(/LRA:\s*([\d.]+) LU/);
  assert(Number.isFinite(loud+peak+range),rel+' ebur128');
  const b=proc.stdout;
  const a=new Float32Array(b.buffer,b.byteOffset,b.length/4);
  return {a,loud,peak,range,dur:a.length/8000};
}
// Rehearse the actual cosine/sine handoff including the timer tolerance in
// mono. The quietest 0.5 s includes a short interval before/after the fade.
function handoff(a,seconds){
  let floor=0,peak=0;
  const rate=8000,window=rate/2;
  for(const jitter of [-.1,0,.1]){
    const n=Math.round((seconds+jitter)*rate),length=n+rate;
    let sum=0;
    const energy=new Float32Array(length);
    for(let i=0;i<length;i++){
      const j=i-window,t=Math.min(1,Math.max(0,j/(n-480)))*Math.PI/2;
      const x=(a[a.length-n+j]||0)*Math.cos(t)+(a[j]||0)*Math.sin(t);
      peak=Math.max(peak,Math.abs(x));sum+=(energy[i]=x*x);
      if(i>=window){sum-=energy[i-window];floor=Math.min(floor,db(Math.sqrt(Math.max(0,sum/window))))}
    }
  }
  return [floor,db(peak)];
}
async function exercise(selection,ext){
  const loops=new Set(),elements=[],listeners={};
  const G={Save:{data:{},persist(){}},MUSIC_EXT:ext,UI:{isOpen:()=>false},Play:{}};
  let now=0;
  class Audio{
    constructor(){this.duration=240;this.currentTime=0;this.readyState=1;this.src='';this.paused=true;elements.push(this)}
    pause(){this.paused=true}
    play(){this.paused=false;return Promise.resolve()}
    addEventListener(){}
  }
  const param=()=>({value:1,cancelScheduledValues(){},setTargetAtTime(v){this.value=v},setValueAtTime(v){this.value=v},
    linearRampToValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v}});
  const tones=[];
  const context={state:'running',currentTime:0,createGain:()=>({gain:param(),context,connect(){},disconnect(){}}),
    createMediaElementSource:()=>({connect(){}}),
    createOscillator:()=>({frequency:{},connect(){},disconnect(){},start(t){tones.push([t,this.frequency.value])},stop(){}})};
  G.Sound={context:()=>context};
  const env={G,Audio,performance:{now:()=>now},setInterval:f=>{loops.add(f);return f},clearInterval:f=>loops.delete(f),
    setTimeout:f=>f(),addEventListener:(k,f)=>(listeners[k]??=[]).push(f),hidden:false};
  env.document=env.window=env;
  vm.createContext(env);
  for(const file of ['music','direction'])vm.runInContext(fs.readFileSync(path.join(app,'js/'+file+'.js'),'utf8'),env);
  const m=G.Music,paths=new Map(),tick=ms=>{now+=ms;context.currentTime=now/1000;loops.forEach(f=>f())};
  const active=()=>elements.filter(e=>!e.paused);
  const visit=(id,classic=false)=>{
    const name=id==='library'?id:id+'-book';
    m.scene(name);tick(3000);
    assert.equal(active().length,1);
    const expected='music/'+id+(!classic&&id!=='library'?'-nocturne':'')+'.'+ext;
    assert.equal(m.state.source,expected);
    const rel=expected.replace(/\.mp4$/,'.m4a');
    assert(fs.statSync(path.join(app,rel)).size>100000,rel);
    const el=active()[0];el.currentTime=21;
    m.scene(name+'-next');assert.equal(active()[0],el);assert.equal(el.currentTime,21);
    const overlap=classic||id==='library'?m.TRACKS[id].f:tail;
    const gain=db(m.state.voices.find(v=>v.busy).gain);
    paths.set(rel,{id,overlap,gain,classic:classic||id==='library'});
    m.seekEnd(overlap+.4);tick(200);assert.equal(active().length,1);
    m.seekEnd(overlap);tick(200);assert.equal(active().length,2);
    tick(11000);assert.equal(active().length,1);assert.equal(active()[0].currentTime,0);
    assert.equal(m.state.source,expected);
  };
  m.scene('00-tutorial');m.unlock();await Promise.resolve();visit('library');
  for(const variant of [false,true]){
    m.useClassic(variant);
    for(const id of selection){
      visit(id,variant);
      const c={themeId:id+'-book',n:1,stage:{}};G.Play.cur=c;
      G.Direction.start(c,{});G.Direction.frame(.016,0);
      for(const event of ['win','ending','clue','doubt','deduce']){
        tones.length=0;
        G.Direction.cue(c,event);
        assert(tones.length>0&&tones.every(([t,f])=>t>=context.currentTime&&f>15&&f<12000),id+' '+event);
        tick(5800);G.Direction.frame(.016,0);
      }
      G.Direction.clear();
    }
  }
  m.useClassic(false);tick(3000);
  const last=selection.at(-1)+'-book';
  active()[0].currentTime=42;
  m.scene('library');tick(4000);m.scene(last);tick(4000);
  assert.equal(active()[0].currentTime,42);
  m.scene('library');tick(120);m.scene(last);tick(3000);
  assert.equal(active().length,1);assert.equal(active()[0].currentTime,42);
  m.setMuted(true);assert.equal(active().length,0);assert.equal(m.scoreBus(),null);
  m.useClassic(true);assert.equal(active().length,0);m.setMuted(false);
  assert.equal(active()[0].currentTime,0);
  m.useClassic(false);tick(3000);assert.equal(active()[0].currentTime,42);
  env.hidden=true;listeners.visibilitychange.forEach(f=>f());
  assert.equal(active().length,0);assert.equal(loops.size,0);
  env.hidden=false;listeners.visibilitychange.forEach(f=>f());
  assert.equal(active()[0].currentTime,42);
  assert.equal(paths.size,selection.length*2+1);
  return paths;
}
function checkAmbience(){
  const G={Save:{data:{},persist(){}}},nodes=[],listeners={},timers=new Set(),pending=[];
  const parameter=()=>({value:1,ramp:[],cancelScheduledValues(){},
    setTargetAtTime(v){this.value=v},setValueAtTime(v){this.value=v},
    exponentialRampToValueAtTime(v){this.value=v},
    linearRampToValueAtTime(v,t){this.value=v;this.ramp.push([v,t])}});
  const node=()=>{
    const n={gain:parameter(),frequency:parameter(),Q:parameter(),pan:parameter(),playbackRate:parameter(),
      connect(){},start(){},stop(){},disconnect(){this.disconnected=true}};
    nodes.push(n);return n;
  };
  class AudioContext{
    constructor(){
      Object.assign(this,{currentTime:0,sampleRate:24000,state:'running',createGain:node,
        createBiquadFilter:node,createStereoPanner:node,createOscillator:node,createBufferSource:node,
        createBuffer:(ch,len)=>({getChannelData:()=>new Float32Array(len)})});
    }
  }
  const env={G,AudioContext,fetch:()=>new Promise(()=>{}),hidden:false,addEventListener:(k,f)=>listeners[k]=f,
    setInterval:f=>{timers.add(f);return f},clearInterval:f=>timers.delete(f),setTimeout:f=>pending.push(f)};
  env.document=env.window=env;
  vm.runInNewContext(fs.readFileSync(path.join(app,'js/sound.js'),'utf8'),env);
  const s=G.Sound;s.ambience(['clock']);listeners.pointerdown();
  assert.equal(s.amb.loops.join(),'clock');
  const first=nodes.find(n=>n.gain.ramp.length===12);
  assert(first);
  s.context().currentTime=3;s.ambience(['wind']);
  const other=nodes.find(n=>n!==first&&n.gain.ramp.length===12);
  assert(other);assert.equal(first.gain.ramp.length,24);
  for(let k=0;k<12;k++){
    const [a,t0]=first.gain.ramp[12+k],[b,t1]=other.gain.ramp[k];
    assert(Math.abs(t0-t1)<1e-6&&Math.abs(a*a+b*b-1)<1e-6);
  }
  s.ambience(['wind','clock','fire']);
  assert.equal(s.amb.loops.length,3);
  s.setMute(true);assert.equal(s.amb.nodes,0);assert.equal(timers.size,0);
  s.setMute(false);assert.equal(s.amb.loops.length,3);
  env.hidden=true;listeners.visibilitychange();assert.equal(s.amb.nodes,0);
  for(const clean of pending)clean();
  assert(first.disconnected&&other.disconnected);
  console.log('PASS ambient handoff, three beds, mute, background, teardown');
}
(async()=>{
  checkAmbience();
  const {first11,keep}=await import('./edition.mjs');
  const all=await exercise(ids,'m4a');
  for(const ext of ['m4a','mp4']){
    const limited=await exercise([...first11],ext);
    if(ext==='mp4')await exercise(ids,ext);
    for(const rel of all.keys())assert.equal(keep(rel),limited.has(rel),rel);
  }
  assert.equal(new Set(pieces.map(p=>p[4])).size,19);
  for(const [title,,,,,,map,,,a,b,c] of pieces){
    assert(/^[ABCabc_ ]+$/.test(map)&&['A','B','C'].every(k=>map.includes(k)),title);
    assert.equal(new Set([a,b,c]).size,3);
    for(const staff of [a,b,c]){
      const bars=staff.split('|');assert.equal(bars.length,4);
      for(const bar of bars)assert(!/(^|\.) -/.test(bar),title+' '+bar);
    }
  }
  console.log('PASS 19/11, m4a/mp4 routes, same-book continuity, overlap, mute, background, shelf and classic bookmarks, 5 cues per case');
  if(quick)return;
  const lines=['file,duration_s,overlap_s,LUFS_I,LRA_LU,true_peak_dBTP,classic_gain_dB,loop_min_half_second_dBFS_mono,loop_peak_dBFS_mono'];
  const issues=[];
  for(const [rel,{id,overlap,classic,gain}] of all){
    const {a,dur,loud,peak,range}=decode(rel);
    const [floor,joinPeak]=handoff(a,overlap);
    const row=[rel,dur.toFixed(3),overlap,loud,range,peak,gain.toFixed(2),floor.toFixed(2),joinPeak.toFixed(2)].join(',');
    lines.push(row);console.log(row);
    if(!classic){
      const [,,bpm,meter,,,map]=pieces[Number(id)-1];
      const predicted=60/bpm*meter*map.replaceAll(' ','').length*4+tail;
      if(Math.abs(dur-predicted)>.075||Math.abs(loud+21)>.9||peak> -1.25||floor< -58||joinPeak> -1)issues.push(row);
    }else if(dur<overlap*3||floor< -58||peak+gain> -1.25||Math.abs(loud+gain+21)>.9)issues.push(row);
  }
  if(csv)fs.writeFileSync(csv,lines.join('\r\n')+'\r\n');
  assert.deepEqual(issues,[]);console.log('PASS',all.size,'recordings, loudness, duration, peaks, loop joins with ±100 ms skew');
})().catch(e=>{console.error(e);process.exitCode=1});
