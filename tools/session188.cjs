// node tools/session188.cjs _qa/prev ../../outputs/reports/188-02 [--first11 | --smoke]
// Edge is used solely for OfflineAudioContext. Privacy: local media, fixed
// prop inputs, no saves, UI, accounts or external requests. Fixture loading
// and the devtools transport follow check_mix187 so levels remain comparable.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {spawn,execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),full=path.join(root,'app');
const [,,prior,destination,...flags]=process.argv;
if(!prior||!destination)throw Error('Provide the baseline and report directories');
const quick=flags.includes('--smoke'),subset=flags.includes('--first11');
const app=subset?path.join(root,'_qa','audio11'):full;
const priorJs=fs.existsSync(path.join(prior,'js'))?path.join(prior,'js'):prior;
const read=p=>fs.readFileSync(p,'utf8');
const media=new Set(['01','02','03','11','17']);
const scripts=dir=>['sound','music','roomtone','foley','direction','resonance'].map(
  name=>read(fs.existsSync(path.join(dir,name+'.js'))?path.join(dir,name+'.js'):path.join(app,'js',name+'.js')));
const ff=(args,input)=>execFileSync('ffmpeg',['-v','error','-nostdin','-threads','1','-filter_threads','1',...args],
  {input,maxBuffer:32e6,windowsHide:true});
