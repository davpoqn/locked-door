// node tools/measure189.cjs ../../outputs/reports/189-02
// Run after fatigue189 --ten. Meter the raw stereo recording, never an MP3.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const root=path.join(__dirname,'..'),dest=process.argv[2];
const G={},doc={hidden:false};
const env={G,window:{G},document:doc,performance,Float32Array,Math};
vm.runInNewContext(fs.readFileSync(path.join(root,'app/js/foley.js'),'utf8'),env);
const f=G.Foley;
for(const model of ['fire-door-panban','fire-door-kiriha']){
  const door={model};
  assert.equal(f.contactMaterial(door),'plate');
  assert.equal(f.contactMaterial(door,{label:'반장에게 바깥에서 빗장을 걸게 한다'}),'crossbar');
  assert.equal(f.contactMaterial(door,{label:'귀를 대 본다'}),'');
  assert.equal(f.contactMaterial(door,{label:'철문이 닫힐 때를 다시 묻는다'}),'');
}
assert.equal(f.contactMaterial({model:'denpyo'}),'slip');
for(const material of ['slip','crossbar','plate','metal','stone','verdict']){
  const energies=new Set();
  for(let i=0;i<3;i++){
    const sample=f.render(material,i,'mine');
    assert(sample.every(x=>Number.isFinite(x)&&Math.abs(x)<.8));
    assert(Math.abs(sample.at(-1))<.001);
    energies.add(sample.reduce((a,b)=>a+b*b,0).toFixed(5));
  }
  assert.equal(energies.size,3);
}
console.log('PASS steel panel, crossbar, receipt, silent inspection; 18 material takes in mine');
const read=name=>fs.readFileSync(path.join(dest,name+'.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(x=>x.split(',').map(Number));
const out=['version,seconds,channels,sample_peak_dBFS,rms_dBFS,integrated_LUFS,true_peak_dBTP,LRA_LU,fx_hp3800_rms,fx_hp3800_p95_active,fx_hp3800_above_minus50_count,fx_hp3800_above_minus50_seconds'];
const both=[];
for(const tag of [188,189]){
  const file=path.join(root,'_qa','measure189','03-'+tag+'.pcm');
  assert.equal(fs.statSync(file).size,600*96000);
  const rows=read('ten-'+tag),all=rows.at(-1);
  assert.equal(rows.length,141);
  assert.equal(all[4],600);
  assert.equal(rows.filter(x=>x[4]===30).reduce((sum,r)=>sum+r[15],0),all[15]);
  for(const phone of [false,true]){
    const filters=(phone?'pan=mono|c0=0.5*c0+0.5*c1,highpass=f=235:p=2,lowpass=f=7600:p=2,':'')+'ebur128=peak=true:framelog=verbose,astats=metadata=0:reset=0';
    const p=spawnSync('ffmpeg',['-hide_banner','-nostats','-nostdin','-threads','1','-filter_threads','1','-f','s16le','-ar','24000','-ac','2','-i',file,
      '-af',filters,'-f','null','-'],{windowsHide:true,maxBuffer:16e6});
    const str=p.stderr.toString('utf8');
    assert.equal(p.status,0,str.slice(-800));
    const val=re=>Number(str.match(re)?.[1]);
    const level=val(/I:\s*(-?[.\d]+) LUFS/),tp=val(/Peak:\s*(-?[.\d]+) dBFS/),range=val(/LRA:\s*([.\d]+) LU/);
    const total=str.split('Overall').at(-1);
    const peak=Number(total.match(/Peak level dB:\s*(-?[.\d]+)/)?.[1]);
    const rms=Number(total.match(/RMS level dB:\s*(-?[.\d]+)/)?.[1]);
    assert(Number.isFinite(level+tp+range+peak+rms)&&tp<-.1);
    if(!phone)assert(Math.abs(rms-all[6])<.03&&Math.abs(peak-all[5])<.03);
    const data=[tag,600,phone?'mono':'stereo',peak,rms,level,tp,range,...(phone?['','','','']:[all[8],all[13],all[15],all[15]/20])];
    console.log(data.join(','));out.push(data.join(','));
  }
  both.push(all);
}
assert(Math.abs(both[0][6]-both[1][6])<1);
assert(both[1][8]<both[0][8]&&both[1][15]<both[0][15]);
fs.writeFileSync(path.join(dest,'levels.csv'),out.join('\r\n')+'\r\n');
console.log('PASS continuous 600 s, 20 identical timelines per version, no clipping on stereo or mono');
