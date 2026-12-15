// Original modelled instruments. No samples, no network. Rendered at build
// time so even the denser strings cost nothing on the player's device.
const SR=32000;
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
const tab=Float32Array.from({length:65536},(_,i)=>Math.sin(i*Math.PI/32768));
const sin=x=>tab[(x*65536)&65535];
const clamp=x=>Math.max(0,Math.min(1,x));
const pow2=x=>2**x;

// A small collection of damped bodies. Each mode has its own decay; the
// higher partials lose their energy to the bridge sooner than the fundamental.
// [scale, attack, damping, stretch, strings, pair spacing, hammer, partials]
const struck={
  felt:[.77,.0063,.89,.00017,3,.0013,.216,[1,.64,.44,.22,.186,.193,.055,.021,.065,.092,.045,.021,.04,.029,.01]],
  grand:[.73,.0044,.65,.0001,3,.001,.175,[1,.79,.54,.37,.176,.28,.105,.031,.143,.122,.09,.041,.063,.033,.016,.003,.023,.016]],
  upright:[.69,.004,.99,.0002,3,.0026,.175,[.95,.68,.47,.31,.15,.209,.092,.022,.132,.147,.062,.038,.061,.054,.028]],
  muted:[.74,.0028,2.94,.00024,2,.002,.347,[.94,.61,.34,.16,.092,.074,.049,.029,.008,.036,.018]],
  pizz:[.76,.007,2.12,.00004,1,0,.36,[.84,.65,.51,.24,.192,.071,.026,.058,.13,.094,.089,.046]],
  harp:[.72,.0042,.85,.000045,1,0,.124,[1,.46,.203,.16,.088,.026,.059,.071,.068,.048,.024,.004,.012,.032,.023]],
  lute:[.63,.002,1.47,.00005,2,.003,.268,[.87,.64,.47,.26,.12,.035,.116,.15,.127,.084,.055,.012,.044,.07,.052]],
  zither:[.65,.003,1.21,.000083,1,0,.198,[.78,.62,.6,.49,.28,.057,.125,.233,.166,.167,.091,.057,.038,.05,.028]],
  dulcimer:[.55,.0019,1.18,.00025,3,.0031,.188,[.77,.7,.57,.38,.13,.12,.206,.188,.156,.115,.028,.046,.063,.055]],
  cedar:[.74,.003,3.12,0,1,0,.285,[1,.19,.107,.04,.022,.016]],
  frame:[.69,.004,1.92,0,1,0,.36,[.95,.47,.21,.085,.052,.032,.026]],
  iron:[.51,.009,.624,0,1,0,.26,[.79,.283,.198,.14,.114,.092,.051]],
  celesta:[.53,.009,.96,0,1,0,.146,[.96,.193,.084,.043,.025,.018]],
  crystal:[.45,.025,.65,0,1,0,.091,[1,.197,.064,.041,.026,.012]]
};
const modes={
  cedar:[1,3.92,8.59,10.84,13.44,15.3],
  frame:[1,1.49,2.34,3.5,4.8,8.27,11.5],
  iron:[1,2.006,2.973,4.397,6.488,7.39,9.38],
  celesta:[1,3.992,8.51,11.95,14.63,16.56],
  crystal:[1,2.08,3.003,5.407,7.08,9.84]
};
// [gain, attack, vibrato, air, vibrato speed, unison spread, partials]
// The second resonating body vibrates freely. The onset of vibrato is held
// back until the bow or air column has set the pitch.
const held={
  cello:[.39,.182,.0036,.102,4.5,.00056,[.84,.7,.59,.32,.397,.24,.138,.116,.085,.119,.083,.062,.078,.035,.052,.034,.041,.026]],
  viola:[.346,.223,.0046,.091,5.14,.0015,[.82,.44,.49,.315,.217,.24,.135,.075,.165,.094,.085,.107,.094,.065,.056,.021,.032,.024,.025]],
  bassbow:[.346,.614,.0015,.106,4.37,.00214,[.78,.82,.63,.34,.19,.28,.102,.111,.113,.066,.032,.067,.032,.042,.032,.02]],
  silk:[.32,.846,.0023,.056,4.8,.00327,[.85,.7,.39,.261,.26,.176,.098,.135,.027,.044,.026,.039,.021,.023]],
  harmonic:[.26,.55,.0037,.08,5.27,.0027,[.31,.86,.086,.23,.29,.075,.118,.056,.083,.043,.039,.014]],
  flute:[.328,.177,.0021,.145,4.25,.00023,[1,.176,.108,.086,.051,.041,.015,.014,.006]],
  clarinet:[.341,.134,.0015,.052,4.05,.0001,[.92,.069,.474,.066,.195,.038,.075,.038,.064,.018,.035]],
  horn:[.361,.363,.0019,.061,4.09,.00076,[.84,.785,.388,.212,.133,.072,.035,.018,.007]],
  organ:[.309,.294,0,.024,4.68,.0009,[.843,.84,.126,.298,.042,.056,.027,.128,.007,.029,.009,.023]],
  bandoneon:[.298,.126,.0012,.029,4.44,.00253,[.93,.695,.56,.283,.237,.144,.146,.095,.065,.053,.039,.049,.031,.031]],
  glass:[.292,.843,.0012,.042,4.28,.00282,[.9,.168,.078,.092,.031,.038,.012,.027]]
};
function resonator(f,seconds){
  const a=Math.exp(-1/(seconds*SR));
  const c=2*a*Math.cos(2*Math.PI*f/SR),d=a*a;
  let p=0,q=0;
  const feed=Math.sin(2*Math.PI*f/SR)*Math.sqrt(1-d);
  return x=>{const v=feed*x+c*p-d*q;q=p;p=v;return v};
}
function tap(kind,f,r){
  const [scale,attack,damping,stretch,strings,spread,impact,levels]=struck[kind];
  const k=damping*(f/273)**.29;
  const size=Math.ceil(SR*Math.min(7.8,6.9/k));
  const data=new Float32Array(size);
  const metal=!!modes[kind],piano=['grand','felt','upright','muted'].includes(kind);
  for(let n=0;n<levels.length;n++){
    const h=n+1,ratio=metal?modes[kind][n]:h*Math.sqrt(1+stretch*h*h);
    if(f*ratio>12800)continue;
    const damp=k*(.86+n**1.25*(metal?.293:piano?.122:.151));
    const fade=Math.exp(-damp/SR);
    const start=r()*.33;
    for(let j=0;j<strings;j++){
      const delta=(j-(strings-1)*.5)*spread;
      const speed=f*ratio*(1+delta)/SR;
      let a=levels[n]*(.94+.12*r())/strings,ph=start+r()*.033;
      const bend=(kind==='zither'?.059:kind==='pizz'?.047:.012)*speed*SR*.062;
      let early=1;const release=Math.exp(-1/(SR*.062));
      for(let i=0;i<size&&a>.00007;i++){
        data[i]+=a*sin(ph-bend*early);
        ph+=speed;early*=release;a*=fade;
      }
    }
  }
  // Hammer noise and bridge resonance. Never reuse a synthetic key click.
  const body=resonator(piano?309:kind==='pizz'?146:415,.027);
  const wire=resonator(piano?984:kind==='pizz'?572:1353,.014);
  let hi=0,lo=0,last=0,noise=1;
  const fall=Math.exp(-(piano?(kind==='muted'?52:66):metal?134:114)/SR);
  // Three resonating regions in the wood move with the strings after the
  // hammer leaves them. Damped keys let more of the action come through.
  const board=piano&&[132,232,677].map((n,i)=>resonator(n,[.031,.021,.014][i]));
  const cutoff=clamp((piano?.307:metal?.56:.487)+f/4510);
  for(let i=0;i<size;i++){
    const time=i/SR,x=(r()*2-1)*noise;
    noise*=fall;hi+=.57*(x-hi);lo+=.09*(x-lo);
    const touch=(.46*body(lo)+.36*wire(hi)+.49*(hi-lo))*impact;
    const rise=clamp(time/attack);
    let signal=data[i]*rise*(2-rise);
    if(board){
      const input=.052*signal+.38*lo;
      const bridge=.49*board[0](input)+.37*board[1](input)+.32*board[2](input);
      signal+=(kind==='muted'?.76:.61)*bridge+touch*(kind==='muted'?2.25:1.54);
    }else signal+=touch;
    last+=cutoff*(signal-last);
    data[i]=last*scale*clamp(i/22)*clamp((size-i)/600);
  }
  return data;
}
function sustain(kind,f,r){
  const [volume,rise,vibrato,breath,speed,spread,levels]=held[kind];
  const size=SR*8,buf=new Float32Array(size);
  // Evolving partials via two wavetables. The attack has a rougher edge
  // than the sustain and the harmonics move independently of overall volume.
  const depth=8192,smooth=new Float32Array(depth),bright=new Float32Array(depth);
  for(let n=0;n<levels.length;n++){
    const h=n+1,phase=r(),frequency=f*h;
    if(frequency>11500)break;
    const shade=1/(1+frequency/(kind==='horn'?709:kind==='cello'?1487:2650));
    const weight=levels[n]*(.853+.25*r());
    for(let j=0;j<depth;j++){
      const v=weight*sin(phase+j*h/depth);
      smooth[j]+=v*shade;bright[j]+=v*shade**.4;
    }
  }
  const grain=resonator(kind==='flute'?1820:893,.004);
  let l=0,h=0,phase1=r(),phase2=r(),w=0;
  const s1=r(),s2=r(),s3=r(),voice=kind==='flute'||kind==='clarinet'||kind==='horn';
  const bite=voice?.024:kind==='organ'?.001:.008;
  const entry=rise*(.91+.17*r());
  for(let i=0;i<size;i++){
    const t=i/SR,stress=clamp(t/entry),uneven=sin(.71*t+s3);
    const bend=vibrato*(sin(speed*t+.15*uneven+s1)*clamp(t*2)+.47*sin(.67*t+s2));
    const freq=f/SR*(1+bend-bite*(1-stress)**3);
    phase1+=freq*(1-spread);phase2+=freq*(1+spread+.00035*uneven);
    const a=(phase1*depth)&8191,b=(phase2*depth)&8191;
    const intensity=.7+.086*uneven+.148*sin(.39*t+s2)+.044*sin(t*speed+s1);
    const spectrum=.309+.39*(1-stress)+.137*uneven;
    const tone=(smooth[a]*.615+smooth[b]*.385)*(1-spectrum)+(bright[a]*.615+bright[b]*.385)*spectrum;
    const x=r()*2-1;
    l+=.047*(x-l);h+=.43*(x-h);
    const edge=(h-l+.34*grain(h))*breath*(1.18+2*(1-stress));
    w+=.56*((tone*intensity+edge)*volume-w);
    buf[i]=w*stress*(2-stress)*clamp((size-i)/1400);
  }
  return buf;
}
function sample(kind,midi){
  const f=440*pow2((midi-69)/12);
  const r=rng(midi*53987+kind.charCodeAt(0)*857+kind.length);
  if(kind==='reverse')return tap('celesta',f,r).reverse();
  if(held[kind])return sustain(kind,f,r);
  if(!struck[kind])throw Error('Missing instrument '+kind);
  return tap(kind,f,r);
}

