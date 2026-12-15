// Original incidental music for the nineteen investigations. Render from the
// repository root with node tools/nocturnes.cjs [01 02 ...]. No sampled music.
// Each entry: title, MIDI tonic, BPM, beats/bar, ensemble, ground, two themes.
// Phrase notation: semitones above tonic, duration in beats, _ for a rest.
// Phrases float independently of the bass, as in an unmeasured nocturne.
const pieces = [
 ['창 밑의 흙',53,58,4,'felt haze reed','i bVI iv Vs i bIII ii0 V',
 '7:1.5 8:.5 7:2 2:1 3:3 _ 0:2 7:1 14:2 12:2',
 '15 14 12:3 _ 10:.5 8:.5 7:2 5:1.5 3:.5 2:2 7 0:3'],
 ['검은 리본',47,61,3,'bow felt felt','i iv bVII bIII bVI ii0 Vs V',
 '12:2 14 15:3 10:1.5 7:.5 5 3:3 _ 7 8 7:2 2 3:3',
 '15 19 17 14:3 _ 8:1.5 7:.5 5:2 7 3:2 2 0:3'],
 ['제7 갱도',48,49,4,'mallet haze bell','i0 bII i0 iv bVI bII Vs i0',
 '0:2 _ 7:.5 8:.5 1:3 _ 0:4 _3 12',
 '13:2 7:3 _2 5:.5 6:.5 7:2 1:2 _ 0:3'],
 ['겹쳐 쓴 편지',49,66,3,'pluck reed felt','i iv bII i bVI bVII iv V',
 '3 7 8 7:1.5 3:.5 2 0:2 _ 12 13 12 8:2 7',
 '7:.5 8:.5 12 15 13:2 12 8:3 _ 7 5 3:2 1 0:3'],
 ['아침 식기의 그림자',48,72,3,'felt bow pluck','i bIII bVI iv ii0 V i Vs',
 '7:.75 12:.25 15:2 14 10 7 8:2 12 7:3 _ 5 3 2:2 0',
 '10 14 17 15:1.5 14:.5 10 12:2 _ 8 7 5 3:2 5 7:3'],
 ['열한 번째 문',49,60,4,'reed felt bell','i V i bVII bVI iv Vs V',
 '3:2 2 3 7:1.5 5:.5 3:2 _ 2 0:2 7:2 _2',
 '12 11 12 14 15:3 7 8:1.5 7:.5 5:3 3 2 0:3'],
 ['썰물이 데려간 것',48,53,4,'bell haze bow','i0 bVI bIII bVII iv bVI Vs i0',
 '14:2 15 19:3 _2 12:2 10 7:4 _',
 '7 10 12:3 15:2 14 12:2 _2 5:2 3 0:3'],
 ['서까래의 숨',50,55,5,'pluck haze mallet','i0 bII iv i0 bVI iv bII V',
 '7:.5 8:.5 _2 7 1 0:3 _2 12:2 13:.5 12:.5 7:2 _4',
 '1 5:2 7 _ 8:3 7:2 _2 5 1 0:4'],
 ['눈 위의 방문객',46,62,3,'felt bow bell','i bVI iv V i iv bII V',
 '15:1.5 14:.5 12 7:2 _ 8 7 3 5:2 3 2:3 _3',
 '12 15 19 20:2 19 15:2 14 12:3 _ 10 8 7:3'],
 ['등질',43,48,4,'reed haze bell','i0 iv bVI i0 bVII bIII iv Vs',
 '12:3 19 17:2 _2 14:2 15 12:4 _',
 '7:2 _ 7 14:3 10 12:2 7 5 3:2 0:3'],
 ['대답 전의 숨',52,65,4,'mallet felt pluck','i iv i V bVI bIII ii0 V',
 '7:.5 8:.5 _ 7:.5 8:.5 _ 5:2 3:.5 2:.5 0:2 _3 12 11 7:2',
 '3:.5 2:.5 3 7:2 _ 12 11 7 8:2 5 3 2:3'],
 ['빛의 굴절',48,73,3,'bell felt pluck','i bIII iv bVII bVI ii0 Vs V',
 '7:.5 12:.5 14 15 19:2 _ 17 15 10 12:2 _ 7 8 5 7:2 _',
 '12 15:.5 14:.5 12 10:2 7 8:2 12 7:3 _ 3 5 2:2 0'],
 ['초상화 아래',48,52,4,'bow organ felt','i V bVI bIII iv i0 ii0 V',
 '0:2 3 7 8:2 7 5 3:3 2 7:4',
 '12:3 11 15:2 14 12 8:2 5 3 2:2 0:2'],
 ['가면을 벗는 시각',51,76,3,'felt reed pluck','i iv bVII bIII bVI iv ii0 V',
 '7:.5 8:.5 7 3 0:2 7 12:1.5 14:.5 15 14:2 _ 8 12 7 5:2 3',
 '15 14 12 10:1.5 7:.5 5 8:2 7 3:3 _ 5 7 0:3'],
 ['철길의 조화',48,57,4,'bow felt mallet','i bVI iv i bIII bVII bVI V',
 '7:1.5 7:.5 8 7 3:2 0:2 _ 5:1.5 3:.5 2:2 3 0:3',
 '12:2 10 7 8:3 7 5:1.5 3:.5 5 7 2:3 _'],
 ['오후의 영수증',50,68,4,'felt pluck reed','i bIII iv V i bVII bVI V',
 '3:.66 7:.34 _ 10:.66 12:.34 7:2 5 3 2:2 _ 3:.66 5:.34 7:3',
 '12:.66 10:.34 7 5:2 _ 7:.66 8:.34 12 15 14:1.66 12:.34 10 7 0:3'],
 ['잔돈 두 닢',44,74,4,'pluck felt mallet','i bVII iv V bVI bIII ii0 V',
 '12:.5 15:.5 _ 14:.5 12:.5 7 8:.5 12:.5 _ 7:2 5 3 2:2 _2',
 '7:.5 8:.5 7:.5 3:.5 _ 5:.5 7:.5 12:2 10 7 8:2 5 3 2:2 0:2'],
 ['한 자리가 비었다',50,55,3,'reed bow felt','i bIII bVII iv bVI i Vs V',
 '12:3 _ 10 7 5:2 3 7:3 _3 8 7 3 0:3',
 '3 7 12 15:2 14 10:3 8:2 7 5:3 _2 2 0:3'],
 ['거울 너머의 병동',46,50,5,'bell haze reed','i0 bII i0 bVI iv bII Vs i0',
 '12:2 13 7:2 _ 8 7:3 _2 1 0:2 _5',
 '0:3 1 7 8:1.5 7:.5 13:3 12:2 _3 5 1 0:4']
];
const fs=require('node:fs'), path=require('node:path'), {spawnSync}=require('node:child_process');
const SR=32000, PI=Math.PI, TAU=2*PI;
const harmony={i:[0,7,15,19,26],i0:[0,7,12,19,26],bII:[1,8,13,17,20],iv:[-7,5,12,20,24],
 bIII:[3,10,14,19,22],bVI:[-4,8,15,19,24],bVII:[-2,10,17,22,26],V:[-5,7,14,23,26],Vs:[-5,7,14,17,24],ii0:[2,8,12,17,20]};
