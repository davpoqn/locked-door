// node tools/check_first192.mjs --stride [--walk-film]
// Capture actual controller events in an offline WebAudio graph. No music,
// microphone or system output. Use one isolated profile from check_first192.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const rate=24000;
function init(){
  window.audioData={};
  window.decode=async(name,b64)=>{
    const raw=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
    audioData[name]=await new OfflineAudioContext(1,1,24000).decodeAudioData(raw.buffer);
  };
  G.Save.data.how2={field192:true};
  window.beginWalk=(surface)=>{
    let best;
    const floor=(x,z)=>G.Foley.ground(c,d,x,z);
    // Pick a clear route through the real colliders, preferring a view beyond
    // the last foothold. The input path itself still goes through Space.update.
    for(let i=0;i<8;i++){
      const yaw=i*Math.PI/4,dx=-Math.sin(yaw),dz=-Math.cos(yaw);
      for(let x=.31;x<d.W;x+=.32)for(let z=.31;z<d.D;z+=.32){
        if(floor(x,z)!==surface||d.blocked(x,z))continue;
        let len=0,hits=0;
        for(;len<5.5;len+=.08){
          const u=x+dx*len,v=z+dz*len;
          if(d.blocked(u,v))break;
          if(len<=2.25&&floor(u,v)===surface)hits++;
        }
        let sides=0;
        for(const t of [0,.8,1.6,2.2,2.9]){
          for(const side of [-.75,.75])if(!d.blocked(x+t*dx+side*dz,z+t*dz-side*dx))sides++;
        }
        const score=hits*4+len+sides*.48-((x-d.W/2)**2+(z-d.D/2)**2)*.007;
        if(len>=2.27&&(!best||best.score<score))best={x,z,yaw,hits,score};
      }
    }
    if(!best)return false;
    d.reset(best.x,best.z);d.FP.yaw=d.FP.yawT=best.yaw;d.FP.pitch=d.FP.pitchT=-.34;
    d.FP.walkT=d.FP.walkAmp=0;
    const audio=new OfflineAudioContext(2,48000,24000);
    const out=audio.createGain();out.gain.value=.55;out.connect(audio.destination);
    let at=0,mute=false;
    const log=[],other=[];
    const ctx=new Proxy(audio,{get(obj,k){
      if(k==='currentTime')return at;
      if(k==='createBufferSource')return ()=>{
        const node=audio.createBufferSource(),start=node.start.bind(node);
        node.start=t=>{
          // Occasional ambient birds share this bus in real-time captures.
          // Keep those out of the isolated shoe stem, including their tails.
          if(node.buffer.duration!==.48){other.push({t,duration:node.buffer.duration});return;}
          const [u,v,a]=s.stand,side=d.pace.count%2?-1:1;
          log.push({t,step:d.pace.count,material:floor(u+side*.084*Math.cos(a),v-side*.084*Math.sin(a))});
          start(t)};
        return node;
      };
      const field=obj[k];return typeof field==='function'?field.bind(obj):field;
    }});
    window.stopWalk=()=>{
      delete window.walkFrame;
      Object.assign(G.Sound,saved);G.Input.fp=original;
    };
    const saved={context:G.Sound.context,foleyBus:G.Sound.foleyBus},original=G.Input.fp;
    G.Sound.context=()=>ctx;G.Sound.foleyBus=()=>mute?null:{ctx,out,buffers:audioData};
    window.walkFrame=(i,film)=>{
      at=i/24;
      G.Input.fp=()=>({x:0,y:i>=3&&i<39?-1:0,turn:0});
      if(film)d.renderer.render=paint;
      s.update(1/24,false);s.draw(performance.now());d.renderer.render=light;
    };
    window.closeWalk=async()=>{
      const result=await audio.startRendering();
      const l=result.getChannelData(0),r=result.getChannelData(1);
      const pcm=new Int16Array(l.length*2);let peak=0,rms=0;
      for(let j=0;j<l.length;j++){
        pcm[2*j]=Math.round(l[j]*32767);pcm[2*j+1]=Math.round(r[j]*32767);
        peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]));rms+=l[j]*l[j]+r[j]*r[j];
      }
      let bytes='';const data=new Uint8Array(pcm.buffer);
      for(let j=0;j<data.length;j+=4096)bytes+=String.fromCharCode(...data.subarray(j,j+4096));
      const end=xy(),dist=Math.hypot(end[0]-best.x,end[1]-best.z);
      const before=d.pace.count;
      // Turn without moving, then test a wall with the same forward input.
      G.Input.fp=()=>({x:0,y:0,turn:1});tick(22);
      if(d.pace.count!==before)throw Error('turn generated a step');
      mute=true;
      d.FP.yaw=d.FP.yawT=0;G.Input.fp=()=>({x:0,y:-1,turn:0});
      for(let j=0;j<d.D*24+10;j++)s.update(1/24,false);
      const stopped=d.pace.count;tick(20);
      if(d.pace.count!==stopped)throw Error('blocked movement generated a step');
      mute=false;G.Input.fp=()=>({x:0,y:0,turn:0});tick(2);
      stopWalk();
      return {log,other,peak,rms:Math.sqrt(rms/(2*l.length)),dist,best,pcm:btoa(bytes)};
    };
    return best;
  };
}
function wav(pcm){
  const hdr=Buffer.alloc(44);hdr.write('RIFF');hdr.writeUInt32LE(pcm.length+36,4);
  hdr.write('WAVEfmt ',8);hdr.writeUInt32LE(16,16);hdr.writeUInt16LE(1,20);hdr.writeUInt16LE(2,22);
  hdr.writeUInt32LE(rate,24);hdr.writeUInt32LE(rate*4,28);hdr.writeUInt16LE(4,32);hdr.writeUInt16LE(16,34);
  hdr.write('data',36);hdr.writeUInt32LE(pcm.length,40);return Buffer.concat([hdr,pcm]);
}
export async function checkStride({run,enter,send,out,sleep}){
  await run('('+init.toString()+')()');
  for(const k of ['step','page']){
    const b64=fs.readFileSync('app/sfx/'+k+'.mp3').toString('base64');
    await run('decode("'+k+'","'+b64+'")');
  }
  const shots=process.argv.includes('--walk-film'),dir=path.join(out,'footage');
  if(shots)fs.mkdirSync(dir,{recursive:true});
  const clips=[],report=[];let j=0;
  const cases=[['1.1','earth'],['1.1','gravel'],['1.2','tile'],['1.9','boards'],['3.2','gravel'],
    ['9.3','snow'],['11.2','tatami'],['19.2','stone']];
  for(const [key,surface] of cases){
    await enter(key);
    const best=await run('beginWalk("'+surface+'")');
    if(!best){console.log('NO WALKABLE PATH',key,surface);continue}
    for(let i=0;i<48;i++){
      if(!shots){await run('for(let i=0;i<48;i++)walkFrame(i,false);true');break}
      await run('walkFrame('+i+',true);true');
      await sleep(44);
      const png=await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(path.join(dir,String(j++).padStart(4,'0')+'.png'),Buffer.from(png.data,'base64'));
    }
    const {pcm,...data}=await run('closeWalk()');
    console.log('WALK',key,surface,data.log.map(x=>[x.t.toFixed(3),x.material]),data.peak.toFixed(3),data.dist);
    assert.equal(data.log.length,4);assert.ok(Math.abs(data.dist-2.25)<.0001);
    assert.ok(data.peak>.02&&data.peak<.45);assert.ok(data.log.some(x=>x.material===surface));
    clips.push(Buffer.from(pcm,'base64'));report.push({key,surface,...data});
    fs.writeFileSync(path.join(out,'walk.json'),JSON.stringify(report,null,2));
    fs.writeFileSync(path.join(out,'steps.wav'),wav(Buffer.concat(clips)));
  }
  assert.equal(report.length,cases.length);
}
