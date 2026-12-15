// node tools/fatigue189.cjs _qa/prev ../../outputs/reports/189-02 [--smoke | --first11 | --ten [--before|--after]]
// Same 30 s action and score segment in every pass. --ten renders ONE continuous
// 600 s context per version. Read PCM in small blocks to bound transport memory.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {test}=require('./session188.cjs');
const ten=process.argv.includes('--ten'),max=process.argv.includes('--max');
assert(!(max&&ten),'Use --max with short scenes only');
function schedule({G,c,d,f,beds,at,visit,seconds,open,trigger}){
  const mine=f.id==='03';
  const target=f.stage.props.find(p=>p.lock?.id===f.lock);
  const touch=()=>{
    if(!mine)return visit(f.next);
    const note=f.stage.items.callnote;
    G.Inspect={open:true,debug:{obj:{children:[{userData:{propDef:{themeId:f.tid,key:note.model}}}]}}};
    G.Sound.play('rustle');G.Inspect.open=false;
  };
  for(let i=0;i<seconds/30;i++){
    const on=(t,fn)=>at(i*30+t,fn);
    on(.18,()=>{
      open(false);
      if(i){G.Direction.start(c,d);G.Sound.ambience(beds)}
      if(mine){c.st.px=1.5;c.st.py=1.75}
    });
    on(.65,()=>visit(mine?'door':f.first));
    on(1.35,()=>visit(mine?'door!':f.next));
    on(2.85,()=>visit(f.first));
    on(3.11,touch);on(3.35,()=>visit(f.next));on(3.64,()=>visit(f.first));
    on(4.1,()=>{open(true);G.Direction.cue(c,'clue')});
    on(4.43,touch);
    on(5.35,()=>open(false));
    if(mine)for(let j=0;j<28;j++)on(5.58+j*.19,()=>{c.st.px+=.44});
    else on(7.3,()=>visit(f.next));
    for(const [dt,key] of [[11.06,f.next],[11.37,f.first],[11.64,f.next],[11.98,f.first],
      [12.55,f.next],[13.33,f.next],[13.61,f.first],[13.88,f.next],[15.31,f.first],
      [16.27,f.next],[17.19,f.first],[17.63,f.next]])on(dt,()=>visit(key));
    for(const dt of [11.25,11.76,12.4,13.19,15.6,17.45])on(dt,touch);
    on(14.28,()=>G.Direction.cue(c,'clue'));
    on(18,()=>open(true));on(18.15,()=>G.Sound.play('page'));
    on(18.49,()=>G.Sound.play('page'));on(18.87,()=>G.Sound.play('page'));
    on(19.79,()=>visit(f.first));
    on(20.12,()=>{
      trigger('answer');G.Direction.solve(c,target,f.physical);trigger('');
    });
    // The same 380ms reveal offset as Cards. Force a page even when this
    // room has no cards, to expose the worst-case answer collision.
    on(20.50,()=>G.Sound.play('page'));
    on(22.86,()=>open(false));
    on(23.8,()=>visit(f.next));
    on(24.71,()=>G.Sound.ambience(['wind']));
    on(25.46,()=>G.Sound.ambience(beds));
    on(26.1,touch);on(26.42,()=>visit(f.first));
    on(27.12,()=>visit(f.next));
  }
}
function measure({G,l,r,b,s,tries,fired,solved,release,positions,rate,seconds}){
  const db=x=>+(20*Math.log10(Math.max(x,1e-8))).toFixed(3);
  // Use a 2-pole Butterworth highpass for metering
  // only. The ratio below is a spectral descriptor, not a rating of fatigue.
  function highpass(hz){
    const k=Math.tan(Math.PI*hz/rate),z=1/(1+Math.SQRT2*k+k*k);
    const u=2*(k*k-1)*z,v=(1-Math.SQRT2*k+k*k)*z;
    let a=0,b=0,c=0,d=0;
    return x=>{const y=z*(x-2*a+b)-u*c-v*d;b=a;a=x;d=c;c=y;return y};
  }
  const hp=highpass(3800),focus=highpass(230),edge=highpass(3800);
  const stats=[],n=rate/20;
  for(let j=0;j<l.length;j+=n){
    let peak=0,mix=0,fx=0,treble=0,body=0,music=0,upper=0;
    for(let i=j;i<j+n;i++){
      peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
      mix+=(l[i]**2+r[i]**2)/2;music+=b[i]**2;fx+=s[i]**2;
      treble+=hp(s[i])**2;body+=focus(s[i])**2;upper+=edge((l[i]+r[i])/2)**2;
    }
    stats.push([peak,mix/n,fx/n,treble/n,body/n,music/n,upper/n]);
  }
  const rows=[];
  function group(i,from,to){
    const a=stats.slice(i*600+from*20,i*600+to*20);
    const avg=k=>db(Math.sqrt(a.reduce((p,v)=>p+v[k],0)/a.length));
    const max=k=>db(Math.sqrt(Math.max(...a.map(r=>r[k]))));
    const active=a.filter(v=>v[2]>1e-10);
    const sorted=active.map(v=>db(Math.sqrt(v[3]))).sort((a,b)=>a-b);
    rows.push([i+1,from,to,db(Math.max(...a.map(r=>r[0]))),avg(1),avg(2),avg(3),avg(4),avg(5),avg(6),
      max(3),sorted[Math.floor(sorted.length*.95)]??-160,active.length,active.filter(v=>v[3]>1e-5).length]);
  }
  for(let i=0;i<seconds/30;i++){
    for(const range of [[0,30],[.5,2.8],[3.9,5.4],[11,14.2],[18,19.7],[20.1,22.4],[24.7,28.8]])group(i,...range);
  }
  if(seconds>30)group(0,0,seconds);
  // PCM export is deferred until after the render. No post compression.
  window.export189=(start,len)=>{
    const pcm=new Int16Array(len*2*rate);
    for(let i=0;i<len*rate;i++){
      const at=i+start*rate;
      pcm[2*i]=Math.round(Math.max(-1,Math.min(1,l[at]))*32767);
      pcm[2*i+1]=Math.round(Math.max(-1,Math.min(1,r[at]))*32767);
    }
    const bytes=new Uint8Array(pcm.buffer);let txt='';
    for(let i=0;i<bytes.length;i+=24000)txt+=btoa(String.fromCharCode(...bytes.subarray(i,i+24000)));
    return txt;
  };
  G.Direction.clear();G.Sound.setMute(true);G.Music.setMuted(true);
  return {rows,tries,fired,solved,release,positions};
}
async function review({run,list,app,ff,destination,subset,quick,root}){
  const csv=['version,id,cycle,start,end,peak_dBFS,rms_dBFS,fx_rms,fx_hp3800,fx_hp230,music,mono_hp3800,fx_hp3800_max50ms,fx_hp3800_p95active,active50ms,fx_hp3800_above_minus50'];
  const folder=path.join(root,'_qa','measure189');fs.mkdirSync(folder,{recursive:true});
  const save=(name,data)=>fs.writeFileSync(path.join(destination,name),data);
  const raw=['-f','s16le','-ar','24000','-ac','2'];
  const encode=(input,phone=false)=>ff([...raw,'-i','pipe:0','-af',phone?
    'volume=4dB,pan=mono|c0=0.5*c0+0.5*c1,highpass=f=235:p=2,lowpass=f=7600:p=2':'volume=4dB',
    '-b:a',phone?'72k':'128k','-threads','1','-f','mp3','pipe:1'],input);
  const shots={ '03':[['Door03',0,6],['Coal03',10,6],['Verdict03',17,7]],'17':[['Coin17',17,7]],
    '01':[['Paper01',10,6]],'11':[['Desk11',17,7]] };
  await run('window.audioExercise={schedule:'+schedule.toString()+',measure:'+measure.toString()+'};true');
  const only=max?[1]:process.argv.includes('--before')?[0]:process.argv.includes('--after')?[1]:[0,1];
  for(const f of list){
    if(ten&&f.id!=='03')continue;
    const seconds=ten?600:30;
    // Crossfade the end of a 31s excerpt under its first second. All gains,
    // time offsets and scene data are identical between versions.
    const pcm=ff(['-i',path.join(app,'music',f.id+'-nocturne.m4a'),'-t','31',...raw,'pipe:1']);
    const p=new Int16Array(pcm.buffer,pcm.byteOffset,pcm.length/2);
    for(let j=0;j<24000;j++){
      const a=Math.PI*.5*j/24000;
      for(const k of [0,1]){
        const i=2*j+k;p[i]=Math.round(p[i]*Math.sin(a)+p[1440000+i]*Math.cos(a));
      }
    }
    f.track=pcm.subarray(0,30*96000).toString('base64');
    await run('window.fixture188='+JSON.stringify(f)+';true');
    const clips=[];
    for(const version of only){
      const tag=188+version;
      const d=await run('compare188(window.fixture188,'+version+','+seconds+',false,'+max+')');
      assert.equal(d.solved,seconds/30,'answers '+f.id);
      assert(d.rows.every(r=>r[3]<-.1),'clipping '+f.id);
      for(const r of d.rows)csv.push([tag,f.id,...r].join(','));
      console.log(tag,f.id,d.positions.join('/'),d.release,d.fired,d.solved,d.rows[ten?d.rows.length-1:0].join(','));
      if(ten||shots[f.id]&&!subset&&!max){
        const name=path.join(folder,'03-'+tag+'.pcm');
        for(let start=0;start<seconds;start+=15){
          const bytes=Buffer.from(await run('export189('+start+',15)'),'base64');
          assert.equal(bytes.length,15*96000);
          if(ten)fs.writeFileSync(name,bytes,{flag:start?'a':'w'});
          else (clips[version]??=[]).push(bytes);
        }
        if(ten){
          save('Mine-'+tag+'.mp3',ff([...raw,'-i',name,'-b:a','112k','-threads','1','-f','mp3','pipe:1']));
          save('ten-'+tag+'.csv',csv.filter((line,i)=>!i||line.startsWith(tag+',')).join('\r\n')+'\r\n');
        }
      }
      await run('window.export189=null;true');
    }
    if(clips.length&&only.length===2){
      for(const [label,start,len] of shots[f.id]){
        const bits=[];
        for(const parts of clips){
          const clip=Buffer.from(Buffer.concat(parts).subarray(start*96000,(start+len)*96000));
          for(let i=0;i<clip.length;i+=2){
            const fade=Math.min(1,i/4800,(clip.length-i)/10560);
            clip.writeInt16LE(Math.round(clip.readInt16LE(i)*fade),i);
          }
          bits.push(clip,Buffer.alloc(48000));
        }
        for(const mono of [false,true])save(label+(mono?'-phone':'')+'.mp3',encode(Buffer.concat(bits),mono));
      }
    }
  }
  if(!ten)save((quick?'smoke':subset?'eleven':'nineteen')+(max?'-max':'')+'.csv',csv.join('\r\n')+'\r\n');
  console.log('PASS',ten?'ten minutes':list.length+' scenes',only);
}
test(review).catch(e=>{console.error(e);process.exitCode=1});
