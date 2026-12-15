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
    const data=new Float32Array(Math.ceil(rate*(step?.48:kind==='bell'?2.02:1.08)));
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
      rasp(t,.075,130,2100,.357*l);
      ring(t,114,.031,.179*l,.29);ring(t,304,.02,.086*l);ring(t,575,.011,.044*l);
      ring(t+.004,204,.017,.064*l);ring(t+.012,386,.021,.03*l);
      rasp(t+.023,.11,80,1630,.101*l,.18);
    }
    // Friction excites two broad resonances in the slider. Pressure and speed
    // change through the stroke instead of a uniform burst of high noise.
    function slide(t,duration,pitch,level){
      const n=Math.floor(rate*duration),a=Math.floor(t*rate);
      let u=0,v=0,y=0,z=0,force=0;
      for(let i=0;i<n;i++){
        const x=i/n,arc=4*x*(1-x);
        const d=.999*force+.001*(r()*2-1);
        force=d;
        const vel=pitch*(.77+arc*.28+force*2.8);
        const push=(r()-.5)*(.3+arc*.7)*Math.min(1,x*20,(1-x)*17);
        const b=.978*u*2*Math.cos(TAU*vel/rate)-.978**2*v+push*.019;
        const c=.958*y*2*Math.cos(TAU*vel*2.86/rate)-.958**2*z+push*.031;
        data[a+i]+=level*(b*.86+c*.71);
        v=u;u=b;z=y;y=c;
      }
    }
    function metal(t,l){
      rasp(t,.042,825,5140,.25*l);
      ring(t,740,.014,.089*l);ring(t,1367,.024,.061*l);ring(t,3088,.019,.039*l);
      ring(t+.005,447,.042,.059*l);ring(t+.006,2113,.012,.033*l);
    }
    // Grains do not start together: pressure travels through fibres as a
    // shoe rolls, and through loose material as it slips out from under it.
    function scatter(t,len,n,lo,hi,amp,sustain){
      for(let i=0;i<n;i++){
        const x=r(), h=hi*(.64+.54*r());
        rasp(t+len*x,sustain*(.38+r()),lo,h,amp*(.38+.75*r())*(1-.62*x),.09+r()*.2);
      }
    }
    function drop(t,f,l){
      rasp(t,.035,850,4100,l*.21);
      ring(t+.004,f,.008,l*.059,-.26);
      ring(t+.008,f*1.59,.008,l*.033,-.14);
      rasp(t+.012,.062,380,2270,l*.147,.17);
    }
    if(step){
      const soft=['earth','grass','carpet','tatami','sand','snow','pine','mud'].includes(floor);
      const toe=.073+r()*.038;
      ring(0,soft?83:119,.021,buffers.step?.092:.154,.38);
      rasp(.004,.092,45,soft?436:1700,buffers.step?.113:.23);
      ring(toe,135,.016,.046,.24);
      const fibre=floor==='carpet'||floor==='tatami';
      sample('step',0,steps[variant%steps.length]-.025,.324,fibre?.052:soft?.097:.214,.923+bend*.045);
      if(floor==='tatami'){
        // Dry rush mat over a resilient wood frame. The straw hisses at
        // toe-off but there is none of the sharp heel click of bare boards.
        ring(.013,158,.035,.071,.16);
        scatter(.018,.052,9,430,2150,.094,.061);
        scatter(toe,.106,14,1200,5250,.059,.031);
        for(let i=0;i<6;i++)ring(toe+.009*i,780+r()*420,.004,.018);
      }else if(floor==='sand'||floor==='snow'||floor==='mud'){
        const snow=floor==='snow',wet=floor==='mud';
        rasp(.008,.28,100,snow?1390:740,.29,.16);
        scatter(.006,.112,25,270,snow?3300:1850,.119,.046);
        scatter(toe,.16,18,530,snow?4650:3550,.066,.036);
        if(snow)for(let i=0;i<12;i++)ring(.012+r()*.14,320+r()*560,.009,.018,-.29);
        if(wet){
          drop(.032,490,.71);drop(.064,636,.43);
          ring(.145,93,.028,.097,-.43);
          drop(.181,310,.83);drop(.214,760,.44);
        }
      }else if(floor==='pine'){
        scatter(.009,.18,26,480,3950,.102,.034);
        for(let i=0;i<5;i++)ring(.022+r()*.132,390+r()*1240,.005,.054);
        if(variant%3===2)wood(.071,.37);
      }else if(floor==='stone'||floor==='linoleum'){
        const hard=floor==='stone';
        rasp(.003,.056,350,hard?5480:2850,.31);
        ring(.009,hard?360:224,.019,hard?.089:.066,.34);
        rasp(toe,.062,530,2320,.186);
        if(hard)ring(toe+.011,758,.012,.041);
      }else if(floor==='rail'){
        // Heel strike on a narrow rail head, not every sleeper.
        metal(.005,.39);
        for(const [f,a] of [[167,.066],[476,.036],[1080,.019]])ring(.006,f,.041,a);
        scatter(toe,.038,6,180,3200,.081,.026);
      }else if(floor==='gravel'){
        for(let j=0;j<24;j++){
          const t=.012+r()*.211;
          rasp(t,.012+r()*.021,570,2150+r()*2570,.041+r()*.056);
          ring(t,450+r()*1280,.003,.015+r()*.039);
        }
        sample('page',.017,1.48+.07*(variant%3),.178,.062,.72);
      }else if(floor==='earth'){
        rasp(.04,.17,210,840,.261,.26);
        for(let j=0;j<8;j++)ring(.03+r()*.117,172+r()*247,.008,.023,.67);
      }else if(floor==='carpet'||floor==='grass'){
        if(floor==='carpet'){
          rasp(.009,.174,106,988,.185,.24);
          scatter(toe,.138,15,500,2230,.062,.067);
          rasp(toe+.042,.157,383,1730,.106,.38);
        }else rasp(.024,.168,480,2300,.15,.36);
        if(floor==='grass')for(let j=0;j<11;j++)rasp(r()*.16,.07,1800,5400,.041,.16);
      }else if(floor==='boards'){
        wood(.01,.49);wood(toe,.21);
        if(variant%4===1)ring(.128,372,.056,.025,-.26);
      }else{
        ring(.008,570,.014,.062);rasp(.009,.026,960,6900,.2);
        rasp(toe,.045,740,3900,.149);
      }
    }else if(kind==='leaves'){
      sample('page',.006,[1.271,5.87,10.165][variant%3],.458,.151,1.14);
      for(let i=0;i<3;i++){
        const t=i*.084+r()*.017;
        scatter(t,.082,16,790,5950,.065,.052);
        rasp(t,.134,320,2100,.115,.31);
      }
      ring(.126,420,.008,.073,-.32);scatter(.29,.17,9,1200,5100,.068,.043);
    }else if(kind==='rope'||kind==='straw'){
      const rope=kind==='rope';
      for(let i=0;i<3;i++){
        const t=.091*i+r()*.019;
        scatter(t,.079,13,360,rope?2940:4400,.098,.049);
        rasp(t,.108,390,1380,.23,.37);
        ring(t+.024,rope?234:148,.022,.049,-.27);
      }
    }else if(kind==='earth'||kind==='stone'){
      const hard=kind==='stone';
      ring(.01,hard?270:105,.021,.128,.37);
      rasp(.003,.065,130,hard?4300:1750,.37);
      if(hard){
        ring(.006,603,.014,.048);ring(.009,1397,.009,.031);
        scatter(.079,.08,8,400,2440,.072,.029);
      }else scatter(.026,.191,31,170,2520,.098,.047);
    }else if(kind==='water'){
      rasp(.013,.46,340,2120,.175,.17);
      scatter(.015,.32,47,740,3700,.036,.051);
      for(let i=0;i<12;i++)drop(.006+r()**2*.31,560+r()*1450,.36+r()*.45);
      drop(.407,1330,.51);
    }else if(kind==='pane'||kind==='china'){
      const porcelain=kind==='china';
      const body=porcelain?[[575,.034,.078],[1388,.089,.081],[2362,.066,.043],[3866,.024,.022]]:
        [[183,.049,.099],[438,.039,.087],[861,.056,.056],[1778,.024,.031]];
      for(const [t,l] of [[.004,1],[porcelain?.049:.114,porcelain?.56:.29]]){
        rasp(t,.037,480,4940,l*.239);
        for(const [f,d,v] of body)ring(t,f,d,v*l);
      }
      if(porcelain)rasp(.038,.15,310,2270,.17,.18);
      else wood(.016,.31);
    }else if(kind==='hinge'||kind==='switch'||kind==='clockwork'){
      if(kind==='clockwork'){
        let t=.003;
        for(let i=0;i<4;i++){metal(t,.27);ring(t,362,.017,.039);t+=.038+r()*.029}
        metal(t,.58);wood(t+.004,.36);
      }else if(kind==='switch'){
        metal(.002,.56);wood(.026,.67);ring(.041,587,.014,.056);
      }else{
        metal(.003,.47);
        for(let i=0;i<6;i++){
          const t=.023+i*.041;
          rasp(t,.081,240,2470,.23,.27);
          ring(t+.005,382+r()*122,.021,.031,-.17);
        }
        sample('door_open',.014,2.83,.35,.124,1.06);
        wood(.317,.57);
      }
    }else if(kind==='book'||kind==='pencil'){
      if(kind==='book'){
        wood(.009,.46);
        sample('page',.046,[1.25,5.85,10.05][variant%3],.71,.232,.94);
        for(let i=0;i<6;i++)rasp(.054+i*.043,.106,490,4750,.088,.26);
        rasp(.356,.16,160,1800,.27,.3);wood(.408,.48);
      }else{
        let t=.004;
        for(let i=0;i<7;i++){
          const len=.041+r()*.048;
          scatter(t,len*.8,10,930,5250,.039,.029);
          rasp(t,len,680,2800,.123,.22);
          ring(t+.004,513,.006,.031,.1);t+=len+r()*.035;
        }
      }
    }else if(kind==='bell'){
      // Hammer reaches the lip on the outbound swing, then a much lighter return.
      for(const [t,l] of [[.146,1],[.331,.31]]){
        rasp(t,.029,1100,5100,.14*l);
        for(const [hz,tau,w] of [[295,.29,.04],[566,.305,.069],[569,.234,.029],[677,.154,.022],[1120,.18,.055],[1740,.112,.029],[2892,.076,.016]])ring(t,hz,tau,l*w);
      }
    }else if(kind==='screen'){
      // The rail takes the weight before the paper bows.
      wood(.036,.24);
      slide(.046,.394,277,.048);
      sample('page',.061,5.889,.32,.064,.774);
      for(let j=0;j<7;j++){
        const t=.064+j*.046;
        rasp(t,.145,197,1480,.081,.42);
        ring(t+.019,174+j*9,.029,.023,-.05);
      }
      scatter(.093,.347,26,800,3230,.041,.057);
      wood(.439,.58);wood(.486,.17);
    }else if(kind==='bolt'||kind==='wheel'){
      if(kind==='bolt')for(let j=0;j<4;j++)metal(.05+.08*j,.19+j*.046);
      else for(let j=0;j<7;j++)metal(.018+.0038*j*j+.022*j,.204);
      sample('key_turn',.034,.049,.51,kind==='bolt'?.21:.105,1.019);
      rasp(.314,.196,290,1800,.24,.33);metal(.515,.89);wood(.522,.68);
    }else if(kind==='watch'||kind==='compass'){
      if(kind==='watch'){
        for(let j=0;j<5;j++)metal(.021+j*.041+j*j*.002,.18);
        wood(.251,.29);metal(.272,.43);
      }else{
        // A needle swings past the stop twice, then comes to rest.
        ring(.021,480,.074,.046,.19);rasp(.024,.172,290,2140,.174,.27);
        for(const [t,g] of [[.142,.36],[.306,.23],[.412,.14]]){
          ring(t,1268,.043,.124*g);metal(t+.005,g);
        }
      }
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
      if(kind==='door'){
        metal(0,.4);wood(.043,.42);
        sample('door_open',.062,2.7,.86,.154,.96);
        ring(.095,252,.124,.035,.29);
        ring(.271,126,.139,.066,.12);wood(.71,.68);
      }else{
        // Sliding wooden runners have a short initial resistance, a continuous
        // rub and a stop. No door hinge on a drawer.
        wood(.009,.46);metal(.024,.25);
        const len=.39+r()*.073;
        slide(.043,len,187,.054);
        for(let i=0;i<15;i++){
          const x=i/15,t=.048+len*x,load=.27+.71*Math.sin(Math.PI*x);
          ring(t,129+23*load,.034,.055*load,.088);
          rasp(t,.123,106,937,.094*load,.31);
          rasp(t,.059,760,3260,.029*load,.19);
        }
        wood(.055+len,.72);wood(.094+len,.22);
      }
    }else if(kind==='paper'||kind==='cloth'){
      const paper=kind==='paper';
      if(paper){
        sample('page',0,[1.25,5.85,10.05][variant%3],.68,.204,1.04);
        for(let i=0;i<6;i++)rasp(.034*i,.12,640,4930,.073,.32);
        rasp(.222,.054,240,3800,.149);
      }else{
        // Fold, then brush in the opposite direction, with no paper crack.
        for(const t of [.006,.193]){
          rasp(t,.293,90,872,.264,.31);
          scatter(t+.013,.158,24,430,2420,.058,.053);
        }
      }
    }else if(kind==='glass'){
      rasp(0,.04,950,6300,.23);
      ring(.002,1120,.089,.08);ring(.002,2018,.073,.059);ring(.002,3226,.043,.045);
      ring(.004,1125,.046,.028);ring(.009,433,.025,.038);
      ring(.076,289,.022,.079);
    }else if(kind==='metal'){metal(0,.79);ring(.012,313,.098,.039);metal(.084,.28)}
    else if(kind==='unlock'||kind==='verdict'){
      const lock=kind==='unlock';
      if(lock){
        metal(.001,.56);sample('key_turn',.154,.004,.68,.207,.965);
        ring(.179,217,.041,.053,-.12);
        rasp(.324,.208,271,1890,.27,.25);metal(.368,.38);
        metal(.531,.87);wood(.547,.88);ring(.554,119,.076,.094,.18);
        metal(.612,.28);
      }else{
        rasp(.001,.11,850,4600,.166);rasp(.086,.14,700,3900,.183);
        wood(.362,1.15);rasp(.369,.112,360,2360,.29);wood(.43,.28);
        sample('page',.492,1.31,.46,.112,1.1);
      }
    }else wood(.001,.76);
    // Independent returns share the dry input. Feeding the compounded signal
    // into the next delay had turned hard hits in a vault into audible repeats.
    const [size,wet,decay,air]={
      outdoor:[.034,.034,.061,.34],mine:[.064,.173,.611,.39],
      hall:[.042,.153,.53,.43],room:[.019,.109,.34,.38],
      nook:[.011,.058,.219,.28],corridor:[.026,.129,.477,.48],
      studio:[.014,.071,.231,.277],vault:[.052,.169,.599,.367]
    }[acoustics]||[.019,.109,.34,.38];
    const echo=new Float32Array(data.length);
    for(const [ratio,level] of [[1,1],[1.393,-.81],[1.927,.71],[2.19,.56]]){
      const delay=Math.round(rate*size*ratio)|1;
      const line=new Float32Array(delay);
      let lp=0,pos=0;
      for(let i=0;i<data.length;i++){
        lp+=air*(line[pos]-lp);
        line[pos]=data[i]+decay*lp;
        if(++pos===delay)pos=0;
        echo[i]+=lp*level;
      }
    }
    const felt=step&&floor==='carpet';
    const trim=kind==='glass'||kind==='china'?.84:kind==='metal'||kind==='bell'?.92:1;
    let last=0;
    for(let i=0;i<data.length;i++){
      last+=(felt?.246:1)*(data[i]+wet*echo[i]-last);
      data[i]=.61*Math.tanh(last*trim/.61)*Math.min(1,(data.length-i)/420);
    }
    return data;
  }
  let owner,scene,space,lastX,lastZ,phase=0,sequence=0,lastMode,lastStep=-1;
  let lastTouch,atTouch=-Infinity,quietUntil=-Infinity,atGesture=-Infinity;
  const bank=new Map(),playing=new Map(),rugs=[],overlays=[],objects=new Map(),returns=[];

  // A pair of early side-wall reflections. One pair per room, no convolution,
  // with unequal delays to keep the mono fold-down clean on a phone.
  function reflections(ctx,out){
    if(returns.length||space==='outdoor'||!scene.room?.size||!ctx.createDelay||
       !ctx.createStereoPanner||!ctx.createBiquadFilter)return;
    const [w,d]=scene.room.size, h=scene.room.height||2.8;
    const wet={nook:.044,studio:.047,room:.075,corridor:.086,hall:.101,mine:.134,vault:.126}[space];
    const send=ctx.createGain();returns.push(send);
    for(const side of [-1,1]){
      const delay=ctx.createDelay(.25),tone=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createStereoPanner();
      delay.delayTime.value=Math.min(.235,((side<0?1.37*w:1.52*d)+.8*h)/343);
      tone.type='lowpass';tone.frequency.value=side<0?3250:2710;tone.Q.value=-4;
      gain.gain.value=wet*(side<0?.91:1);pan.pan.value=side*.72;
      send.connect(delay);delay.connect(tone);tone.connect(gain);gain.connect(pan);pan.connect(out);
      returns.push(delay,tone,gain,pan);
    }
  }
  function play(kind,gain,pan=0,delay=0){
    const bus=G.Sound?.foleyBus?.();
    if(!bus||!owner||document.hidden)return false;
    const {ctx,out,buffers}=bus;
    const variant=(sequence++)%(kind.startsWith('step:')?9:3);
    const layers=(buffers.step?1:0)|(buffers.page?2:0)|(buffers.door_open?4:0)|(buffers.key_turn?8:0);
    const key=kind+':'+variant+':'+space+':'+layers;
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
    // A centred sound goes through the identical equal-power path. Skipping
    // the panner at exactly zero used to make that single point 3 dB louder.
    const stereo=ctx.createStereoPanner?ctx.createStereoPanner():null;
    if(stereo){stereo.pan.value=pan;gainNode.connect(stereo);stereo.connect(out)}
    else gainNode.connect(out);
    reflections(ctx,out);
    if(returns.length)gainNode.connect(returns[0]);
    source.onended=()=>{playing.delete(source);source.disconnect();gainNode.disconnect();stereo?.disconnect()};
    playing.set(source,gainNode);source.start(ctx.currentTime+delay);
    return true;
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
    for(const n of returns)n.disconnect();
    returns.length=0;
    playing.clear();
  }
  function clear(){
    stop();lastTouch=null;atTouch=quietUntil=atGesture=-Infinity;
    rugs.length=overlays.length=0;objects.clear();
    scene=owner=lastX=lastZ=lastMode=null;phase=0;lastStep=-1;
  }
  const shortName=p=>String(p?.model||'').split(':').pop();
  function profile(room){
    const [w,d]=room.size||[5,5],h=room.height||2.8;
    if(/묘소|지하실|지하 방|석실|예배당/.test(room.title))return 'vault';
    if(room.outdoor&&!/온실/.test(room.title))return 'outdoor';
    if(room.theme==='03-koki'&&!/사무소/.test(room.title)||/갱도|탄광|동굴|막장|수직갱/.test(room.title))return 'mine';
    if(/복도|회랑|병동|통로/.test(room.title)||Math.max(w,d)>Math.min(w,d)*2.35)return 'corridor';
    if(h>=4||w*d*h>275||/무도회|대강당|큰 홀/.test(room.title))return 'hall';
    if(h<2.15||w*d<10)return 'nook';
    if(/침실|다실|거실|응접실|호텔/.test(room.title))return 'studio';
    return 'room';
  }
  const floorKinds=[
    [/rug\b|carpet|runner|juutan|dantsu/,'carpet'],
    [/^tatami|yojohan|yellow-mat|ampera/,'tatami'],
    [/^rail-straight$|^track-straight$|^track-curve$|^jeoncha-gwedo$|^gallery-deck$/,'rail'],
    [/nukarumi/,'mud'],[/snow-walk/,'snow'],[/pine-litter/,'pine'],
    [/^sand-(pit|furrows)$/,'sand'],[/gravel-path/,'gravel'],[/grass-verge|eighth-green/,'grass'],
    [/^(eaves-paving|pavement|jinzoseki-floor|yard-slab)$/,'stone'],
    [/^tomette-floor$/,'tile'],
    [/^(engawa|dobu-ita|watari-ita|rouka-yuka|ageita-floor|barn-floor-board|shop-floor|itanoma|tabakoya-agari|concert-dais|band-dan)$/,'boards'],
    [/^(anbang-araetmok|ondol-bang)$/,'linoleum'],
  ];
  function overlay(p){
    const m=shortName(p);
    if(m==='prof-floor')return p.opts?.kind==='plank'?'boards':'linoleum';
    return floorKinds.find(([pattern])=>pattern.test(m))?.[1]||'';
  }
  function start(c,d){
    clear();owner=c;scene=d;
    const room=c.stage||d.room;
    d.roomG?.traverse(o=>{
      if(o.userData?.foley!=='carpet')return;
      const {width,height}=o.geometry.parameters;
      rugs.push([o.position.x,o.position.z,width/2,height/2,o.position.y||0]);
    });
    for(const e of d.entries||[]){
      objects.set(e.p,e);
      const floor=overlay(e.p);
      if(floor)overlays.push({floor,e});
    }
    // A loose runner lies on top of the rush mat or wood below it.
    const rank={carpet:3,tatami:2,rail:1};
    overlays.sort((a,b)=>(rank[b.floor]||0)-(rank[a.floor]||0));
    space=profile(room);
  }
  const hidden=e=>e?.visible===false||e?.group?.visible===false;
  function ground(c,d,x,z){
    // A room dressing can sit underneath an authored raised floor.
    let rug=-Infinity;
    for(const [cx,cz,hw,hd,y] of rugs)if(Math.abs(x-cx)<=hw&&Math.abs(z-cz)<=hd)rug=Math.max(rug,y);
    for(const {floor,e} of overlays){
      if(hidden(e)||!e.box)continue;
      const {min,max}=e.box;
      if(x<min.x||x>max.x||z<min.z||z>max.z||max.y<rug)continue;
      const p=e.p, name=shortName(p);
      if(floor!=='rail')return floor;
      const angle=(p.rot||0)*Math.PI/180;
      const dx=x-p.at[0],dz=z-p.at[1],co=Math.cos(angle),si=Math.sin(angle);
      const u=(co*dx-si*dz)/((p.scale||1)*(p.sx||1)),v=(si*dx+co*dz)/(p.scale||1);
      if(name==='gallery-deck'){
        const r=Math.hypot(u,v);
        if(r>=1.765&&r<=2.62)return 'rail';
      }else if(name==='rail-straight'){
        if(!p.opts?.twisted&&Math.abs(Math.abs(u)-.27)<.085)return 'rail';
      }else if(name==='jeoncha-gwedo'){
        return Math.abs(Math.abs(Math.abs(u)-1.1)-.5335)<.085?'rail':'stone';
      }else{
        // Track length is local x, the centreline curves towards the ends.
        const opt=p.opts||{}, arc=name==='track-curve'?(opt.dir||1)*(Math.pow((opt.len||20)/2,2)/2-u*u)/(2*(opt.r||300)):0;
        if(Math.abs(Math.abs(v-arc)-.567)<.095)return 'rail';
        if(opt.bed!==false)return 'gravel';
      }
    }
    if(rug!==-Infinity)return 'carpet';
    if(c.themeId==='01-yellow-room'&&c.n===1){
      if((Math.abs(x-7.84)<=.72&&Math.abs(z-12.89)<=1.99)||
         (Math.abs(x-6.39)<=1.45&&Math.abs(z-13.09)<=.71)||
         (Math.abs(x-4.97)<=.71&&Math.abs(z-11.7)<=1.44))return 'gravel';
    }
    if(c.themeId==='09-greene'&&c.n===3)return 'stone';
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
    const intensity={carpet:.31,tatami:.39,rail:.38,stone:.43,mud:.414,boards:.405}[floor]||.46;
    play('step:'+floor,intensity*Math.min(1,.62+.21*dist/dt),sequence%2?.085:-.085);
    lastStep=now;
  }
  // Only visible identity, material and explicit verb influence sound.
  // Never use lock state, clue text, solution, or a hidden inventory item.
  const tones={
    person:'',animal:'',remains:'',tree:'wood',bush:'leaves',flower:'leaves',
    rock:'stone',cave:'stone',ground:'earth',water:'water',wall:'stone',
    floor:'wood',ceiling:'wood',door:'door',window:'pane',curtain:'cloth',
    stairs:'wood',pillar:'wood',lamp:'metal',candle:'metal',fireplace:'stone',
    clock:'clockwork',switch:'switch',machine:'metal',chair:'wood',table:'wood',
    bed:'cloth',wardrobe:'drawer',drawers:'drawer',shelf:'wood',safe:'metal',
    bookcase:'wood',mirror:'pane',carpet:'cloth',paper:'paper',box:'wood',
    dish:'china',bottle:'glass',picture:'paper',food:'cloth',trinket:'metal',
    clothes:'cloth',tool:'metal',rope:'rope',heap:'cloth',fence:'wood',
    building:'stone',vehicle:'metal',rail:'metal',sign:'wood',music:'metal',
    statue:'stone',shrine:'wood',washstand:'china',thing:'cloth'
  };
  const footContact={earth:'earth',grass:'leaves',mud:'earth',sand:'earth',snow:'earth',tatami:'straw',
    carpet:'cloth',linoleum:'cloth',stone:'stone',tile:'stone',boards:'wood',rail:'metal',
    gravel:'stone',pine:'leaves'};
  function material(p,a,theme=owner?.themeId){
    if(!p?.model)return '';
    const m=shortName(p);
    const id=p.model.includes(':')?p.model:(theme||'')+':'+m;
    const cat=G.Reactions?.category?.(id);
    const verb=a?.label||'';
    if(/받아 적|받아적|그려 본|그려본|베껴|그린다|필기|써 본|밑줄/.test(verb))return 'pencil';
    if(/묻는다|이야기|증언|물어|듣는다|대답|진술|들어 본다|대화|심문|말한다|말해|불러|나간다|쳐다|바라본|지켜본|들여다|생각|추리|가늠/.test(verb))return '';
    if(m==='person'||cat==='person')return '';
    if(/^(covered-coffin|coffin-unfinished|pigsty|towel-rack|yokan-door|diving-tower)$/.test(m))return 'wood';
    if(/^(cold-storage-drawers|torikago)$/.test(m))return 'metal';
    if(m==='shitai-daicho')return 'book';
    if(cat==='animal'||cat==='remains')return '';
    if(/시곗?바늘|태엽|나사|다이얼/.test(verb)||cat==='clock'&&/바늘|돌린다/.test(verb))return 'clockwork';
    if(/스위치|불을 켜|불을 끈|눌러 본다/.test(verb))return 'switch';
    if(/문서|전표|서류|쪽지|봉투|편지|사진|종이|지도를|신문/.test(verb))return 'paper';
    if(/페이지|책을|책장|수첩|장부/.test(verb))return 'book';
    if(/열쇠|걸쇠|금속|철사|동전/.test(verb))return 'metal';
    if(/서랍|약장|장롱/.test(verb))return 'drawer';
    if(/창문|덧문|뚜껑|금고/.test(verb)&&/열|연다|닫|젖/.test(verb))return 'hinge';
    if(/커튼|이불|옷감|손수건/.test(verb))return 'cloth';
    if(/밧줄|매듭/.test(verb))return 'rope';
    if(/덤불|나뭇잎/.test(verb))return 'leaves';
    if(/유리병|약병|플라스크/.test(verb))return 'glass';
    if(/찻잔|접시/.test(verb))return 'china';
    const ground=overlay(p);
    if(ground)return footContact[ground];
    if(/shoji|fusuma/.test(m)&&!/garasu/.test(m))return 'screen';
    if(/boot-prints|footprints|shoe-prints|hoe[fv]|dust|hoof-prints|charcoal-path/.test(m))return 'earth';
    if(/bookcase|bookshelf|chadansu|shumidan|old-kyozukue|piano/.test(m))return 'wood';
    if(/cotton-wool|shroud/.test(m))return 'cloth';
    if(/cabinet-photos|portrait-photo/.test(m))return 'paper';
    if(/tumbler$|^glass-eye|glass-bowl|glass-stamp/.test(m))return 'glass';
    if(/stone-sink|wall-fountain|well-grove|well-bottom/.test(m))return 'stone';
    if(m==='well-tsurube')return 'rope';
    if(/entry-log|daicho|uketorisho|yosho|testament|kakichuke|ledger|book|diary|journal|notebook/.test(m))return 'book';
    if(/paper|letter|telegram|hanshi|diagram|fuda|card/.test(m))return 'paper';
    if(/(?:^|-)(?:safe|steel|iron|brass|metal|coin|key|lock)(?:-|$)/.test(m)&&cat!=='clock')return 'metal';
    if(/clock|dokei|watch/.test(m))return 'clockwork';
    if(/drawer|cabinet/.test(m))return 'drawer';
    if(/(?:^|-)(?:gate|door|doors)$/.test(m))return 'door';
    if(/bottle|vase|flask|^glass$/.test(m))return 'glass';
    if(/window|mirror|garasu|glass-pane/.test(m))return 'pane';
    if(/porcelain|china|coffee-cup|saucer|teacup|tea-set|shichirin|bifuteki-zen/.test(m))return 'china';
    if(/ishidoro|suzuri|marble|concrete|brick|boulder|stone-wall/.test(m))return 'stone';
    if(/cloth|curtain|pillow|haramaki|kakubo/.test(m))return 'cloth';
    if(/hedge|bush|leaf|thicket/.test(m))return 'leaves';
    if(/rock|slab/.test(m))return 'stone';
    if(cat==='floor')return footContact[owner?.stage?.floorStyle]||'wood';
    return tones[cat]??(/chair|bench|table|wood|desk|box|shelf/.test(m)?'wood':'cloth');
  }
  // A glance at a closed drawer must not sound like it opened. Likewise a
  // clock case can be touched without setting its hands in motion.
  const glance=kind=>({drawer:'wood',door:'wood',screen:'paper',clockwork:'wood',switch:'metal'}[kind]||kind);
  function contact(p,kind,gain,delay=0){
    const e=objects.get(p);
    if(!kind||hidden(e))return false;
    const pos=e&&G.RoomTone?.location?.(e,G.RoomTone.listener(owner,scene));
    const pan=pos?pos.side*.44:0;
    const near=pos?1/(1+.16*Math.max(0,pos.distance-1)):1;
    return play(kind,gain*(.54+.46*near),pan,delay);
  }
  function inspect(c,p){
    if(owner!==c||!p||hidden(objects.get(p))||performance.now()<quietUntil)return;
    const now=performance.now();
    if(p===lastTouch&&now-atTouch<1150)return;
    lastTouch=p;atTouch=now;
    contact(p,glance(material(p)),.384);
  }
  function act(c,p,a){
    if(owner!==c||hidden(objects.get(p)))return;
    quietUntil=performance.now()+300;
    let kind=material(p,a);
    if(/^(screen|door|drawer|clockwork|switch)$/.test(kind)&&a?.label&&
      !/당기|당겨|돌리|돌린|누르|눌러|누른|열|연다|닫|젖|켠|켜|끈|빼|민다|밀어|기울/.test(a.label))kind=glance(kind);
    contact(p,kind,.76);
  }
  function gesture(name){
    if(!owner||owner!==G.Play?.cur||!G.Inspect?.open||!['tap','knock','rustle','creak','scrape'].includes(name))return false;
    // Inspect also shows inventory objects. Resolve its current model, rather
    // than accidentally using the previous, possibly now invisible, world prop.
    const def=G.Inspect.debug?.obj?.children?.[0]?.userData?.propDef;
    if(!def)return false;
    const p={model:def.themeId+':'+def.key};
    const mat=material(p);
    if(!mat)return true;
    if(performance.now()-atGesture<95)return true;
    const kind=glance(mat);
    if(name==='creak'&&!/^(screen|door|drawer|wood|metal)$/.test(mat))return false;
    if(name==='scrape'&&!/^(china|stone|cloth|paper|rope|leaves|earth|straw)$/.test(kind))return false;
    if(name==='rustle'&&!/^(book|cloth|paper|rope|leaves|earth|water|straw)$/.test(kind))return false;
    atGesture=performance.now();
    if(name==='creak')return play(mat==='wood'||mat==='metal'?'hinge':mat,.67);
    if(name==='knock'){
      const ok=play(kind,.72,-.056);
      if(/^(wood|metal|pane|china|stone)$/.test(kind))play(kind,.51,.041,.148);
      return ok;
    }
    return play(kind,name==='tap'?.41:.62);
  }
  function solve(c,p,phys,impact){
    if(owner!==c)return;
    // The response replaces the stock stamp. Use the actual source position
    // and room return, and let stop() cancel any scheduled sounds on exit.
    if(impact?.sound){
      quietUntil=performance.now()+730;
      contact(impact.source,impact.sound,impact.level,impact.delay);
      return;
    }
    const type=p?.lock&&G.Mechanism?.type?.(c,p,G.Fieldwork?.modeOf?.(c,p.lock));
    const kind=['bell','screen','bolt','drawer','wheel','watch','compass','trace','strips'].includes(type)
      ?type:phys||material(p)==='door'?'unlock':'verdict';
    quietUntil=performance.now()+730;
    contact(p,kind,kind==='bell'?.72:.93,kind==='drawer'?.37:0);
  }
  function event(name){if(name==='birds')play('birds',.85,-.22)}
  return {start,clear,frame,inspect,act,solve,event,stop,render,gesture,material,profile,overlay,ground};
})();
