// node tools/check_contacts187.cjs app [other-root...]
// Deterministic pressure envelopes, cue ownership and doorway release.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
for(const root of process.argv.slice(2).length?process.argv.slice(2):['app']){
  const doc={hidden:false},events=[],sources=[],filters=[];
  let time=0,silent=false;
  const param=()=>({value:0,setTargetAtTime(value,when,tau){this.value=value;this.tau=tau}});
  const basic=()=>({context:ctx,connect(){},disconnect(){this.done=true}});
  const ctx={currentTime:1,state:'running',createBuffer(n,len,sr){
    const samples=new Float32Array(len);return {getChannelData:()=>samples,sampleRate:sr}},
    createGain(){return {...basic(),gain:param()}},
    createBiquadFilter(){const f={...basic(),frequency:param(),Q:param()};filters.push(f);return f},
    createStereoPanner(){return {...basic(),pan:param()}},
    createBufferSource(){
      const s={...basic(),playbackRate:param(),start(t){this.startAt=t},stop(t){this.stopAt=t;this.onended()}};
      sources.push(s);return s;
    }};
  const G={Music:{focus:(...args)=>events.push(args)},
    RoomTone:{listener(){return {}},location:e=>({side:.7,distance:e.dist})},
    Sound:{foleyBus:()=>silent?null:{ctx,out:{},buffers:{}}}};
  const env={G,Math,Float32Array,document:doc,window:{G},performance:{now:()=>time}};
  vm.runInNewContext(fs.readFileSync(path.join(root,'js','foley.js'),'utf8'),env);
  const f=G.Foley,prop={model:'common:desk'},entry={p:prop,visible:false,dist:7};
  const d={entries:[entry],room:{size:[4,6],title:'room'}};
  const c={themeId:'02-leavenworth',stage:d.room};
  G.Play={cur:c};f.start(c,d);
  f.inspect(c,prop);assert.equal(events.length,0);
  entry.visible=true;silent=true;f.inspect(c,prop);assert.equal(events.length,0);
  time+=1200;silent=false;
  f.act(c,prop,{label:'열쇠 구멍에 귀를 댄다'});assert.equal(events.length,0);
  for(const [label,sound] of [['열쇠를 뽑는다','key'],['열쇠를 집는다','key'],['증거물 열쇠를 빌린다','key'],
    ['열쇠를 돌려 서랍을 연다','unlock'],['서랍을 연다','drawer'],['전표 철을 맞춰 본다','paper']]){
    f.act(c,prop,{label});assert.equal(events.at(-1)[0],sound);
  }
  assert.equal(events.length,6);
  assert(filters.every(f=>f.type==='lowpass'&&f.frequency.value>1900&&f.frequency.value<4500));
  entry.dist=.2;const wanted=filters.length;
  // A staged result is a replacement, with exactly the specified delay.
  f.solve(c,prop,false,{sound:'wheel',delay:.2,level:.8,source:prop});
  assert.equal(events.length,7);assert.deepEqual(events.at(-1),['wheel','room',.2]);
  assert.equal(filters.length,wanted);
  const cancel=sources.at(-1);
  assert.equal(cancel.startAt,1.2);f.clear();assert.equal(cancel.stopAt,1);
  assert(sources[0].stopAt>1.1&&sources[0].stopAt<1.25);
  assert(sources.every(s=>s.done));assert(filters.every(f=>f.done));
  f.start(c,d);f.act(c,prop,{label:'서랍을 연다'});f.stop();
  assert(sources.at(-1).stopAt<=1.035);
  let peak=0,checks=0;
  assert.equal(f.resolvedSound('metal',{model:'17-test:nisen-douka'}),'coin');
  assert.equal(f.resolvedSound('paper',{model:'lock-exhibit'}),'paper');
  const kinds=['key','bolt','wheel','unlock','book','paper','trace','strips','drawer','verdict','metal','coin','watch','iron'];
  for(const kind of kinds){
    for(const room of ['nook','outdoor','studio','room','vault','mine','hall','corridor']){
      const prints=new Set();
      for(let v=0;v<3;v++){
        const a=f.render(kind,v,room);
        let energy=0,tail=0;
        for(let i=0;i<a.length;i++){
          const x=a[i];peak=Math.max(peak,Math.abs(x));energy+=x*x;
          if(i>24000*.54)tail+=x*x;
        }
        assert(Number.isFinite(energy)&&energy>0,kind);
        if(!['metal','key'].includes(kind))assert(tail>.0001,kind+' '+room+' sudden cutoff');
        assert(Math.abs(a.at(-1))<.0003,kind+' discontinuity');
        prints.add(energy.toFixed(5));checks++;
      }
      assert.equal(prints.size,3);
    }
  }
  assert(peak<.8);
  console.log('PASS',root,checks,'renders',peak.toFixed(3),'peak; pressure, room tails, distant filtering, silent/hidden, duplicate prevention, scheduled cancellation, release');
}