const colour={
  felt:[.96,.46,.24,.089,.069,.025,.032,.013,.008,.015,.007], pluck:[1,.32,.21,.27,.052,.17,.034,.02,.065,.044,.025],
  bell:[1,.34,.14,.067,.026,.021], mallet:[1,.38,.13,.062,.03],
  bow:[.87,.65,.41,.18,.3,.12,.095,.058,.029,.044,.052,.038,.035,.016],
  haze:[1,.41,.29,.118,.056,.027], reed:[1,.13,.31,.083,.074,.031,.051,.02], organ:[1,.68,.13,.11,.18,.03,.022]
};
const length={felt:5.8,bell:6.3,pluck:3.8,mallet:2.6,bow:7,haze:8,reed:6.2,organ:7.8};
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
const table=Float32Array.from({length:65536},(_,i)=>Math.sin(TAU*i/65536));
const sin=x=>table[(x*65536)&65535];
function instrument(kind,midi){
  const r=rng(midi*5119+kind.charCodeAt(0)), f=440*2**((midi-69)/12), parts=colour[kind];
  const held=['organ','bow','reed','haze'].includes(kind);
  const count=kind==='bow'||kind==='haze'?3:kind==='felt'?2:1;
  const a=new Float32Array(Math.ceil(SR*length[kind]));
  const ratio=kind==='bell'?[1,2.002,3.019,5.409,6.88,8.902]:kind==='mallet'?[1,3.98,9.65,13.02,14.9]:null;
  const slope={felt:.83,pluck:1.58,bell:.79,mallet:2.32}[kind];
  for(let n=0;n<parts.length;n++)for(let j=0;j<count;j++){
    const h=n+1, b=kind==='felt'?.00018:kind==='pluck'?.00031:0;
    const pitch=f*(ratio?.[n]||h*Math.sqrt(1+b*h*h))*(1+(j-(count-1)/2)*(held?.0034:.00145));
    if(pitch>12500)continue;
    const w=pitch/SR, vib=(kind==='bow'?.0031:kind==='reed'?.00164:kind==='haze'?.00106:0)*pitch/(TAU*4.7);
    const fade=held?1:Math.exp(-slope*(.87+Math.pow(n,1.28)*.28)*Math.pow(f/290,.29)/SR);
    const speed=4.5+.47*j+r()*.07, drift=r(), slow=.29+.14*j;
    let phase=r()*.34, amp=parts[n]/count;
    for(let i=0;i<a.length&&amp>.00008;i++){
      const t=i/SR;
      a[i]+=amp*sin(phase+(vib?vib*(sin(speed*t+drift)*Math.min(1,t*2)+1.45*sin(t*slow+drift)):0));
      phase+=w;amp*=fade;
    }
  }
  let lp=0,hp=0,prev=0;
  const rise={bow:.52,reed:.29,haze:1.08,organ:.66,felt:.008,mallet:.006,bell:.019,pluck:.003}[kind];
  const scale={felt:.83,bell:.45,pluck:.66,mallet:.65,reed:.43,bow:.44,haze:.50,organ:.33}[kind];
  for(let i=0;i<a.length;i++){
    const t=i/SR,x=r()*2-1;
    lp+=.31*(x-lp);hp+=.047*(x-hp);
    const contact=held?(kind==='reed'?.082:.048):(.33*Math.exp(-t*(kind==='felt'?49:115)));
    const air=Math.min(1,t/rise), swell=held?.8+.12*sin(.47*t)+.08*sin(.19*t+.35):1;
    const value=scale*air*(2-air)*swell*(a[i]+(lp-hp)*contact);
    const cut=Math.min(.93,(kind==='felt'?.23:kind==='bow'?.18:.47)+f/5200);
    a[i]=prev+=cut*(value-prev);
  }
  return a;
}
// A piano frame and the first diffuse reflections feed eight coupled delay
// lines. Delay times are pairwise different and the returns lose treble.
function space(l,r,size,mix){
 const lines=[1423,1559,1669,1811,1999,2137,2287,2447].map(n=>new Float32Array((n*size)|1));
 const hs=new Float64Array(8),p=new Uint32Array(8);
 let e=0,q=0;
 for(let i=0;i<l.length;i++){
   let sum=0;
   for(let j=0;j<8;j++){hs[j]+=.54*(lines[j][p[j]]-hs[j]);sum+=hs[j]}
   const a=l[i],b=r[i];
   e+=.17*(a-e);q+=.17*(b-q);
   for(let j=0;j<8;j++){
     const send=(j&1?e:q)*(j&2?-.4:.4);
     lines[j][p[j]]=send+.804*(sum*.25-hs[j]);
     if(++p[j]>=lines[j].length)p[j]=0;
   }
   l[i]+=mix*(hs[0]+hs[3]+hs[4]-hs[6]);r[i]+=mix*(hs[2]+hs[5]-hs[1]+hs[7]);
 }
}
function perform(index){
 const [title,tonic,bpm,beats,ensemble,seq,A,B]=pieces[index-1];
 const [solo,veil,reply]=ensemble.split(' '),chords=seq.split(' '),r=rng(index*85067);
 const beat=60/bpm,bar=beats*beat,bars=48, length=Math.ceil((bar*bars+6)*SR);
 const left=new Float32Array(length),right=new Float32Array(length),notes=new Map();
 const spacious=[3,7,8,10,13,19].includes(index);
 function play(at,kind,step,level,life,pan=0){
   const n=step+tonic,key=kind+n;
   if(!notes.has(key))notes.set(key,instrument(kind,n));
   const buf=notes.get(key),len=Math.min(buf.length,Math.ceil(life*SR)),pos=Math.round((at+.16+r()*.035)*SR);
   const rel=Math.max(1,Math.min(len*.57,(kind==='felt'?.82:1.03)*SR));
   const gain=level*(.91+r()*.17),gl=gain*Math.sqrt(1-pan),gr=gain*Math.sqrt(1+pan);
   for(let j=0;j<len&&pos+j<length;j++){
     const tail=Math.min(1,(len-j)/rel),s=buf[j]*tail*tail*(3-2*tail);
     left[pos+j]+=gl*s;right[pos+j]+=gr*s;
   }
 }
 function line(offset,phrase,kind,vol,pan,transpose=0){
   let t=offset;
   for(const token of phrase.split(' ')){
     const [pitch,dur]=token.split(':'),d=Number(dur||pitch.slice(1)*(pitch[0]==='_')||1);
     if(pitch[0]!=='_')play(t,kind,+pitch+transpose,vol,(d+.17)*beat+(kind==='bow'?.36:1.18),pan);
     t+=beat*d;
   }
 }
 const pulse=[[1.6,3.3],[1,2.35],[2.5],[1.65,2.3],[1,2],[1.5,2.5],[2.33],[.5,3.5],[1.5],[2],[.5,1,3.5],[.5,1.5,2],[2],[1,2],[.75,2.5],[.67,2.67],[.5,2,2.5],[1.5],[2.5]][index-1];
 for(let i=0;i<bars;i++){
   const t=i*bar,b=i%8,section=i>>3,ch=harmony[chords[b]];
   const level=[.82,.88,.59,1,.62,.79][section];
   // The rest between phrases belongs to the room. Don't smear a pedal
   // across the two breaks or the loop boundary.
   if(i===15||i===31||i===39||i===47)continue;
   if((section===2||section===4)&&b%2)continue;
   const bass=[3,8,11,15,17].includes(index)?'mallet':'felt';
   const tonicStep=i===46?0:ch[0];
   play(t,bass,tonicStep-12,.33*level,bar*1.4,-.14);
   if(b%2===0||section===3)play(t+.13,veil,tonicStep,.34*level,bar*1.72,.19);
   if(i===46){play(t+.32,solo,12,.31,5.6,.04);continue}
   if(section!==4&&!(section===2&&b>1)){
     let j=0;
     for(const off of pulse){
       if((spacious&&r()<.37)||b===7&&j>0)continue;
       play(t+off*beat,section===1?reply:'felt',ch[1+((j+++b)%3)],.132*level,beat*2.7,-.33);
     }
   }
   if(section===3||section===1&&b%2===0)play(t+beat*.44,veil,ch[2],.16*level,bar*1.17,.32);
 }
 line(beat*.5,A,solo,.37,.07);
 line(bar*4+.25,B,reply,.29,-.19);
 line(bar*8+beat,A,solo,.31,.17);
 line(bar*12,B,solo,.32,.1);
 line(bar*16+beat*2,A.split(' ').slice(0,5).join(' '),reply,.22,.24);
 line(bar*20+beat,B,veil,.28,-.25);
 line(bar*24+.2,B,solo,.34,.12);
 line(bar*28+beat*.5,A,reply,.36,-.23);
 line(bar*34,B.split(' ').slice(0,6).join(' '),solo,.25,-.13);
 line(bar*40+beat,A,solo,.32,.07);
 line(bar*44,B.split(' ').slice(0,5).join(' '),reply,.18,.24);
 space(left,right,spacious?1.32:.91,spacious?.6:.43);
 const buf=Buffer.allocUnsafe(length*8);
 for(let i=0;i<length;i++){
   const fade=Math.min(1,(length-i)/(SR*4));
   buf.writeFloatLE(left[i]*fade,i*8);buf.writeFloatLE(right[i]*fade,i*8+4);
 }
 return buf;
}
function ff(args,input){
 const p=spawnSync('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(SR),'-ac','2','-i','pipe:0',...args],{input,maxBuffer:1e6});
 if(p.status!==0)throw Error(p.stderr?.toString()||p.error);
 return p.stderr.toString();
}
function render(i){
 const id=String(i).padStart(2,'0'),file=path.join(__dirname,'../app/music/'+id+'-nocturne.m4a');
 const buf=perform(i);
 const summary=ff(['-v','info','-af','highpass=f=40,ebur128=peak=true:framelog=verbose','-f','null','-'],buf).split('Summary:').pop();
 const loud=+summary.match(/I:\s*(-?[\d.]+) LUFS/)[1],peak=+summary.match(/Peak:\s*(-?[\d.]+) dBFS/)[1];
 const gain=Math.min(-21-loud,-2-peak);
 ff(['-af','highpass=f=40,volume='+gain+'dB','-c:a','aac','-b:a','112k','-movflags','+faststart','-metadata','title='+pieces[i-1][0],file],buf);
 console.log(id,pieces[i-1][0],(buf.length/(SR*8)).toFixed(1),Math.round((loud+gain)*10)/10,'LUFS');
}
if(require.main===module){
 const ids=process.argv.slice(2).map(Number);
 for(const i of ids.length?ids:pieces.map((_,i)=>i+1))render(i);
}
module.exports={pieces,perform};
