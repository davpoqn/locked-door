// node tools/contacts190.cjs _qa/prev ../../outputs/reports/190-02 [--first11 | --smoke]
// _qa/prev contains foley.js, music.js and sound.js from 189.
// A/B from the same inputs. One Edge OfflineAudioContext at a time.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {test}=require('./session188.cjs');
const takes=['03-6','03-3','08-9','11-6','14-6','15-11','17-1'];
function schedule({G,c,d,f,at,visit,trigger,mute,hide,open}){
  const target=f.stage.props.find(p=>p.lock?.id===f.lock);
  const aim={lastSample:'orsat',shokai:'desk',train:'gate',amount:'soroban',shadow:'curtain'};
  const obj=f.stage.props.find(p=>p._id===(f.id==='08'?'shiki':aim[f.lock]||f.first.replace('!','')));
  const parts=obj.model.split(':'),key=parts.pop();
  const def={themeId:parts[0]||f.tid,key};
  const tap=()=>{trigger('repeat');G.Sound.play('tap');trigger('')};
  const answer=()=>{trigger('answer');G.Direction.solve(c,target,f.physical);trigger('')};
  at(.82,()=>visit(f.first));at(1.34,()=>visit(f.next));
  at(2.15,()=>{
    open(true);G.Inspect={open:true,debug:{obj:{children:[{userData:{propDef:def}}]}}};
    f.mat=G.Foley.contactMaterial(obj);
  });
  for(const t of [2.24,2.43,2.62,2.81,3,3.19])at(t,tap);
  at(3.42,()=>{open(false);G.Inspect=null;G.Sound.play('page')});
  at(4,()=>{
    answer();
    const a=G.Resonance.state.last;
    f.meta={delay:a?.sound?a.delay:0,animation:a?.kind,model:f.stage.props.find(x=>x._id===a?.target)?.model,sound:a?.sound};
  });
  at(4.33,()=>G.Sound.play('page'));
  at(4.46,answer); // duplicated completion callback
  const pending=()=>G.Foley.solve(c,target,false,{sound:'glass',source:target,delay:.30,level:.8});
  at(7.35,pending);at(7.42,()=>mute(true));at(7.55,()=>mute(false));
  at(8.12,()=>{G.Direction.clear();c.st.flags[f.lock+'_open']=true;G.Direction.start(c,d);answer()});
  at(8.88,pending);at(8.95,()=>hide(true));at(9.08,()=>hide(false));
  at(10.08,()=>visit(f.first));at(10.38,()=>visit(f.next));
}
function measure({G,l,r,b,s,f,rate,recorded,solved,release}){
  const t=i=>Math.round(i*rate);
  const db=x=>+(20*Math.log10(Math.max(1e-6,x))).toFixed(2);
  function filter(m,fc,hp=false){
    const q=1/Math.tan(Math.PI*fc/rate),c=1/(1+Math.SQRT2*q+q*q);
    const a=(hp?q*q:1)*c,b=2*(1-q*q)*c,d=(1-Math.SQRT2*q+q*q)*c;
    let z1=0,z2=0;
    return m.map(x=>{const y=a*x+z1;z1=(hp?-2:2)*a*x-b*y+z2;z2=a*x-d*y;return y});
  }
  const mono=x=>filter(filter(x,280,true),6600);
  const fx=mono(s),music=mono(b),top=filter(fx,3800,true);
  function rms(y,a,e){
    let v=0;for(let i=t(a);i<t(e);i++)v+=y[i]**2;
    return db(Math.sqrt(v/(t(e)-t(a))));
  }
  let p=0,stroke=0,level=-121;
  for(let i=0;i<l.length;i++)p=Math.max(p,Math.abs(l[i]),Math.abs(r[i]));
  for(let ms=0;ms<770;ms+=5){
    const x=rms(fx,4+ms/1000,4+(ms+20)/1000);
    if(x>level){stroke=ms;level=x}
  }
  const a=recorded.filter(x=>x[0]==='answer'),count=recorded.filter(x=>x[0]==='repeat').length;
  const result={kind:release,material:f.mat,...f.meta,count,solved,begin:a.length?Math.round((a[0][1]-4)*1000):null,
    stroke,level,peak:db(p),burst:rms(fx,2.24,3.38),high:rms(top,2.24,3.38),answer:rms(fx,4,4.85),
    late:rms(fx,4.39,4.72),bed:rms(music,4.39,4.72),mute:rms(s,7.62,8),reentry:rms(s,8.17,8.79),
    impact:rms(fx,4.23,4.43),after:rms(fx,4.45,4.64),
    hide:rms(s,9.16,9.85),resume:rms(s,10.08,10.96)};
  if(f.clip){
    const pcm=new Int16Array(t(7)*2);
    for(let i=0;i<t(7);i++){
      pcm[2*i]=Math.round(Math.max(-1,Math.min(1,l[i]))*32767);
      pcm[2*i+1]=Math.round(Math.max(-1,Math.min(1,r[i]))*32767);
    }
    const bytes=new Uint8Array(pcm.buffer);
    result.clip='';
    for(let i=0;i<bytes.length;i+=24000)result.clip+=btoa(String.fromCharCode(...bytes.subarray(i,i+24000)));
  }
  return result;
}
async function review({run,list,app,ff,destination,subset,quick}){
  await run('window.audioExercise={schedule:'+schedule.toString()+',measure:'+measure.toString()+'};true');
  const out=path.resolve(destination);fs.mkdirSync(out,{recursive:true});
  const results=[];
  for(const f of list){
    const id=f.id+'-'+f.n;f.clip=!subset&&takes.includes(id);
    f.track=ff(['-i',path.join(app,'music',f.id+'-nocturne.m4a'),'-t','11','-f','s16le','-ar','24000','-ac','2','pipe:1']).toString('base64');
    await run('window.fixture188='+JSON.stringify(f)+';true');
    const [a,b]=[await run('compare188(window.fixture188,0,11,false,false)'),await run('compare188(window.fixture188,1,11,false,false)')];
    if(f.clip){
      const pcm=Buffer.concat([Buffer.from(a.clip,'base64'),Buffer.alloc(48000),Buffer.from(b.clip,'base64')]);
      for(const phone of [false,true]){
        const af=phone?'pan=mono|c0=0.5*c0+0.5*c1,highpass=f=280:p=2,lowpass=f=6600:p=2':'anull';
        const encoded=ff(['-f','s16le','-ar','24000','-ac','2','-i','pipe:0','-af',af,'-b:a',phone?'72k':'128k','-threads','1','-f','mp3','pipe:1'],pcm);
        fs.writeFileSync(path.join(out,'AB-'+id+(phone?'-phone':'')+'.mp3'),encoded);
      }
    }
    delete a.clip;delete b.clip;results.push({id,title:f.title,lock:f.lock,device:f.device,a,b});
    console.log(id,f.device,b.animation,b.model,a.kind,b.kind,b.material,b.count,b.solved,b.begin,b.stroke,b.peak,b.high,b.late,b.mute,b.hide,b.reentry,b.resume);
  }
  fs.writeFileSync(path.join(out,'contacts'+(quick?'smoke':subset?'11':'19')+'.json'),JSON.stringify(results,null,2)+'\n');
  const strikes={'03-6':['lever',245],'03-3':['tube',380],'11-6':['receipts',363],
    '08-9':['sleeve',314],'14-6':['drape',325],'15-11':['punch',231],'17-1':['beads',380]};
  for(const {id,a,b} of results)for(const m of [a,b]){
    assert.equal(m.solved,1,id+' duplicate or missing');
    assert.equal(m.begin,Math.round(m.delay*1000),id+' onset');
    assert(m.resume>-92,id+' silent after resume');
    if(m===b&&strikes[id]){
      const [kind,at]=strikes[id];
      assert.equal(b.kind,kind,id+' solved material');
      assert(Math.abs(b.stroke-at)<45,id+' response outside its animation');
      assert.equal(b.count,6,id+' swallowed tap');
    }
    assert(m.peak<0&&m.mute<=-100&&m.hide<=-100&&m.reentry<=-100,id+' peak or tail');
  }
  console.log('PASS',list.length,'pairs');
}
review.extras={'03':[[3,'orsat','flake','lastSample']],'11':[[6,'desk','hara','shokai']],'15':[[11,'gate','gate','train']],'17':[[1,'soroban','soroban','amount']]};
review.timeout=45000;
test(review).catch(e=>{console.error(e);process.exitCode=1});
