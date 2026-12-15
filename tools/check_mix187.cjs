// node tools/check_mix187.cjs <186 app or saved js> <review directory> [--first11] [--smoke]
// The 186 and 187 comparisons use identical score files. All PCM is local.
// One isolated Edge process. Only the game audio scripts run on its blank page.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {spawn,execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),app=path.join(root,'app');
const [,,prior,destination,...flags]=process.argv;
if(!prior||!destination)throw Error('Provide the baseline and report directories');
const quick=flags.includes('--smoke'),subset=flags.includes('--first11');
const priorJs=fs.existsSync(path.join(prior,'js'))?path.join(prior,'js'):prior;
const read=p=>fs.readFileSync(p,'utf8');
const media=new Set(['01','02','03','06','09','10','11','17']);
const scripts=dir=>['sound','music','roomtone','foley','direction','resonance'].map(
  name=>read(fs.existsSync(path.join(dir,name+'.js'))?path.join(dir,name+'.js'):path.join(app,'js',name+'.js')));
const ff=(args,input)=>execFileSync('ffmpeg',['-v','error','-nostdin','-threads','1','-filter_threads','1',...args],
  {input,maxBuffer:10e6,windowsHide:true});
const rate=24000;
const pcm=(file,stereo=false)=>ff(['-i',file,...(stereo?['-t','10.3']:[]),'-ac',stereo?'2':'1','-ar','24000','-f','s16le','pipe:1']).toString('base64');
const scenes=[
  [5,'com!','slip!','jacq'],[1,'tbl!','stand!','gryce1'],[6,'tubs','scar','bait'],
  [13,'diaryR','fusuma','last'],[16,'fire','trolley','final'],[11,'ctable!','exN','door'],
  [12,'tie','step','tide'],[9,'win','oshi1!','last'],[9,'wills','citro','pages'],
  [6,'radio','model!','tsurube'],[4,'desk!','kusuri','drawer'],[11,'tele','armoire!','stopper'],
  [7,'steel','dollclock!','compass'],[6,'lamp','ceil!','shadow'],[12,'loco','rope0','down'],
  [10,'memo','okamochi!','final'],[9,'hisdesk!','coin','final'],[12,'phone','genko','bellmean'],
  [10,'grille','bulb','loop']
];
function cases(keep){
  const G={},grad={addColorStop(){}};
  const canvas=new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad},{get:(o,k)=>o[k]||(()=>{})});
  const env=vm.createContext({G,document:{createElement:()=>({getContext:()=>canvas})},THREE:require(path.join(app,'vendor/three.min.js'))});
  env.window=env;env.self=env;
  const run=f=>vm.runInContext(read(path.join(app,f+'.js')),env,{filename:f});
  ['js/toon','js/proplib','js/reactions','themes/catalog','js/mechanism','js/fieldwork','js/studies186','js/instruments186'].forEach(run);
  for(const f of fs.readdirSync(path.join(app,'js/props')).filter(f=>f.endsWith('.js')&&keep('js/props/'+f)))run('js/props/'+f.slice(0,-3));
  const list=[];
  for(const theme of G.CATALOG.filter(t=>!t.tutorial)){
    const id=theme.id.slice(0,2);
    if(!keep('themes/'+theme.id)||(quick&&!['01','03'].includes(id)))continue;
    const [n,first,next,lock]=scenes[+id-1];
    run('themes/'+theme.id+'/index');run('themes/'+theme.id+'/room'+String(n).padStart(2,'0'));
    const stage=G.ROOMS[theme.id][n],cat={};
    for(const [i,p] of stage.props.entries()){
      p._id=p.id||p.model+i;
      const m=p.model.includes(':')?p.model:theme.id+':'+p.model;
      cat[m]=G.Reactions.category(m);
    }
    const target=stage.props.find(p=>p.lock?.id===lock);
    assert(target,theme.id+' missing lock');
    const button=target.lock.button||'';
    const physical=/자물쇠|금고|다이얼/.test((target.name||'')+' '+button)&&!/수첩|적는|말한|답한|셈/.test(button);
    const c={themeId:theme.id,n,stage};
    const device=G.Mechanism.type(c,target,G.Fieldwork.modeOf(c,target.lock));
    const last=G.ROOM_INDEX[theme.id].at(-1)===n;
    for(const key of [first,next]){
      const p=stage.props.find(p=>p._id===key.replace('!',''));
      assert(p&&(!key.endsWith('!')||p.actions?.length),theme.id+' '+key);
    }
    list.push({id,n,tid:theme.id,title:theme.title,stage,first,next,lock,cat,device,physical,last});
  }
  return list;
}
// The music media element is replaced by an already-decoded source. All signal
// paths after it (including wet returns) use actual Web Audio nodes. Suspend
// on the audio clock so machine load cannot shift the contacts between runs.
async function audition(f,version,wantClip,maxVolume){
  const rate=24000,length=10*rate;
  const ctx=new OfflineAudioContext(4,length,rate),wait=[],ticks=[];
  const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
  function decode(data,channels=1){
    const b=new Int16Array(bytes(data).buffer),buf=ctx.createBuffer(channels,b.length/channels,rate);
    for(let c=0;c<channels;c++){
      const a=buf.getChannelData(c);
      for(let i=0;i<a.length;i++)a[i]=b[i*channels+c]/32768;
    }
    return buf;
  }
  // Default speaker upmix of stereo to quad leaves the back two channels
  // silent. Meter isolated music + cue and foley there, with no feedback.
  const meter=ctx.createChannelMerger(4);meter.connect(ctx.destination);
  function tap(src,slot){
    const mono=ctx.createGain();mono.channelCount=1;mono.channelCountMode='explicit';
    src.connect(mono);mono.connect(meter,0,slot);
  }
  const track=decode(f.track,2);
  const time=()=>ctx.currentTime*1000;
  const doc={hidden:false,addEventListener(){}};
  let seed=2891;
  const math=Object.create(Math);
  math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const c={stage:f.stage,n:f.n,themeId:f.tid,st:{flags:{},px:f.stage.start?.[0]??2,py:f.stage.start?.[1]??2,
    seen:Object.fromEntries(f.stage.props.map(p=>[p._id,true]))}};
  const d={room:f.stage,entries:f.stage.props.map(p=>({p,id:p._id,opts:p.opts,visible:true,group:{visible:true}}))};
  const G={Play:{cur:c},Space:{mode:'top',debug:d},UI:{isOpen:()=>ctx.currentTime>2.14},
    Save:{data:{musicVol:maxVolume?100:70,sfxVol:maxVolume?100:80},theme:()=>({cleared:{}}),persist(){}},
    Mechanism:{type:()=>f.device},Reactions:{category:id=>f.cat[id]},
    Themes:{get:()=>({rooms:f.last?[{n:f.n}]:[{n:f.n},{n:999}]})}};
  class Audio{
    constructor(){this.src='';this.readyState=1;this.paused=true;this.currentTime=0;this.duration=180}
    play(){this.paused=false;return Promise.resolve()}
    pause(){this.paused=true}
    addEventListener(){}
  }
  Object.defineProperty(ctx,'state',{get:()=>'running'});
  ctx.createMediaElementSource=()=>{
    const source=ctx.createBufferSource();source.buffer=track;source.start(0);return source;
  };
  const W={G,addEventListener(){},matchMedia:()=>({matches:true}),AudioContext:function(){return ctx}};
  const E={G,window:W,document:doc,performance:{now:time},Math:math,navigator:{},Audio,
    fetch:()=>new Promise(()=>{}),setTimeout:()=>0,clearTimeout(){},setInterval:fn=>ticks.push(fn),clearInterval(){}};
  for(const source of window.scripts187[version])new Function(...Object.keys(E),source)(...Object.values(E));
  await G.Sound.tryStart();
  const fx=G.Sound.foleyBus();
  for(const [name,s] of Object.entries(window.samples187))fx.buffers[name]=decode(s);
  tap(fx.out,3);
  G.Music.scene(f.tid);G.Music.unlock();const score=G.Music.scoreBus();tap(score.master||score.bus,2);
  G.Direction.start(c,d);G.Direction.frame(.033,0);
  const beds=G.RoomTone.forRoom(f.stage);G.Sound.ambience(beds);
  const positions=[],recorded=[];
  const input=ctx.createBufferSource.bind(ctx);
  ctx.createBufferSource=()=>{
    const source=input(),play=source.start.bind(source);
    source.start=(at,...args)=>{
      if(!source.loop&&source.buffer?.sampleRate===24000&&source.buffer.duration<2.1)recorded.push(at);
      return play(at,...args);
    };
    return source;
  };
  function visit(key){
    const p=f.stage.props.find(x=>x._id===key.replace('!',''));
    const a=key.endsWith('!')?p.actions[0]:null;
    positions.push(G.Foley.material(p,a));
    if(a)G.Direction.act(c,p,a);else G.Direction.inspect(c,p);
    if(f.id==='01')G.Direction.cue(c,'clue');
  }
  const events=new Map([[2.19,()=>visit(f.first)],[4.13,()=>visit(f.next)],
    [6.2,()=>{const p=f.stage.props.find(p=>p.lock?.id===f.lock);G.Direction.solve(c,p,f.physical)} ]]);
  const points=[...new Set([...events.keys(),...Array.from({length:48},(_,i)=>(i+1)/5)])].sort((a,b)=>a-b);
  for(const at of points){
    wait.push(ctx.suspend(at).then(async()=>{
      events.get(at)?.();
      for(const tick of ticks)tick();
      G.Direction.frame(.04,time());
      await ctx.resume();
    }));
  }
  const res=await ctx.startRendering();await Promise.all(wait);
  const [l,r,b,s]=Array.from({length:4},(_,i)=>res.getChannelData(i));
  const pcm=new Int16Array(wantClip?length*2:0);
  const toDb=x=>+(20*Math.log10(Math.max(1e-9,x))).toFixed(2);
  const per=()=>({sq:0,max:0,n:0,add(x){this.n++;this.sq+=x*x;this.max=Math.max(this.max,Math.abs(x))},level(){return toDb(Math.sqrt(this.sq/Math.max(this.n,1)))}});
  const pre=per(),phone=per(),music=per(),fxs=per(),mix=per(),ans=per(),tail=per();
  let low=0;
  for(let i=0;i<length;i++){
    const t=i/rate;
    mix.add(l[i]);mix.add(r[i]);
    low+=.059*(b[i]-low);
    if(t>1.62&&t<2.16){pre.add(b[i]);phone.add(b[i]-low)}
    if((t>2.19&&t<2.79)||(t>4.13&&t<4.73)){music.add(b[i]);fxs.add(s[i])}
    if(t>6.19&&t<7.24)ans.add(s[i]);
    if(t>6.74&&t<7.28)tail.add(s[i]);
    if(wantClip){
      const fade=Math.min(1,t/.22,(10-t)/.39);
      pcm[i*2]=Math.round(Math.max(-1,Math.min(1,l[i]*fade))*32767);
      pcm[i*2+1]=Math.round(Math.max(-1,Math.min(1,r[i]*fade))*32767);
    }
  }
  let clip='';
  if(wantClip){
    const b=new Uint8Array(pcm.buffer);
    for(let i=0;i<b.length;i+=24000)clip+=btoa(String.fromCharCode(...b.subarray(i,i+24000)));
  }
  const impact=G.Resonance.state.last;
  const prop=f.stage.props.find(p=>p._id===impact?.target);
  const last=(G.Foley.resolvedSound?.(impact?.sound,prop)||impact?.sound)||(['bell','screen','bolt','drawer','wheel','watch','compass','trace','strips'].includes(f.device)?f.device:f.physical?'unlock':'verdict');
  G.Direction.clear();G.Sound.setMute(true);G.Music.setMuted(true);
  return {clip,recorded,beds,ids:[...positions,last].join('/'),peak:toDb(mix.max),rms:mix.level(),music:music.level(),
    fx:fxs.level(),ratio:+(fxs.level()-music.level()).toFixed(2),pre:pre.level(),phone:phone.level(),
    answer:ans.level(),tail:tail.level(),space:G.Foley.profile(f.stage)};
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function test(){
  const {keep}=await import('./edition.mjs');
  const list=cases(subset?keep:()=>true);
  assert.equal(list.length,quick?(subset?1:2):subset?11:19);
  const temp=path.join(root,'_qa');
  fs.mkdirSync(temp,{recursive:true});fs.mkdirSync(destination,{recursive:true});
  const profile=fs.mkdtempSync(path.join(temp,'audio-'));
  const edge=spawn(process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
    '--headless=new','--disable-gpu','--enable-unsafe-swiftshader','--disable-background-networking',
    '--disable-sync','--disable-extensions','--no-first-run','--mute-audio','--remote-debugging-port=0',
    '--remote-debugging-address=127.0.0.1','--user-data-dir='+profile,'about:blank'
  ],{stdio:'ignore',windowsHide:true});
  let ws,serial=0,send;
  try{
    const active=path.join(profile,'DevToolsActivePort');
    for(let i=0;!fs.existsSync(active)&&i<180;i++)await sleep(125);
    const port=parseInt(fs.readFileSync(active,'utf8'));
    const tab=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(t=>t.type==='page');
    ws=new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});
    const jobs=new Map();
    ws.onmessage=e=>{
      const {id,result,error}=JSON.parse(e.data);
      if(!jobs.has(id))return;
      const {ok,no}=jobs.get(id);jobs.delete(id);
      if(error||result.exceptionDetails)no(Error(error?.message||result.exceptionDetails.exception?.description||result.exceptionDetails.text));
      else ok(result.result?.value);
    };
    send=(method,params={})=>new Promise((resolve,reject)=>{
      const id=++serial,timer=setTimeout(()=>reject(Error('Timeout on '+method+' #'+id+' ('+params.expression?.slice(0,38)+')')),120000);
      jobs.set(id,{ok:x=>{clearTimeout(timer);resolve(x)},no:x=>{clearTimeout(timer);reject(x)}});
      ws.send(JSON.stringify({id,method,params}));
    });
    const run=expression=>send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    const samples=Object.fromEntries(['step','door_open','page','key_turn'].map(k=>[k,pcm(path.join(app,'sfx',k+(k==='key_turn'?'.wav':'.mp3')))]));
    const sources=[scripts(priorJs),scripts(path.join(app,'js'))];
    await run('window.scripts187='+JSON.stringify(sources)+';window.samples187='+JSON.stringify(samples)+';window.compare187='+audition.toString()+';true');
    const cols='version,id,room,space,events,ambient,pre_dBFS,phone_hp_dBFS,music_dBFS,fx_dBFS,ratio_dB,answer_dBFS,tail_dBFS,total_dBFS,sample_peak_dBFS,max_setting_peak_dBFS';
    const lines=[cols],stats=[],concat=[],fail=[];
    const save=(name,b)=>fs.writeFileSync(path.join(destination,name),b);
    const encode=a=>ff(['-f','s16le','-ar','24000','-ac','2','-i','pipe:0','-af','volume=4dB','-b:a','128k','-threads','1','-f','mp3','pipe:1'],a);
    for(const f of list){
      const clip=media.has(f.id)&&!quick&&!subset;
      f.track=pcm(path.join(app,'music',f.id+'-nocturne.m4a'),true);
      await run('window.fixture187='+JSON.stringify(f)+';true');
      const play=(version,max)=>run('compare187(window.fixture187,'+version+','+(clip&&!max)+','+max+')');
      const pair=[await play(0,false),await play(1,false)],stress=await play(1,true);
      const duo=[];
      for(const [i,d] of pair.entries()){
        const row=[186+i,f.id,f.n,d.space,d.ids,d.beds.join('/'),d.pre,d.phone,d.music,d.fx,d.ratio,d.answer,d.tail,d.rms,d.peak,i?stress.peak:''].join(',');
        if(quick)console.log(row,d.recorded);
        lines.push(row);
        if(!(d.peak<-.1&&stress.peak<-.1&&d.answer> -92&&d.fx> -95&&d.music> -96))fail.push(row);
        if(clip)duo.push(Buffer.from(d.clip,'base64'),Buffer.alloc(48000));
      }
      if(clip){
        const raw=Buffer.concat(duo);
        save('AB-'+f.id+'.mp3',encode(raw));
        if(f.id==='01'||f.id==='02'||f.id==='03'||f.id==='09'||f.id==='10'||f.id==='17')concat.push(raw);
      }
      stats.push(+(pair[1].ratio-pair[0].ratio).toFixed(2));
      console.log(f.id,f.title,f.n,pair[1].space,pair[1].ids,'change dB',stats.at(-1),'max',stress.peak);
    }
    if(!quick){
      save(subset?'mix-first11.csv':'mix.csv',lines.join('\r\n')+'\r\n');
      if(concat.length)save('Scene187-AB.mp3',encode(Buffer.concat(concat)));
    }
    assert.deepEqual(fail,[]);
    console.log('PASS measurements',list.length,'median change',stats.sort((a,b)=>a-b)[Math.floor(stats.length/2)]);
  }finally{
    if(ws?.readyState===1){
      ws.send(JSON.stringify({id:++serial,method:'Browser.close'}));
      await sleep(300);ws.close();
    }
    for(let i=0;i<30&&edge.exitCode===null;i++)await sleep(100);
    if(edge.exitCode===null)edge.kill();
  }
}
test().catch(e=>{console.error(e);process.exitCode=1});
