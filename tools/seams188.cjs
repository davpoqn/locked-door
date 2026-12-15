// Use the actual Music ramp automation, at 24 kHz stereo, for loop and
// return stress tests. Does not write the score files or change save data.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const exec=require('node:child_process').execFileSync,assert=require('node:assert/strict');
const base=path.join(__dirname,'..'),app=path.join(base,'app'),cache=path.join(base,'_qa','cuts');
const ids=Array.from({length:19},(_,i)=>String(i+1).padStart(2,'0'));
const RATE=24000,frames=RATE*14;
const raw=['-f','f32le','-ar',String(RATE),'-ac','2'];
const ff=(args,input)=>exec('ffmpeg',['-v','error','-nostdin','-threads','1','-filter_threads','1',...args],{input,windowsHide:true,maxBuffer:32e6});
const mp3=(pcm,phone=false)=>ff([...raw,'-i','pipe:0',...(phone?['-af','pan=mono|c0=0.5*c0+0.5*c1,highpass=f=235:p=2,lowpass=f=7600:p=2']:[]),'-threads','1','-b:a',phone?'72k':'128k','-f','mp3','pipe:1'],Buffer.from(pcm.buffer,pcm.byteOffset,pcm.byteLength));
function get(id){
  fs.mkdirSync(cache,{recursive:true});
  const src=path.join(app,'music',id+(id==='library'?'':'-nocturne')+'.m4a');
  const stat=fs.statSync(src),prefix=path.join(cache,id+'-'+stat.size+'-'+Math.round(stat.mtimeMs));
  return [true,false].map(head=>{
    const file=prefix+(head?'A':'Z');
    if(!fs.existsSync(file)){
      const b=ff([...(head?[]:['-sseof','-14.2']),'-i',src,...(head?['-t','14']:[]),...raw,'pipe:1']);
      assert(b.length>=frames*8,src);
      fs.writeFileSync(file,head?b.subarray(0,frames*8):b.subarray(b.length-frames*8));
    }
    const b=fs.readFileSync(file);
    return new Float32Array(b.buffer,b.byteOffset,b.byteLength/4);
  });
}
const db=x=>20*Math.log10(Math.max(1e-8,x));
function rms(y,i,j){let e=0;for(let k=i;k<j;k++)e+=y[k]**2;return db(Math.sqrt(e/(j-i)))}
function stats(y){
  const a=Array.from({length:Math.floor(y.length/(RATE*.5))},(_,i)=>rms(y,i*RATE*.5,(i+1)*RATE*.5));
  const peak=y.reduce((m,x)=>Math.max(m,Math.abs(x)),0);
  return [Math.min(...a),Math.max(...a),Math.max(...a.slice(1).map((d,i)=>Math.abs(d-a[i]))),db(peak)].map(x=>+x.toFixed(2));
}
// Replay the shipped Music controller over decoded stereo PCM, updating the
// media clocks at 5 ms and running the normal 200 ms loop timer. The controller
// drives its own linear gain automation. Meter immediately before the bed EQ.
function control(src,id,head,tail,lib,exit){
  let now=0,timer,hidden;
  const voices=[];
  class Audio{
    constructor(){this.paused=true;this.readyState=1;this.src='';this.duration=180;this.at=0;this.since=0;voices.push(this)}
    set currentTime(t){this.at=t;this.since=now}
    get currentTime(){return this.at+(this.paused?0:now-this.since)}
    play(){if(this.paused){this.since=now;this.paused=false}return {then(ok){ok()},catch(){}}}
    pause(){this.at=this.currentTime;this.paused=true}
    addEventListener(){}
  }
  function param(){
    let base=1,q=[];
    function sample(){
      let val=base,t=0;
      for(const [at,to,lin] of q){
        if(now<at)return lin&&at>t?val+(to-val)*(now-t)/(at-t):val;
        val=to;t=at;
      }
      return val;
    }
    return {
      get value(){return sample()},set value(a){base=a},
      cancelScheduledValues(t){q=q.filter(e=>e[0]<t)},
      cancelAndHoldAtTime(t){const a=sample();this.cancelScheduledValues(t);this.setValueAtTime(a,t)},
      setValueAtTime(a,t){q.push([t,a,false])},linearRampToValueAtTime(a,t){q.push([t,a,true])},
      setTargetAtTime(a,t){q.push([t,a,false])}
    };
  }
  const ctx={state:'running',get currentTime(){return now},destination:{},
    createGain:()=>({gain:param(),connect(g){this.next=g}}),
    createMediaElementSource:el=>({connect(g){el.g=g}})};
  const G={Save:{data:{musicVol:70}},Sound:{context:()=>ctx}};
  const doc={hidden:false,addEventListener(k,fn){hidden=fn}};
  vm.runInNewContext(src,{G,window:{G,addEventListener(){}},document:doc,performance:{now:()=>now*1000},Audio,
    setInterval(fn,ms){assert.equal(ms,200);timer=fn;return 1},clearInterval(){timer=null}});
  const m=G.Music;m.scene(id+'-book');m.unlock();now=3;m.seekEnd(10);
  const y=new Float32Array(RATE*12*2),batch=RATE/200;
  const level=v=>v.g.gain.value*v.g.next.gain.value;
  let residual=0,peakBusy=0;
  for(let i=0;i<2400;i++){
    now=3+i/200;
    if(i%40===0)timer?.();
    if(exit&&i===800)m.scene('library');
    if(i===600)assert.equal(voices.filter(v=>!v.paused).length,2,'missing handover');
    peakBusy=Math.max(peakBusy,voices.filter(v=>!v.paused).length);
    for(const v of voices){
      if(v.paused)continue;
      const shelf=v.src.includes('library');
      const data=shelf?lib:v.currentTime>150?tail:head;
      const offset=Math.round((data===tail?v.currentTime-166:v.currentTime)*RATE);
      const from=level(v);
      if(exit&&!shelf&&i>=1400)residual=Math.max(residual,from);
      now+=.005;const dx=(level(v)-from)/batch;now-=.005;
      for(let k=0;k<batch;k++){
        const j=(offset+k)*2,n=(i*batch+k)*2,g=from+dx*k;
        y[n]+=(data[j]||0)*g;y[n+1]+=(data[j+1]||0)*g;
      }
    }
  }
  assert(peakBusy<=3);
  assert.equal(voices.filter(v=>!v.paused).length,1);
  if(!exit){
    const before=voices.find(v=>!v.paused).currentTime;
    doc.hidden=true;hidden();assert(voices.every(v=>v.paused));
    now+=10;doc.hidden=false;hidden();
    assert(Math.abs(voices.find(v=>!v.paused).currentTime-before)<.02,'position after background');
    m.setMuted(true);assert(voices.every(v=>v.paused));
    now+=2;m.setMuted(false);assert.equal(voices.filter(v=>!v.paused).length,1);
  }
  return {y,residual,peakBusy};
}
function scan(){
  const [,,prior,destination]=process.argv;
  if(!prior||!destination)throw Error('Supply 187 app/js snapshot and report directory.');
  const scripts=[prior,path.join(app,'js')].map(dir=>fs.readFileSync(path.join(dir,'music.js'),'utf8'));
  fs.mkdirSync(destination,{recursive:true});
  const [lib]=get('library'),csv=['version,id,scenario,minimum250ms_dBFS,maximum250ms_dBFS,step250ms_dB,peak_dBFS,attack250ms_dBFS,old_book_gain_3s,concurrent'];
  for(const id of ids){
    const [head,tail]=get(id);
    for(const exit of [false,true]){
      const scenario=exit?'shelf':'loop';
      const pair=scripts.map((src,index)=>{
        const {y,residual,peakBusy}=control(src,id,head,tail,lib,exit);
        const values=stats(y);
        const attack=rms(y,2*2*RATE,2*2.25*RATE).toFixed(2);
        assert(values[3]<-.05);
        if(index===1&&exit)assert(residual<1e-4,'stale '+id);
        csv.push([187+index,id,scenario,...values,attack,exit?residual.toFixed(4):'',peakBusy].join(','));
        return y;
      });
      const key=scenario+'-'+id;
      if(!['loop-08','loop-11','loop-15','shelf-02'].includes(key))continue;
      const both=new Float32Array(2*pair[0].length+2*RATE);
      for(const [i,clip] of pair.entries()){
        const n=i*(clip.length+RATE);
        for(let j=0;j<clip.length;j++)both[n+j]=clip[j]*Math.min(1,j/(RATE*.14),(clip.length-j)/(RATE*.34));
      }
      for(const phone of [false,true]){
        fs.writeFileSync(path.join(destination,key+(phone?'-phone':'')+'.mp3'),mp3(both,phone));
      }
      console.log(csv.slice(-2).join('\n'));
    }
  }
  fs.writeFileSync(path.join(destination,'seams.csv'),csv.join('\r\n')+'\r\n');
  console.log('PASS 19 loop + 19 interrupted overlaps, 187 and 188, bookmark, mute and return');
}
if(require.main===module)scan();
