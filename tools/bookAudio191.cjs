// node tools/bookAudio191.cjs _qa/field191 ../../outputs/reports/191-02-phone --smoke
// Only the app's own sound code, its CC0 paper recording and library score.
// Never consumes or distributes recordings from a phone.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {test}=require('./session188.cjs');
async function studio(version,scenario){
  const rate=44100,qa=scenario==='stress',ordinary=scenario==='normal';
  const duration=qa?13:ordinary?3.2:5.6;
  const ctx=new OfflineAudioContext(2,Math.round(rate*duration),rate);
  Object.defineProperty(ctx,'state',{get:()=>'running'});
  const doc={hidden:false,events:[],addEventListener(k,f){if(k==='visibilitychange')this.events.push(f)}};
  const G={Save:{data:{sfxVol:qa?100:80,mute:false},persist(){}}};
  const W={G,addEventListener(){},AudioContext:function(){return ctx}};
  let seed=614;
  const math=Object.create(Math);math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  new Function('window','G','document','navigator','fetch','Math',window.scripts188[version][0])(W,G,doc,{},()=>new Promise(()=>{}),math);
  const S=G.Sound;
  await S.tryStart();
  if(scenario!=='cold'){
    const data=new Int16Array(Uint8Array.from(atob(window.samples188.page),c=>c.charCodeAt(0)).buffer);
    const recording=ctx.createBuffer(1,data.length,24000);

    const x=recording.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=data[i]/32768;
    S.foleyBus().buffers.page=recording;
  }
  const events=[],calls=[],sources=[],pending=[],clock=ctx.createBufferSource.bind(ctx);
  ctx.createBufferSource=()=>{
    const src=clock(),play=src.start.bind(src);
    src.start=(t,...a)=>{sources.push([+t.toFixed(4),+src.buffer.duration.toFixed(4)]);return play(t,...a)};
    return src;
  };
  const at=(t,fn)=>events.push([Math.round(t*rate/128)*128/rate,fn]);
  const book=(action,n=8)=>{calls.push([action,+ctx.currentTime.toFixed(4)]);S.bookSound(action,n)};
  const hide=v=>{doc.hidden=v;for(const fn of doc.events)fn()};
  if(ordinary){
    at(.12,()=>S.play('page'));at(1.71,()=>S.play('flip'));at(2.2,()=>S.play('flip'));
  }else if(qa){
    at(.1,()=>book('bookFan'));at(.185,()=>book('bookFan'));
    at(.31,()=>S.setMute(true));at(.36,()=>book('bookLeaves'));at(.49,()=>S.setMute(false));
    at(1.05,()=>book('bookCover'));at(1.23,()=>hide(true));at(1.3,()=>book('bookCover'));at(1.49,()=>hide(false));
    at(2.12,()=>book('bookLeaves',34));at(2.47,()=>S.stopBooks());
    for(const t of [3.12,5.35,7.58]){
      at(t,()=>book('bookCover'));at(t+.02,()=>book('bookCover'));
      at(t+.85,()=>book('bookLeaves'));at(t+.89,()=>book('bookLeaves'));
    }
    at(10,()=>book('bookLeaves',24));
  }else if(version){
    at(.16,()=>book('bookFan'));at(2.96,()=>book('bookCover'));at(3.81,()=>book('bookLeaves'));
  }else{
    at(.16,()=>S.play('page'));at(2.96,()=>S.play('flip'));
    for(const j of [0,3,6])at(3.81+j*(.05+j*.006),()=>S.play('flip'));
  }
  for(const [t,fn] of events.sort(([a],[b])=>a-b)){
    pending.push(ctx.suspend(t).then(async()=>{try{fn()}finally{await ctx.resume()}}));
  }
  const rendered=await ctx.startRendering();await Promise.all(pending);
  const l=rendered.getChannelData(0),r=rendered.getChannelData(1);
  const sample=t=>Math.round(t*rate),db=v=>+(10*Math.log10(Math.max(1e-12,v))).toFixed(2);
  function stats(start,end){
    const left=sample(start),right=sample(end),length=right-left;
    let p=0,s=0,h=0,lo=0,high=0,best=0,hit=0;
    for(let i=left;i<right;i++){
      const v=(l[i]+r[i])*.5;
      p=Math.max(p,Math.abs(l[i]),Math.abs(r[i]));s+=v*v;
      // 4 kHz second order high-pass, for relative comparisons only.
      const hi=.6661*v+lo;lo=-1.3322*v+1.2172*hi+high;high=.6661*v-.4472*hi;h+=hi*hi;
    }
    for(let i=left;i+882<right;i+=220){
      let e=0;for(let j=i;j<i+882;j++)e+=((l[j]+r[j])*.5)**2;
      if(e>best){hit=i;best=e}
    }
    return {peak:db(p*p),rms:db(s/length),high:db(h/length),hit:+(hit/rate).toFixed(3)};
  }
  const result={version,scenario,calls,sources,all:stats(0,duration)};
  if(!qa&&!ordinary){
    result.fan=stats(.16,1.75);result.cover=stats(2.96,3.81);result.leaves=stats(3.81,5);
  }
  if(qa){
    result.returns=[stats(.52,1),stats(1.54,2),stats(2.6,3)];
    result.takes=[3.12,5.35,7.58].map(t=>stats(t,t+2.12));
  }
  if(!qa&&scenario!=='cold'){
    const pcm=new Int16Array(l.length*2);
    for(let i=0;i<l.length;i++){pcm[2*i]=Math.round(l[i]*32767);pcm[2*i+1]=Math.round(r[i]*32767)}
    const bytes=new Uint8Array(pcm.buffer);result.clip='';
    for(let i=0;i<bytes.length;i+=24000)result.clip+=btoa(String.fromCharCode(...bytes.subarray(i,i+24000)));
  }
  return result;
}
async function main({run,ff,destination:out,app}){
  const lib=fs.readFileSync(path.join(app,'js/library3d.js'),'utf8');
  for(const name of ['bookFan','bookCover','bookLeaves']){
    assert.equal(lib.split("bookSound?.('"+name+"'").length-1,1,name);
  }
  assert(!lib.includes("j % 3 === 0) snd('flip')")&&!lib.includes("snd('page')"));
  assert(lib.includes("snd('flip'); }")&&lib.includes('G.Sound?.stopBooks?.()'));
  await run('window.studio='+studio.toString()+'; true');
  const rows=[],pcm=[];
  for(const [i,name] of [[0,'normal'],[1,'normal'],[0,'default'],[1,'default'],[1,'cold'],[1,'stress']]){
    const row=await run('window.studio('+i+',"'+name+'")');
    if(row.clip){pcm.push(Buffer.from(row.clip,'base64'));delete row.clip}
    console.log(i,name,row.all,row.cover||'',row.leaves||'',row.sources.length);
    rows.push(row);
  }
  fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(path.join(out,'book-levels.json'),JSON.stringify(rows,null,2));
  assert(pcm[0].equals(pcm[1]),'manual page/flip changed');
  const [,,a,b]=pcm;
  const silence=t=>Buffer.alloc(Math.round(t*44100)*4),cut=(data,t,end)=>data.subarray(Math.round(t*44100)*4,Math.round(end*44100)*4);
  const pair=(a,b)=>Buffer.concat([a,silence(.6),b]);
  const save=(name,data,mono=false)=>fs.writeFileSync(path.join(out,name+'.mp3'),ff(['-f','s16le','-ar','44100','-ac','2','-i','pipe:0',
    '-af',mono?'pan=mono|c0=0.5*c0+0.5*c1,highpass=f=280:p=2,lowpass=f=6600:p=2':'anull','-threads','1','-b:a',mono?'96k':'160k','-f','mp3','pipe:1'],data));
  save('Library-AB',pair(a,b));save('Library-AB-phone',pair(a,b),true);save('Library-191',b);
  const ret=d=>cut(d,2.76,5.16);
  save('Bookmark-AB',pair(ret(a),ret(b)));save('Bookmark-191',ret(b));
  save('Shelf-191',cut(b,0,1.75));save('Cover-191',cut(b,2.85,3.81));save('Leaves-191',cut(b,3.76,5.12));
  const track=ff(['-ss','10','-i',path.join(app,'music/library.m4a'),'-t','5.75','-ar','44100','-ac','2','-f','s16le','pipe:1']);
  assert(track.length>=b.length,'insufficient soundtrack');
  const mix=fx=>{
    const out=Buffer.alloc(fx.length);
    for(let j=0;j<fx.length;j+=2){
      const z=fx.readInt16LE(j)+Math.round(track.readInt16LE(j)*.42*.89);
      assert(Math.abs(z)<32767);out.writeInt16LE(z,j);
    }
    return out;
  };
  save('Library-score-AB',pair(mix(a),mix(b)));
  const [,,old,edit,cold,test]=rows;
  assert.equal(old.sources.length,5);assert.equal(edit.sources.length,3);
  assert.equal(cold.sources.length,3);assert(cold.all.rms>-90);
  assert.equal(test.sources.length,10,'duplicate or missing sound');
  assert(test.returns.every(row=>row.peak<=-115),'late sound');
  assert(new Set(test.takes.map(t=>t.rms)).size>=2,'identical takes');
  assert(edit.leaves.high<old.leaves.high&&edit.cover.high<old.cover.high);
  assert(Math.abs(edit.cover.hit-3.287)<.063);
  assert(test.all.peak<-1&&edit.all.peak<-1);
  console.log('PASS 3 gestures, no stacking or late playback, stock pages, timing, cold cache, full scale and partial score');
}
main.timeout=60000;
test(main).catch(e=>{console.error(e);process.exitCode=1});
