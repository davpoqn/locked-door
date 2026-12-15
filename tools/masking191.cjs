// node tools/masking191.cjs _qa/prev ../../outputs/reports/191-02 [--first11 | --spot]
// _qa/prev is the previous version of foley.js, sound.js and music.js.
// One local Edge. Score is predecoded. All effects, cues and ambience are
// scheduled by the runtime, twice per mix, once with contacts nulled at source.
// The difference measurement includes their reflections, no change to music.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {test}=require('./session188.cjs');
const spot=process.argv.includes('--spot'),baseline=process.argv.includes('--baseline');
const offsets=process.argv.find(a=>a.startsWith('--times='))?.slice(8);
const sampleTimes=offsets&&JSON.parse(fs.readFileSync(offsets,'utf8'));
const save=['14-6','14-6-soft','07-12','03-6','11-6','17-1','02-1','08-9','19-10','04-13'];
function silence(f,tag){return f.silent&&(tag==='touch'||tag==='tap'||tag==='answer')}
function schedule({G,c,d,f,at,trigger,open,mute,hide,beds}){
  const p=f.stage.props.find(p=>p.lock?.id===f.lock);
  const key=({'14-6':'curtain','08-9':'shiki','17-1':'soroban','11-6':'desk','03-6':'tubs'})[f.id+'-'+f.n]||f.first.replace('!','');
  let obj=f.stage.props.find(x=>x._id===key);
  const contact=x=>x&&!x.deco&&G.Foley.contactMaterial(x);
  if(!contact(obj))obj=f.stage.props.find(contact);
  if(!obj)throw Error(f.tid+' no contact');
  const parts=obj.model.split(':'),def={key:parts.pop(),themeId:parts[0]||f.tid};
  f.fixture={model:obj.model,name:obj.name,tag:G.Foley.contactMaterial(obj),space:G.Foley.profile(f.stage),beds};
  const show=()=>{open(true);G.Inspect={open:true,debug:{obj:{children:[{userData:{propDef:def}}]}}}};
  const close=()=>{open(false);G.Inspect=null};
  const tagged=(tag,fn)=>{trigger(tag);fn();trigger('')};
  const tap=()=>tagged('tap',()=>G.Sound.play('tap'));
  const submit=()=>tagged('answer',()=>G.Direction.solve(c,p,f.physical));
  at(1.06,show);
  for(const t of [1.12,1.31,1.50,1.69,1.88])at(t,tap);
  at(2.04,close);
  // Evidence card timing from cards.js. No invented voiceover.
  at(2.48,()=>{open(true);G.Direction.cue(c,'clue')});
  at(2.86,()=>G.Sound.play('page'));
  at(3.45,close); // 700 ms reveal guard, 260 ms fade
  at(3.48,()=>tagged('touch',()=>G.Direction.inspect(c,obj)));
  at(3.69,show);at(3.71,tap);at(3.86,close);
  at(4.08,submit);
  at(4.46,()=>G.Sound.play('page'));
  at(4.55,submit);
  const delayed=()=>G.Foley.solve(c,p,false,{source:p,sound:'glass',delay:.35,level:.8});
  at(6.31,delayed);at(6.38,()=>mute(true));at(6.58,()=>mute(false));
  at(7.24,show);at(7.29,tap);at(7.57,close);
  at(8.01,delayed);at(8.08,()=>hide(true));at(8.28,()=>hide(false));
  at(9.05,()=>{G.Direction.clear();c.st.flags[f.lock+'_open']=true;G.Direction.start(c,d);submit()});
  at(9.58,show);at(9.66,tap);at(9.96,close);
}
function measure({l,r,b,s,f,recorded,solved,release,rate}){
  if(f.silent){window.zeroFoley=s.slice();return true}
  const sample=t=>Math.round(t*rate),db=a=>+(10*Math.log10(Math.max(1e-12,a))).toFixed(2);
  function biquad(x,hz,hp=false){
    const k=1/Math.tan(Math.PI*hz/rate),q=1/(1+k*Math.SQRT2+k*k),a=q*(hp?k*k:1),u=2*(1-k*k)*q,v=(1-k*Math.SQRT2+k*k)*q;
    let z=0,w=0;
    return x.map(h=>{const y=z+a*h;z=(hp?-2:2)*a*h-u*y+w;w=a*h-v*y;return y});
  }
  const phone=x=>biquad(biquad(x,280,true),6600);
  const rms=(x,a,e)=>{
    const start=sample(a),end=sample(e);let sum=0;
    for(let i=start;i<end;i++)sum+=x[i]*x[i];
    return db(sum/(end-start));
  };
  const isolated=s.map((x,i)=>x-window.zeroFoley[i]);
  const fx=phone(isolated),mono=l.map((x,i)=>(x+r[i])*.5);
  const ambient=phone(mono.map((x,i)=>x-b[i]-s[i])),paper=phone(window.zeroFoley),music=phone(b);
  const other=phone(mono.map((x,i)=>x-isolated[i]));
  const high=biquad(fx,3800,true);
  function read(a,e){
    const signal=rms(fx,a,e),mask=rms(other,a,e);
    return {signal,mask,margin:+(signal-mask).toFixed(2),music:rms(music,a,e),ambient:rms(ambient,a,e),page:rms(paper,a,e)};
  }
  const response=recorded.find(row=>row[0]==='answer')[1];
  let peak=0,edge=0,power=-121;
  for(let i=0;i<l.length;i++)peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
  for(let i=0;i<760;i+=5){
    const w=rms(fx,4.08+i*.001,4.1+i*.001);
    if(w>power){power=w;edge=i}
  }
  const o={...f.fixture,kind:release,solved,response,edge,peak:db(peak**2),repeat:rms(high,1.12,2.05),
    burst:read(1.12,2.05),window:read(3,5),touch:read(3.48,3.87),seat:read(4.08,4.78),tail:read(4.52,4.84),
    hit:read(response,response+.18),end:read(4.93,5.55),
    muted:rms(mono,6.41,6.56),hidden:rms(mono,8.11,8.26),reenter:rms(s,9.12,9.52),
    stale:rms(s,6.64,7.21),background:rms(s,8.33,9),resume:rms(s,7.28,7.53),again:rms(s,9.66,9.93),
    recovered:rms(b,9.35,9.85),check:rms(isolated,2.88,3.46),count:recorded.filter(x=>x[0]==='tap').length};
  if(f.clip){
    const a=sample(.8),n=sample(5.4),raw=new Int16Array(n*2);
    for(let i=0;i<n;i++){
      raw[2*i]=Math.round(l[i+a]*32767);raw[2*i+1]=Math.round(r[i+a]*32767);
    }
    const bytes=new Uint8Array(raw.buffer);o.clip='';
    for(let j=0;j<bytes.length;j+=24000)o.clip+=btoa(String.fromCharCode(...bytes.subarray(j,j+24000)));
  }
  window.zeroFoley=null;
  return o;
}
// Find high and low (15th-percentile) two-second midrange passages, in
// 250 ms steps, with room for the same pre-roll and post-roll on either side.
function passages(ff,track){
  const raw=ff(['-i',track,'-af','pan=mono|c0=0.5*c0+0.5*c1,highpass=f=280:p=2,lowpass=f=3400:p=2','-ar','8000','-f','s16le','pipe:1']);
  const samples=new Int16Array(raw.buffer,raw.byteOffset,raw.length/2),blocks=[];
  for(let i=0;i+2000<=samples.length;i+=2000){
    let energy=0;for(let j=i;j<i+2000;j++)energy+=samples[j]**2;
    blocks.push(energy);
  }
  const levels=[];
  for(let i=16;i<blocks.length-36;i++)levels.push([i*.25,blocks.slice(i,i+8).reduce((a,b)=>a+b,0)]);
  levels.sort((a,b)=>b[1]-a[1]);
  return [levels[0][0],levels[Math.floor(levels.length*.85)][0]];
}
async function review({run,list,app,ff,destination,subset}){
  fs.mkdirSync(destination,{recursive:true});
  const name=spot?'probe':subset?'mask11':'mask19';
  const scratch=path.resolve('_qa',name+'-pending191.json');
  const result=process.argv.includes('--resume')&&fs.existsSync(scratch)?JSON.parse(fs.readFileSync(scratch,'utf8')):[];
  await run('window.audioExercise={schedule:'+schedule.toString()+',silence:'+silence.toString()+',measure:'+measure.toString()+'};true');
  for(const f of list.sort((a,b)=>(b.id==='14')-(a.id==='14'))){
    const base=f.id+'-'+f.n;
    if(spot&&!save.includes(base))continue;
    if(result.some(x=>x.id===base)&&(f.id!=='14'||result.some(x=>x.id===base+'-soft')))continue;
    const track=path.join(app,'music',f.id+'-nocturne.m4a');
    const [loud,quiet]=sampleTimes?[base,base+'-soft'].map(key=>sampleTimes.find(x=>x.id===key)?.start):passages(ff,track);
    for(const soft of f.id==='14'?[false,true]:[false]){
      const id=base+(soft?'-soft':''),start=soft?quiet:loud;
      if(result.some(x=>x.id===id))continue;
      assert(Number.isFinite(start)&&start>=3,id+' missing recording timestamp');
      f.clip=!subset&&save.includes(id);
      f.track=ff(['-i',track,'-ss',String(start-3),'-t','11','-ar','24000','-ac','2','-f','s16le','pipe:1']).toString('base64');
      await run('window.fixture188='+JSON.stringify(f)+';true');
      const compare=v=>run('(async()=>{const f=window.fixture188;f.silent=true;await compare188(f,'+v+',11,false,false);f.silent=false;return await compare188(f,'+v+',11,false,false)})()');
      const a=await compare(0),b=baseline?{...a}:await compare(1);
      if(f.clip){
        const pcm=Buffer.concat([Buffer.from(a.clip,'base64'),Buffer.alloc(57600),Buffer.from(b.clip,'base64')]);
        for(const phone of [false,true]){
          const af=phone?'pan=mono|c0=0.5*c0+0.5*c1,highpass=f=280:p=2,lowpass=f=6600:p=2':'anull';
          const data=ff(['-f','s16le','-ar','24000','-ac','2','-i','pipe:0','-af',af,'-b:a',phone?'72k':'128k','-threads','1','-f','mp3','pipe:1'],pcm);
          fs.writeFileSync(path.join(destination,'AB-'+id+(phone?'-phone':'')+'.mp3'),data);
        }
      }
      delete a.clip;delete b.clip;
      result.push({id,title:f.title,room:f.stage.title,from:start-2.2,start,a,b});
      fs.writeFileSync(scratch,JSON.stringify(result));
      console.log(id,a.kind,a.tag,start,'touch',a.touch.margin,b.touch.margin,'seat',a.seat.margin,b.seat.margin,'tail',a.tail.margin,b.tail.margin);
    }
  }
  if(!spot)assert.equal(result.length,subset?13:22);
  fs.writeFileSync(path.join(destination,name+'.json'),JSON.stringify(result,null,2)+'\n');
  const failures=[];
  for(const {id,a,b} of result){
    for(const x of [a,b]){
      if(x.count!==8||x.solved!==1||x.peak>=0||x.resume<-98||x.again<-98||x.recovered<-98||
        Math.max(x.stale,x.muted,x.hidden,x.background,x.reenter)>-98)failures.push([id,x]);
    }
    assert.equal(a.response,b.response,id+' changed trigger');
  }
  assert.deepEqual(failures,[]);
  console.log('PASS',result.length,'overlaps, identical triggers, mute, background, replay, stereo peaks');
}
review.extras={'11':[[6,'desk','hara','shokai']],'17':[[1,'soroban','soroban','amount']]};
review.timeout=65000;
test(review).catch(e=>{console.error(e);process.exitCode=1});
