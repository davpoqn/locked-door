// Spatial foley. Original deterministic synthesis, optionally layered with the
// same CC0 recordings as the intro. All playback goes through Sound's FX bus.
window.G=window.G||{};
G.Foley=(()=>{
  const rate=24000, TAU=2*Math.PI;
  const steps=[.67,1.3,1.94,2.61,3.32,3.99,4.64,6.02,6.69];
  function render(kind,variant=0,acoustics='room',buffers={}){
    const step=kind.startsWith('step:'),floor=kind.slice(5);
    let seed=317+variant*931;
    for(const c of kind)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
    const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const bend=.95+r()*.1;
    const data=new Float32Array(Math.ceil(rate*(step?.48:1.08)));
    // Exponential resonant body and filtered contact noise.
    function ring(t,hz,tau,level,fall=0){
      const offset=Math.round(t*rate),n=Math.min(data.length-offset,Math.ceil(tau*rate*6));
      const decay=Math.exp(-1/(tau*rate)),speed=TAU*hz*bend/rate;
      let a=1,phase=0;
      for(let j=0;j<n;j++){
        phase+=speed*(1+fall*a*a);
        data[offset+j]+=level*a*Math.min(1,j/16)*Math.sin(phase);a*=decay;
      }
    }
    function rasp(t,dur,low,high,gain,rise=.06){
      const k=1-Math.exp(-TAU*low/rate),h=1-Math.exp(-TAU*high/rate);
      const b=Math.round(t*rate),n=Math.round(dur*rate);
      let u=0,v=0;
      for(let j=0;j<n&&j+b<data.length;j++){
        const s=r()*2-1,x=j/n;
        u+=(s-u)*k;v+=(s-v)*h;
        data[b+j]+=(v-u)*gain*Math.min(1,x/rise)*(1-x)*(1-x);
      }
    }
    function sample(name,t,off,dur,amp,speed){
      const src=buffers[name];if(!src)return;
      const d=src.getChannelData(0),a=Math.round(t*rate),m=Math.round(dur*rate);
      const b=src.sampleRate*off,inc=speed*src.sampleRate/rate;
      let peak=.02;
      for(let j=0;j<m;j++)peak=Math.max(peak,Math.abs(d[(b+j*inc)|0]||0));
      for(let j=0;j<m&&a+j<data.length;j++){
        const p=b+j*inc,k=p|0;
        if(k+1>=d.length)break;
        data[a+j]+=amp/peak*(d[k]+(d[k+1]-d[k])*(p-k))*Math.min(1,j/130,(m-j)/(m*.24));
      }
    }
    function wood(t,l){
      rasp(t,.066,130,2200,.44*l);
      ring(t,114,.041,.25*l,.65);ring(t,304,.022,.11*l);ring(t,575,.011,.06*l);
    }
    function metal(t,l){
      rasp(t,.036,900,6800,.32*l);
      ring(t,740,.026,.12*l);ring(t,1367,.039,.085*l);ring(t,3088,.025,.052*l);
    }
    if(step){
      const soft=['earth','grass','carpet'].includes(floor);
      const toe=.073+r()*.038;
      ring(0,soft?83:119,.021,.154,.67);
      rasp(.004,.092,45,soft?436:1700,.23);
      ring(toe,135,.016,.048,.27);
      sample('step',0,steps[variant%steps.length]-.018,.245,soft?.034:.118,.86+bend*.12);
      if(floor==='gravel'){
        for(let j=0;j<22;j++){
          const t=.012+r()*.17;
          rasp(t,.014+r()*.026,670,3100+r()*3800,.067+r()*.094);
          ring(t,620+r()*1180,.004,.017+r()*.035);
        }
      }else if(floor==='earth'){
        rasp(.04,.17,210,840,.4,.26);
        for(let j=0;j<8;j++)ring(.03+r()*.117,172+r()*247,.008,.023,.67);
      }else if(floor==='carpet'||floor==='grass'){
        rasp(.024,.168,480,2300,.15,.36);
        if(floor==='grass')for(let j=0;j<11;j++)rasp(r()*.16,.07,1800,5400,.041,.16);
      }else if(floor==='boards'){
        wood(.01,.49);wood(toe,.21);
        if(variant%4===1)ring(.128,372,.056,.025,-.26);
      }else{
        ring(.008,570,.014,.062);rasp(.009,.026,960,6900,.2);
        rasp(toe,.045,740,3900,.149);
      }
    }else if(kind==='bell'){
      // Hammer reaches the lip on the outbound swing, then a much lighter return.
      for(const [t,l] of [[.146,1],[.331,.31]]){
        rasp(t,.029,1100,5100,.14*l);
        for(const [hz,tau,w] of [[566,.19,.116],[1120,.127,.081],[1740,.104,.048],[2892,.056,.023]])ring(t,hz,tau,l*w);
      }
    }else if(kind==='screen'){
      wood(.094,.36);
      for(let j=0;j<5;j++)rasp(.118+j*.043,.146,260,1340,.22,.45);
      wood(.355,.74);wood(.424,.24);
    }else if(kind==='bolt'||kind==='wheel'){
      if(kind==='bolt')for(let j=0;j<4;j++)metal(.05+.08*j,.28+j*.052);
      else for(let j=0;j<7;j++)metal(.018+.0038*j*j+.022*j,.26);
      rasp(.314,.196,290,1800,.31,.33);metal(.515,.93);wood(.522,.68);
    }else if(kind==='watch'||kind==='compass'){
      for(let j=0;j<5;j++)metal(.021+j*.041+j*j*.002,.21);
      wood(.251,.4);metal(.272,.52);
    }else if(kind==='trace'||kind==='strips'){
      const path=kind==='trace';
      for(let i=0;i<(path?7:4);i++)rasp(.052*i,.112,path?860:410,path?3650:2700,.20,.19);
      wood(.351,.71);rasp(.36,.065,340,1850,.19);
    }else if(kind==='birds'){
      for(let wing=0;wing<3;wing++)for(let i=0;i<6;i++){
        const t=wing*.08+i*(.1+wing*.014),g=(1-i/7)*.21;
        rasp(t,.106,380,1750,g,.23);rasp(t+.035,.078,2000,5600,.56*g,.3);
      }
    }else if(kind==='drawer'||kind==='door'){
      metal(0,.48);wood(.035,.57);
      if(kind==='door')sample('door_open',.062,2.7,.86,.17,.96);
      else for(let j=0;j<4;j++)rasp(.042+.064*j,.19,190,1300,.23,.26);
      ring(.095,kind==='door'?252:170,.095,.059,.38);
      wood(kind==='door'?.71:.37,.83);
    }else if(kind==='paper'||kind==='cloth'){
      const paper=kind==='paper';
      if(paper)sample('page',0,[1.25,5.85,10.05][variant%3],.53,.14,1.04);
      for(let i=0;i<6;i++)rasp(.034*i,.12,640,paper?5250:2360,.109,.32);
      if(paper)rasp(.222,.054,240,3800,.189);
    }else if(kind==='glass'){
      rasp(0,.04,950,6300,.23);
      ring(.002,1120,.111,.109);ring(.002,2018,.085,.063);ring(.002,3226,.048,.053);
      ring(.076,289,.022,.079);
    }else if(kind==='metal'){metal(0,.92);metal(.072,.46)}
    else if(kind==='unlock'||kind==='verdict'){
      const lock=kind==='unlock';
      if(lock){
        metal(.001,.82);sample('key_turn',.204,.004,.68,.26,.995);
        metal(.319,.81);rasp(.368,.174,347,2800,.247,.25);
        metal(.548,1.21);wood(.56,1.06);metal(.613,.44);
      }else{
        rasp(.001,.11,850,4600,.166);rasp(.086,.14,700,3900,.183);
        wood(.362,1.15);rasp(.369,.112,360,2360,.29);wood(.43,.28);
        sample('page',.492,1.31,.46,.112,1.1);
      }
    }else wood(.001,.76);
    // Three early reflections plus an irregular diffuse tail. Outdoor cues stay dry.
    const space={outdoor:[.034,.058],mine:[.085,.32],hall:[.048,.23],room:[.016,.132]}[acoustics]||[.016,.132];
    for(const [delay,reflection] of [[1,1],[1.58,.68],[2.73,.42]]){
      const shift=Math.round(rate*delay*space[0]);
      let lp=0;
      for(let i=shift;i<data.length;i++){
        lp+=.33*(data[i-shift]-lp);data[i]+=lp*reflection*space[1];
      }
    }
    for(let i=0;i<data.length;i++)data[i]=Math.tanh(data[i])*Math.min(1,(data.length-i)/340);
    return data;
  }
  let owner,space,lastX,lastZ,phase=0,sequence=0,lastMode,lastStep=-1;
  let lastTouch,atTouch=-Infinity,quietUntil=-Infinity;
  const bank=new Map(),playing=new Map(),rugs=[];
  function play(kind,gain,pan=0,delay=0){
    const bus=G.Sound?.foleyBus?.();
    if(!bus||!owner)return;
    const {ctx,out,buffers}=bus;
    const variant=(sequence++)%(kind.startsWith('step:')?9:3);
    const layer=kind.startsWith('step:')?'step':kind==='door'?'door_open':kind==='unlock'?'key_turn':'page';
    const key=kind+':'+variant+':'+space+(buffers[layer]?'r':'s');
    let buf=bank.get(key);
    if(!buf){
      const data=render(kind,variant,space,buffers);
      buf=ctx.createBuffer(1,data.length,rate);buf.getChannelData(0).set(data);
      if(bank.size>=48)bank.delete(bank.keys().next().value);
      bank.set(key,buf);
    }
    const source=ctx.createBufferSource(),gainNode=ctx.createGain();
    source.buffer=buf;source.playbackRate.value=.966+Math.random()*.07;
    gainNode.gain.value=gain;
    source.connect(gainNode);
    const stereo=pan&&ctx.createStereoPanner?ctx.createStereoPanner():null;
    if(stereo){stereo.pan.value=pan;gainNode.connect(stereo);stereo.connect(out)}
    else gainNode.connect(out);
    source.onended=()=>{playing.delete(source);source.disconnect();gainNode.disconnect();stereo?.disconnect()};
    playing.set(source,gainNode);source.start(ctx.currentTime+delay);
  }
  function stop(){
    for(const [s,g] of playing){
      try{
        const t=g.context?.currentTime;
        if(t!=null&&g.context.state==='running'){
          g.gain.setTargetAtTime(0,t,.006);s.stop(t+.035);
        }else s.stop();
      }catch{}
    }
    playing.clear();
  }
  function clear(){
    stop();lastTouch=null;atTouch=quietUntil=-Infinity;rugs.length=0;owner=lastX=lastZ=lastMode=null;phase=0;lastStep=-1;
  }
  function start(c,d){
    clear();owner=c;
    const room=c.stage||d.room;
    // Decorative rugs are not collision entries. Match their actual plane extents.
    d.roomG?.traverse(o=>{
      if(o.userData?.foley!=='carpet')return;
      const {width,height}=o.geometry.parameters;
      rugs.push([o.position.x,o.position.z,width/2,height/2]);
    });
    space=room.outdoor?'outdoor':c.themeId==='03-koki'||/갱도|탄광|동굴/.test(room.title)?'mine':
      room.height>=4||/병실|병동|무도회|대강당|회랑/.test(room.title)?'hall':'room';
  }
  function ground(c,d,x,z){
    for(const [cx,cz,hw,hd] of rugs)if(Math.abs(x-cx)<=hw&&Math.abs(z-cz)<=hd)return 'carpet';
    for(const e of d.entries||[]){
      if(!e.visible||!e.box||!/carpet|rug\b|matting|tatami|runner|카펫|융단|다다미|깔개/i.test(e.p.model+' '+(e.p.name||'')))continue;
      const {min,max}=e.box;
      if(x>=min.x&&x<=max.x&&z>=min.z&&z<=max.z)return 'carpet';
    }
    if(c.themeId==='01-yellow-room'&&c.n===1){
      if((Math.abs(x-7.84)<=.72&&Math.abs(z-12.89)<=1.99)||
         (Math.abs(x-6.39)<=1.45&&Math.abs(z-13.09)<=.71)||
         (Math.abs(x-4.97)<=.71&&Math.abs(z-11.7)<=1.44))return 'gravel';
    }
    return c.stage.floorStyle||(c.stage.outdoor?'earth':'tile');
  }
  function frame(c,d,dt){
    if(!c||owner!==c)return;
    const mode=G.Space.mode,fp=mode==='fp';
    const x=fp?c.st.fpx:c.st.px,z=fp?c.st.fpz:c.st.py;
    if(!Number.isFinite(x+z))return;
    const dist=lastX==null||lastMode!==mode?0:Math.hypot(x-lastX,z-lastZ);
    lastMode=mode;lastX=x;lastZ=z;
    if(dist<.0001||dist>.62||!dt||document.hidden||G.UI?.blocking?.())return;
    phase+=dist*(fp?8.5:7.5);
    if(phase<Math.PI*.5)return;
    phase-=Math.PI;
    const now=G.Sound?.context?.()?.currentTime;
    if(now==null||now-lastStep<.232)return;
    const floor=ground(c,d,x,z);
    play('step:'+floor,(floor==='carpet'?.31:.46)*Math.min(1,.62+.21*dist/dt),sequence%2?.085:-.085);
    lastStep=now;
  }
  function material(p,a){
    const s=[p?.model,p?.name,a?.label].join(' ').toLowerCase();
    if(/person|사람|대화|증언|진술/.test(s))return '';
    if(/drawer|cabinet|서랍|장롱|찬장|약장/.test(s))return 'drawer';
    if(/door|gate|문을 열|문짝/.test(s))return 'door';
    if(/glass|bottle|vase|cup|mirror|유리|병과|약병|찻잔|꽃병|거울/.test(s))return 'glass';
    if(/key|lock|steel|iron|coin|metal|열쇠|금속|쇠|자물쇠|동전/.test(s))return 'metal';
    if(/paper|book|letter|note|card|diary|ledger|mail|신문|편지|종이|서류|장부|쪽지|기록|일기|봉투/.test(s))return 'paper';
    if(/cloth|curtain|bush|leaf|pillow|carpet|curtain|풀|덤불|나뭇잎|커튼|옷감|천을/.test(s))return 'cloth';
    return /wood|table|bench|desk|chair|box|shelf|의자|탁자|나무|상자|책상/.test(s)?'wood':'';
  }
  function inspect(c,p){
    if(owner!==c||p?._clue===false||performance.now()<quietUntil)return;
    const now=performance.now();
    if(p===lastTouch&&now-atTouch<1150)return;
    lastTouch=p;atTouch=now;
    const kind=material(p);
    if(kind)play(kind==='drawer'||kind==='door'?'wood':kind,.39);
  }
  function act(c,p,a){
    if(owner!==c)return;
    quietUntil=performance.now()+300;
    const kind=material(p,a);if(kind)play(kind,.84);
  }
  function solve(c,p,phys){
    if(owner!==c)return;
    const type=p?.lock&&G.Mechanism?.type?.(c,p,G.Fieldwork?.modeOf?.(c,p.lock));
    const kind=['bell','screen','bolt','drawer','wheel','watch','compass','trace','strips'].includes(type)
      ?type:phys||material(p)==='door'?'unlock':'verdict';
    quietUntil=performance.now()+730;
    play(kind,kind==='bell'?.72:.93,0,kind==='drawer'?.37:0);
  }
  function event(name){if(name==='birds')play('birds',.85,-.22)}
  return {start,clear,frame,inspect,act,solve,event,stop,render};
})();
