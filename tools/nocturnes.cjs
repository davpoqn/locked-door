// node tools/nocturnes.cjs [01 02 ...]   Node + ffmpeg. One song at a time.
// Source of the case scores only. Never touches library or classic recordings.
const {spawnSync}=require('node:child_process'),path=require('node:path');
const pieces=require('./nocturnes-score.cjs');
const {SR,rng,sample,space,sustained,clamp}=require('./chamber186.cjs');
const tail=8; // matches the overlap in js/music.js
const chords={
  i:[0,7,12,15,19],bare:[0,7,12,19,26],bII:[1,8,13,17,20],iv:[-7,5,8,12,17],
  IV:[-7,5,9,12,17],III:[3,7,10,15,19],III7:[3,7,10,13,19],VI:[-4,3,8,12,15],
  VII:[-2,5,10,14,17],V:[-5,2,7,11,14],Vs:[-5,2,7,12,17],ii:[2,5,8,14,17]
};
function perform(index){
  const [title,key,bpm,meter,ensemble,venue,map,figures,progression,...staves]=pieces[index-1];
  const [first,second,low,pluck,strings]=ensemble.split(' ');
  const form=map.replaceAll(' ',''),patterns=figures.split(' ');
  const harmony=progression.split('|').map(s=>s.split(' '));
  const tune=staves.map(s=>s.split('|').map(b=>b.split(' ')));
  const random=rng(741251+index*771),cache=new Map();
  const beat=60/bpm,bar=beat*meter,cycle=bar*form.length*4;
  const length=Math.ceil((cycle+tail)*SR);
  const l=new Float32Array(length),r=new Float32Array(length);
  function play(instrument,pitch,when,span,velocity,pan){
    if(!Number.isFinite(pitch))throw Error(title+' invalid note');
    let midi=key+pitch;
    if(midi<31)midi+=12;
    if(midi>84)midi-=12;
    const tag=instrument+midi;
    if(!cache.has(tag))cache.set(tag,sample(instrument,midi));
    const wave=cache.get(tag),bow=sustained(instrument),back=instrument==='reverse';
    const rate=1+(random()-.5)*.0023;
    const level=velocity*(.916+random()*.17)*(.99-clamp((midi-63)/32)*.31);
    const gl=level*Math.sqrt(.5-pan*.5),gr=level*Math.sqrt(.5+pan*.5);
    const release=back?.023:bow?.285:1.33;
    const duration=back?Math.min(1.99,span+.45):span+release;
    const count=Math.min(Math.floor((wave.length-2)/rate),Math.ceil(duration*SR));
    const start=Math.round(SR*(when+(random()-.5)*.028))-(back?count:0);
    const ramp=Math.min(count*.55,release*SR);
    const cutoff=.43+random()*.15+velocity*.55;
    let y=0,u=back?wave.length-2-count*rate:0;
    for(let i=0;i<count&&i+start<length;i++,u+=rate){
      const a=u|0;
      y+=cutoff*(wave[a]+(wave[a+1]-wave[a])*(u-a)-y);
      if(i+start<0)continue;
      const fade=clamp((count-i)/ramp);
      const x=y*fade*fade*(3-2*fade)*(back?clamp(i/2700):1);
      l[i+start]+=x*gl;r[i+start]+=x*gr;
    }
  }
  for(let j=0;j<form.length;j++){
    const letter=form[j],rest=letter==='_',answer=/[abc]/.test(letter);
    const part=rest?(j+index)%3:'ABC'.indexOf(letter.toUpperCase());
    const player=answer?second:first;
    const arc=.9+.098*Math.sin(j*1.14)+.101*Math.sin(Math.PI*j/form.length);
    const side=answer?.224:-.122;
    for(let b=0;b<4;b++){
      const measure=j*4+b,start=.074+measure*bar;
      const chord=chords[harmony[part][b]];
      const bass=chord[0]-12;
      const force=arc*(b===3?.873:b===2?1.045:1);
      const broad=sustained(low);
      if(index===15){
        // A 3+3+2 rail figure, skipping a wheel on the return.
        for(const k of b===3?[0,3]:[0,3,6])play(low,k===3?chord[1]-12:bass,start+k*beat/2,.7,force*(k?.114:.168),-.22);
      }else if(index!==14||b!==3){
        play(low,bass,start,bar*(b===3?.56:.86),force*(broad?.252:low==='frame'?.148:.178),-.19);
      }
      if(!broad&&index!==15&&(rest||((j+b)%3===1&&b!==3))){
        play(low,chord[1]-12,start+bar*(meter===3?.67:.5),beat*.77,.107*force,-.14);
      }
      // One voice arrives a little later than the bass, then a second voice
      // opens the chord. Quiet interludes carry the longer bowed line alone.
      const pad=rest?.212:(part===2?.173:.142)*(index===11?.65:1);
      play(strings,chord[1],start+.04,bar*.965,pad*force,.29);
      if(rest||j%3===1||b===2){
        play(strings,chord[3],start+beat*.41,bar*.86,pad*force*.77,-.46);
      }
      const pattern=patterns[(j+b+(answer?1:0))%2];
      for(let k=0;k<pattern.length;k++){
        if(pattern[k]==='.'||(!rest&&b===3&&k>pattern.length*.6))continue;
        const n=+pattern[k],h=chord[n]+(index===3||index===15?-12:0);
        const time=start+k*bar/pattern.length;
        const vol=(sustained(pluck)?.213:pluck==='frame'?.083:.095)*(rest?1.32:1)*force;
        play(pluck,h,time,beat*.79,vol*(n===0?.82:1),index===17?k%2?.52:-.52:.38);
        if(index===14&&k>0)play(pluck,chord[3],time+.041,beat*.59,.065*force,-.41);
        if(index===7&&b===1)play('harp',chord[4],time+.14,beat*.85,.045*force,-.36);
      }
      if(rest)continue;
      const notes=tune[part][b],unit=bar/notes.length;
      for(let k=0;k<notes.length;k++){
        if(notes[k]==='.'||notes[k]==='-')continue;
        let n=1;while(notes[k+n]==='-')n++;
        const t=start+k*unit;
        const shift=['flute','crystal','glass','felt'].includes(player)?12:0;
        const hand=(j>1&&j%3===2&&b===3&&!answer)?second:player;
        const amp=sustained(hand)?.478:hand==='reverse'?.408:hand==='felt'||hand==='cedar'?.194:.239;
        const vol=amp*force*(k===0?1.06:.94)*(answer?.91:1);
        if((index===4||index===16)&&n>1&&k>0&&b===1){
          play(hand,+notes[k]+shift+2,t-.109,.07,vol*.31,side);
        }
        const pan=index===17?(k%2?.35:-.35):side;
        play(hand,+notes[k]+shift,t,n*unit*(b===3?.84:.94),vol,pan);
        if(index===1&&hand==='felt'&&n>=2&&k<4){
          play('felt',+notes[k],t+.024,n*unit+.31,vol*.31,-.29);
        }
        if(index===19&&b===2&&k===0&&!answer)play('reverse',+notes[k]+12,t+unit*2,unit*1.4,.119,-.52);
      }
      if((j+index)%4===1&&b>0&&b<3){
        const echo=answer?first:second;
        play(echo,chord[2],start+beat*.54,bar*.46,sustained(echo)?.143:.078,-side*2);
        play(echo,chord[1],start+bar*.71,bar*.22,sustained(echo)?.126:.065,-side*2);
      }
    }
  }
  // A sustained open fifth underneath the returning downbeat. No extra beat,
  // no silence and no clash of two different melodies at the crossfade.
  play(strings,0,cycle-.129,6.89,.23,.17);
  play(strings,7,cycle+.209,6.51,.197,-.34);
  play(low,-12,cycle,4.02,.161,-.22);
  play(pluck,12,cycle+beat,1.27,.087,.42);
  cache.clear();
  space(l,r,venue);
  const buf=Buffer.allocUnsafe(length*8);
  for(let i=0;i<length;i++){
    const fade=clamp((length-i)/(SR*1.43));
    buf.writeFloatLE(.425*Math.tanh(l[i]/.425)*fade,i*8);
    buf.writeFloatLE(.425*Math.tanh(r[i]/.425)*fade,i*8+4);
  }
  return buf;
}
function ff(args,input){
  const p=spawnSync('ffmpeg',['-v','error','-nostats','-y','-threads','1','-filter_threads','1','-f','f32le','-ar',String(SR),'-ac','2','-i','pipe:0',...args],{input,maxBuffer:1e6});
  if(p.status!==0)throw Error(p.stderr?.toString()||p.error);
  return p.stderr.toString();
}
function render(i){
  const id=String(i).padStart(2,'0'),file=path.join(__dirname,'../app/music/'+id+'-nocturne.m4a');
  const buf=perform(i),filter='highpass=f=40,';
  const summary=ff(['-v','info','-af',filter+'ebur128=peak=true:framelog=verbose','-f','null','-'],buf).split('Summary:').pop();
  const loud=+summary.match(/I:\s*(-?[\d.]+) LUFS/)[1],peak=+summary.match(/Peak:\s*(-?[\d.]+) dBFS/)[1];
  const gain=Math.min(-21-loud,-2.6-peak);
  ff(['-af',filter+'volume='+gain+'dB','-c:a','aac','-b:a','120k','-threads','1','-movflags','+faststart','-metadata','title='+pieces[i-1][0],file],buf);
  console.log(id,pieces[i-1][0],(buf.length/(SR*8)).toFixed(1),Math.round((loud+gain)*10)/10,'LUFS',Math.round((peak+gain)*10)/10,'dBTP');
}
if(require.main===module){
  const ids=process.argv.slice(2).map(Number);
  for(const i of ids.length?ids:pieces.map((_,i)=>i+1)){render(i);global.gc?.();}
}
module.exports={pieces,perform,tail};
