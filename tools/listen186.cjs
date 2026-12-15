// node tools/listen186.cjs <185-app-or-snapshot> <output-folder>
// Local listening sheet and comparison reels. Does not touch the app.
// Needs ffmpeg. Music and effects are read from disk one file at a time.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const score=require('./nocturnes-score.cjs');
if(!process.argv[2]||!process.argv[3])throw Error('Expected 185 app and review output paths');
const current=path.resolve(__dirname,'../app'),old=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);
fs.mkdirSync(out,{recursive:true});
const from=(root,dir,name)=>fs.existsSync(path.join(root,dir,name))?path.join(root,dir,name):path.join(root,name);
const write=(name,data)=>fs.writeFileSync(path.join(out,name),data);
const rate=24000,fmt=['-f','f32le','-ar',String(rate),'-ac','2'];
function ff(args,input){
  return execFileSync('ffmpeg',['-nostdin','-v','error','-threads','1','-filter_threads','1',...args],
    {input,maxBuffer:16e6,windowsHide:true});
}
const view=b=>new Float32Array(b.buffer,b.byteOffset,b.length/4);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
const mp3=a=>ff([...fmt,'-i','pipe:0','-threads','1','-b:a','96k','-f','mp3','pipe:1'],bytes(a));
function wav(a){
  const b=ff([...fmt,'-i','pipe:0','-threads','1','-c:a','pcm_s16le','-f','wav','pipe:1'],bytes(a));
  // Non-seekable stdout defaults to unknown length. Fill it in for mobile
  // players that use the RIFF length to build their seek bar.
  const data=b.indexOf('data');
  assert(data>0);
  b.writeUInt32LE(b.length-8,4);
  b.writeUInt32LE(b.length-data-8,data+4);
  return b;
}
function taper(a,t=.34){
  const b=a.slice();
  for(let i=0;i<b.length;i++)b[i]*=Math.min(1,i/(rate*.16),(b.length-i)/(rate*2*t));
  return b;
}
function join(seq,gap=.45){
  const pause=new Float32Array(Math.round(rate*gap)*2);
  return view(Buffer.concat(seq.flatMap(a=>[bytes(a),bytes(pause)])));
}
function extract(root,id,fromTime,duration){
  const file=from(root,'music',id+'-nocturne.m4a');
  return view(ff(['-ss',String(fromTime),'-i',file,'-t',String(duration),...fmt,'pipe:1']));
}
const bank={};
for(const name of ['step','door_open','page','key_turn']){
  const file=path.join(current,'sfx',name+(name==='key_turn'?'.wav':'.mp3'));
  const buffer=view(ff(['-i',file,'-f','f32le','-ar','24000','-ac','1','pipe:1']));
  bank[name]={sampleRate:rate,getChannelData:()=>buffer};
}
function foley(dir){
  const G={};vm.runInNewContext(fs.readFileSync(from(dir,'js','foley.js'),'utf8'),{G,window:{G}});
  return G.Foley.render;
}
const renderers=[foley(old),foley(current)];
function put(dst,src,t,gain,pan){
  const start=Math.round(t*rate)*2;
  const left=gain*Math.cos((pan+1)*Math.PI/4),right=gain*Math.sin((pan+1)*Math.PI/4);
  for(let i=0;i<src.length&&start+2*i+1<dst.length;i++){
    dst[start+i*2]+=left*src[i];
    dst[start+i*2+1]+=right*src[i];
  }
}
function safe(a){
  let peak=0;
  for(const x of a)peak=Math.max(Math.abs(x),peak);
  assert(peak<.99&&peak>.007,'Invalid peak '+peak);
  return a;
}
const actions=['step:gravel','step:gravel','step:boards','step:boards','step:carpet','step:carpet',
  'drawer','paper','screen','compass','watch','unlock'];