const rate=24000;
const pcm=(file,stereo=false,seconds=12)=>ff(['-i',file,...(stereo?['-t',String(seconds)]:[]),'-ac',stereo?'2':'1','-ar','24000','-f','s16le','pipe:1']).toString('base64');
const scenes=[
  [5,'com!','slip!','jacq'],[1,'tbl!','stand!','gryce1'],[6,'tubs','scar','bait'],
  [13,'diaryR','fusuma','last'],[16,'fire','trolley','final'],[11,'ctable!','exN','door'],
  [12,'tie','step','tide'],[9,'win','oshi1!','last'],[9,'wills','citro','pages'],
  [6,'radio','model!','tsurube'],[4,'desk!','kusuri','drawer'],[11,'tele','armoire!','stopper'],
  [7,'steel','dollclock!','compass'],[6,'lamp','ceil!','shadow'],[12,'loco','rope0','down'],
  [10,'memo','okamochi!','final'],[9,'hisdesk!','coin','final'],[12,'phone','genko','bellmean'],
  [10,'grille','bulb','loop']
];
function cases(keep,extras={}){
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
    run('themes/'+theme.id+'/index');
    for(const [n,first,next,lock] of [scenes[+id-1],...(extras[id]||[])]){
      run('themes/'+theme.id+'/room'+String(n).padStart(2,'0'));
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
  }
  return list;
}
// The music media element is replaced by an already-decoded source. All signal
// paths after it (including wet returns) use actual Web Audio nodes. Suspend
// on the audio clock so machine load cannot shift the contacts between runs.
async function audition(f,version,seconds,wantClip,maxVolume){
  const rate=24000,length=seconds*rate;
  const ctx=new OfflineAudioContext(4,length,rate),wait=[],ticks=new Map(),later=new Map(),onHide=[];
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
  const custom=window.audioExercise;
  const time=()=>ctx.currentTime*1000;
  let token=0,open=false;
  const doc={hidden:false,addEventListener(type,fn){if(type==='visibilitychange')onHide.push(fn)}};
  let seed=2891;
  const math=Object.create(Math);
  math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const c={stage:f.stage,n:f.n,themeId:f.tid,st:{flags:{},px:f.stage.start?.[0]??2,py:f.stage.start?.[1]??2,
    seen:Object.fromEntries(f.stage.props.map(p=>[p._id,true]))}};
  const d={room:f.stage,entries:f.stage.props.map(p=>({p,id:p._id,opts:p.opts,visible:true,group:{visible:true}}))};
  const G={Play:{cur:c},Space:{mode:'top',debug:d},UI:{isOpen:()=>open},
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
    const source=ctx.createBufferSource();source.buffer=track;source.loop=!!custom;source.start(0);return source;
  };
  const W={G,addEventListener(){},matchMedia:()=>({matches:true}),AudioContext:function(){return ctx}};
  const E={G,window:W,document:doc,performance:{now:time},Math:math,navigator:{},Audio,
    fetch:()=>new Promise(()=>{}),setTimeout(fn,ms){later.set(++token,[time()+ms,fn]);return token},clearTimeout:k=>later.delete(k),
    setInterval(fn){ticks.set(++token,fn);return token},clearInterval:k=>ticks.delete(k)};
  for(const source of window.scripts188[version])new Function(...Object.keys(E),source)(...Object.values(E));
  await G.Sound.tryStart();
  const fx=G.Sound.foleyBus();
  for(const [name,s] of Object.entries(window.samples188))fx.buffers[name]=decode(s);
  tap(fx.out,3);
  G.Music.scene(f.tid);G.Music.unlock();const score=G.Music.scoreBus();tap(score.master||score.bus,2);
  G.Direction.start(c,d);G.Direction.frame(.033,0);
  const beds=G.RoomTone.forRoom(f.stage);G.Sound.ambience(beds);
  const positions=[],recorded=[];
  let trigger='',fired=0,solved=0,tries=0,peakLoops=0,liveLoops=0,starts=0;
  let release='';
  for(const name of ['focus','focusAnswer'])if(G.Music[name]){
    const original=G.Music[name];
    G.Music[name]=(...args)=>{
      if(trigger==='answer')release=args[0];
      return original(...args);
    };
  }
  const input=ctx.createBufferSource.bind(ctx);
  ctx.createBufferSource=()=>{
    const source=input(),play=source.start.bind(source);
    source.start=(at,...args)=>{
      if(source.loop){
        ++starts;peakLoops=Math.max(peakLoops,++liveLoops);
        source.addEventListener('ended',()=>liveLoops--);
      }
      if(!source.loop&&source.buffer?.sampleRate===24000&&source.buffer.duration<2.1){
        if(trigger==='prop')fired++;
        if(trigger==='answer')solved++;
        if(trigger)recorded.push([trigger,+at.toFixed(3)]);
        // A probe can zero just one family's input. Keep the exact same
        // scheduled nodes, automation, reverb graph and seeded performance.
        if(custom?.silence?.(f,trigger))source.disconnect();
      }
      return play(at,...args);
    };
    return source;
  };
  function visit(key){
    const p=f.stage.props.find(x=>x._id===key.replace('!',''));
    const a=key.endsWith('!')?p.actions[0]:null;
    const mat=(G.Foley.contactMaterial||G.Foley.material)(p,a);
    if(!positions.includes(mat))positions.push(mat);
    tries++;trigger='prop';
    if(a)G.Direction.act(c,p,a);else G.Direction.inspect(c,p);
    trigger='';
  }
  const events=new Map();
  const at=(t,fn)=>{
    if(t>seconds-.02)return;
    const k=Math.round(t*rate/128);
    if(!events.has(k))events.set(k,[]);
    events.get(k).push(fn);
  };
  const hide=hidden=>{doc.hidden=hidden;for(const fn of onHide)fn()};
  const mute=off=>{G.Sound.setMute(off);G.Music.setMuted(off)};
  const repeat=(t,key,seq)=>seq.forEach(dt=>at(t+dt,()=>visit(key)));
  const walk=(t,n)=>{for(let i=0;i<n;i++)at(t+i*.16,()=>{c.st.px+=(i<n/2?1:-1)*.19})};
  for(let i=1;i<seconds*5;i++)at(i/5,()=>{for(const tick of ticks.values())tick()});
  if(custom)custom.schedule({G,c,d,f,beds,at,visit,seconds,hide,mute,open:v=>{open=v},trigger:v=>{trigger=v}});
  else for(let i=0;i<seconds/12;i++){
    const t=12*i;
    if(i>0)walk(t+.22,6);
    at(t+1.34,()=>{open=true});
    if(i%3!==2){
      repeat(t+1.49,f.first,i%3?[0,.87]:[0,.105,.21,.34,.45,.58]);
      repeat(t+3.1,f.next,i%3?[0]:[0,.108,.225,.352,.49,.65]);
      if(i%3===1)at(t+3.42,()=>G.Direction.cue(c,'clue'));
      at(t+4.62,()=>{open=false});
    }else{
      at(t+1.55,()=>G.Sound.play('page'));
      at(t+2.26,()=>G.Sound.play('page'));
      at(t+2.45,()=>G.Sound.play('page'));
      at(t+3.8,()=>{open=false});
    }
    if(!i){
      repeat(t+5.1,f.first,[0,.39,.64]);
      at(t+5.94,()=>{
        const p=f.stage.props.find(p=>p.lock?.id===f.lock);
        trigger='answer';G.Direction.solve(c,p,f.physical);trigger='';
      });
      // A UI reinspection immediately after a solved lock.
      at(t+6.27,()=>visit(f.first));
    }else if(i%3===1){
      walk(t+5.0,12);
      at(t+7.3,()=>visit(f.next));
    }else if(i%3===2){
      // A UI effect with future strikes through mute and rapid visibility changes.
      const set=i%2?hide:mute;
      at(t+5.1,()=>G.Sound.play('unlock'));
      at(t+5.16,()=>set(true));at(t+5.265,()=>set(false));
      at(t+6.76,()=>visit(f.first));
    }else{
      repeat(t+5.3,f.next,[0,1.6]);
    }
    if(i%2===0){
      for(const [dt,name] of [[8.34,['rain']],[9.12,beds],[9.45,['rain']],[9.91,beds]])
        at(t+dt,()=>{G.Sound.ambience(name)});
    }else walk(t+8.5,10);
  }
  for(const [k,callbacks] of [...events].sort(([a],[b])=>a-b)){
    wait.push(ctx.suspend(k*128/rate).then(async()=>{
      try{
        for(const [id,[due,fn]] of later)if(due<=time()){later.delete(id);fn()}
        for(const fn of callbacks)fn();
        G.Direction.frame(.16,time());
      }finally{await ctx.resume()}
    }));
  }
  const res=await ctx.startRendering();await Promise.all(wait);
  const [l,r,b,s]=Array.from({length:4},(_,i)=>res.getChannelData(i));
  if(custom)return custom.measure({G,l,r,b,s,f,recorded,tries,fired,solved,release,positions,rate,seconds});
  const toDb=x=>+(20*Math.log10(Math.max(1e-9,x))).toFixed(2);
  function rms(a,t,end){
    if(seconds<end)return null;
    let sum=0;
    for(let i=Math.floor(t*rate);i<end*rate;i++)sum+=a[i]**2;
    return toDb(Math.sqrt(sum/((end-t)*rate)));
  }
  const pcm=new Int16Array(wantClip?length*2:0);
  let peak=0;
  for(let i=0;i<length;i++){
    peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
    if(wantClip){
      const fade=Math.min(1,i/rate/.08,(seconds-i/rate)/.25);
      pcm[i*2]=Math.round(Math.max(-1,Math.min(1,l[i]*fade))*32767);
      pcm[i*2+1]=Math.round(Math.max(-1,Math.min(1,r[i]*fade))*32767);
    }
  }
  let clip='';
  if(wantClip){
    const bytes=new Uint8Array(pcm.buffer);
    for(let i=0;i<bytes.length;i+=24000)clip+=btoa(String.fromCharCode(...bytes.subarray(i,i+24000)));
  }
  const impact=G.Resonance.state.last;
  const prop=f.stage.props.find(p=>p._id===impact?.target);
  const last=release||(G.Foley.resolvedSound?.(impact?.sound,prop)||impact?.sound)||f.device;
  G.Direction.clear();mute(true);
  return {clip,recorded,beds,ids:[...positions,last].join('/'),tries,fired,solved,peakLoops,starts,
    peak:toDb(peak),fx:rms(s,1.47,4.34),music:rms(b,1.47,4.34),answer:rms(s,5.94,7.25),back:rms(b,5.94,7.25),
    muted:rms(s,29.18,29.24),unmuted:rms(s,29.28,29.76),hidden:rms(s,65.18,65.24),restored:rms(s,65.28,65.76),
    after:rms(s,66.76,67.55),space:G.Foley.profile(f.stage)};
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function prepare(keep,trimEdition,ids){
  // Build just the JS and music subset used by the browser fixture. No
  // overwrite of app or packaged files, no test-only change to game code.
  const copy=rel=>{
    if(!keep(rel))return;
    const src=path.join(full,rel);
    if(fs.statSync(src).isDirectory()){
      for(const item of fs.readdirSync(src))copy(rel+'/'+item);
      return;
    }
    if(!/\.(js|html|m4a)$/.test(rel))return;
    const dest=path.join(app,rel);
    fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(src,dest);
  };
  for(const dir of ['js','themes','index.html','vendor/three.min.js','music'])copy(dir);
  trimEdition(app);
  const expected=['library.m4a',...[...ids].flatMap(id=>[id+'.m4a',id+'-nocturne.m4a'])].sort();
  assert.deepEqual(fs.readdirSync(path.join(app,'music')).filter(s=>s.endsWith('.m4a')).sort(),expected);
  for(const file of expected)assert(fs.statSync(path.join(app,'music',file)).size>100000,file);
  console.log('PASS',ids.size,'selected books',expected.length,'music assets',app);
}
async function test(review){
  const {keep,first11,trimEdition}=await import('./edition.mjs');
  if(subset)prepare(keep,trimEdition,first11);
  const list=cases(subset?keep:()=>true,review?.extras);
  assert.equal(new Set(list.map(f=>f.id)).size,quick?(subset?1:2):subset?11:19);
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
    ws.onclose=()=>{
      for(const job of jobs.values())job.no(Error('Audio test browser disconnected'));
      jobs.clear();
    };
    ws.onmessage=e=>{
      const {id,result,error}=JSON.parse(e.data);
      if(!jobs.has(id))return;
      const {ok,no}=jobs.get(id);jobs.delete(id);
      if(error||result.exceptionDetails)no(Error(error?.message||result.exceptionDetails.exception?.description||result.exceptionDetails.text));
      else ok(result.result?.value);
    };
    send=(method,params={})=>new Promise((resolve,reject)=>{
      const id=++serial,timer=setTimeout(()=>reject(Error('Timeout on '+method+' #'+id+' ('+params.expression?.slice(0,38)+')')),review?.timeout||(review?600000:120000));
      jobs.set(id,{ok:x=>{clearTimeout(timer);resolve(x)},no:x=>{clearTimeout(timer);reject(x)}});
      ws.send(JSON.stringify({id,method,params}));
    });
    const run=expression=>send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    const samples=Object.fromEntries(['step','door_open','page','key_turn'].map(k=>[k,pcm(path.join(full,'sfx',k+(k==='key_turn'?'.wav':'.mp3')))]));
    const sources=[scripts(priorJs),scripts(path.join(app,'js'))];
    await run('window.scripts188='+JSON.stringify(sources)+';window.samples188={};window.compare188='+audition.toString()+';true');
    // Keep each decoded-sample transfer small during simultaneous local QA.
    for(const [name,data] of Object.entries(samples)){
      for(let i=0;i<data.length;i+=192000)
        await run('window.samples188.'+name+(i?'+=':'=')+JSON.stringify(data.slice(i,i+192000))+';true');
    }
    if(review)return await review({run,list,app,ff,destination,subset,quick,root});
    const cols='version,id,room,space,events,ambient,seconds,inputs,foley_sources,answers,loop_starts,peak_loops,prop_dBFS,music_dBFS,answer_dBFS,score_on_answer_dBFS,peak_dBFS,muted_fx,unmuted_fx,hidden_fx,visible_fx,post_return_hit';
    const lines=[cols],fail=[];
    const save=(name,b)=>fs.writeFileSync(path.join(destination,name),b);
    const encode=(a,mono=false)=>ff(['-f','s16le','-ar','24000','-ac','2','-i','pipe:0','-af',mono?
      'volume=4dB,pan=mono|c0=0.5*c0+0.5*c1,highpass=f=235:p=2,lowpass=f=7600:p=2':'volume=4dB',
      '-b:a',mono?'72k':'128k','-threads','1','-f','mp3','pipe:1'],a);
    for(const f of list){
      const clip=media.has(f.id)&&!quick&&!subset;
      const seconds=clip&&f.id==='01'?150:12;
      f.track=pcm(path.join(app,'music',f.id+'-nocturne.m4a'),true,seconds);
      await run('window.fixture188='+JSON.stringify(f)+';true');
      const play=(v,max=false)=>run('compare188(window.fixture188,'+v+','+(max?12:seconds)+','+(clip&&!max)+','+max+')');
      const duo=[];
      let baseline;
      for(const [version,idx,max] of [[187,0,false],[188,1,false],['188max',1,true]]){
        const d=await play(idx,max);
        const row=[version,f.id,f.n,d.space,d.ids,d.beds.join('/'),max?12:seconds,d.tries,d.fired,d.solved,d.starts,d.peakLoops,
          d.fx,d.music,d.answer,d.back,d.peak,d.muted,d.unmuted,d.hidden,d.restored,d.after].join(',');
        if(quick||(!max&&clip))console.log(row,quick?d.recorded:'');
        lines.push(row);
        if(!(d.peak<-.1&&d.answer>-92&&d.fx>-95&&d.music>-96&&d.solved===1))fail.push(row);
        if(!idx)baseline=d;
        else if(!max){
          assert.equal(d.tries,baseline.tries);
          assert(d.fired<=baseline.fired&&d.starts<=baseline.starts,row);
          if(f.first.endsWith('!'))assert(d.fired<baseline.fired,row);
        }
        if(clip&&!max){
          const raw=Buffer.from(d.clip,'base64');
          duo.push(raw.subarray(0,12*96000),Buffer.alloc(48000));
          if(seconds>12){
            save('Investigation'+version+'.mp3',encode(raw));
            if(idx&&!(d.muted < -130&&d.unmuted < -130&&d.hidden < -130&&d.restored < -130&&d.after > -95))fail.push(row);
          }
        }
      }
      if(clip)for(const mono of [false,true])save('AB-'+f.id+(mono?'-phone':'')+'.mp3',encode(Buffer.concat(duo),mono));
    }
    if(!quick)save(subset?'sessions-first11.csv':'sessions.csv',lines.join('\r\n')+'\r\n');
    assert.deepEqual(fail,[]);
    console.log('PASS 187/188 repeated contacts, answer and maximum-level mix',list.length);
  }finally{
    if(ws?.readyState===1){
      ws.send(JSON.stringify({id:++serial,method:'Browser.close'}));
      await sleep(300);ws.close();
    }
    for(let i=0;i<30&&edge.exitCode===null;i++)await sleep(100);
    if(edge.exitCode===null)edge.kill();
  }
}
if(require.main===module)test().catch(e=>{console.error(e);process.exitCode=1});
else module.exports={test};
