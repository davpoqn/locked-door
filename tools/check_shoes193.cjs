// node tools/check_shoes193.cjs app [mobile/www dist/web]
// Check playback through the actual scene lifecycle, including practice.
const {readFileSync,readdirSync}=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
for(const dir of process.argv.length>2?process.argv.slice(2):['app']){
  const G={Play:{},Space:{mode:'fp',stand:[2,2,0]},Music:{mix(){}},UI:{isOpen:()=>false,blocking:()=>blocked}};
  let hits=[],blocked=false,muted=false,time=0,rooms=[];
  const doc={hidden:false,addEventListener(){}};
  const ctx={get currentTime(){return time},
    createBuffer(n,len,rate){const samples=new Float32Array(len);return {getChannelData:()=>samples,duration:len/rate}},
    createGain(){return {gain:{},connect(p){this.out=p},disconnect(){}}},
    createStereoPanner(){return {pan:{},connect(){},disconnect(){}}},
    createBufferSource(){return {playbackRate:{},connect(amp){this.amp=amp},disconnect(){},
      start(at){hits.push({at,pan:this.amp.out.pan.value,gain:this.amp.gain.value,data:this.buffer.getChannelData()})},stop(){this.onended()}}}};
  G.Sound={context:()=>ctx,foleyBus:()=>muted?null:{ctx,buffers:{},out:{}}};
  const env=vm.createContext({window:{G},G,document:doc,performance:{now:()=>1000*time}});
  const load=f=>vm.runInContext(readFileSync(dir+'/'+f,'utf8'),env,{filename:f});
  load('js/foley.js');load('js/direction.js');
  const F=G.Foley,D=G.Direction;
  G.registerRoom=(themeId,n,stage)=>{stage.theme=themeId;rooms.push({themeId,n,stage,st:{}})};
  for(const d of readdirSync(dir+'/themes').filter(x=>/^\d\d-/.test(x)))
    for(const f of readdirSync(dir+'/themes/'+d).filter(x=>/^room\d+\.js$/.test(x)))load('themes/'+d+'/'+f);
  const tick=()=>{time+=.46;D.frame(.016,time*1000)};
  for(const c of rooms){
    hits=[];G.Play.cur=c;
    const d={pace:{count:0,speed:1.5},room:c.stage,entries:[]};
    D.start(c,d);tick();assert.equal(hits.length,0);
    d.pace.count++;tick();tick();assert.equal(hits.length,1,c.themeId+'.'+c.n);
    d.pace.speed=.48;d.pace.count++;tick();assert.equal(hits.length,2);
    assert.equal(hits[0].pan,-hits[1].pan);assert(hits[0].gain>hits[1].gain);
    assert(hits[0].data.some(v=>Math.abs(v)>.01));
    muted=true;d.pace.count++;tick();muted=false;tick();
    blocked=true;d.pace.count++;tick();blocked=false;tick();
    doc.hidden=true;tick();doc.hidden=false;tick();
    assert.equal(hits.length,2);
    D.clear();d.pace.count++;tick();assert.equal(hits.length,2);
  }
  const board=new Set(),ids=new Set(rooms.map(c=>c.themeId));
  for(const id of ids){
    const data=F.render('step:boards',1,'room',{},parseInt(id,10));
    board.add(crypto.createHash('sha256').update(data).digest('hex'));
  }
  assert.equal(board.size,ids.size);
  const surfaces=['earth','gravel','boards','tile','grass','tatami','carpet','snow','sand','stone','mud','pine','rail','linoleum'];
  const contexts=['room','corridor','outdoor','studio','nook','mine','vault','hall'];
  let checks=0;
  for(const floor of surfaces){
    const hashes=new Set();
    for(const room of contexts)for(let i=0;i<9;i++){
      const data=F.render('step:'+floor,i,room);
      assert(data.every(v=>Number.isFinite(v)&&Math.abs(v)<.62));
      hashes.add(crypto.createHash('sha256').update(data).digest('hex'));checks++;
    }
    assert.equal(hashes.size,contexts.length*9);
  }
  // As one shoe crosses the seam the other still lands on the boards.
  const test={themeId:'02-leavenworth',n:1,stage:{floorStyle:'boards',size:[5,6]},st:{}};
  const d={room:test.stage,pace:{count:0,speed:1.5},entries:[{p:{model:'gallery-runner'},box:{min:{x:2,z:0},max:{x:5,z:4,y:.02}}}]};
  hits=[];G.Play.cur=test;D.start(test,d);d.pace.count++;tick();d.pace.count++;tick();
  assert.equal(hits[0].gain,.65);assert.equal(hits[1].gain,.61);D.clear();
  console.log('PASS',dir,{rooms:rooms.length,profiles:ids.size,checks,includesPractice:ids.has('00-tutorial')});
}