const beats=[.2,.61,1.08,1.5,1.95,2.38,3.09,4.25,5.26,6.42,7.5,8.46];
function objects(edition){
  const dst=new Float32Array(rate*2*10);
  actions.forEach((kind,i)=>{
    const a=renderers[edition](kind,i%3,i<2?'outdoor':i<4?'hall':'room',bank);
    put(dst,a,beats[i],i<6?.71:1.04,i%2?.11:-.11);
  });
  return safe(dst);
}
// A level reference for walking up to a drawer in the yellow room. Use the
// nominal game gains and equal-power pan. The live room sends, ambience and
// adaptive musical cues are deliberately excluded from this offline example.
function mix(edition,music){
  const dst=music.slice();
  for(let i=0;i<dst.length;i++)dst[i]*=.42*.82;
  const levels=[.46,.46,.405,.405,.31,.31,.76,.384,.76,.76,.76,.93];
  actions.forEach((kind,i)=>{
    const a=renderers[edition](kind,i%3,i<2?'outdoor':i<4?'hall':'room',bank);
    put(dst,a,beats[i],.55*levels[i],i%2?.11:-.11);
  });
  // Listening copy only. Leave a margin for the portable encoder.
  for(let i=0;i<dst.length;i++)dst[i]*=2;
  return safe(taper(dst));
}
const effects=renderers.map((_,i)=>objects(i));
write('Foley186-AB.wav',wav(join(effects,.7)));
const names=[...fs.readFileSync(path.join(current,'themes/catalog.js'),'utf8').matchAll(/id: '(\d\d)-[^\n]+?title: '([^']+)'/g)].map(m=>m[2]);
assert(names.length>=19);
const rows=[],highlights=[];
const preview=a=>'data:audio/mpeg;base64,'+mp3(a).toString('base64');
function row(title,caption,ab){
  rows.push('<section><h2>'+title+'</h2><p>'+caption+'</p>'+
    ab.map((clip,i)=>'<label>'+(i?'186':'185')+'<audio controls preload="none" src="'+preview(clip)+'"></audio></label>').join('')+'</section>');
}
row('신발과 손끝','자갈, 마루, 카펫을 지난 뒤 서랍과 종이, 미닫이문, 나침반, 시계, 자물쇠 순으로 들립니다.',effects);
const solos={felt:'펠트 피아노',cello:'첼로',iron:'쇠 울림',zither:'치터',clarinet:'클라리넷',horn:'호른',harp:'하프',cedar:'나무 타악기',celesta:'첼레스타',muted:'약음 피아노',dulcimer:'덜시머',organ:'오르간',bandoneon:'반도네온',upright:'업라이트 피아노',lute:'류트',flute:'플루트',glass:'유리 공명'};
for(const [i,[title,,bpm,meter,parts]] of score.entries()){
  const id=String(i+1).padStart(2,'0');
  const clips=[old,current].map(dir=>extract(dir,id,.24,15));
  if(i===0){
    const pair=clips.map((a,k)=>mix(k,a));
    write('Room186-AB.mp3',mp3(join(pair,.8)));
    row('음악과 사물이 함께 들릴 때','〈노란 방〉 도입부에 위 동작을 얹은 오프라인 예시입니다. 실시간 환경음과 정답 효과는 제외했습니다.',pair);
  }
  if(['01','03','10','14','19'].includes(id)){
    for(const a of clips)highlights.push(taper(a.subarray(0,rate*2*9)));
  }
  row(id+'　'+names[i],'〈'+title+'〉　'+solos[parts.split(' ')[0]]+' · '+meter+'박 · '+bpm+' BPM',clips.map(a=>safe(taper(a))));
  console.log(id,names[i],title);
}
write('Music186-AB.mp3',mp3(join(highlights,.55)));
const html='<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>탐정의 서재 · 음악 청취실</title>'+
  '<style>*{box-sizing:border-box}body{margin:0;color:#e5dfcf;background:#192220;font:16px/1.75 Batang,serif;word-break:keep-all}main{max-width:680px;padding:32px 7vw 60px;margin:auto}h1{font-size:1.7rem;margin:.4em 0}h2{font-size:1.15rem;margin:0}section{padding:21px 0;border-top:1px solid #78745c}p{font-size:15px;color:#cac8ba;margin:.35em 0 1em}label{display:flex;gap:12px;align-items:center;font:15px system-ui;color:#cfa976;margin:11px 0}audio{width:100%;height:40px;min-width:0}small{letter-spacing:.18em;color:#dfbd89}</style>'+
  '<main><small>탐정의 서재</small><h1>열아홉 사건의 소리</h1><p>185는 기존 버전, 186은 수정본입니다. 음악은 같은 지점부터 15초씩 담았습니다. 곡명과 악기는 수정본 기준입니다. 모든 음악은 합성으로 연주했습니다.</p>'+
  rows.join('')+'</main><script>document.addEventListener("play",e=>{for(const a of document.querySelectorAll("audio"))if(a!==e.target)a.pause()},true)</script></html>';
write('Listening186.html',html);
console.log('PASS 19 AB pairs, object and mix reels');