// Size and absorption of the recording spaces. Early side reflections lead
// into a damped feedback delay network, with no impulse responses to license.
const places={
  mine:[1.61,.79,.47,.37],paper:[.69,.61,.204,.57],room:[.92,.733,.32,.55],
  hall:[1.32,.785,.404,.48],snow:[1.17,.699,.315,.35],mirror:[1.38,.817,.492,.383],
  parlour:[.845,.69,.26,.49],sea:[1.62,.807,.43,.432],passage:[1.14,.746,.33,.447],
  vault:[1.73,.819,.485,.413],nook:[.618,.58,.199,.425]
};
function space(left,right,name){
  const [size,decay,mix,air]=places[name];
  const lines=[1183,1499,1601,1811,1979,2179,2321,2473].map(n=>new Float32Array((n*size)|1));
  const h=new Float64Array(8),p=new Uint32Array(8);
  let l=0,r=0;
  const a=Math.round(size*SR*.0143),b=Math.round(size*SR*.0199);
  for(let i=0;i<left.length;i++){
    let sum=0;
    for(let j=0;j<8;j++){h[j]+=air*(lines[j][p[j]]-h[j]);sum+=h[j]}
    const dryL=left[i],dryR=right[i];
    l+=.245*(dryL-l);r+=.245*(dryR-r);
    for(let j=0;j<8;j++){
      const send=(j&1?l:r)*(j&2?-.36:.36);
      lines[j][p[j]]=send+decay*(sum*.25-h[j]);
      if(++p[j]>=lines[j].length)p[j]=0;
    }
    left[i]+=mix*(h[0]+h[3]+h[4]-h[6]+.32*(i>b?right[i-b]:0));
    right[i]+=mix*(h[2]+h[5]-h[1]+h[7]+.34*(i>a?left[i-a]:0));
  }
}
module.exports={SR,rng,clamp,sample,space,sustained:name=>!!held[name]};
