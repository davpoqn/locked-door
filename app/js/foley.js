// Spatial foley. Original deterministic synthesis, optionally layered with the
// same CC0 recordings as the intro. All playback goes through Sound's FX bus.
window.G=window.G||{};
G.Foley=(()=>{
  const rate=24000, TAU=2*Math.PI;
  const steps=[.67,1.3,1.94,2.61,3.32,3.99,4.64,6.02,6.69];
  // Keep the same leather shoe throughout. Vary the *support* under it:
  // body frequency ratio, hard edge, release time, grain/friction.
  const floorsByCase=[
    [1,1,1,1],             // practice
    [.97,.96,1.02,1.16],  // 01 garden & pavilion
    [.91,.90,1.15,.84],   // 02 heavy residential floors
    [.84,.88,1.18,1.34],  // 03 pit, cinders
    [1.07,.93,.93,1.05],  // 04 boarding house
    [1.04,1.06,.96,.87],  // 05 hotel and lawn
    [.96,1.05,1.08,1.06], // 06 terraced houses
    [.9,.84,1.13,1.28],   // 07 shore, caves
    [1.13,.91,1.22,1.12], // 08 thin attic boards
    [.89,.98,1.14,.94],   // 09 winter mansion
    [1.12,1.14,1.12,1.09],// 10 tower
    [1.06,.87,.84,1.14],  // 11 quiet timber & straw
    [.98,1.07,1.03,.92],  // 12 city & villa
    [.86,1.09,1.26,.83],  // 13 high stone halls
    [1.1,1.04,.98,.92],   // 14 dance floor
    [.95,1.11,1.10,1.22], // 15 rail yard
    [1.02,.88,.9,1.19],   // 16 shops & earthen floors
    [1.15,.98,.89,1.09],  // 17 shop & workshop
    [.94,.89,1.17,.97],   // 18 country house
    [1.08,1.13,.91,.76]   // 19 tiled wards
  ];
  function render(kind,variant=0,acoustics='room',buffers={},caseNo=0){
    const step=kind.startsWith('step:'),floor=kind.slice(5);
    let seed=317+variant*931;
    for(const c of kind)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
    const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const bend=.95+r()*.1;
    const long=/^(paper|book|drawer|bolt|wheel|unlock|key|verdict|metal|strips|trace|coin|watch|iron|crossbar|lever|tube|receipts|beads|drape|punch|railThrow|lensSeat|snowPress|towerOpen|towerClosed|towerStopped|harpSweep|pitBell|deskBell|coalFall|tubRoll|grilleTest|ironGate|coldRack)$/.test(kind);
    const open=/^(mine|vault|hall)$/.test(acoustics);
    const data=new Float32Array(Math.ceil(rate*(step?.48:kind==='bell'?2.02:long?(open?1.93:1.57):1.08)));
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
    // Small brass bolt: a thumb winds up tension, the pins travel, the
    // housing takes the impact. Keep this all in the one contact buffer.
    function latch(t,force){
      const hit=t+.274+r()*.078;
      const detents=2+(variant%3);
      for(let j=0;j<detents;j++){
        const s=t+(hit-t)*(.08+.55*j/detents)+r()*.013;
        ring(s,798+r()*490,.007,.039*force);
        rasp(s,.041,480,4690,.132*force,.097);
      }
      slide(t,hit-t,419,.046*force);
      metal(hit,.65*force);
      ring(hit+.008,201,.052,.092*force,.13);
      ring(hit+.019,475,.054,.041*force,-.016);
      ring(hit+.023,1513,.059,.016*force);
      ring(hit+.028,1521,.063,.011*force);
      wood(hit+.013,.56*force);
      scatter(hit,.084,13,520,3670,.114*force,.04);
      const rebound=hit+.071+r()*.05;
      rasp(rebound,.053,638,3580,.085*force);
      ring(rebound,805,.038,.027*force);
      ring(rebound+.041,321,.108,.014*force);
    }
    // Let the recorded sheet settle back onto the stack. A narrow fold and
    // the paper's broader body move at different rates. Works before decode.
    function leaf(t,l,turn){
      const j=variant%3,off=[1.218,5.814,10.023][j];
      const dur=(turn?1.087:.904)+[.024,.035,0][j];
      const speed=(turn?1.016:1.12)+.041*(r()-.5);
      sample('page',t,off,dur,l*(turn?.251:.218),speed);
      const gain=l*(buffers.page?.55:1.47);
      const lift=t+.036+r()*.036;
      for(let i=0;i<4;i++){
        const s=lift+i*.045+r()*.039;
        scatter(s,.064,8,710+i*84,4420,.079*gain,.042);
        rasp(s,.166,253,1810,.158*gain,.32);
      }
      const fold=t+dur*(.38+r()*.101);
      for(let i=0;i<4;i++){
        const s=fold+i*.037;
        ring(s,194+41*i,.018,.039*gain,.24);
        rasp(s,.129,211,3025,.144*gain,.31);
      }
      const settle=t+dur*.838;
      rasp(settle,.214,123,1258,.116*l,.31);
      ring(settle+.017,176,.042,.026*l,-.13);
      scatter(settle+.052,.089,11,556,2920,.057*l,.059);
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
    // A short stroke across the weave. Sliding faster excites the finer
    // fibres, with the lower band trailing the loaded fold. No page sample.
    function weave(t,len,force,returning=false){
      const pos=Math.round(t*rate),n=Math.round(len*rate);
      let low=0,mid=0,high=0,drag=0,fold=0,wear=0;
      for(let i=0;i<n;i++){
        const x=i/n,u=returning?1-x:x;
        const push=Math.min(1,x*8)*(1-x*x)*(1-x*x);
        const velocity=.4+2.2*u*(1-u)+.28*u;
        const noise=2*r()-1;
        wear=.992*wear+.008*noise;
        low+=.052*(noise-low);
        mid+=(.104+.083*velocity)*(noise-mid);
        high+=(.188+.194*velocity)*(noise-high);
        const pressure=(mid-low)+.44*velocity*(high-mid);
        drag+=.153*(pressure-drag);
        fold+=.091*(drag-fold);
        data[pos+i]+=force*push*(.94+wear*3.3)*(.36*pressure+1.36*drag-.65*fold);
      }
    }
    if(step){
      const soft=['earth','grass','carpet','tatami','sand','snow','pine','mud'].includes(floor);
      const [body,edge,tail,grain]=floorsByCase[caseNo]||floorsByCase[0];
      const toe=.078+r()*.029;
      const fibre=floor==='carpet'||floor==='tatami';
      const hard=floor==='tile'||floor==='stone'||floor==='rail';
      const pressure=(.94+r()*.12)*(variant%2?1:.97);
      const heel=pressure*(soft?.62:hard?1:.84)*edge;
      const base=body*(floor==='boards'?144:soft?114:176);
      ring(.004,base,.024*tail,.134*pressure,.5);
      ring(.008,base*2.07,.014*tail,.083*heel,.31);
      rasp(.002,.079,80,soft?950:1920,.23*heel);
      // Two short non-harmonic transients carry the shoe on phone speakers.
      rasp(.007,.032,480,soft?1650:hard?5220:3260,.31*heel,.045);
      ring(.008,(hard?879:535)*body,.006,.073*heel,.31);
      ring(toe,base*.91,.017,.078*pressure,.28);
      rasp(toe,.064,205,soft?1120:2570,.229*heel,.052);
      rasp(toe+.012,.086,730,soft?2020:3150,.10*grain,.14);
      if(!soft)ring(toe+.005,base*2.87,.009,.053*heel,.17);
      if(floor==='tatami'){
        // Dry rush mat over a resilient wood frame. The straw hisses at
        // toe-off but there is none of the sharp heel click of bare boards.
        ring(.013,158,.035,.071,.16);
        scatter(.018,.052,9,430,2150,.107*grain,.061);
        scatter(toe,.106,14,1200,5250,.059,.031);
        for(let i=0;i<6;i++)ring(toe+.009*i,780+r()*420,.004,.018);
      }else if(floor==='sand'||floor==='snow'||floor==='mud'){
        const snow=floor==='snow',wet=floor==='mud';
        rasp(.008,.28,100,snow?1390:740,.38*grain,.16);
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
        for(let j=0;j<30;j++){
          const t=.012+r()*.211;
          rasp(t,.012+r()*.021,570,2150+r()*2570,(.058+r()*.077)*grain);
          ring(t,450+r()*1280,.003,.015+r()*.039);
        }
        sample('page',.017,1.48+.07*(variant%3),.178,.085*grain,.72);
      }else if(floor==='earth'){
        rasp(.026,.17,210,1120,.31*grain,.22);
        scatter(.023,.114,12,410,2480,.068*grain,.042);
        for(let j=0;j<8;j++)ring(.03+r()*.117,172+r()*247,.008,.023,.67);
      }else if(floor==='carpet'||floor==='grass'){
        if(floor==='carpet'){
          rasp(.009,.174,106,1140,.236,.24);
          scatter(toe,.138,15,500,2230,.062,.067);
          rasp(toe+.042,.157,383,1730,.106,.38);
        }else rasp(.024,.168,480,2300,.204*grain,.36);
        if(floor==='grass')for(let j=0;j<11;j++)rasp(r()*.16,.07,1800,5400,.041,.16);
      }else if(floor==='boards'){
        wood(.01,.46);wood(toe,.21);
        ring(.016,207*body,.041*tail,.084,.081);
        if(variant===1||variant===6){
          // A brief flex as weight transfers to the ball of the foot.
          rasp(toe+.023,.104,375,1580,.127*grain,.23);
          ring(toe+.029,407*body,.029*tail,.029,-.31);
        }
      }else{
        ring(.008,570,.014,.062);rasp(.009,.026,960,6900,.2);
        rasp(toe,.045,740,3900,.149);
      }
      if(buffers.step){
        // Favour the recorded heel and sole. Keep synthetic contact and grit
        // as a quiet return. Retain the full procedural shoe while loading.
        const ratio=floor==='gravel'||floor==='pine'?.33:soft?.28:floor==='rail'?.32:.17;
        for(let j=0;j<data.length;j++)data[j]*=ratio;
        sample('step',0,steps[variant%steps.length]-.019,fibre?.222:soft?.258:.328,
          (fibre?.272:soft?.332:hard?.54:.464)*edge,.986+(bend-1)*.48);
        if(soft){
          const k=fibre?.43:.59;
          for(let j=1;j<data.length;j++)data[j]=data[j-1]+k*(data[j]-data[j-1]);
        }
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
    }else if(kind==='plate'||kind==='crossbar'){
      // A knuckle on the iron skin is not the sound of its fastening.
      const closing=kind==='crossbar';
      function panel(t,l){
        ring(t,127,.087,.085*l,.09);
        ring(t+.002,284,.083,.068*l,.026);
        ring(t+.007,523,.049,.04*l,-.032);
        ring(t+.012,867,.036,.029*l);
        rasp(t,.089,185,2940,.245*l,.11);
        rasp(t+.012,.161,91,796,.273*l,.16);
      }
      if(!closing){
        panel(.003,.86);ring(.031,410,.037,.033);
        rasp(.063,.124,136,940,.09,.26);
      }else{
        // Two independently hung leaves meet. The bar runs in the guides,
        // meets the far stop, then drops slightly under its own weight.
        const shut=.165+r()*.04,travel=.31+r()*.058,hit=shut+.208+travel;
        slide(.006,shut,186,.06);
        panel(shut,1.02);panel(shut+.033,.74);
        ring(shut+.008,99,.129,.098,.145);
        slide(shut+.187,travel,269,.128);
        rasp(shut+.185,travel,259,1590,.134,.46);
        for(const x of [.17,.58,.85]){
          const at=shut+.19+travel*x;
          ring(at,662+r()*105,.026,.029);rasp(at,.056,360,2040,.125);
        }
        metal(hit,.83);panel(hit+.006,.8);
        ring(hit+.017,1107,.049,.027);ring(hit+.105,340,.052,.044,.07);
        rasp(hit+.097,.085,246,1990,.147);
      }
    }else if(kind==='timetable'||kind==='wireSlip'){
      // Bradshaw's folded map, or ink on the much smaller telegram form.
      // One gesture, never timed to a number, digit or departure.
      if(kind==='timetable'){
        const fold=.142+r()*.043;
        rasp(.001,.248,132,1850,.29,.17);wood(.032,.51);
        sample('page',.042,[1.38,5.99,10.25][variant%3],.46,.223,.88);
        scatter(.05,.135,15,625,3210,.119,.083);
        ring(fold,379,.031,.074,-.21);
        rasp(fold,.351,260,1820,.34,.21);
        slide(fold+.04,.257,425,.039);
        wood(fold+.285,.42);rasp(fold+.292,.236,337,2610,.17,.1);
      }else{
        ring(.007,467,.038,.078,.09);wood(.009,.52);
        for(const t of [.02,.123,.212]){
          slide(t,.084,750+r()*137,.054);
          rasp(t,.119,896,2840,.24,.13);
        }
        const lift=.322+r()*.039;
        wood(lift,.69);ring(lift+.019,904,.036,.044);
        sample('page',lift+.04,[1.37,5.99,10.24][variant%3],.313,.16,.93);
        rasp(lift+.06,.304,156,2120,.29,.29);
      }
    }else if(kind==='leatherLoop'||kind==='doorChain'){
      // A slack loop comes under tension over a pin. A loose chain has
      // several asynchronous contacts, with the last link against the plate.
      const t=.182+r()*.055;
      wood(.007,.45);
      if(kind==='leatherLoop'){
        slide(.014,t,313,.079);rasp(.01,.283,160,1730,.244,.25);
        scatter(.03,.1,13,320,1540,.091,.05);
        ring(t,238,.041,.094,.35);rasp(t,.142,164,1960,.265);
        metal(t+.017,.29);wood(t+.046,.51);
      }else{
        for(let j=0;j<6;j++){
          const k=.019+j*.039+r()*.029,f=925+618*r(),v=.31+r()*.41;
          ring(k,f,.035,.071*v);ring(k+.005,1.83*f,.024,.045*v);
          rasp(k,.052,651,3811,.159*v);
        }
        metal(t+.082,.73);ring(t+.09,452,.071,.071);wood(t+.092,.61);
        metal(t+.155,.32);
      }
    }else if(kind==='panelKnock'||kind==='doorKick'){
      const kick=kind==='doorKick',t=.118+r()*.063;
      for(const k of [.004,t]){
        wood(k,k===t?1:.82);ring(k,193,.051,.079);ring(k+.003,420,.026,.05);
        rasp(k,.107,172,1810,.217);
      }
      if(kick){
        wood(.419,1.18);ring(.422,86,.091,.182,.22);
        rasp(.429,.21,64,1480,.313);metal(.457,.52);
      }
    }else if(kind==='feltSwing'||kind==='mortise'||kind==='linenCatch'){
      // Listen only on a deliberate close in the linen corridor. All the
      // bedroom doors have the same mortise, regardless of puzzle state.
      const seat=.211+r()*.039;
      slide(.012,.181,257,.038);rasp(.005,.257,154,1250,.166,.32);
      if(kind==='feltSwing'){
        for(const [t,p] of [[.102,1],[.358,.67],[.601,.36]]){
          rasp(t,.232,93,1340,.31*p,.3);ring(t+.041,151,.041,.07*p,.19);
          scatter(t+.016,.143,14,260,1321,.092*p,.055);
        }
      }else if(kind==='mortise'){
        wood(seat-.035,.82);metal(seat,.72);
        slide(seat,.076,337,.066);
        metal(seat+.082,1.07);ring(seat+.084,288,.051,.139,.076);
        wood(seat+.101,.71);
      }else{
        // Slim latch tongue, with a short return against the spring.
        // Keep some energy below 1 kHz for a single phone speaker.
        wood(seat-.019,.39);
        rasp(seat,.035,770,3540,.276);ring(seat,1235,.024,.137);
        ring(seat+.003,1850,.014,.073);ring(seat+.004,658,.035,.114);
        ring(seat+.037,842,.026,.068,-.12);
        rasp(seat+.028,.078,440,2210,.151);
      }
    }else if(kind==='crust'||kind==='snowPress'){
      const deep=kind==='snowPress',k=deep?.15:.072;
      rasp(.005,.199,158,1660,.273,.166);
      scatter(.023,k,32,496,2236,.149,.048);
      if(deep){
        ring(k,126,.061,.133,.43);ring(k+.008,262,.043,.054,-.12);
        rasp(k,.237,111,1780,.374);scatter(k,.11,28,762,3140,.105,.031);
        slide(k+.077,.221,599,.048);
        rasp(.377,.278,177,1737,.23,.29);scatter(.373,.212,22,327,1952,.119,.049);
      }
    }else if(kind==='vapourValve'||kind==='lensSeat'){
      // Valve wind-down is a fading hiss. Lens travel runs on rollers
      // and finishes with one damped glass resonance in its brass mount.
      const valve=kind==='vapourValve',t=(valve?.285:.39)+r()*.04;
      metal(.008,.61);ring(.011,277,.056,.067);
      slide(.019,t-.014,valve?471:288,valve?.051:.065);
      if(valve){
        rasp(.01,.412,502,2780,.307,.124);
        scatter(.06,.189,9,436,1945,.126,.058);
      }else{
        rasp(.021,.489,173,1339,.289,.22);
        for(let j=0;j<5;j++)wood(.034+j*.066+j*j*.004,.23);
      }
      metal(t,.81);wood(t+.012,.72);
      ring(t+.009,valve?384:571,.076,.081);
      if(!valve){
        ring(t+.011,1258,.104,.06);ring(t+.015,2126,.077,.026);
        rasp(t+.058,.209,227,1126,.137,.24);
      }
    }else if(kind==='threadSnap'){
      slide(.003,.104,689,.045);rasp(.024,.106,573,2276,.175);
      const t=.091+.023*r();
      ring(t,839,.023,.103,.41);rasp(t,.053,410,3020,.298);
      ring(t+.016,422,.053,.069,-.09);wood(t+.116,.52);
    }else if(kind==='railThrow'||kind==='railRest'){
      const move=kind==='railThrow',t=.139+r()*.04;
      metal(.006,.63);ring(.009,219,.075,.104,.137);
      if(move){
        slide(.016,t,374,.071);metal(t,.85);
        ring(t,135,.084,.123,.081);ring(t+.005,383,.064,.103);
        slide(t+.038,.444,215,.078);rasp(t+.014,.482,83,1360,.33,.35);
        scatter(t+.101,.324,19,213,1386,.12,.08);
        ring(t+.495,223,.098,.116);metal(t+.501,.64);wood(t+.527,.51);
      }else{
        rasp(.013,.172,193,1510,.17,.153);ring(.013,548,.036,.055);
      }
    }else if(kind==='typeLead'||kind==='coinRim'){
      // A block of printer's type scrapes its galley. Neither face of a
      // coin rolls open when the player has merely picked it up.
      const coin=kind==='coinRim',t=.071+r()*.04;
      slide(.003,t,coin?827:489,.052);
      rasp(.009,.138,287,2090,.187,.196);
      if(coin){
        ring(t,986,.05,.071);ring(t+.004,2138,.043,.043);
        ring(t+.006,511,.027,.041);metal(t+.007,.36);
      }else{
        metal(t,.62);wood(t+.008,.66);
        ring(t+.015,546,.034,.068);metal(t+.078,.34);
        rasp(t+.074,.147,444,2080,.177,.212);
      }
    }else if(kind==='pointWeight'||kind==='tubRoll'||kind==='coalFall'){
      // A weighted point hits the rail once. A wagon rolls away while
      // loose clinker continues to shift inside its iron body.
      const point=kind==='pointWeight',tip=kind==='coalFall';
      metal(.009,.69);ring(.007,163,.061,.124,.16);
      const rest=.167+r()*.039;
      slide(.018,rest,point?298:373,.067);
      if(point){
        metal(rest,.98);ring(rest+.006,192,.081,.167,.09);
        ring(rest+.012,567,.094,.073);ring(rest+.019,1176,.062,.039);
        wood(rest+.038,.65);scatter(rest+.059,.106,9,280,1810,.111,.052);
      }else if(tip){
        wood(rest,.86);ring(rest+.018,273,.092,.11,.16);
        slide(rest,.216,268,.079);metal(rest+.203,.67);
        scatter(rest+.129,.47,56,210,1909,.172,.106);
        for(let j=0;j<10;j++){
          const t=rest+.154+j*.042+r()*.037;
          ring(t,221+r()*498,.019,.081*(1-j*.066),.2);
          rasp(t,.068,281,2050,.149*(1-j*.067));
        }
      }else{
        slide(.108,.479,235,.076);rasp(.058,.575,82,1677,.31,.214);
        for(const [t,g] of [[rest,.9],[rest+.162,.71],[.588,.47],[.707,.32]]){
          metal(t,.67*g);ring(t,172,.075,.131*g,.18);wood(t+.009,.76*g);
          ring(t+.008,470,.064,.066*g);scatter(t,.097,9,280,1704,.127*g,.061);
        }
      }
    }else if(kind==='magneto'||kind==='pitBell'||kind==='deskBell'){
      if(kind==='magneto'){
        wood(.001,.65);slide(.017,.402,331,.056);
        for(let j=0;j<8;j++){
          const t=.041+j*.062-j*j*.002;
          ring(t,274,.021,.066,.07);metal(t,.33);wood(t+.005,.25);
        }
        ring(.433,413,.061,.077);metal(.439,.64);
      }else{
        // A single uncounted sound, never replay a code from the mine.
        const desk=kind==='deskBell',f=desk?914:521;
        wood(.009,.46);metal(.038,.84);
        ring(.041,f,.143,.084);ring(.044,1.036*f,.095,.049);
        ring(.044,2.49*f,.062,.033);ring(.056,.49*f,.081,.067);
        if(desk){
          rasp(.143,.092,466,1517,.139);ring(.148,f*1.05,.126,.059);
          ring(.152,2.4*f,.057,.022);wood(.226,.46);
        }else{
          ring(.087,736,.188,.04);ring(.088,302,.147,.05);
          metal(.237,.24);
        }
      }
    }else if(kind==='cordMatch'){
      // The player has laid both loose ends side by side. There is no
      // second break and no blade sound before or after a submission.
      rasp(.011,.26,142,1442,.276,.19);slide(.008,.204,331,.065);
      scatter(.012,.152,24,371,2165,.124,.068);
      const t=.21+r()*.03;
      wood(t,.64);ring(t+.009,296,.043,.098);rasp(t+.017,.161,197,1980,.22);
      slide(t+.041,.209,457,.053);scatter(t+.066,.197,25,386,2120,.113,.052);
      wood(t+.237,.81);ring(t+.245,487,.051,.078);
    }else if(kind==='castanets'){
      // The recalled clapper appears only once the ballroom reconstruction
      // is accepted. Its rhythm does not encode the chosen dance.
      for(const [t,g] of [[.004,.76],[.076,.61],[.199,.94],[.238,.68]]){
        const h=571+76*r();
        rasp(t,.037,423,2960,.249*g);
        ring(t,h,.016,.124*g,.19);ring(t+.003,h*1.98,.017,.082*g);
        ring(t+.006,h*2.91,.012,.045*g);wood(t+.004,.57*g);
      }
      rasp(.262,.27,257,1443,.169,.217);
    }else if(kind==='roseSeat'){
      // The frame indexes quietly while glass settles against the lead.
      slide(.008,.241,369,.064);ring(.016,256,.061,.08);
      rasp(.025,.285,131,1224,.23,.23);
      for(const t of [.071,.116,.172,.238])metal(t,.27);
      const t=.285+r()*.026;
      wood(t,.68);metal(t+.009,.76);
      ring(t+.014,474,.088,.099);ring(t+.024,903,.091,.055);
      ring(t+.036,1443,.059,.026);metal(t+.108,.31);
    }else if(kind==='hempPull'||kind==='hempEnd'){
      // Fibres snag against stone before the cord takes the strain.
      const end=kind==='hempEnd',t=.251+r()*.066;
      slide(.014,t,375,.062);rasp(.001,.336,196,1473,.276,.17);
      scatter(.022,.263,32,389,2662,.137,.046);
      if(end){
        rasp(t,.041,651,2666,.29);ring(t+.004,508,.026,.087,.34);
        ring(t+.009,234,.054,.093,-.18);scatter(t+.008,.141,18,432,2586,.119,.048);
        wood(t+.143,.47);
      }else{
        slide(t,.158,556,.046);rasp(t+.072,.185,232,1693,.203,.13);
      }
    }else if(kind==='crystalLift'||kind==='lensRim'||kind==='glassSet'){
      // A seated stopper releases suction. A thin glass disc has no neck.
      const lift=kind==='crystalLift',tap=kind==='lensRim';
      const t=tap?.029:.173+r()*.041;
      if(!tap){slide(.009,t,538,.052);rasp(.018,.203,287,1630,.222,.22)}
      if(lift){
        ring(t,182,.046,.119,.57);rasp(t,.106,211,2081,.238);
        ring(t+.022,366,.054,.083,-.23);
      }else wood(t,tap?.49:.73);
      ring(t+.007,1107,.077,.071);ring(t+.012,1730,.041,.039);
      ring(t+.026,675,.052,.052);
      if(!tap){
        slide(t+.09,.132,679,.037);wood(t+.221,.52);
        ring(t+.229,855,.049,.067);rasp(t+.261,.113,270,1824,.14);
      }
    }else if(kind==='barBend'){
      // Once the room animation bends the grille, keep the sound of the
      // strained metal and falling rust separate from the three test taps.
      wood(.008,.56);ring(.021,213,.069,.089);
      slide(.023,.313,307,.071);slide(.157,.226,692,.054);
      scatter(.133,.225,16,434,2124,.109,.073);
      const t=.34+r()*.031;
      ring(t,249,.095,.12,-.08);ring(t+.006,581,.065,.075);
      metal(t+.011,.79);rasp(t+.027,.213,171,2015,.218,.11);
      scatter(t+.038,.233,15,609,2649,.111,.048);
    }else if(kind==='grilleTest'){
      // The actions describe testing left, centre, right, in that order.
      // This is one inspection on the bars, never a tone on an input slot.
      for(const [t,loose] of [[.007,true],[.282,false],[.531,false]]){
        wood(t,.81);metal(t,loose?.34:.63);
        ring(t+.007,loose?223:391,loose?.026:.087,.098);
        ring(t+.01,loose?511:967,loose?.023:.108,.061);
        if(loose)scatter(t+.018,.181,28,283,2761,.157,.061);
      }
    }else if(kind==='towerOpen'||kind==='towerClosed'||kind==='towerStopped'){
      // Repeat a single key. Hold its pitch constant across takes; the
      // stopped shaft brings the octave out. Never synthesize a hymn.
      const shut=kind==='towerClosed',sealed=kind==='towerStopped';
      const f=(sealed?494:247)/bend,t=.051;
      wood(.001,.68);metal(.023,.37);
      for(const [ratio,d,level] of [[1,.239,.077],[1.006,.184,.038],[2.02,.193,.047],[2.73,.131,.027],[3.31,.117,.02],[4.01,.074,.012]]){
        ring(t,f*ratio,d,level);
        // A strong, short reflection to the player's right still reads
        // as an extra body in mono; it is not another hammer strike.
        ring(t+(shut?.0486:.117),f*ratio,d*.82,level*(shut?.83:.19));
      }
      ring(.062,143/bend,.128,.046);wood(.26,.38);
    }else if(kind==='harpSweep'){
      wood(.007,.56);rasp(.002,.119,135,1990,.18);
      for(let i=0;i<6;i++){
        const t=.084+i*.051+r()*.013,f=189*Math.pow(1.156,i);
        rasp(t,.043,667,2400,.111);
        ring(t,f,.144,.061,.021);ring(t+.001,2.01*f,.09,.042);
        ring(t+.005,f*3.94,.061,.024);
      }
    }else if(kind==='dialSeat'){
      wood(.006,.58);slide(.043,.23,454,.045);
      for(const t of [.047,.082,.122,.171,.237]){
        metal(t,.29);ring(t,602,.016,.051);
      }
      metal(.29,.86);ring(.298,338,.065,.104);wood(.311,.66);
      ring(.357,1282,.047,.044);metal(.448,.29);
    }else if(kind==='galaBolt'||kind==='silkSeat'){
      // A sleeve against polished brass, or upholstery settling slowly.
      const bolt=kind==='galaBolt';
      rasp(.002,.211,233,2053,.26,.21);scatter(.025,.094,15,479,2292,.079,.061);
      if(bolt){
        slide(.059,.114,592,.043);metal(.167,.72);
        ring(.17,632,.063,.079);ring(.176,1333,.048,.038);wood(.19,.52);
      }else{
        slide(.068,.309,235,.051);wood(.14,.58);
        rasp(.167,.362,132,1261,.321,.29);
        ring(.309,213,.064,.057,.043);scatter(.334,.172,13,282,1541,.113,.09);
      }
    }else if(kind==='cupRest'||kind==='stoneBowl'){
      const cup=kind==='cupRest',t=.135+.032*r();
      slide(.01,t,558,.047);rasp(.014,.136,166,1814,.206,.21);
      wood(t+.007,.63);ring(t,348,.036,.071);ring(t+.004,cup?1076:691,.043,.094);
      if(cup){
        ring(t+.001,1647,.056,.041);ring(t+.061,1081,.069,.056);
        ring(t+.084,530,.074,.047,-.11);rasp(t+.087,.221,171,996,.176,.19);
      }else{
        wood(t+.116,.36);ring(t+.116,543,.027,.05);
      }
    }else if(kind==='wardBars'||kind==='wardHatch'||kind==='ironGate'||kind==='coldRack'){
      const gate=kind==='ironGate',rack=kind==='coldRack';
      if(gate||rack){
        const t=gate?.483:.377;
        metal(.009,.55);slide(.012,t,gate?224:328,.063);
        rasp(.022,t+.12,121,1437,.315,.29);
        scatter(.056,t-.058,21,221,1743,.106,.064);
        if(gate)for(let i=0;i<4;i++)wood(.084+i*.099,.38);
        ring(t,gate?138:201,.081,.143,.121);ring(t+.007,411,.051,.076);
        metal(t+.018,.821);wood(t+.041,.74);metal(t+.093,.39);
        if(rack)rasp(t+.092,.196,276,1942,.184,.18);
      }else{
        const bars=kind==='wardBars';
        for(const t of bars?[.013,.127,.272]:[.007,.171]){
          metal(t,bars?.63:.46);ring(t+.007,bars?317:192,.049,.109);
          ring(t+.005,bars?733:583,.036,.068);
          if(!bars)wood(t,.72);
        }
      }
    }else if(kind==='silkScroll'){
      // Roll the sheet, then let its spindle meet the desk. Do not use
      // a page flip here: the paper remains in the player's hands.
      wood(.003,.51);slide(.022,.432,373,.049);
      rasp(.012,.435,212,1624,.269,.186);
      sample('page',.107,[1.39,6.01,10.27][variant%3],.313,.122,.798);
      scatter(.082,.298,24,441,2074,.114,.068);
      wood(.451,.68);ring(.464,339,.047,.06);rasp(.485,.213,255,1613,.124,.22);
    }else if(kind==='paperEdge'){
      // Find the edge before lifting the sheet. A touch should still be
      // legible if a second action interrupts the longer recorded turn.
      const press=.018+r()*.021;
      rasp(.002,.109,267,1768,.209,.24);
      ring(press,364,.027,.062,.085);
      ring(press+.007,671,.018,.047,-.15);
      scatter(press+.015,.075,12,426,2015,.105,.051);
      sample('page',press+.046,[1.38,5.99,10.25][variant%3],.178,.095,.926);
      rasp(press+.109,.17,174,1318,.165,.21);
    }else if(kind==='slip'){
      // A receipt between the fingertips. A full page-turn would obscure
      // a clue collected while inspecting this small object.
      const shift=.095+r()*.06;
      rasp(.001,.156,230,2610,.172,.19);
      scatter(.013,.057,7,770,3710,.068,.037);
      sample('page',shift,[1.369,5.99,10.25][variant%3],.21,.083,1.016);
      ring(shift+.038,359,.026,.044,-.32);
      ring(shift+.062,713,.018,.027,-.14);
      rasp(shift+.073,.13,295,2180,.138,.29);
    }else if(kind==='leafCount'||kind==='photoEdge'){
      // An unbound quire fans under the thumb. A mounted photograph has
      // one stiff edge instead. Never count out the number in the puzzle.
      const photo=kind==='photoEdge',d=photo?.168:.255;
      sample('page',.003,[1.386,6.041,10.292][variant%3],d,.132,photo?.777:1.07);
      rasp(.002,d*.81,243,photo?1470:2340,.23,.32);
      for(let i=0;i<(photo?1:5);i++){
        const t=photo?.102:.043+i*.037+r()*.021;
        ring(t,photo?294:440+r()*250,.019,photo?.084:.043,-.15);
        rasp(t,.063,photo?167:467,photo?1750:3070,photo?.244:.131,.12);
      }
      scatter(d*.81,.065,12,263,2320,.1,.058);
      rasp(d,.166,146,853,.123,.15);
    }else if(kind==='tapeMeasure'){
      // A cloth measuring tape pulled across the edge of a walnut desk.
      rasp(.003,.429,220,1242,.39,.31);
      scatter(.022,.217,27,371,2390,.091,.064);
      const tip=.299+r()*.061;
      metal(tip,.34);wood(tip+.003,.52);
      rasp(tip+.026,.126,178,929,.219,.3);
    }else if(kind==='loftBoard'||kind==='loftSeat'){
      // Short, hollow response on first contact. The plug only seats on
      // the successful event, with the existing visual delay.
      const seat=kind==='loftSeat',t=seat?.184:.006;
      if(seat){slide(.002,.193,263,.053);scatter(.017,.12,27,202,1710,.132,.048)}
      wood(t,seat?.9:.74);
      ring(t+.009,183,.073,.101,.032);ring(t+.017,388,.045,.066,-.056);
      ring(t+.019,541,.04,.036,-.148);
      rasp(t+.058,.208,124,760,.194,.36);
      if(seat){
        ring(t+.088,241,.056,.072,-.041);
        scatter(t+.115,.174,21,298,2121,.094,.043);
      }
    }else if(kind==='testKey'||kind==='testReturn'){
      // Brass plunger and felt stop. No ticking sequence or timing hint.
      const full=kind==='testReturn';
      rasp(.002,.061,268,1960,.237,.14);
      ring(.007,431,.037,.116,.03);ring(.009,1179,.017,.064,-.06);
      ring(.014,682,.024,.054,.04);
      if(full){
        slide(.031,.221,355,.041);
        const lift=.264+r()*.024;
        metal(lift,.58);wood(lift+.009,.59);
        ring(lift+.018,306,.064,.086,-.09);
        scatter(lift+.063,.108,19,398,2164,.109,.051);
      }
    }else if(kind==='icedGlass'){
      // A glass with ice: short damping by the drink, then the ice brushes
      // the inside wall. Every glass on the café table has the same voice.
      rasp(.002,.091,173,2465,.28,.125);
      ring(.005,327,.034,.122);ring(.007,765,.072,.077,.01);
      ring(.009,1885,.049,.042,.02);ring(.012,3168,.028,.026);
      const touch=.074+r()*.049;
      ring(touch,1347,.035,.059);ring(touch+.003,2280,.022,.028);
      scatter(touch,.112,13,682,3191,.094,.034);
      rasp(.063,.268,320,1316,.144,.38);
    }else if(kind==='cafeClock'){
      // The hand is turned back by the visible reconstruction. A free
      // wheel and one final catch, not a count of elapsed minutes.
      slide(.005,.307,394,.046);
      scatter(.024,.218,48,495,2974,.123,.038);
      ring(.026,302,.071,.05,.07);
      const seat=.29+r()*.041;
      metal(seat,.53);wood(seat+.006,.79);
      ring(seat+.032,552,.07,.061,-.012);ring(seat+.043,254,.086,.048);
    }else if(kind==='gateRoll'||kind==='gateLift'){
      // The two *observed actions* at the police reconstruction. Do not
      // perform either of these when a suspect or a hypothesis is selected.
      const lift=kind==='gateLift';
      wood(.004,lift?.35:.53);
      if(lift){
        // Fingers take the weight. The wheels never touch the track.
        rasp(.061,.482,94,616,.181,.44);
        slide(.115,.435,173,.021);
        ring(.573,171,.046,.062,.04);
        ring(.581,352,.049,.039,-.09);
        rasp(.568,.139,145,971,.132,.116);
      }else{
        slide(.035,.406,247,.054);
        scatter(.047,.314,61,388,2790,.14,.038);
        for(const t of [.048,.113,.174,.23,.288,.356]){
          const s=t+r()*.013;
          ring(s,379,.025,.064,.141);metal(s+.002,.277);
        }
        wood(.405,.72);
        for(const [s,a] of [[.412,1],[.52,.51]]){
          rasp(s,.025,677,3830,.165*a);
          ring(s,1146,.112,.104*a);
          ring(s,1191,.087,.051*a);
          ring(s+.004,2639,.064,.037*a);
        }
      }
    }else if(kind==='backPaper'||kind==='backBoard'||kind==='backSpring'){
      // The hand backs off. No affirmative catch, chime, or slot-specific
      // rhythm. Keep this within the already-running correction gesture.
      const board=kind==='backBoard',spring=kind==='backSpring';
      if(board)slide(.003,.184,286,.052);
      else if(spring)metal(.004,.4);
      else sample('page',.004,[1.412,6.081,10.29][variant%3],.168,.138,.847);
      rasp(.002,.205,board?88:188,spring?1510:board?907:1920,.241,.17);
      ring(.012,spring?479:board?237:319,.031,.078,-.29);
      scatter(.032,.098,14,256,1440,.078,.041);
      rasp(.089,.136,119,790,.161,.19);
    }else if(kind==='printSoil'){
      // The fingers brush the rim of a footprint. The same dirt on a
      // scuffed impression and on a usable print gives no hint of a match.
      const lift=.113+.044*r();
      rasp(.003,.157,146,1270,.39,.34);
      scatter(.012,.094,17,273,2680,.155,.051);
      ring(.026,309,.016,.051,-.16);
      rasp(lift,.182,119,936,.32,.19);
      scatter(lift+.021,.116,13,187,2130,.124,.045);
    }else if(kind==='earth'||kind==='stone'){
      const hard=kind==='stone';
      ring(.01,hard?270:105,hard?.032:.021,.128,.37);
      rasp(.003,.065,130,hard?2920:1750,hard?.295:.37);
      if(hard){
        ring(.006,603,.024,.058);ring(.009,1397,.009,.023);
        scatter(.079,.08,8,400,2440,.072,.029);
        if(acoustics==='mine'){
          // The contact exposes a crumbly seam. A few small grains break
          // loose at irregular intervals, with a low, dry body underneath.
          ring(.016,194,.06,.059,-.027);
          rasp(.023,.171,105,963,.14,.25);
          for(let j=0;j<4;j++){
            const t=.071+j*.046+r()*.039;
            ring(t,467+r()*394,.01,.033*(1-j*.16),-.12);
            rasp(t,.031,310,2040,.126*(1-j*.12));
          }
        }
      }else scatter(.026,.191,31,170,2520,.098,.047);
    }else if(kind==='tide'){
      // The surface in the rock pocket surges and drains. Keep the soft
      // suction after the crest audible without a synthetic musical note.
      rasp(.004,.402,154,1327,.36,.4);
      scatter(.026,.215,25,485,2240,.091,.069);
      for(const t of [.027,.12,.166,.265,.346]){
        const f=485+r()*420;
        drop(t,f,.43+r()*.28);
        ring(t+.008,f,.027,.051,-.36);
      }
      rasp(.275,.355,159,1372,.292,.283);
      scatter(.35,.15,14,372,2122,.093,.09);
      const drain=.465+r()*.036;
      ring(drain,633,.033,.071,-.38);drop(drain+.011,1275,.56);
      ring(drain+.068,835,.022,.039,-.26);
      rasp(drain+.044,.205,262,1362,.175,.31);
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
    }else if(kind==='filament'){
      // A small contact in the pendant fitting and a brief, damped
      // vibration in the glass. Only for a visible lamp, never the wall.
      metal(.003,.51);
      ring(.011,466,.029,.071,.08);rasp(.023,.093,375,2104,.13);
      ring(.039,944,.066,.039,.014);
      ring(.045,949,.105,.016);ring(.052,1508,.043,.016);
      const seat=.162+r()*.013;
      rasp(seat,.051,232,2868,.239);
      ring(seat+.004,396,.046,.077,.054);
      ring(seat+.011,716,.074,.034);
      ring(seat+.036,1360,.082,.018);
      rasp(seat+.075,.183,192,1514,.144,.35);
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
        wood(.009,.291);
        leaf(.058,.93,true);
        ring(1.011,131,.073,.061,.13);rasp(1.024,.146,88,946,.137);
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
      if(kind==='bolt'){
        ring(.003,265,.065,.076,.16);
        slide(.021,.309,282,.063);
        rasp(.072,.273,393,2710,.17,.36);
        latch(.289,1.13);
      }else{
        for(let j=0;j<7;j++){
          const t=.018+.0061*j*j+.041*j;
          metal(t,.165);ring(t,241,.043,.039,.12);
        }
        slide(.024,.46,158,.031);latch(.428,.89);
      }
    }else if(kind==='watch'||kind==='compass'){
      if(kind==='watch'){
        // A crown turning under tension, pause, then the escapement catches.
        let t=.026;
        for(let j=0;j<5;j++){
          metal(t,.173);ring(t,1507,.021,.019);t+=.045+.004*j+r()*.021;
        }
        ring(t+.025,395,.042,.049);metal(t+.029,.35);
        for(const [at,level] of [[t+.167,.29],[t+.37,.19]]){
          metal(at,level);ring(at,613,.039,.031);
        }
      }else{
        // A needle swings past the stop twice, then comes to rest.
        ring(.021,480,.074,.046,.19);rasp(.024,.172,290,2140,.174,.27);
        for(const [t,g] of [[.142,.36],[.306,.23],[.412,.14]]){
          ring(t,1268,.043,.124*g);metal(t+.005,g);
        }
      }
    }else if(kind==='trace'||kind==='strips'){
      const path=kind==='trace';
      if(path){
        for(let i=0;i<7;i++)rasp(.082*i+r()*.026,.14,860,3650,.178,.19);
        ring(.627,474,.074,.052,.065);wood(.629,.38);
      }else{
        leaf(.014,.68,false);
        rasp(.442,.12,428,2313,.147);rasp(.662,.15,377,1558,.21);
      }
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
        const len=.526+r()*.118,move=.091+r()*.036,end=move+len;
        wood(.004,.42);
        ring(.028,219,.082,.056,-.13);
        ring(.059,873,.037,.021);
        slide(move,len,142+r()*36,.046);
        for(let i=0;i<17;i++){
          const x=i/17,t=move+len*x+r()*.013,load=.28+.66*Math.sin(Math.PI*x);
          ring(t,128+31*load,.051,.059*load,.099);
          ring(t+.006,318+load*57,.022,.019*load,.045);
          rasp(t,.121,110,934,.091*load,.32);
        }
        // The runner catches, slides free and taps the wooden stop.
        ring(move+len*.29,416,.062,.036,-.18);
        wood(end,.66);ring(end+.012,157,.073,.063,.13);
        ring(end+.023,343,.073,.035,-.016);wood(end+.069,.201);
        scatter(end+.099,.092,9,372,2110,.044,.072);
      }
    }else if(kind==='ink'){
      // A line or signature drawn in 400 ms. Lift the nib, then leave
      // the sheet still. A stamp does not move in these two animations.
      for(const [t,d] of [[.003,.095],[.111,.147],[.269,.117]]){
        slide(t,d,593+r()*88,.054);
        scatter(t,d*.84,25,597,3350,.102,.042);
        rasp(t,d,286,1937,.252,.3);
      }
      ring(.396,572,.028,.072,-.094);
      rasp(.402,.086,472,2470,.226,.106);
      ring(.413,354,.032,.061);scatter(.469,.095,15,412,2150,.084,.073);
    }else if(kind==='lever'){
      // Mechanism.show: lever reaches the stop at 245 ms. The contact
      // returns through the housing as the lamp comes up (245–340 ms).
      slide(.014,.207,391,.049);
      rasp(.095,.122,320,2200,.183,.32);
      const hit=.245;
      metal(hit,.87);
      ring(hit+.002,307,.053,.097,.083);ring(hit+.004,609,.032,.052,-.04);
      ring(hit+.006,925,.039,.036);
      rasp(hit+.008,.105,191,1463,.283);
      const back=hit+.093+r()*.006;
      ring(back,821,.04,.085,-.025);ring(back+.005,465,.121,.066);
      rasp(back,.054,546,2873,.242);
      ring(back+.004,1678,.104,.026);
      ring(back+.01,1673,.066,.019);ring(back+.028,967,.023,.037,-.081);
      // The thumb slides off the bakelite. No third switch click.
      rasp(.416,.242,188,1415,.299,.35);
      scatter(.456,.111,19,465,2290,.119,.065);
    }else if(kind==='tubeTap'){
      // The sample is still moving when handled. Its glass does not
      // ring freely until the column has come to rest on a correct answer.
      rasp(.001,.061,183,1490,.213);
      ring(.002,1062,.051,.077);ring(.005,1854,.021,.04);
      ring(.008,423,.033,.055,.043);
      rasp(.031,.118,206,982,.134,.21);
    }else if(kind==='tube'){
      // A rising liquid column in the Orsat tube. The motion starts
      // 160 ms before this buffer; its meniscus settles at 69% of 550 ms.
      rasp(.001,.225,150,920,.196,.22);
      ring(.009,646,.033,.052,-.21);
      ring(.091,754,.027,.044,-.19);
      const seat=.219;
      rasp(seat,.037,678,3072,.228);
      ring(seat,1061,.114,.083);ring(seat+.003,1066,.074,.03);
      ring(seat+.002,1854,.055,.047);ring(seat+.004,2793,.028,.023);
      ring(seat+.008,421,.069,.046,.02);
      ring(seat+.075,734,.041,.026,-.15);
    }else if(kind==='sleeve'){
      // A small paper sleeve sliding through a close-fitting outer case.
      // Its inner edge has travelled 22 mm at 57% of the 550 ms shot.
      slide(.007,.247,371,.044);
      sample('page',.012,[1.369,5.99,10.25][variant%3],.237,.111,.83);
      scatter(.034,.19,24,246,1780,.123,.069);
      rasp(.067,.217,211,1703,.226,.32);
      const stop=.274;
      ring(stop,393,.034,.071,.104);ring(stop+.008,746,.026,.039);
      rasp(stop,.135,301,1920,.28,.065);
      scatter(stop+.081,.126,22,482,2430,.138,.058);
      rasp(stop+.143,.182,266,1434,.17,.28);
    }else if(kind==='receipts'){
      // Two thin receipts rubbing separately and coming level at 363 ms.
      // Keep the edge of a slip, not the long sound of turning a book.
      sample('page',.002,[1.369,5.99,10.25][variant%3],.228,.107,1.07);
      for(const t of [.006,.107]){
        rasp(t,.163,271,2214,.24,.29);
        scatter(t,.095,15,715,3930,.106,.06);
      }
      const edge=.243;
      rasp(edge,.093,275,2953,.341,.11);ring(edge+.005,356,.032,.073,.18);
      rasp(edge+.015,.097,316,1628,.149,.14);ring(edge+.021,588,.024,.05);
      scatter(edge+.127,.134,17,402,2990,.123,.078);
      rasp(edge+.14,.236,187,1163,.238,.21);
    }else if(kind==='beads'||kind==='bead'){
      // Lacquered beads against bamboo. One touch cannot perform the
      // carry; only a completed soroban shows the four returns and carry.
      const bead=(t,force)=>{
        rasp(t,.03,305,2480,.197*force);
        ring(t,851,.011,.119*force,.067);ring(t+.002,1573,.009,.061*force);
        ring(t+.003,344,.028,.074*force,.08);
        ring(t+.01,509,.014,.041*force);
      };
      if(kind==='bead')bead(.002,.81);
      else {
        slide(.003,.137,620,.022);
        for(let j=0;j<4;j++)bead(.051+.01925*j,(j%2?.34:.59)+r()*.24);
        bead(.2595,1.15);
        wood(.267,.38);ring(.27,454,.055,.038);
        bead(.284,.25);rasp(.303,.161,192,1426,.105,.29);
      }
    }else if(kind==='punch'){
      // The cut appears 42% into the 550 ms shot, the die seats again
      // at 79%. A clipped paper edge and two distinct sides of one spring.
      rasp(0,.056,482,2048,.17);
      metal(.021,.98);ring(.026,401,.067,.089,.037);
      scatter(.024,.035,14,841,4072,.188,.037);
      ring(.04,902,.062,.038);rasp(.073,.133,310,1315,.154,.24);
      slide(.118,.102,496,.024);
      const back=.225;
      metal(back,.58);ring(back+.006,529,.088,.056);
      ring(back+.02,1554,.084,.022);
      wood(back+.008,.42);scatter(back+.081,.109,12,423,2520,.067,.042);
    }else if(kind==='drape'){
      // The light clears the curtain at 325 ms (50 ms cue lead-in).
      // The header stops first; the heavier lower fold comes to rest later.
      weave(.003,.233,.186);weave(.122,.247,.242);
      scatter(.102,.152,15,312,1583,.064,.073);
      slide(.13,.18,351,.027);
      weave(.247,.228,.346);
      ring(.274,379,.045,.046,-.085);ring(.282,613,.034,.031,-.121);
      const roll=.372+r()*.026;
      weave(roll,.294,.191,true);
      rasp(roll+.037,.26,132,1072,.164,.19);
      scatter(roll+.062,.165,15,246,1335,.066,.085);
    }else if(kind==='fingerCloth'){
      // A second touch puts a finger back on the weave. Do not restart
      // a whole pull on every tap.
      weave(.002,.133+r()*.044,.139,variant%2===0);
      rasp(.029,.097,200,1172,.122,.34);
    }else if(kind==='fingerGlass'||kind==='fingerMetal'||kind==='fingerWood'){
      // A second finger on the same surface shortens its free vibration.
      // Keep the identity of the object without a fresh full ring per tap.
      const glass=kind==='fingerGlass',wooden=kind==='fingerWood';
      const force=[.83,.65,.94][variant%3];
      rasp(0,.049,244,glass?1720:wooden?1640:1490,(wooden?.297:.227)*force);
      ring(.002,wooden?287:glass?424:467,.033,.088*force,.066);
      ring(.005,wooden?531:glass?1064:731,.029,.077*force);
      ring(.008,wooden?191:glass?1854:1329,.016,.031*force);
      rasp(.033,.077,216,1460,.141*force,.38);
    }else if(kind==='paper'||kind==='cloth'){
      const paper=kind==='paper';
      if(paper){
        leaf(.001,1,false);
      }else{
        weave(.004,.214,.27);
        scatter(.024,.073,11,379,1620,.084,.063);
        weave(.167+r()*.024,.212,.168,true);
      }
    }else if(kind==='glass'){
      rasp(0,.04,950,6300,.23);
      ring(.002,1120,.089,.08);ring(.002,2018,.073,.059);ring(.002,3226,.043,.045);
      ring(.004,1125,.046,.028);ring(.009,433,.025,.038);
      ring(.076,289,.022,.079);
    }else if(kind==='coin'){
      // Alternate edges of a coin strike the table ever closer together.
      // This replaces the generic metal contact only on a confirmed solve.
      const gap=.139+r()*.019;
      let at=.009;
      for(let i=0;i<9;i++){
        const amp=.84*(1-i*.086);
        ring(at,1541,.048,.044*amp);
        ring(at+.002,3108,.037,.032*amp);
        ring(at+.004,i%2?379:287,.025,.081*amp);
        rasp(at,.028,700,5320,.269*amp);
        at+=gap*.801**i;
      }
      wood(at,.392);ring(at+.005,851,.093,.025);
      rasp(at+.011,.169,139,1960,.108,.14);
    }else if(kind==='iron'){
      // Larger cast housings flex more slowly than a small brass fitting.
      const end=.45+r()*.072;
      slide(.029,end,228,.047);
      for(const t of [.032,end]){
        ring(t,147,.128,.086,.037);ring(t,382,.096,.051);
        ring(t+.014,764,.143,.022);rasp(t,.084,164,3894,.233);
      }
      rasp(end+.08,.281,231,1721,.151,.16);
    }else if(kind==='key'||kind==='latchKey'){
      // A loose key leaving a hard surface. No bolt or lock release.
      rasp(0,.192,347,2850,.183,.31);
      const t=.103+r()*.052;
      metal(t,.56);
      for(const [f,level] of [[1024,.041],[2137,.021],[3679,.012]])ring(t+.006,f,.103,level);
      rasp(t+.043,.092,1431,4380,.084,.21);
      const settle=t+.124+r()*.076;
      metal(settle,.364);ring(settle+.007,736,.071,.036,-.011);
      rasp(settle+.067,.18,228,1749,.116,.34);
      if(kind==='latchKey'){
        // Key meets the escutcheon. Exactly the same drag on either
        // attempt: this does not anticipate whether the lock will turn.
        slide(t+.022,settle-t,596,.059);
        ring(t+.019,538,.067,.086);ring(settle+.007,329,.041,.088,.056);
        wood(settle+.009,.44);
      }
    }else if(kind==='metal'){
      metal(.001,.665);ring(.012,313,.111,.041);
      if(acoustics==='mine'){
        ring(.006,179,.103,.057,.09);ring(.011,451,.143,.05);
        ring(.022,858,.09,.022);rasp(.043,.118,130,1270,.084,.32);
      }
      const t=.104+r()*.053;
      ring(t,1580,.056,.023);ring(t+.007,1589,.041,.012);
      ring(t+.018,407,.051,.035);scatter(t+.01,.149,19,670,3740,.117,.052);
      rasp(t+.082,.204,341,2380,.162,.22);ring(t+.135,597,.061,.026,-.074);
    }
    else if(kind==='unlock'||kind==='verdict'){
      const lock=kind==='unlock';
      if(lock){
        metal(.007,.35);
        ring(.021,1240,.045,.023);ring(.043,692,.043,.031);
        sample('key_turn',.059,.041,.645,.15,.94+r()*.073);
        latch(.302+r()*.037,1.12);
      }else{
        // A page squared to the desk, then a single stamp pressed and lifted.
        sample('page',0,1.245,.269,.096,1.08);
        scatter(.019,.13,17,458,3220,.065,.072);
        rasp(.129,.183,421,2070,.136,.38);
        const press=.350; // halfway through the 210–490 ms stamp stroke
        wood(press,.86);ring(press+.014,168,.073,.099,.22);
        ring(press+.027,412,.064,.049);
        ring(press+.008,693,.029,.036,-.08);
        rasp(press+.119,.197,292,1640,.162,.24);
        scatter(press+.137,.135,16,712,3350,.077,.049);
        ring(press+.257,248,.044,.031,.11);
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
      const tail=long&&acoustics!=='outdoor'?Math.min(.68,decay+.055):decay;
      let lp=0,pos=0;
      for(let i=0;i<data.length;i++){
        lp+=air*(line[pos]-lp);
        line[pos]=data[i]+tail*lp;
        if(++pos===delay)pos=0;
        echo[i]+=lp*level;
      }
    }
    const felt=step&&floor==='carpet';
    const trim=kind==='glass'||kind==='china'?.84:kind==='metal'||kind==='bell'?.92:1;
    // Shape the leading edge only on bright materials, after the dry and
    // room returns have met. Preserve the low mechanical body and pitch.
    const fibre=/^(slip|book|paper|paperEdge|trace|strips|verdict|receipts|drape|sleeve|leafCount|photoEdge|backPaper|timetable|wireSlip|silkScroll)$/.test(kind);
    const hard=/^(stone|metal|plate|crossbar|key|glass|hinge|china|unlock|punch|bead|beads|tube|lever|icedGlass|cafeClock|testKey|testReturn|backSpring|doorChain|linenCatch|mortise|lensSeat|railThrow|railRest|typeLead|coinRim|pointWeight|coalFall|magneto|grilleTest|lensRim|glassSet|crystalLift|cupRest|dialSeat|galaBolt|wardBars|wardHatch|ironGate|coldRack|castanets|roseSeat|barBend)$/.test(kind);
    const softEdge=fibre?.64:hard?.52:0;
    let last=0,edge=0;
    for(let i=0;i<data.length;i++){
      last+=(felt?.246:1)*(data[i]+wet*(long?1.13:1)*echo[i]-last);
      edge+=.42*(last-edge);
      const shaped=last+softEdge*(edge-last);
      data[i]=.61*Math.tanh(shaped*trim/.61)*Math.min(1,(data.length-i)/(long?2150:420));
    }
    return data;
  }
  let owner,scene,space,lastX,lastZ,phase=0,sequence=0,lastMode,lastStep=-1;
  let study=false,second=false,third=false,witness=false,lastControl=-Infinity,lastReject=-Infinity,attempts=0,gateTouch=false;
  // Only the current observation, not the notebook or a subsequent puzzle.
  function inDialogue(){
    return !!(study&&witness&&owner===G.Play?.cur&&G.UI?.isOpen?.()&&
      document.querySelector?.('#modal.observe:not(.lockbox):not([hidden])'));
  }
  let lastStrike=0,shoeTake=0,caseNo=0;
  let lastTouch,atTouch=-Infinity,quietUntil=-Infinity,atGesture=-Infinity;
  const bank=new Map(),playing=new Map(),rugs=[],overlays=[],objects=new Map(),returns=[];
  const takes=new Map();
  const leavesPaper=kind=>/^(slip|paper|book|trace|strips|leafCount|photoEdge|backPaper)$/.test(kind);
  let contactAt=-Infinity,lastAction,lastLabel,actedAt=-Infinity,gestureProp,gestureName,protectedUntil=-Infinity;
  // Keep pressure changes local to the same object. Taking two steps between
  // every tap used to reset the global three-take cycle to the same recording.
  function nextTake(kind,step){
    const index=sequence++;
    if(step)return index%9;
    const old=takes.get(kind);
    const v=old==null?index%3:(old+1+(Math.random()<.36?1:0))%3;
    takes.set(kind,v);
    return v;
  }
  function yieldContact(ctx,kind,win){
    // Retire long contact recordings when an answer needs the foreground.
    // Unplayed second strikes cannot fire through the new response.
    const t=ctx.currentTime;
    for(const [s,v] of playing){
      const overlap=leavesPaper(v.kind)&&t-v.start>.087;
      if(!v.contact||v.win||v.retired||(!win&&v.kind!==kind&&!overlap))continue;
      if(!v.gainNode.gain.setTargetAtTime)continue;
      v.retired=true;
      try{
        if(v.start>t){s.stop(t);continue}
        const release=win?.033:overlap?.054:.042;
        v.gainNode.gain.setTargetAtTime(0,t,release);
        s.stop(t+release*5.4);
      }catch{}
    }
  }

  // A pair of early side-wall reflections. One pair per room, no convolution,
  // with unequal delays to keep the mono fold-down clean on a phone.
  function reflections(ctx,out){
    if(returns.length||space==='outdoor'||!scene.room?.size||!ctx.createDelay||
       !ctx.createStereoPanner||!ctx.createBiquadFilter)return;
    const [w,d]=scene.room.size, h=scene.room.height||2.8;
    const attic=study&&(caseNo===8&&[2,3,6].includes(owner.n)||caseNo===4&&owner.n===5);
    const wet=attic?.043:{nook:.044,studio:.047,room:.075,corridor:.086,hall:.101,mine:.134,vault:.126}[space];
    const send=ctx.createGain();returns.push(send);
    for(const side of [-1,1]){
      const delay=ctx.createDelay(.25),tone=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createStereoPanner();
      delay.delayTime.value=Math.min(.235,((side<0?1.37*w:1.52*d)+.8*h)/343);
      tone.type='lowpass';tone.frequency.value=attic?1510:side<0?3250:2710;tone.Q.value=-4;
      gain.gain.value=wet*(side<0?.91:1);pan.pan.value=side*.72;
      send.connect(delay);delay.connect(tone);tone.connect(gain);gain.connect(pan);pan.connect(out);
      returns.push(delay,tone,gain,pan);
    }
  }
  function play(kind,gain,pan=0,delay=0,near=1,mode='touch'){
    const bus=G.Sound?.foleyBus?.();
    if(!bus||!owner||document.hidden)return false;
    const {ctx,out,buffers}=bus;
    const step=kind.startsWith('step:'),contact=!step&&kind!=='birds',win=mode==='win';
    const now=performance.now(),elapsed=now-contactAt;
    const quick=contact&&!win&&mode!=='pair'&&elapsed>=0&&elapsed<485;
    if(win){
      yieldContact(ctx,kind,true);
      G.Sound?.spaceForAnswer?.(kind,delay+.93);
      protectedUntil=now+delay*1000+630;
    }else if(quick){
      yieldContact(ctx,kind,false);
      const speed=Math.max(0,1-elapsed/485);
      // Keep the weight of an answering material. Repeated friction can
      // mask the next touch even when the second prop is not the same.
      gain*=1-(leavesPaper(kind)?.36:.24)*speed;
      near=Math.min(near,1-.55*speed);
    }
    if(!win&&now<protectedUntil)gain*=step?.48:now<protectedUntil-240?.255:.58;
    if(contact&&mode!=='pair')contactAt=now;
    const shoe=step&&mode==='walk';
    const variant=shoe?(shoeTake++%steps.length):nextTake(kind,step);
    const layers=(buffers.step?1:0)|(buffers.page?2:0)|(buffers.door_open?4:0)|(buffers.key_turn?8:0);
    const take=mode==='glance'&&/^(paper|slip|book)$/.test(kind)?'paperEdge':
      mode==='repeat'&&quick?({cloth:'fingerCloth',glass:'fingerGlass',tubeTap:'fingerGlass',pane:'fingerGlass',china:'fingerGlass',
      metal:'fingerMetal',wood:'fingerWood',paper:'slip',book:'slip'})[kind]||kind:kind;
    const key=take+':'+variant+':'+space+':'+layers+(shoe?':'+caseNo:'');
    let buf=bank.get(key);
    if(!buf){
      const data=render(take,variant,space,buffers,shoe?caseNo:0);
      buf=ctx.createBuffer(1,data.length,rate);buf.getChannelData(0).set(data);
      if(bank.size>=48)bank.delete(bank.keys().next().value);
      bank.set(key,buf);
    }
    const source=ctx.createBufferSource(),gainNode=ctx.createGain();
    source.buffer=buf;
    // The variant already changes pressure and pitch. Do not stretch
    // a mechanical result relative to the visible impact.
    const speed=.966+Math.random()*.07;
    source.playbackRate.value=kind.startsWith('tower')||win&&/^(verdict|ink|lever|tube|receipts|beads|drape|punch|sleeve)$/.test(kind)?1:speed;
    gainNode.gain.value=gain;
    // Off-axis distant contacts lose their fine edge. Keep the room returns
    // and the mono fold-down at the same position as the original object.
    const rub=mode==='repeat'&&quick&&take==='slip';
    const air=(near<.923||rub)&&ctx.createBiquadFilter?ctx.createBiquadFilter():null;
    if(air){
      air.type='lowpass';air.frequency.value=Math.min(rub?2930:11000,1960+9480*near*near);
      air.Q.value=-3.4;source.connect(air);air.connect(gainNode);
    }else source.connect(gainNode);
    // A centred sound goes through the identical equal-power path. Skipping
    // the panner at exactly zero used to make that single point 3 dB louder.
    const stereo=ctx.createStereoPanner?ctx.createStereoPanner():null;
    if(stereo){stereo.pan.value=pan;gainNode.connect(stereo);stereo.connect(out)}
    else gainNode.connect(out);
    reflections(ctx,out);
    if(returns.length)gainNode.connect(returns[0]);
    source.onended=()=>{playing.delete(source);source.disconnect();air?.disconnect();gainNode.disconnect();stereo?.disconnect()};
    if(contact&&!win&&mode!=='pair')G.Sound?.yieldPage?.();
    const start=ctx.currentTime+delay;
    playing.set(source,{gainNode,start,contact,kind,win});source.start(start);
    if(win&&G.Music?.focusAnswer)G.Music.focusAnswer(kind,space,delay);
    else if(contact&&mode!=='pair'&&mode!=='panel'&&(win||now>=protectedUntil))G.Music?.focus?.(kind,space,delay);
    return true;
  }
  function stop(leaving=false){
    for(const [s,{gainNode:g,start,contact}] of playing){
      try{
        const t=g.context?.currentTime;
        if(t!=null&&g.context.state==='running'){
          // Already-sounding objects may die down briefly at a doorway.
          // Never let a scheduled strike start after its room has gone.
          if(start>t){s.stop(t);continue}
          if(!leaving||document.hidden)g.disconnect();
          const release=leaving&&contact&&!document.hidden?.047:.006;
          g.gain.setTargetAtTime(0,t,release);s.stop(t+release*5);
        }else s.stop();
      }catch{}
    }
    for(const n of returns)n.disconnect();
    returns.length=0;
    playing.clear();
    G.Sound?.spaceForAnswer?.('',0);
    lastAction=lastLabel=gestureProp=gestureName=null;
    protectedUntil=actedAt=atGesture=atTouch=contactAt=quietUntil=-Infinity;
    lastControl=lastReject=-Infinity;
    attempts=owner?.st?.wrong||0;gateTouch=false;
  }
  function clear(){
    stop(true);lastTouch=null;atTouch=quietUntil=atGesture=-Infinity;
    study=second=third=witness=false;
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
    second=['05-trent','06-big-bow','09-greene','10-toudaiki','15-tomurai','17-nisen-douka'].includes(c.themeId);
    third=['03-koki','07-kotou-no-oni','12-crystal-stopper','13-kokushikan','14-main','18-furenzoku','19-dogura-magura'].includes(c.themeId);
    study=second||third||['02-leavenworth','04-injuu','08-yaneura','11-shinri-shiken','16-d-zaka'].includes(c.themeId);
    attempts=c.st?.wrong||0;
    caseNo=parseInt(c.themeId,10)||0;lastStrike=d.pace?.count||0;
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
    if(c.themeId==='09-greene'&&c.n===3)return 'snow';
    if(c.themeId==='07-kotou-no-oni'&&c.n===5)return 'sand';
    if(c.themeId==='07-kotou-no-oni'&&c.n===12)return 'stone';
    if(c.themeId==='10-toudaiki'&&c.n===4)return 'stone';
    return c.stage.floorStyle||(c.stage.outdoor?'earth':'tile');
  }
  function frame(c,d,dt){
    if(!c||owner!==c)return;
    // The new desks handle rejection themselves and skip FX.wrong. Only
    // observe a submitted attempt, never the correctness of an input slot.
    if((study||c.themeId==='01-yellow-room')&&attempts!==(c.st?.wrong||0)){
      const prev=attempts;
      attempts=c.st?.wrong||0;
      const miss=study?'#modal.wave-lab:not([hidden]) .wp-miss':'#modal.yr-modal:not([hidden]) .yr-miss';
      if(attempts>prev&&c===G.Play?.cur&&!document.hidden&&document.querySelector?.(miss)){
        G.Sound?.play?.('wrong');
        G.FX?.haptic?.('error')?.catch?.(()=>{});
      }
    }
    const mode=G.Space.mode,fp=mode==='fp';
    if(fp&&d.pace){
      // Consume even muted/blocked strikes. No delayed footsteps on resume,
      // no distance from a camera turn, save restore or collision correction.
      const {count,speed}=d.pace;
      if(count===lastStrike)return;
      lastStrike=count;
      if(document.hidden||G.UI?.blocking?.())return;
      const now=G.Sound?.context?.()?.currentTime;
      if(now==null||now-lastStep<.24)return;
      const [x,z,yaw]=G.Space.stand,side=count%2?-1:1;
      const floor=ground(c,d,x+side*.084*Math.cos(yaw),z-side*.084*Math.sin(yaw));
      const gain={carpet:.61,tatami:.64,rail:.58,stone:.61,mud:.69,boards:.65,
        gravel:.68,tile:.615,grass:.69,snow:.68,earth:.72}[floor]||.66;
      if(play('step:'+floor,gain*Math.min(1,.64+.24*speed),side*.102,0,1,'walk'))lastStep=now;
      return;
    }
    const x=fp?c.st.fpx:c.st.px,z=fp?c.st.fpz:c.st.py;
    if(!Number.isFinite(x+z))return;
    const dist=lastX==null||lastMode!==mode?0:Math.hypot(x-lastX,z-lastZ);
    lastMode=mode;lastX=x;lastZ=z;
    if(dist<.0001||dist>.62||!dt||document.hidden||G.UI?.blocking?.())return;
    phase+=dist*(fp?Math.PI/.7:7.5);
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
    if(/귀를 대|귀를 댄|귀를 기울/.test(verb))return '';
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
    if(/열쇠를 돌/.test(verb))return 'unlock';
    if(/열쇠를 (?:뽑|집|빌|꺼|쥐)/.test(verb))return 'key';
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
  // No inferred clue values. Identical copies use the same material even
  // if only one item in a group is part of the solution.
  function studyMaterial(m,verb,base){
    if(/떠올린다|기다린다|내려다본다|확인한다|소리 없이|얘기를|이야기를|살핀다$/.test(verb))return '';
    if(/동그라미를 친다|낙서를/.test(verb))return 'pencil';
    if(/사진을 뒤집|화보를/.test(verb))return 'photoEdge';
    if(/책장 문|입구 문/.test(verb))return 'hinge';
    if(/편지를 꺼내/.test(verb))return 'slip';
    switch(caseNo){
      case 2:
        if(/줄자로/.test(verb))return 'tapeMeasure';
        if(/석탄을/.test(verb))return 'stone';
        if(/쿠션 뒤|벨벳/.test(verb))return 'cloth';
        if(/분출구/.test(verb))return 'switch';
        if(m==='ruled-paper-quires'||m==='manuscript-pile')return verb?'leafCount':'paperEdge';
        if(m==='sherry-decanter'||m==='fish-tank')return 'glass';
        if(m==='inkstand-pen')return 'china';
        if(m==='tin-box')return 'metal';
        if(m==='barn-floor-board')return 'loftBoard';
        if(/(?:spare|wine)-closet/.test(m))return verb?'hinge':'wood';
        if(m==='cabinet-photos')return 'photoEdge';
        break;
      case 4:
        if(/^museum-(wall|center)-case$/.test(m))return 'pane';
        if(/^(kyouhaku-|shorui-tegami|ryakureki|tokyo-chizu|ikensho)/.test(m)){
          if(/핀을/.test(verb))return 'testKey';
          return /원을 그린다/.test(verb)?'pencil':'paper';
        }
        if(/^(kekkon-nikki|yaneura-no-yugi|shinseinen|samukawa-nikki)$/.test(m))return verb?'leafCount':'book';
        if(m==='takujo-lamp'&&verb)return 'switch';
        if(m==='tenjo-ura-ita')return 'loftBoard';
        if(m==='yakata-tebukuro'||m==='car-koubu-za')return 'cloth';
        if(m==='pendant-3'||m==='garasu-hondana')return 'pane';
        if(m==='tatami-8jo')return 'straw';
        break;
      case 8:
        if(/잠방이 끈/.test(verb))return 'rope';
        if(/옷을 갈아/.test(verb))return 'cloth';
        if(/수첩에/.test(verb))return 'pencil';
        if(/^(yaneura-(corner|bay)|fushiana-ita|tenjo-saobuchi)$/.test(m))return 'loftBoard';
        if(/나사를/.test(verb))return 'testKey';
        if(m==='kouri')return /병을/.test(verb)?'glass':/끈을/.test(verb)?'rope':/맹장지/.test(verb)?'screen':'straw';
        if(m==='kaichu-dento')return 'metal';
        break;
      case 11:
        if(m==='koushido'&&owner.n===1&&verb)return /들어 올리|천천히/.test(verb)?'gateLift':'gateRoll';
        if(m==='kymograph')return verb?'clockwork':'testKey';
        if(/^(stopwatch|onken|galvanometer|chronoscope)$/.test(m))return 'testKey';
        if(/^(tango-card|rensou-hyou|myakuhaku-kiroku|chosho|meishi)$/.test(m))return 'slip';
        if(m==='genkan'&&verb)return 'earth';
        if(m==='uekibachi')return verb?'earth':'china';
        if(m==='byobu-rokkasen')return 'paperEdge';
        break;
      case 16:
        if(m==='hiyashi-coffee')return 'icedGlass';
        if(m==='tsuri-dento')return /스위치/.test(verb)?'switch':'glass';
        if(m==='hachikaku-dokei')return 'wood';
        if(m==='hanshi-shimon')return verb?'paperEdge':'slip';
        if(m==='chouba-hanjo'||m==='shunin-techou')return 'book';
        if(m==='okamochi')return verb?'drawer':'wood';
        if(m==='hakubaiken-mado')return 'pane';
        break;
    }
    if(/^(oshiire|muso-shoji|koshidaka-shoji|koushido)$/.test(m)&&/열|닫|미닫이|밀어 본다|끌어 본다/.test(verb))return 'screen';
    return base;
  }
  // Resonance asks material() for a visual family on a solved lock. Refine
  // only sounds here, so a new recording never changes the room animation.
  // Sound is driven only by the visible prop and the requested action.
  // In particular no lock answer, flag, inventory or slide position is read.
  function speaks(p,a){
    return shortName(p)==='person'||/묻는다|부른다|듣는다|전화한다|전화를 대|말을 건다|달라고 한다|청한다|어디서 났나|^"/.test(a?.label||'');
  }
  function caseMaterial(m,v,base){
    if(/올라간다|나선다|나온다|떠올린다|기다린다|눈에 담|어림한다|소리 없이|살핀다$|올려다본다|방으로 간다|걸어 보게 한다|^밖으로 나가 본다|선로 위에 서서/.test(v))return '';
    if(/줄자로|접이식 자로/.test(v))return 'tapeMeasure';
    if(/두드린다|두드리고/.test(v))return /발로 찬다/.test(v)?'doorKick':'panelKnock';
    if(/전화한다|전화를 대|말을 건다|부른다|달라고 한다|청한다|어디서 났나|^"/.test(v))return '';
    if(/문을 (?:활짝 )?연다|문을 열어/.test(v)&&!/화구/.test(v))return 'hinge';
    if(!v&&/telephone|wall-phone|takujou-denwa|switch|electric-bell-push|razor/.test(m))return 'fingerMetal';
    switch(caseNo){
      case 5:
        if(m==='bradshaw-rack')return v?'timetable':'book';
        if(/카메라로/.test(v))return 'testKey';
        if(/전조등/.test(v))return 'plate';
        if(/경사판/.test(v))return 'hinge';
        if(/유리문/.test(v))return 'hinge';
        if(/걸쇠/.test(v))return 'key';
        if(/바늘을/.test(v))return 'testKey';
        if(/일기장/.test(v))return 'slip';
        if(/현상한다/.test(v))return 'water';
        if(/shoe|boot-row|greatcoat|jacket|collar|soft-black-hat/.test(m))return 'cloth';
        if(/sketch|placard|diary-leaves|photo$|manuscript|drawing-board|will-copy|harris-ticket|sympathy-print/.test(m))return 'paper';
        if(/glass-negative|decanter/.test(m))return 'fingerGlass';
        if(!v&&/northumberland-car|camera|revolver|trolley/.test(m))return 'fingerMetal';
        if(/cupboard|escritoire|wardrobe|dressing-chest|roll-top-desk/.test(m)&&!v)return 'wood';
        if(/breakfast-set|enamel-photo-dishes/.test(m))return 'china';
        break;
      case 6:
        if(m==='street-door'){
          if(/체인/.test(v))return 'doorChain';
          if(/빗장/.test(v))return 'crossbar';
          if(/고리/.test(v))return 'leatherLoop';
          if(/latch-key/.test(v))return 'latchKey';
        }
        if(/판자를/.test(v))return 'loftBoard';
        if(/손잡이|걸쇠|쇠고리/.test(v))return 'fingerMetal';
        if(m==='lock-exhibit')return v?'key':'fingerMetal';
        if(m==='gas-meter')return v?'switch':'fingerMetal';
        if(m==='hand-bell')return v?'bell':'fingerMetal';
        if(m==='witness-box'||m==='platform')return v?'':'wood';
        if(m==='bradshaw'||m==='crowl-bible')return 'book';
        if(/cablegram|poster|manuscript|reward-bill|press|cuttings-board|deposition|house-plan|grodman-will/.test(m))return 'paper';
        if(/주전자/.test(v))return 'plate';
        if(!v&&/grate|gas-stove|kitchen-range/.test(m))return 'railRest';
        break;
      case 9:
        if(m==='baize-door')return v?'feltSwing':'wood';
        if(m==='linen-closet')return !v?'wood':/닫아/.test(v)?'linenCatch':'cloth';
        if(m==='dressing-room-door'){
          if(/닫아/.test(v))return 'mortise';
          if(/밀어|활짝/.test(v))return 'hinge';
          if(/벽을/.test(v))return 'fingerWood';
        }
        if(m==='snow-walk')return !v?'crust':'snowPress';
        if(m==='velour-drapes')return v?'drape':'cloth';
        if(m==='push-button-switch')return 'switch';
        if(/덧신|손을 넣어/.test(v))return 'cloth';
        if(/패널 안쪽|통로 바닥/.test(v))return 'fingerWood';
        if(/쪽을 적어/.test(v))return 'pencil';
        if(/bell-cord/.test(m))return 'rope';
        if(/wills|cancelled-checks|pamphlet/.test(m))return 'paper';
        if(/citrocarbonate|chandelier/.test(m))return 'fingerGlass';
        if(/shawl|medical-bag|bed$|ottoman/.test(m))return 'cloth';
        break;
      case 10:
        if(m==='vapour-tank')return v?'vapourValve':'railRest';
        if(m==='tsurube-model')return !v?'wood':/끊는다/.test(v)?'threadSnap':'rope';
        if(/rock|boulder/.test(m))return 'stone';
        if(/rope|knot/.test(m))return 'rope';
        if(/glass-shards|lamp-apparatus/.test(m))return 'fingerGlass';
        if(m==='weight-tube')return v?'hinge':'railRest';
        if(/tape-measure|wire-bundle|fog-horn|hand-axe|radio-set/.test(m))return 'fingerMetal';
        if(/tower-plan|light-list/.test(m))return 'paper';
        if(m==='duty-log')return 'book';
        if(/장지/.test(v))return 'screen';
        if(/엽서/.test(v))return 'photoEdge';
        break;
      case 15:
        if(m==='turntable')return v?'railThrow':'railRest';
        if(m==='d50-backhead'&&v)return 'iron';
        if(/d50-|rail-chock|track-curve|ticket-gate|iron-tongs|oil-can/.test(m))return 'railRest';
        if(m==='ash-pit')return v?'stone':'earth';
        if(m==='box-seat')return 'wood';
        if(/timetable|town-schedule|receipt|calendar|coach-ticket|train-diagram/.test(m))return 'slip';
        if(m==='run-log')return 'book';
        if(/rope|hose/.test(m))return 'rope';
        if(/sprig|flower-bundle|wreath|dry-branch/.test(m))return 'leaves';
        if(/편지지/.test(v))return 'paperEdge';
        if(/연필/.test(v))return 'pencil';
        if(m==='ekiben-set')return 'fingerWood';
        break;
      case 17:
        if(m==='nisen-douka'||m==='tabako-tsurisen')return 'coinRim';
        if(m==='kumihan-dai')return v?'typeLead':'fingerMetal';
        if(/katsuji-uma|futo-insatsuki|dansaiki|kabe-kugi|kinko/.test(m)&&!v)return 'fingerMetal';
        if(/지폐를 꺼낸다/.test(v))return 'slip';
        if(m==='shina-kaban')return 'cloth';
        if(/jimusho-doa|geta-dana|tsukue-|choba-|hashigo-dan|tana$/.test(m)&&!v)return 'wood';
        if(/mado$/.test(m))return 'pane';
        if(/oshiire/.test(m))return v?'screen':'paperEdge';
        if(/meishi|bukuro|chizu|kaidoku|shinbun|satsu$|time-card|shashin/.test(m))return 'paper';
        if(/koudan-bon|chumon-chou/.test(m))return 'book';
        if(/buton|furugi|zutsumi/.test(m))return 'cloth';
        if(m==='mikage-shikiishi')return 'stone';
        break;
    }
    return base;
  }
  function sceneMaterial(m,v,base){
    // Only audible actions are represented. Looking through a window,
    // remembering an event or an unperformed request should stay silent.
    if(/기다린다|뛰어나간다|현관으로|올려다본다|내려다본다|소리를 센다|견주어 본다|떠올린다|돌아온다|살핀다|눈높이|서 본다|맡아 본다|달라고 한다|대답한다|열게 한다|빼려 한다|나란히 놓고/.test(v))return '';
    if(/줄자를|까지 잰다/.test(v))return 'tapeMeasure';
    if(/서랍을/.test(v))return 'drawer';
    if(/손전등|회중전등|스위치/.test(v))return 'switch';
    switch(caseNo){
      case 3:
        if(m==='rail-points')return v?'pointWeight':'railRest';
        if(m==='tub'){
          if(/뒤집는다/.test(v))return 'coalFall';
          if(/밀어 보낸다|밀고|걷어차고/.test(v))return 'tubRoll';
          return 'railRest';
        }
        if(m==='magneto-phone')return /손잡이를/.test(v)?'magneto':v?'testKey':'fingerMetal';
        if(/turbine-pump|signal-board|pump-panel|shaft-cage|rail-straight/.test(m))return 'railRest';
        if(/shimenawa/.test(m))return 'rope';
        if(/clay-/.test(m))return 'earth';
        if(/coal-|fire-debris/.test(m))return 'stone';
        if(/물방울|국자/.test(v)||m==='drain-ditch')return 'water';
        if(m==='water-jar')return 'china';
        if(m==='lamp-121')return v?'leatherLoop':'fingerMetal';
        if(m==='wolf-lamp'||m==='trowel')return 'fingerMetal';
        if(m==='mine-map')return 'paper';
        if(m==='denpyo')return 'slip';
        break;
      case 7:
        if(m==='cave-step')return /문질러 끊/.test(v)?'hempEnd':'stone';
        if(m==='cave-hall')return v?'hempPull':'stone';
        if(/rope|asanawa|akaritori-cord/.test(m))return v?'hempPull':'rope';
        if(/성냥을 켠다/.test(v))return 'threadSnap';
        if(m==='old-well')return v?'hempPull':'stone';
        if(m==='cave-pocket')return !v?'water':/붙인다/.test(v)?'threadSnap':'';
        if(/well-bottom|ishi-jizo|shinkabe-wall|dobei-wall|eboshi-iwa|onigawara|cave-loop/.test(m))return 'stone';
        if(/treasure-jars|shippo-vase|kamado/.test(m))return 'china';
        if(m==='ageita-floor'||m==='cleanout-hatch')return v?'loftSeat':'wood';
        if(m==='engawa-amado'||m==='katteguchi')return v?'gateLift':'wood';
        if(m==='dozo-window'&&v)return '';
        if(/coast-sketch|foil-wrappers/.test(m))return 'slip';
        if(m==='typewriter')return 'testKey';
        break;
      case 12:
        if(/마개를 뽑/.test(v))return 'crystalLift';
        if(/마개 줄기/.test(v))return 'lensRim';
        if(m==='glass-eye')return /종이/.test(v)?'slip':/두드려/.test(v)?'lensRim':'fingerGlass';
        if(m==='lucarne-tunnel')return /두드린다/.test(v)?'grilleTest':'fingerMetal';
        if(m==='six-panel-door')return /두드려/.test(v)?'panelKnock':'wood';
        if(m==='ivy-stair'&&v)return 'leaves';
        if(/가지를 꺾어/.test(v))return 'hempPull';
        if(/국가 띠를/.test(v))return 'hempEnd';
        if(/칸마다 뒤진다|주머니마다/.test(v))return 'cloth';
        if(m==='special-cassette')return !v?'fingerMetal':/조각/.test(v)?'photoEdge':'slip';
        if(/sample-stopper|spectacles|glass-partition|liqueur|carafe/.test(m))return 'fingerGlass';
        if(/alarm-bell|lucarne-grille|oubliette-trap/.test(m))return v?'doorChain':'fingerMetal';
        if(/loot-list|office-placard/.test(m))return 'paper';
        if(m==='coffre-fort')return 'plate';
        break;
      case 13:
        if(m==='carillon-clavier'){
          if(!v)return 'fingerWood';
          return /창 틈/.test(v)?'towerStopped':/문 닫힘/.test(v)?'towerClosed':'towerOpen';
        }
        if(m==='concert-harp')return v?'harpSweep':'fingerWood';
        if(m==='surprise-fountain')return v?'stone':'water';
        if(m==='rotary-switch')return v?'testKey':'fingerMetal';
        if(m==='tower-center-door')return v?'hinge':'wood';
        if(m==='doll-clock'&&v)return /시보/.test(v)?'dialSeat':'hinge';
        if(m==='therese-automaton')return v?'hinge':'wood';
        if(m==='double-wall-strings')return /뜯어/.test(v)?'loftSeat':'wood';
        if(/armor|armored-knight/.test(m))return v?'iron':'railRest';
        if(/compass-dial|burial-alarm|yoroidoshi|crown-pins/.test(m))return 'fingerMetal';
        if(m==='washstand-row'&&v)return 'water';
        if(/sash-window-bubble/.test(m))return v?'screen':'pane';
        if(/zodiac-rose-window|yellow-filter|dry-plate-shards/.test(m))return 'fingerGlass';
        if(/rug|curtain|agave/.test(m))return v?'drape':'cloth';
        if(/painting|memo-set|note|rubbing/.test(m))return 'paper';
        break;
      case 14:
        if(m==='balcony-door')return v?'galaBolt':'wood';
        if(m==='yang-sofa'||m==='ideung-jwaseok')return !v?'cloth':/신문/.test(v)?'timetable':'silkSeat';
        if(m==='akbo-2'||m==='chodaejang')return 'paperEdge';
        if(/gyeongdae|sammyeongyeong/.test(m))return 'pane';
        if(/band-dan|chaeksang|yang-panmun|samdeung-doa|grand-piano|uija/.test(m))return 'wood';
        if(m==='yang-ssangmun')return 'wood';
        if(m==='maedeup-neolpan')return 'wood';
        if(/bawi|golmok-dam|byeorang|bubuam/.test(m))return 'stone';
        if(/jeondeung|doa-switch|mauser|songeumgo|bisu$|eun-siga-case|winch|elevator-soe/.test(m))return /손수건/.test(v)?'cloth':'fingerMetal';
        if(/jangbu|jeomja-chaek/.test(m))return 'book';
        if(/sinmun|jeonbo|myeongham|jjokji|golmok-yakdo|yuseo|wongoji|bongtu/.test(m))return 'paper';
        if(m==='hoejung-sigye')return v?'testKey':'fingerMetal';
        if(/yangbok|panama-mo|chimdae|otbottari|ad-balloon/.test(m))return 'cloth';
        break;
      case 18:
        if(m==='bed-dust'&&/방울을 집/.test(v))return 'deskBell';
        if(m==='naisen-phone'||m==='light-switch')return 'fingerMetal';
        if(m==='go-stone')return 'stoneBowl';
        if(m==='go-ban')return 'wood';
        if(m==='yokan-door'&&v)return 'cloth';
        if(m==='yakan')return v?'metal':'fingerMetal';
        if(m==='amado-run')return v?'gateRoll':'wood';
        if(m==='kosen-yubune'||m==='kando-path')return 'water';
        if(m==='kumazasa-thicket'||m==='garden-pine')return 'leaves';
        if(/slippers|ojin-jacket|pantoufle|guest-bed|futon|kaya/.test(m))return 'cloth';
        if(/genko|manuscript|packet|shukumei/.test(m))return 'paper';
        if(/torn-button/.test(m))return 'bead';
        if(/yokan-window|hanare-window/.test(m))return v?'hinge':'pane';
        if(/big-vase|sugar-jar|coffee-cup/.test(m))return 'china';
        break;
      case 19:
        if(m==='ward7-door')return v?'wardHatch':'wood';
        if(m==='ward7-wall'&&/격자/.test(v))return 'wardBars';
        if(m==='emaki-scroll')return v?'silkScroll':'paperEdge';
        if(m==='emaki-box')return v?'leafCount':'wood';
        if(m==='iron-bed'&&v)return 'cloth';
        if(m==='iron-sliding-door'||m==='cold-storage-drawers')return 'railRest';
        if(m==='incinerator-stove')return !v?'railRest':/가스/.test(v)?'fingerMetal':'hinge';
        if(/nameplate|stethoscope|sterilizer|candlestick|wristwatch|pocketwatch/.test(m))return 'fingerMetal';
        if(/grille|bare-bulb|dye-bottles|ether-bottle|mirror|specimen-showcase/.test(m))return 'fingerGlass';
        if(/posthumous-files|manuscript|report|gogai|calendar|postcard|testament|portrait/.test(m))return 'paper';
        if(/stone-bathtub|marble-autopsy-table/.test(m))return 'stone';
        if(/furoshiki|amiage-boots|uniform/.test(m))return /쪽지|신문/.test(v)?'slip':'cloth';
        if(/haizen-tray|castella-tea-tray/.test(m))return v?'slip':'china';
        break;
    }
    return base;
  }
  function contactMaterial(p,a){
    const base=material(p,a);
    if(!base)return base;
    const m=shortName(p),verb=a?.label||'';
    if(m==='orsat'&&!/밸브|나사|스위치/.test(verb))return 'tubeTap';
    if(m==='soroban')return 'bead';
    if(m==='ward7-wall'&&p.opts?.glass&&p.opts.window!==false&&!verb)return 'pane';
    if(!verb&&(m==='shikishima'||m==='maryland-packet'))return 'slip';
    if(m==='ticket-gate'&&/가위|개찰기/.test(verb))return 'metal';
    if(m==='yang-deulchang'&&!verb&&p.opts?.curtain==='closed')return 'cloth';
    if(/^fire-door-(kiriha|panban)$/.test(m)){
      if(/빗장을?\s*(?:걸|밀|당|내리)/.test(verb))return 'crossbar';
      if(/점토|흙/.test(verb))return 'earth';
      return 'plate';
    }
    if(third)return sceneMaterial(m,verb,base);
    if(second)return caseMaterial(m,verb,base);
    return m==='denpyo'?'slip':study?studyMaterial(m,verb,base):base;
  }
  // A glance at a closed drawer must not sound like it opened. Likewise a
  // clock case can be touched without setting its hands in motion.
  const glance=kind=>({drawer:'wood',door:'wood',screen:'paper',clockwork:'wood',switch:'metal'}[kind]||kind);
  function contact(p,kind,gain,delay=0,win=false,mode='touch'){
    const e=objects.get(p);
    if(!kind||hidden(e))return false;
    const pos=e&&G.RoomTone?.location?.(e,G.RoomTone.listener(owner,scene));
    const pan=kind==='towerClosed'?.43:pos?pos.side*.44:0;
    const near=pos?1/(1+.16*Math.max(0,pos.distance-1)):1;
    if(win){
      // Keep the clue's pan and air loss. Carry the small mechanical
      // releases farther than a touch, especially on the back of a desk.
      const detail=({watch:1.34,compass:1.47,cloth:1.52,water:1.49,switch:1.39,
        verdict:1.18,china:1.22,paper:1.19,iron:1.18})[kind]||1;
      const finish=study&&/^(strips|ink|trace|cafeClock)$/.test(kind)?1.39:1;
      return play(kind,gain*(.78+.22*near)*detail*finish,pan,delay,near,'win');
    }
    return play(kind,gain*(.52+.48*near),pan,delay,near,mode);
  }
  function inspect(c,p){
    if(owner!==c||!p||hidden(objects.get(p)))return;
    witness=study&&shortName(p)==='person';
    if(performance.now()<quietUntil)return;
    const now=performance.now();
    if(p===lastTouch&&now-atTouch<1150)return;
    lastTouch=p;atTouch=now;
    const kind=c.themeId==='01-yellow-room'&&c.n===1&&shortName(p)==='boot-prints'
      ?'printSoil':glance(contactMaterial(p));
    const gain=kind==='printSoil'?.654:/^(metal|stone|paper|cloth|rope|earth|leaves)$/.test(kind)?.468:.417;
    contact(p,kind,gain,0,false,'glance');
  }
  function act(c,p,a){
    if(owner!==c||hidden(objects.get(p)))return;
    witness=study&&(second||third?speaks(p,a):shortName(p)==='person');
    const now=performance.now();
    quietUntil=Math.max(quietUntil,now+300);
    let kind=contactMaterial(p,a);
    if(!kind)return;
    const same=lastAction===p&&lastLabel===a?.label;
    const gap=now-actedAt;
    if(same&&gap<(kind==='crossbar'?855:/^(paper|book|drawer|unlock|screen|door)$/.test(kind)?315:164))return;
    lastAction=p;lastLabel=a?.label;actedAt=now;
    if(/^(screen|door|drawer|clockwork|switch)$/.test(kind)&&a?.label&&
      !/당기|당겨|돌리|돌린|누르|눌러|누른|열|연다|닫|젖|켠|켜|끈|빼|민다|밀어|기울/.test(a.label))kind=glance(kind);
    const audible=contact(p,kind,same&&gap<900?.61:.76);
    if(audible&&(second||third||kind==='gateRoll'||kind==='gateLift')){
      // The note still animates and vibrates. Don't add a page and a thud
      // on top of the contact that caused it in this same input task.
      gateTouch=true;
      Promise.resolve().then(()=>{gateTouch=false});
    }
    // On a cold cache, synthesis can outlast the suppression window.
    quietUntil=Math.max(quietUntil,performance.now()+300);
  }
  function gesture(name){
    if(!owner||owner!==G.Play?.cur||!G.Inspect?.open||!['tap','knock','rustle','creak','scrape'].includes(name))return false;
    // Inspect also shows inventory objects. Resolve its current model, rather
    // than accidentally using the previous, possibly now invisible, world prop.
    const def=G.Inspect.debug?.obj?.children?.[0]?.userData?.propDef;
    if(!def)return false;
    const p={model:def.themeId+':'+def.key};
    if(def.key==='yang-deulchang'&&def.themeId===owner.themeId){
      const panes=[...objects].filter(([prop,e])=>!prop.deco&&!hidden(e)&&shortName(prop)===def.key);
      if(panes.length===1)p.opts=panes[0][1]?.opts||panes[0][0].opts;
    }
    const mat=contactMaterial(p);
    if(!mat)return true;
    const now=performance.now(),again=gestureProp===def&&gestureName===name;
    const gap=now-atGesture;
    if(again&&gap<(name==='knock'?320:name==='tap'?155:258))return true;
    const kind=glance(mat);
    if(name==='creak'&&!/^(screen|door|drawer|wood|metal)$/.test(mat))return false;
    if(name==='scrape'&&!/^(china|stone|cloth|paper|slip|rope|leaves|earth|straw)$/.test(kind))return false;
    if(name==='rustle'&&!/^(book|cloth|paper|slip|rope|leaves|earth|water|straw)$/.test(kind))return false;
    gestureProp=def;gestureName=name;atGesture=now;
    if(name==='creak')return play(mat==='wood'||mat==='metal'?'hinge':mat,.67);
    if(name==='knock'){
      const ok=play(kind,.72,-.056);
      if(/^(wood|metal|pane|china|stone)$/.test(kind))play(kind,.51,.041,.148,1,'pair');
      return ok;
    }
    return play(kind,name==='tap'?.41:.62,0,0,1,again&&gap<485?'repeat':name==='tap'?'glance':'touch');
  }
  // A wrong attempt offers no per-slot audio. The hand backs off its
  // surface, leaving the positive movement exclusively to solve().
  function panelSound(name){
    if(!study||!owner||owner!==G.Play?.cur)return false;
    if((second||third)&&name==='thud'&&inDialogue())return true;
    if(name==='thud'||name==='page'||(second||third)&&name==='pop')return gateTouch;
    const now=performance.now();
    if(name==='wrong'){
      attempts=owner.st?.wrong||0;
      if(now-lastReject<230)return true;
      lastReject=now;
      const kind=[6,8,13,18].includes(caseNo)?'backBoard':
        [3,10,11,15].includes(caseNo)?'backSpring':'backPaper';
      return play(kind,.89,0,0,1,'panel');
    }
    if(name!=='tick'||!document.querySelector?.(second||third?'#modal.lockbox:not([hidden])':'#modal.wave-lab:not([hidden])'))return false;
    if(now-lastControl<103)return true;
    lastControl=now;
    const surface=({3:owner.n===3?'fingerGlass':'fingerMetal',7:owner.n===12?'fingerCloth':'fingerWood',
      12:owner.n===8?'fingerMetal':'fingerGlass',13:owner.n===6?'fingerWood':'testKey',
      14:owner.n===1||owner.n===17?'paperEdge':'fingerWood',18:owner.n===10?'fingerGlass':'fingerWood',
      19:owner.n===2?'fingerMetal':'paperEdge',
      5:'paperEdge',6:'fingerWood',9:owner.n===5?'fingerWood':'fingerCloth',10:'fingerGlass',
      15:owner.n===7?'paperEdge':'fingerMetal',17:owner.n===1?'bead':owner.n===9?'coinRim':'paperEdge',
      2:'fingerWood',4:owner.n===12?'testKey':'photoEdge',8:'fingerWood',
      11:owner.n===8?'testKey':'paperEdge',16:owner.n===3?'fingerWood':'fingerGlass'})[caseNo];
    return play(surface,.45,0,0,1,'panel');
  }
  function solve(c,p,phys,impact){
    if(owner!==c)return;
    // The response replaces the stock stamp. Use the actual source position
    // and room return, and let stop() cancel any scheduled sounds on exit.
    if(impact?.sound){
      quietUntil=performance.now()+730;
      const kind=resolvedSound(impact.sound,impact.source);
      contact(impact.source,kind,impact.level,impact.delay,true);
      return;
    }
    const type=p?.lock&&G.Mechanism?.type?.(c,p,G.Fieldwork?.modeOf?.(c,p.lock));
    const kind=third&&caseNo===14&&p?.lock?.id==='clown'?'castanets':
      second&&caseNo===5&&p?.lock?.id==='wire'?'wireSlip':
      study&&caseNo===11&&p?.lock?.id==='memo8'?'testReturn':
      ['bell','screen','bolt','drawer','wheel','watch','compass','trace','strips','lever'].includes(type)
      ?type:phys||material(p)==='door'?'unlock':type==='hand'||type==='strike'?'ink':'verdict';
    quietUntil=performance.now()+730;
    contact(p,kind,kind==='bell'?.72:.93,kind==='drawer'?.37:0,true);
  }
  // Only refine the declared sound on a compatible object. The selected
  // visible prop, cue start and room animation remain owned by Resonance.
  function resolvedSound(kind,p){
    if(!p?.model)return kind;
    const model=shortName(p);
    if(third){
      if(kind==='bell'&&model==='signal-board')return 'pitBell';
      if(kind==='bell'&&/magneto-phone|naisen-phone/.test(model))return 'deskBell';
      if(kind==='rope'&&model==='rope-cut-end')return 'cordMatch';
      if(kind==='compass'&&model==='zodiac-rose-window')return 'roseSeat';
      if(kind==='metal'&&model==='lucarne-tunnel')return 'barBend';
      if(kind==='glass'&&/spectacles|glass-eye/.test(model))return 'glassSet';
      if(kind==='compass'&&model==='compass-dial'||kind==='clockwork'&&model==='therese-automaton')return 'dialSeat';
      if(kind==='china'&&model==='coffee-cup')return 'cupRest';
      if(kind==='wheel'&&model==='iron-sliding-door')return 'ironGate';
      if(kind==='drawer'&&model==='cold-storage-drawers')return 'coldRack';
    }
    if(second&&caseNo===9&&model==='snow-walk'&&kind==='earth')return 'snowPress';
    if(second&&caseNo===10&&model==='lamp-apparatus'&&kind==='glass')return 'lensSeat';
    if(study&&caseNo===8&&model==='fushiana-ita'&&kind==='wood')return 'loftSeat';
    if(study&&caseNo===16&&model==='hachikaku-dokei'&&kind==='clockwork')return 'cafeClock';
    if(kind==='glass'&&model==='orsat')return 'tube';
    if(kind==='water'&&model==='cave-pocket')return 'tide';
    if(kind==='switch'&&model==='bare-bulb')return 'filament';
    if(kind==='wood'&&model==='soroban')return 'beads';
    if(kind==='paper'&&model==='yotaku')return 'receipts';
    if(kind==='paper'&&model==='shikishima')return 'sleeve';
    if(kind==='cloth'&&model==='yang-deulchang')return 'drape';
    if(kind!=='metal')return kind;
    if(model==='ticket-gate')return 'punch';
    if(model==='nisen-douka')return 'coin';
    if(model==='lock-exhibit'||model==='special-cassette')return 'bolt';
    if(model==='d50-backhead')return 'iron';
    return kind;
  }
  function event(name){if(name==='birds')play('birds',.85,-.22)}
  return {start,clear,frame,inspect,act,solve,event,stop,render,gesture,material,contactMaterial,profile,overlay,ground,resolvedSound,inDialogue,panelSound};
})();
