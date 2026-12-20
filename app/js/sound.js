// 효과음·환경음은 현장 합성과 번들에 담긴 짧은 녹음으로 구성한다.
// G.Sound.play('knock' | 'tap' | 'rustle' | 'creak' | 'click' | 'scrape' | 'flip' | 'surprise' | 'squeak' | 'flap')
// G.Sound.ambience(['rain', 'clock']) — 방에 깔리는 환경음(방 데이터 ambience, 최대 3개). 빈 배열이나 null 이면 서서히 끈다.
// 크기(0~100)는 저장 데이터 sfxVol, 음소거는 mute 에 둔다. 효과음과 환경음이 함께 따른다(설정의 소리 줄·음소거 단추).
window.G = window.G || {};

G.Sound = (() => {
  let ctx = null, out = null, noise = null, unlocked = false;
  // One-shot sources can contain notes scheduled well into the future. Cut
  // their route on suspend rather than re-opening those notes on unmute.
  let pending=null,lastName='',lastAt=-Infinity,lastPage=-1,turn=null;
  let answerUntil=-1,answerPaper=false;
  function spaceForAnswer(kind,duration){
    answerUntil=ctx&&duration>0?ctx.currentTime+duration:-1;
    // The UI page would cover the return stroke or duplicate the slip
    // already in the answer buffer. Protect only the brief answer window.
    answerPaper=/^(verdict|paper|slip|book|trace|strips|lever|receipts|punch|tube|drape|beads|ink|sleeve|tide|filament|wireSlip|snowPress|lensSeat|pitBell|deskBell|silkSeat|hempEnd|glassSet|dialSeat|cupRest|ironGate|coldRack|castanets|cordMatch|roseSeat|barBend)$/.test(kind);
    if(turn&&duration>0)settle(ctx.currentTime);
  }
  // The UI can close while its recorded page is still landing. Hand over
  // to a real prop on contact. Steps and ambient layers never cut a page.
  function yieldPage(){
    if(ctx&&turn)settle(ctx.currentTime,.032);
  }
  function settle(t,release=.043){
    const old=turn;
    if(!old)return;
    const level=old.g.gain.value;
    old.g.gain.cancelScheduledValues(t);old.g.gain.setValueAtTime(level,t);
    old.g.gain.setTargetAtTime(0,t,release);
    old.src.stop(t+.203);
    turn=null;
  }
  function direct(){
    if(!pending||pending.context!==ctx){
      pending=ctx.createGain();pending.gain.value=1;pending.connect(out);
    }
    return pending;
  }
  function retire(){
    stopBooks();
    stopYellow();
    if(pending){
      pending.gain.setValueAtTime(0,ctx.currentTime);
      pending.disconnect();pending=null;
    }
    lastName='';lastAt=-Infinity;turn=null;answerUntil=-1;answerPaper=false;
  }
  // 크기 80 이 예전 크기(효과음 0.55·환경음 0.5). 제곱 곡선, 100 이면 약 1.56배.
  const DEF_VOL = 80, OUT_GAIN = 0.55;
  const vol = () => { const v = G.Save && G.Save.data && G.Save.data.sfxVol; return typeof v === 'number' ? Math.max(0, Math.min(100, Math.round(v))) : DEF_VOL; };
  const scale = () => Math.pow(vol() / DEF_VOL, 2);
  const muted = () => !!(G.Save && G.Save.data && G.Save.data.mute) || vol() === 0;

  // 아이폰: 웹 소리도 무음 스위치를 따르게(ambient). 앱 쪽(AppDelegate)도 같은 설정이다(12-11)
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) { /* 지원 안 함 */ }
  function resume(){
    if(!ctx||ctx.state==='running'||document.hidden)return;
    try{ctx.resume()?.catch(()=>{})}catch{}
  }
  function unlock() {
    if (unlocked) return resume();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = ctx || new AC();
      resume();
      out = out || ctx.createGain(); out.gain.value = OUT_GAIN * scale(); out.connect(ctx.destination);
      ambOut = ambOut || ctx.createGain(); ambOut.gain.value = AMB_GAIN * scale(); ambOut.connect(ctx.destination);
      unlocked = true;levels();
      Object.keys(SAMPLES).forEach(loadSample);   // 녹음 소리를 미리 풀어 둔다
      applyAmb();   // 입력 전에 들어온 방의 환경음을 이제 켠다
    } catch (e) { ctx = null; }
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach((t) => window.addEventListener(t, unlock, { capture: true, passive: true }));
  // 입력 없이 소리 장치를 켜 본다: 앱(캡시터)은 입력 전에도 소리를 낼 수 있게 되어 있다. 일반 브라우저는 막혀서 첫 입력을 기다린다.
  function tryStart() {
    if (unlocked) return Promise.resolve(true);
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve(false);
    try { ctx = ctx || new AC(); } catch (e) { return Promise.resolve(false); }
    const ok = () => { if (ctx.state === 'running') unlock(); return unlocked; };
    if (ctx.state === 'running') return Promise.resolve(ok());
    let p; try { p = ctx.resume(); } catch (e) { p = null; }
    return Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, 400))]).then(ok);
  }

  function noiseBuf() {
    if (noise) return noise;
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noise;
  }
  // 녹음별 출처는 app/vendor/LICENSES.txt에 있다. key_turn은 다른 네 녹음과 달리 CC0가 아니다.
  // 아직 못 불러왔으면 아래 합성 소리로 대신한다.
  const SAMPLES = { step: 'sfx/step.mp3', door_open: 'sfx/door_open.mp3', door_close: 'sfx/door_close.mp3', key_turn: 'sfx/key_turn.wav', page: 'sfx/page.mp3' };
  const PAGE_AT = [1.25, 5.85, 10.05];   // page.mp3 안에서 책장을 한 장 넘기는 소리가 시작하는 곳(초, 각각 약 1.2초)
  const STEP_AT = [0.67, 1.3, 1.94, 2.61, 3.32, 3.99, 4.64, 6.02, 6.69];   // step.mp3 안의 또렷한 발자국(뒤꿈치가 닿는 순간, 초)
  const buffers = {}, sampleLoad = {};
  function loadSample(name) {
    if (buffers[name] || sampleLoad[name] || !ctx) return;
    sampleLoad[name] = fetch(SAMPLES[name]).then((r) => r.arrayBuffer())
      .then((b) => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
      .then((buf) => { buffers[name] = buf; })
      .catch(() => { sampleLoad[name] = null; });
  }
  // 구간의 가장 큰 소리를 기준으로 크기를 맞춘다(발자국마다 세기가 달라도 고르게)
  const peakCache = {};
  function peakOf(name, off, dur) {
    const k = `${name}:${off}:${dur}`; if (peakCache[k]) return peakCache[k];
    const b = buffers[name], sr = b.sampleRate, d = b.getChannelData(0), a = Math.floor(off * sr), z = Math.min(d.length, Math.floor((off + dur) * sr));
    let p = 0.0001; for (let i = a; i < z; i++) { const v = Math.abs(d[i]); if (v > p) p = v; }
    return (peakCache[k] = p);
  }
  function playSample(name, off, dur, level, fadeIn = 0.004, fadeOut = 0.05) {
    const b = buffers[name];
    if (!b || !ctx) { loadSample(name); return false; }
    // A quick turn crops off the landing edge. Calibrate to the whole
    // recorded leaf so the remaining friction is not amplified in its place.
    const reference=name==='page'?1.25:dur;
    const witness=name==='page'&&G.Foley?.inDialogue?.();
    const t = ctx.currentTime + 0.005, gain = Math.min(4, level / peakOf(name, off, reference))*(witness?.67:1);
    const src = ctx.createBufferSource(); src.buffer = b;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + fadeIn);
    g.gain.setValueAtTime(gain, t + Math.max(fadeIn, dur - fadeOut)); g.gain.linearRampToValueAtTime(0, t + dur);
    src.connect(g);
    if(name==='page'){
      // The previous leaf settles under the new one. Leave moving sound
      // in the fingers, without stacking two loud page edges on a swipe.
      const again=!!turn;
      if(again)settle(t);
      const air=ctx.createBiquadFilter();
      air.type='highshelf';air.frequency.value=2340;
      air.gain.value=t<answerUntil?-10:witness?-9:again?-8.5:-5.6;
      src.playbackRate.value=again?1.036:.966;
      g.connect(air);air.connect(direct());
      turn={src,g};
      src.onended=()=>{if(turn?.src===src)turn=null;src.disconnect();g.disconnect();air.disconnect()};
    }else g.connect(direct());
    src.start(t, off, dur + 0.02);
    return true;
  }

  // 소리 조각: 음원 → (필터) → 음량 봉투 → 출력(dest 를 주면 그리로: 환경음 루프의 버스)
  function env(g, t, a, d, peak) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function hiss(t, dur, type, freq, q, a, d, peak, sweep, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf();
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
    const g = ctx.createGain(); env(g, t, a, d, peak);
    s.connect(f); f.connect(g); g.connect(dest || direct());
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  function tone(t, type, f0, f1, a, d, peak, filt, dest) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + a + d);
    const g = ctx.createGain(); env(g, t, a, d, peak);
    let last = o;
    if (filt) { const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = filt[0]; f.Q.value = filt[1]; o.connect(f); last = f; }
    last.connect(g); g.connect(dest || direct());
    o.start(t); o.stop(t + a + d + 0.05);
    return o;
  }

  // Intro Foley. Render short stereo clips once, with identical transients on every device.
  // Individual animation cues trigger separate clips so a slow frame cannot advance the final catch.
  const foleyCache = new Map(), activeFoley = new Set();
  function makeFoley(name,take=0,count=8) {
    const leaf=count-1,travel=leaf*(.05+leaf*.006)+.32+leaf*.02;
    const rate=44100, seconds={coat:.58,land:.57,brassDust:1.12,keyform:.93,grip:1.86,pass:.54,
      bookFan:1.39,bookCover:.73,bookLeaves:travel+.04,
      yellowRub:.69,yellowMatch:.47,yellowDoor:.94}[name];
    const clip=ctx.createBuffer(2,Math.ceil(rate*seconds),rate);
    const l=clip.getChannelData(0),r=clip.getChannelData(1);
    let seed=4829+take*619;
    function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
    function layer(start,dur,pan,draw){
      const begin=Math.round(start*rate),n=Math.min(Math.round(dur*rate),l.length-begin);
      const a=Math.sqrt(1-pan),b=Math.sqrt(1+pan);
      for(let i=0;i<n;i++){
        let x=draw(i/rate,i/n)*Math.min(1,(n-i)/110);
        l[i+begin]+=a*x;r[i+begin]+=b*x;
      }
    }
    // Damped resonances for the landing and the doorway. tau is the decay constant.
    function mode(start,hz,tau,amp,pan=0,attack=.0007){
      const w=2*Math.PI*hz/rate,loss=Math.exp(-1/(tau*rate));
      const c=2*Math.cos(w)*loss,d=loss*loss;let x=0,y=-Math.sin(w)/loss;
      layer(start,tau*6,pan,t=>{let v=c*x-d*y;y=x;x=v;return amp*v*Math.min(1,t/attack)});
    }
    // Filtered, textured movement with an independent attack, sweep and release.
    function rub(at,dur,lo,hi,amp,pan,peak=.25,q=1){
      let x=0,y=0;
      layer(at,dur,pan,(t,u)=>{
        const w=2*Math.sin(Math.PI*(lo+(hi-lo)*u)/rate);
        x+=w*y;y+=w*((rand()*2-1)-x-y/q);
        const env=u<peak?u/peak:Math.pow((1-u)/(1-peak),2.4);
        return y*amp*env*(.91+.09*Math.cos(109*t));
      });
    }
// Reuse the library's paper and shoe recordings, including in reverse.
    function texture(name,at,offset,dur,speed,level,attack,release,pan=0){
      const b=buffers[name];
      if(!b)return false;
      const data=b.getChannelData(0),sr=b.sampleRate;
      const gain=Math.min(6,level/peakOf(name,offset,dur*Math.abs(speed)));
      layer(at,dur,pan,t=>{
        const pos=(offset+(speed<0?t-dur:t)*speed)*sr;
        const i=Math.floor(pos),f=pos-i;
        return (data[i]*(1-f)+data[i+1]*f)*gain*Math.min(1,t/attack,(dur-t)/release);
      });
      return true;
    }
    if(name==='yellowRub'){
      // Seat the sheet, trace forward and back with uneven pencil pressure,
      // then lift its edge. The pencil still works before page.mp3 decodes.
      texture('page',.003,1.318+take*.036,.249,.91,.154,.028,.112,-.12);
      rub(.002,.159,542,277,.216,-.11,.34,.76);
      for(const [at,d,pan,p] of [[.067,.182,-.11,1],[.239,.151,.117,.84],[.389,.128,-.05,.71]]){
        const start=at+rand()*.014;
        rub(start,d,1490+rand()*240,2430,.166*p,pan,.39,.84);
        rub(start,d,486,966,.14*p,pan,.5,.99);
        for(let i=0;i<8;i++){
          const u=(i+rand())/8;
          rub(start+d*.84*u,.018+rand()*.037,902+rand()*1430,931,.095*p,pan,.2,.81);
        }
      }
      texture('page',.448,6.085+take*.019,.216,.928,.118,.061,.098,.08);
      rub(.487,.162,980,345,.156,.068,.32,.81);
    }else if(name==='yellowMatch'){
      // The thumb pins the tracing to the ground and flattens the curl.
      // No second page-turn or musical "correct answer" signal.
      const press=.046+take*.009;
      texture('page',.002,10.203+take*.026,.18,1.018,.133,.019,.068,.073);
      rub(.001,.131,1209,473,.18,.08,.23,.74);
      rub(press,.104,944,254,.295,-.043,.09,.87);
      mode(press,196+take*6,.036,.115,-.05,.002);
      mode(press+.005,391+take*12,.024,.073,-.043,.002);
      mode(press+.012,741,.011,.044,-.033,.002);
      texture('page',press+.048,1.39+take*.055,.288,.88,.148,.028,.157,-.09);
      rub(press+.081,.233,706,286,.17,-.098,.31,.83);
    }else if(name==='yellowDoor'){
      // Darzac turns his key. A soft turn precedes the catch releasing.
      // The garden side is dry. The wooden panel rolls away into the hall.
      const hit=.154+.011*take;
      texture('key_turn',.001,.073,.129,.84,.081,.012,.065,.054);
      rub(.002,.19,428,994,.166,.07,.32,.92);
      mode(.039,581,.016,.034,.055,.002);
      texture('key_turn',hit-.066,.514,.159,.894,.216,.015,.066,.06);
      mode(hit,682,.03,.074,.064);
      mode(hit+.004,1323,.016,.038,.072);
      rub(hit,.07,1950,592,.185,.054,.07,.93);
      mode(hit+.009,159,.056,.125,.042,.003);
      mode(hit+.017,323,.034,.072,.051,.003);
      const pull=hit+.109;
      texture('door_open',pull,2.764+take*.1,.674,.786,.138,.107,.253,-.036);
      rub(pull,.533,245,403,.193,-.023,.34,1.24);
      rub(pull+.135,.486,494,154,.106,-.105,.19,.98);
      mode(pull+.06,219,.104,.029,-.046,.057);
      mode(pull+.092,328,.076,.013,-.083,.039);
    }else if(name==='bookFan'){
      // Lift the whole row together. The 45 ms visual stagger does not
      // trigger a sound per book. The cloth rub travels across the shelf.
      const shift=take*.012;
      texture('page',.002,15.6+shift,.697,.86,.12,.055,.22,-.19);
      texture('page',.224,16.043+shift,.838,.81,.092,.146,.31,.16);
      texture('page',.632,10.14+shift,.55,.89,.064,.117,.201,.22);
      rub(.034,.443,386,184,.132,-.04,.4,.82);
      rub(.245,.665,327,849,.067,.12,.46,.84);
      rub(.654,.55,1044,317,.046,.21,.39,.72);
    }else if(name==='bookCover'){
      // Reuse the body of a real bound volume at the end of page.mp3.
      // The cover reaches the open angle at 0.327 s of the 0.85 s back-ease.
      texture('page',.003,15.943+take*.014,.359,.782,.115,.017,.12,.076);
      texture('page',.086,16.27+take*.01,.304,.78,.086,.077,.116,-.152);
      rub(.01,.304,322,532,.113,.041,.54,.77);
      rub(.131,.236,638,219,.106,-.14,.42,.88);
      const seat=.326;
      texture('page',seat-.064,14.813,.31,.74,.182,.026,.127,-.177);
      mode(seat,134+take*4,.049,.064,-.116,.006);
      mode(seat+.007,273+take*5,.035,.044,-.117,.004);
      mode(seat+.012,467,.018,.019,-.12,.003);
      rub(seat-.006,.122,678,182,.157,-.148,.108,.76);
      texture('page',seat+.037,1.444,.28,.74,.056,.031,.137,-.146);
    }else if(name==='bookLeaves'){
      // A continuous slip of paper, one source and one decelerating arc.
      // Use only the sliding parts of three takes, away from their snaps.
      const offsets=[1.31,6.129,10.278];
      texture('page',.002,10.133,.716,.874,.105,.048,.228,.086);
      rub(0,travel*.92,648,1370,.061,.036,.36,.83);
      for(let j=0;j<count;j++){
        const u=j/leaf,pan=.2-.43*u;
        const at=.016+j*(.05+j*.006)+rand()*.012;
        const d=.15+.117*u+.024*rand();
        const pressure=.55+.45*Math.sin(Math.PI*u);
        const off=offsets[(take+j)%3]+rand()*.102;
        texture('page',at,off,d,.864+rand()*.216,.072*pressure,.047,.096,pan);
        rub(at,d,834+rand()*392,431,.048*pressure,pan,.31,.77);
      }
      texture('page',travel-.351,1.473+take*.027,.304,.85,.061,.057,.161,-.19);
      rub(travel-.277,.247,603,224,.069,-.15,.36,.79);
    }else if(name==='coat'){
      rub(0,.39,1020,270,.052,-.18,.47);
      rub(.11,.38,710,190,.087,.18,.4);
    }else if(name==='land'){
      if(!texture('step',0,1.924,.46,.86,.31,.006,.18))
        rub(0,.11,1650,310,.39,0,.08);
      mode(.026,116,.077,.106);mode(.022,205,.044,.066);
      rub(.062,.24,590,180,.16,.08,.16);
    }else if(name==='brassDust'){
      if(!texture('page',0,5.85,.91,-.76,.127,.15,.33,-.26))
        rub(0,.82,1680,470,.082,-.23,.48);
      rub(.072,.79,390,1120,.097,.24,.61);
    }else if(name==='keyform'){
      // A breath drawn inward, leaving a short silence before the light appears.
      rub(0,.723,340,1410,.113,.06,.74);
      for(const [hz,amp,pan] of [[220,.037,-.26],[330.6,.024,.32],[659,.012,.17],[881,.009,-.32]]){
        layer(0,.738,pan,(t,u)=>amp*.57*Math.sin(2*Math.PI*hz*t)*u*u*Math.min(1,6*(1-u)));
      }
    }else if(name==='grip'){
      // One felted low note. Its open fifth hangs in the air as the doorway fades in.
      rub(0,.079,1660,230,.45,0,.055);
      rub(.013,.185,410,137,.26,-.09,.08);
      mode(.003,184,.025,.088);mode(.007,479,.017,.048);
      for(const [hz,v,tau,pan] of [
        [73.42,.133,.34,0],[146.83,.112,.48,-.08],[220.23,.049,.39,.17],
        [294.1,.032,.28,-.21],[368.3,.016,.19,.18],[442.3,.013,.24,-.17],
        [589.9,.012,.15,.13],[886,.009,.11,-.08]
      ])mode(.009,hz,tau,v*.79,pan,.046);
      for(const [hz,pan] of [[292.9,-.52],[294.8,.48],[438.8,.39],[441.4,-.38]]){
        mode(.045,hz,.54,.022,pan,.163);
      }
    }else if(name==='pass'){
      rub(0,.36,1270,460,.157,-.22,.4);
    }
    if(name.startsWith('book')||name.startsWith('yellow')){
      // Felted shelf and leather absorb the top edge. Keep the return short
      // and dry, well away from the intro hall's long ringing reflections.
      for(const a of [l,r]){
        let hi=0,lo=0;
        const k=name==='bookCover'?.19:name==='bookFan'?.23:name==='yellowRub'?.394:.284;
        for(let i=0;i<a.length;i++){
          hi+=k*(a[i]-hi);lo+=.012*(hi-lo);
          a[i]=.52*Math.tanh((hi-lo)*2.1)*Math.min(1,i/120,(a.length-i)/1490);
        }
      }
      return clip;
    }
    if(name==='grip'){
      // Long, diffuse returns from the hall, kept below the direct sound.
      for(let k=0;k<17;k++){
        const n=Math.round(rate*(.054+k*.021+.014*rand()));
        let a=0,b=0;
        const gain=.115*Math.exp(-k*.112);
        for(let i=n+159;i<l.length;i++){
          a+=.18*(r[i-n]-a);b+=.18*(l[i-n-159]-b);
          l[i]+=a*gain;r[i]+=b*gain;
        }
      }
    }
    // Short, decorrelated early reflections, softened on each return. Keep headroom for the music.
    for(const [ms,gain] of [[19,.14],[37,.102],[64,.077],[89,.052],[137,.038]]){
      const n=Math.round(ms*.001*rate);let a=0,b=0;
      for(let i=n+70;i<l.length;i++){
        a+=.28*(r[i-n]-a);b+=.28*(l[i-n-70]-b);l[i]+=a*gain;r[i]+=b*gain;
      }
    }
    for(const side of [l,r])for(let i=0;i<side.length;i++)side[i]=Math.tanh(side[i]*1.32)*Math.min(1,(side.length-i)/650);
    return clip;
  }
  function introSound(name,t){
    const sample=name==='land'?'step':name==='brassDust'?'page':null;
    const cacheKey=sample && !buffers[sample]?name+'-fallback':name;
    if(!foleyCache.has(cacheKey))foleyCache.set(cacheKey,makeFoley(name));
    const src=ctx.createBufferSource(),bus=ctx.createGain();
    src.buffer=foleyCache.get(cacheKey);src.connect(bus);bus.connect(direct());
    const voice={src,bus};activeFoley.add(voice);
    src.onended=()=>{activeFoley.delete(voice);src.disconnect();bus.disconnect()};
    src.start(Math.max(t,ctx.currentTime));
  }
  function stopIntro(){
    if(!ctx)return;
    const now=ctx.currentTime;
    for(const {src,bus} of activeFoley){
      bus.gain.setTargetAtTime(0,now,.007);
      src.stop(now+.045);
    }
    activeFoley.clear();
  }

  // These three gestures belong only to the 3D library. Clue pages, story
  // illustrations and manual record turns still have their own paths.
  let volumeVoice=null;
  const bindingCache=new Map(),lastTake=new Map();
  function stopBooks(){
    if(!volumeVoice||!ctx)return;
    const {src,bus}=volumeVoice,now=ctx.currentTime;
    volumeVoice=null;
    bus.gain.setTargetAtTime(0,now,.009);
    src.stop(now+.052);
  }
  function bookSound(name,count=8){
    if(document.hidden||!unlocked||!ctx||muted()||!['bookFan','bookCover','bookLeaves'].includes(name))return;
    try{
      resume();
      if(volumeVoice?.name===name&&ctx.currentTime-volumeVoice.at<.36)return;
      // A long history slows to isolated sheets. Let the initial group
      // settle, instead of repeating clicks for the rest of the history.
      const n=name==='bookLeaves'?Math.max(8,Math.min(12,count|0)):8;
      const take=((lastTake.get(name)??-1)+1)%3;
      lastTake.set(name,take);
      const key=[name,n,take,!!buffers.page].join(':');
      if(!bindingCache.has(key)){
        if(bindingCache.size>=12)bindingCache.delete(bindingCache.keys().next().value);
        bindingCache.set(key,makeFoley(name,take,n));
      }
      if(turn)yieldPage();
      stopBooks();
      const src=ctx.createBufferSource(),bus=ctx.createGain();
      src.buffer=bindingCache.get(key);src.connect(bus);bus.connect(direct());
      const head=volumeVoice={name,src,bus,at:ctx.currentTime};
      src.onended=()=>{if(volumeVoice===head)volumeVoice=null;src.disconnect();bus.disconnect()};
      src.start(head.at);
    }catch{ /* An unavailable audio device cannot interrupt the opening. */ }
  }

  // Hand-held actions in the first garden. Use the ordinary SFX route
  // so muting and backgrounding also retire a motion already in progress.
  let yellowVoice=null;
  const garden=c=>c?.themeId==='01-yellow-room'&&c.n===1;
  function stopYellow(){
    if(!yellowVoice)return;
    const {src,bus}=yellowVoice,now=ctx.currentTime;
    yellowVoice=null;
    bus.gain.setTargetAtTime(0,now,.012);
    src.stop(now+.065);
  }
  function yellowCue(action){
    const owner=G.Play?.cur;
    if(!garden(owner)||document.hidden||!unlocked||!ctx||muted()||!['rub','match','door'].includes(action))return false;
    if(yellowVoice?.owner===owner && yellowVoice.action===action && ctx.currentTime-yellowVoice.at<.32)return false;
    try{
      resume();
      const name={rub:'yellowRub',match:'yellowMatch',door:'yellowDoor'}[action];
      const take=((lastTake.get(name)??-1)+1)%3;
      const ready=action==='door'?buffers.door_open&&buffers.key_turn:buffers.page;
      const key=name+take;
      let buf=foleyCache.get(key);
      if(!buf){
        buf=makeFoley(name,take);
        if(ready)foleyCache.set(key,buf);
      }
      yieldPage();stopYellow();
      const src=ctx.createBufferSource(),bus=ctx.createGain();
      src.buffer=buf;src.connect(bus);bus.connect(direct());
      const head=yellowVoice={action,owner,src,bus,at:ctx.currentTime};
      src.onended=()=>{if(yellowVoice===head)yellowVoice=null;src.disconnect();bus.disconnect()};
      src.start(head.at);
      lastTake.set(name,take);
      // give()/found() still perform their haptics and visual feedback.
      // Replace only the paired sound in this synchronous game action.
      head.replace=action==='rub'?'pop':action==='match'?'thud':null;
      Promise.resolve().then(()=>{head.replace=null});
      return true;
    }catch{return false}
  }

  const SOUNDS = {
    knock: (t) => [0, 0.17].forEach((dt, i) => {   // 통, 통
      hiss(t + dt, 0.16, 'lowpass', 900, 1, 0.002, 0.11, i ? 0.55 : 0.7);
      tone(t + dt, 'sine', 170, 85, 0.002, 0.12, i ? 0.45 : 0.6);
    }),
    tap: (t) => hiss(t, 0.08, 'bandpass', 2400, 0.8, 0.003, 0.06, 0.22),
    rustle: (t) => { for (let i = 0; i < 8; i++) hiss(t + i * 0.055 + Math.random() * 0.03, 0.12, 'bandpass', 2600 + Math.random() * 1800, 0.7, 0.01, 0.08, 0.12 + Math.random() * 0.14); },
    creak: (t) => {   // 삐걱: 떨리는 톱니파를 좁은 대역으로
      const o = tone(t, 'sawtooth', 150, 92, 0.06, 0.5, 0.16, [720, 7]);
      const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 11; lg.gain.value = 7;
      l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + 0.65);
    },
    click: (t) => { tone(t, 'square', 1900, 1500, 0.001, 0.025, 0.12); hiss(t, 0.03, 'highpass', 4000, 0.7, 0.001, 0.02, 0.2); },
    scrape: (t) => { hiss(t, 0.4, 'lowpass', 280, 2, 0.05, 0.32, 0.4, 900); tone(t + 0.32, 'sine', 90, 55, 0.004, 0.12, 0.35); },
    flip: (t) => hiss(t, 0.1, 'highpass', 1600, 0.6, 0.004, 0.07, 0.2),
    surprise: (t) => { tone(t, 'triangle', 320, 980, 0.01, 0.16, 0.22); tone(t + 0.17, 'triangle', 1250, 620, 0.005, 0.18, 0.18); },
    squeak: (t) => [0, 0.11, 0.2].forEach((dt) => tone(t + dt, 'sine', 2600, 3300, 0.004, 0.05, 0.08)),
    flap: (t) => { for (let i = 0; i < 6; i++) hiss(t + i * 0.09, 0.07, 'bandpass', 900, 1.2, 0.005, 0.05, 0.25); },
    // ---- 처음 화면(G.Intro3D) ----
    step: (t) => {   // 구두 또각: 녹음(step.mp3)에서 발자국 하나를 골라 튼다. 없으면 합성(뒤꿈치 딱 + 앞창 각)
      if (playSample('step', STEP_AT[(Math.random() * STEP_AT.length) | 0] - 0.015, 0.34, 0.55)) return;
      const r = 0.9 + Math.random() * 0.2;
      hiss(t, 0.04, 'bandpass', 3100 * r, 2.4, 0.0008, 0.03, 0.5);
      tone(t, 'sine', 230 * r, 120, 0.001, 0.05, 0.3);
      hiss(t + 0.07, 0.03, 'bandpass', 2300 * r, 2.2, 0.001, 0.022, 0.2);
    },
    land: t=>introSound('land',t),
    coat: t=>introSound('coat',t),
    brassDust: t=>introSound('brassDust',t),
    grip: t=>introSound('grip',t),
    pass: t=>introSound('pass',t),
    page: (t) => {   // 그림책 한 장 넘기기: 녹음(page.mp3)의 세 번 중 하나. 없으면 합성(종이가 휙 + 끝에 살짝 탁)
      // Cards.reveal requests a page 380 ms after a correct answer.
      // A stamp already carries its own paper. For other mechanisms let
      // only the corner of the page lift under the existing movement.
      const under=t<answerUntil;
      if(under&&answerPaper)return;
      const n=PAGE_AT.length;
      lastPage=lastPage<0?Math.floor(Math.random()*n):(lastPage+1+Math.floor(Math.random()*(n-1)))%n;
      if(playSample('page',PAGE_AT[lastPage],under?.345:turn?.68:1.25,under?.118:turn?.264:.323,.034,under?.153:turn?.23:.34))return;
      if(under){hiss(t,.14,'bandpass',1100,.74,.025,.09,.076);return}
      const voice=G.Foley?.inDialogue?.();
      hiss(t, 0.28, 'bandpass', 2400, 0.7, 0.03, 0.22, voice?.14:.22, voice?3280:5200); hiss(t + 0.2, 0.06, 'lowpass', 900, 1, 0.002, 0.05, voice?.12:.18);
    },
    keyturn: (t) => {   // 꽂은 열쇠가 저절로 돈다: 녹음(key_turn.wav, 0.11초에 찰칵 → 0.58초에 철컥). 없으면 합성 딸깍딸깍 철컥
      if (playSample('key_turn', 0, 0.85, 0.7, 0.002, 0.08)) return;
      SOUNDS.unlock(t);
    },
    keyin: (t) => { hiss(t, 0.22, 'bandpass', 3400, 3, 0.02, 0.17, 0.22, 1600); tone(t + 0.2, 'square', 1300, 1000, 0.001, 0.02, 0.07); },   // 열쇠가 구멍에 스르륵
    door: (t) => {   // 옛날 나무 문이 길게 끼이이익: 녹음(door_open.mp3)의 가장 센 2.4초. 없으면 합성
      if (playSample('door_open', 2.6, 2.4, 0.6, 0.12, 0.5)) return;
      const dur = 1.9, o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(310, t); o.frequency.linearRampToValueAtTime(520, t + 0.55); o.frequency.linearRampToValueAtTime(430, t + 1.2); o.frequency.linearRampToValueAtTime(600, t + dur);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 3.5;
      const am = ctx.createGain(); am.gain.value = 0;   // 끊김(스틱-슬립): 30~45Hz로 떨리는 크기
      const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.setValueAtTime(32, t); lfo.frequency.linearRampToValueAtTime(44, t + dur);
      const lg = ctx.createGain(); lg.gain.value = 0.5; lfo.connect(lg); lg.connect(am.gain);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.12); g.gain.setValueAtTime(0.16, t + dur - 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(bp); bp.connect(am); am.connect(g); g.connect(direct());
      const dc = ctx.createConstantSource ? ctx.createConstantSource() : null; if (dc) { dc.offset.value = 0.5; dc.connect(am.gain); dc.start(t); dc.stop(t + dur + 0.05); }
      o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
      hiss(t + 0.3, 1.5, 'lowpass', 380, 0.8, 0.6, 0.9, 0.2, 700);
    },
    doorclose: (t) => {   // 무거운 나무 문이 닫힌다: 녹음(door_close.mp3) 1.4초부터(짧게 삐걱 → 0.8초 뒤 쿵). 없으면 합성
      if (playSample('door_close', 1.4, 2.2, 0.75, 0.08, 0.4)) return;
      tone(t, 'sine', 78, 42, 0.004, 0.5, 0.9); hiss(t, 0.35, 'lowpass', 320, 1, 0.002, 0.3, 0.7);
      hiss(t + 0.005, 0.06, 'bandpass', 1400, 1.2, 0.001, 0.05, 0.25);
      tone(t + 0.13, 'square', 1500, 1100, 0.001, 0.03, 0.08); hiss(t + 0.13, 0.05, 'bandpass', 3200, 2, 0.001, 0.035, 0.3);
    },
    // ---- 손맛(G.FX) ----
    signalBell: (t) => {
      tone(t, "sine", 904, 898, .002, .68, .22);
      tone(t, "sine", 2122, 2116, .001, .38, .105);
      tone(t, "sine", 3370, 3360, .001, .13, .05);
    },
    tick: (t) => { hiss(t, 0.03, 'bandpass', 3400, 2, 0.001, 0.016, 0.28); tone(t, 'square', 2300, 1900, 0.001, 0.008, 0.04); },   // 다이얼 한 칸
    thud: (t) => {   // 쿵: 낮게 떨어지는 울림 + 먼지 소리, 뒤에 서늘한 두 음
      tone(t, 'sine', 96, 40, 0.004, 0.6, 0.95);
      hiss(t, 0.3, 'lowpass', 240, 1, 0.002, 0.24, 0.6);
      tone(t + 0.07, 'triangle', 196, 0, 0.02, 1.2, 0.09); tone(t + 0.07, 'triangle', 277, 0, 0.02, 1.2, 0.06);
    },
    pop: (t) => { tone(t, 'sine', 520, 1150, 0.004, 0.09, 0.22); hiss(t + 0.02, 0.08, 'bandpass', 2200, 0.9, 0.004, 0.06, 0.12); },
    // 처음 화면: 바가 흩어진 금가루가 모여 열쇠가 된다(12-10 사용자: '뽁' 대신 별가루·쇳가루가 하나로 붙는 소리).
    keyform: t=>introSound('keyform',t),
    unlock: (t) => {   // 딸깍, 딸깍, 철컥
      [0, 0.08].forEach((dt) => { hiss(t + dt, 0.03, 'bandpass', 3000, 1.5, 0.001, 0.02, 0.3); tone(t + dt, 'square', 1700, 1400, 0.001, 0.015, 0.06); });
      tone(t + 0.2, 'triangle', 1900, 1150, 0.001, 0.09, 0.2); hiss(t + 0.2, 0.08, 'highpass', 2800, 0.8, 0.001, 0.06, 0.4); tone(t + 0.2, 'sine', 170, 90, 0.002, 0.14, 0.45);
    },
    wrong: (t) => { hiss(t, 0.12, 'lowpass', 650, 1, 0.002, 0.09, 0.55); tone(t, 'sine', 125, 78, 0.003, 0.14, 0.5); tone(t + 0.12, 'square', 150, 120, 0.004, 0.12, 0.06, [420, 3]); },   // 덜컥
    stamp: (t) => { hiss(t, 0.1, 'lowpass', 520, 1, 0.001, 0.08, 0.7); tone(t, 'sine', 140, 70, 0.002, 0.1, 0.5); },
    resolve: (t) => {
      [392,587.33,783.99].forEach((f,i)=>tone(t+i*.073,'sine',f,f,.006,.22+i*.06,.068));
    },
    evidence: (t) => {
      hiss(t, .09, 'bandpass', 1250, .9, .003, .08, .16);
      [294,440,587].forEach((f,i)=>tone(t+i*.095,'sine',f,0,.008,.35,.105));
    },
    // 조사 소품 뒤적이는 소리. 이름이 rustle 이면 위의 기존 '바스락'(찾기·흔들기·잎·벌레)을 덮어써서 sift 로 따로 둔다
    sift: (t) => {
      hiss(t,.18,'bandpass',950,.65,.008,.17,.18);
      hiss(t+.13,.13,'highpass',1800,.9,.005,.12,.095);
    },
    solve: (t) => {
      tone(t, 'sine', 96, 40, 0.004, 0.6, 0.85); hiss(t, 0.3, 'lowpass', 240, 1, 0.002, 0.24, 0.5);
      [262, 330, 392, 523].forEach((f, i) => tone(t + 0.12 + i * 0.11, 'triangle', f, 0, 0.01, 0.9 - i * 0.1, 0.12));
    },
  };

  function play(name) {
    if (document.hidden || !unlocked || !ctx || muted() || !SOUNDS[name]) return;
    try {
      if(yellowVoice?.replace===name&&yellowVoice.owner===G.Play?.cur){yellowVoice.replace=null;return}
      resume();
      // Let the visible prop supply the contact. Do not double it with a UI click.
      if(G.Inspect?.open&&G.Foley?.gesture?.(name))return;
      const t=ctx.currentTime;
      // UI repeats alone, keeping every input and deliberate pair of knocks.
      const gap=({page:.334,click:.087,tap:.095,flip:.14,rustle:.23,creak:.31})[name];
      if(gap&&name===lastName&&t-lastAt<gap)return;
      lastName=name;lastAt=t;
      // The template rotates on dirt, not a toothed metal dial.
      if(name==='tick'&&garden(G.Play?.cur)&&G.Play.cur.st?.held==='tpl_boot'&&document.querySelector?.('.fw-print .fw-sole')){
        hiss(t+.003,.092,'bandpass',1320,.91,.009,.073,.154,516);return;
      }
      if((name==='wrong'||name==='tick'||name==='page'||name==='thud'||name==='pop')&&G.Foley?.panelSound?.(name))return;
      SOUNDS[name](t + 0.01);
    } catch (e) { /* 소리 장치 없음 */ }
  }
  function setMute(m) {
    if (G.Save && G.Save.data) { G.Save.data.mute = !!m; if (!m && vol() === 0) G.Save.data.sfxVol = DEF_VOL; G.Save.persist(); }
    levels(); applyAmb();
  }
  // 줄을 끄는 동안에는 save=false 로 소리만 바꾸고, 손을 떼면 save=true 로 저장한다. 0 보다 크게 올리면 음소거가 풀린다.
  function setVolume(v, save = true) {
    if (!G.Save || !G.Save.data) return;
    const d = G.Save.data; d.sfxVol = Math.max(0, Math.min(100, Math.round(+v || 0))); if (d.sfxVol > 0) d.mute = false;
    if (save) G.Save.persist();
    levels(); applyAmb();
  }
  function levels() {
    if (!ctx || !out || !ambOut) return;
    const now=ctx.currentTime, quiet=muted()||document.hidden;
    if(quiet){stopIntro();G.Foley?.stop?.();retire()}
    // 이미 재생 중인 소리와 페이드 중인 환경음도 함께 차단한다.
    for(const [node,gain,attack] of [[out,OUT_GAIN,.04],[ambOut,AMB_GAIN,.08]]){
      node.gain.cancelScheduledValues(now);
      if(quiet)node.gain.setValueAtTime(0,now);
      else node.gain.setTargetAtTime(gain*scale(),now,attack);
    }
  }

  // ---------- 환경음 ----------
  // 노이즈와 오실레이터로만 만든 루프. 효과음보다 훨씬 작게: 11-28 측정(measure)으로 두드림 봉우리 -10 dBFS, 환경음 봉우리 -24~-48 dBFS, RMS -39~-66 dBFS.
  // 계속 나는 소리(비·바람·쉿)는 고리 버퍼, 띄엄띄엄 나는 소리(째깍·탁탁·물방울·종)는 0.2초마다 0.6초 앞까지 예약한다.
  // 방 데이터 ambience 와 검사 도구(tools/verify_rooms.mjs)가 이 목록을 읽는다.
  const AMB_KINDS = ['rain', 'wind', 'sea', 'fire', 'gaslamp', 'clock', 'insects', 'crowd', 'train', 'drip', 'bell', 'hum', 'foghorn', 'tram', 'steam', 'shakuhachi'];
  const AMB_GAIN = 0.5, AMB_MAX = 3, FADE_IN = 2.1, FADE_OUT = 2.1, AHEAD = 0.6;
  let ambOut = null, wanted = [], loops = {}, ambTimer = null, bufs = {};
  // At most one live graph per material, including the fading interval.
  const fading=new Map();

  function longBuf(kind) {   // 4초짜리 흰·갈색 노이즈(1초짜리는 되풀이가 들린다). 갈색은 끝과 처음을 맞춰 이음매 딸깍을 없앤다.
    if (bufs[kind]) return bufs[kind];
    const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    if (kind === 'brown') { const k = (d[n - 1] - d[0]) / n; for (let i = 0; i < n; i++) d[i] -= k * i; }
    return (bufs[kind] = b);
  }
  // 루프 L 에 붙는 오래 사는 노드(끌 때 한꺼번에 멈추고 떼어 낸다)
  const keep = (L, n) => (L.nodes.push(n), n);
  const src = (L, kind) => { const s = keep(L, ctx.createBufferSource()); s.buffer = longBuf(kind); s.loop = true; s.start(ctx.currentTime, Math.random() * 3.5); return s; };
  const osc = (L, type, f) => { const o = keep(L, ctx.createOscillator()); o.type = type; o.frequency.value = f; o.start(ctx.currentTime); return o; };
  const filt = (L, type, f, q) => { const b = keep(L, ctx.createBiquadFilter()); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const gain = (L, v) => { const g = keep(L, ctx.createGain()); g.gain.value = v; return g; };
  const lfo = (L, hz, depth, param) => { const o = osc(L, 'sine', hz), g = gain(L, depth); o.connect(g); g.connect(param); };
  const chain = (...n) => { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); };
  const rnd = (a, b) => a + Math.random() * (b - a);
  // 띄엄띄엄 나는 소리: L[k] 시각이 예약 창(t1) 안이면 fn(시각)을 부르고 gap() 뒤로 민다(탭이 잠시 멈췄다 돌아오면 지금부터 다시)
  function every(L, k, t1, gap, fn) {
    const now = ctx.currentTime;
    if (!(L[k] > now - 0.05)) L[k] = now + gap();
    while (L[k] < t1) { fn(Math.max(L[k], now)); L[k] += gap(); }
  }

  // 긴 울림 하나(고동·기적): 살짝 낮은 데서 올라 붙어 한동안 버티다 서서히 사그라든다. 두 소리를 아주 조금 어긋나게 겹친다.
  function horn(t, f, dur, peak, type, dest) {
    [1, 1.012].forEach((d) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
      o.frequency.setValueAtTime(f * d * 0.96, t); o.frequency.linearRampToValueAtTime(f * d, t + 0.35);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.4); g.gain.setValueAtTime(peak, t + dur * 0.6); g.gain.linearRampToValueAtTime(0, t + dur + 0.9);
      o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 1);
    });
  }
  // 장작 잔소리 한 뭉치: 노이즈 하나를 아주 짧게 n번 딸깍(간격·세기 제각각). 노드 셋으로 뭉치 전체를 낸다.
  function crackle(t, n, peak, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf();
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = rnd(1200, 3000); f.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
    let k = t;
    for (let i = 0; i < n; i++) {
      const d = rnd(0.002, 0.009);
      g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(peak * rnd(0.3, 1), k + 0.0006); g.gain.linearRampToValueAtTime(0, k + d);
      k += d + rnd(0.004, 0.04);
    }
    s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random() * 0.5); s.stop(k + 0.05);
  }
  // 장작 '탁': 짧은 대역 노이즈 + 낮은 퉁(부드럽게, 크지 않게)
  function pop(t, dest) {
    const pk = rnd(0.025, 0.055);
    hiss(t, 0.06, 'bandpass', rnd(900, 2200), 0.9, 0.0008, rnd(0.02, 0.05), pk, 0, dest);
    tone(t, 'sine', rnd(130, 190), 60, 0.001, 0.05, pk * 0.5, null, dest);
  }
  // 척팔 한 음: 아래서 슬쩍 올라붙는 사인 + 옅은 2배음, 숨소리, 느린 떨림(비브라토)
  function shaku(t, f, dur, peak, dest) {
    const g = ctx.createGain(), v = ctx.createOscillator(), vg = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.2); g.gain.linearRampToValueAtTime(peak * 0.75, t + dur * 0.7); g.gain.linearRampToValueAtTime(0, t + dur);
    g.connect(dest); v.frequency.value = 5; vg.gain.value = f * 0.007; v.connect(vg); v.start(t); v.stop(t + dur + 0.1);
    [[1, 1], [2, 0.18]].forEach(([r, a]) => {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(f * r * 0.95, t); o.frequency.exponentialRampToValueAtTime(f * r, t + 0.14);
      og.gain.value = a; vg.connect(o.frequency); o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.1);
    });
    hiss(t, dur, 'bandpass', f * 2, 6, 0.12, dur * 0.8, peak * 0.3, 0, dest);
  }

  const AMB = {
    rain(L) {   // 비: 넓은 쉬 소리 + 지붕·땅의 낮은 울림 + 잔 빗방울
      const s = src(L, 'white'), hp = filt(L, 'highpass', 500, 0.5), lp = filt(L, 'lowpass', 5200, 0.4), g = gain(L, 0.022);
      chain(s, hp, lp, g, L.g); lfo(L, 0.07, 0.006, g.gain);
      const r = src(L, 'brown'), rl = filt(L, 'lowpass', 420, 0.7), rg = gain(L, 0.07); chain(r, rl, rg, L.g);
      L.tick = (t1) => every(L, 'd', t1, () => rnd(0.03, 0.14), (t) => hiss(t, 0.04, 'bandpass', rnd(2200, 6000), 2, 0.002, 0.025, rnd(0.006, 0.02), 0, L.g));
    },
    wind(L) {   // 바람: 갈색 노이즈를 대역 필터로, 중심음과 세기를 느리게 흔든다(+ 옅은 휘파람)
      const s = src(L, 'brown'), bp = filt(L, 'bandpass', 420, 0.9), g = gain(L, 0.12);
      chain(s, bp, g, L.g); lfo(L, 0.061, 170, bp.frequency); lfo(L, 0.113, 0.06, g.gain);
      const w = src(L, 'white'), wb = filt(L, 'bandpass', 1100, 6), wg = gain(L, 0.004);
      chain(w, wb, wg, L.g); lfo(L, 0.043, 380, wb.frequency); lfo(L, 0.089, 0.0035, wg.gain);
    },
    sea(L) {   // 파도: 낮은 너울이 6~11초마다 부풀고, 꼭대기에서 물보라(높은 쉬)가 부서진다
      const s = src(L, 'brown'), lp = filt(L, 'lowpass', 600, 0.5), g = gain(L, 0.035); chain(s, lp, g, L.g);
      const f = src(L, 'white'), fb = filt(L, 'bandpass', 1800, 0.6), fg = gain(L, 0.0001); chain(f, fb, fg, L.g);
      L.w = ctx.currentTime + 1;
      L.tick = (t1) => every(L, 'w', t1, () => rnd(6, 11), (t) => {
        const pk = rnd(0.085, 0.14);
        g.gain.setTargetAtTime(pk, t, 1.0); g.gain.setTargetAtTime(0.035, t + 2.6, 1.6);
        fg.gain.setTargetAtTime(pk * 0.06, t + 1.8, 0.35); fg.gain.setTargetAtTime(0.0001, t + 2.8, 1.1);
      });
    },
    fire(L) {   // 벽난로 장작불: 낮게 웅웅대는 불길 + 펄럭이는 옅은 쉬 소리 + 타닥타닥 잔소리 뭉치 + 가끔 '탁' 터짐 + 이따금 진이 끓는 가는 쉿
      const bus = filt(L, 'lowpass', 6000, 0.5); bus.connect(L.g);   // 귀에 거슬리는 높은 소리를 깎는다
      const s = src(L, 'brown'), lp = filt(L, 'lowpass', 300, 0.6), g = gain(L, 0.075); chain(s, lp, g, L.g); lfo(L, 0.23, 0.02, g.gain); lfo(L, 0.61, 0.012, g.gain);
      const h = src(L, 'white'), hb = filt(L, 'bandpass', 850, 0.5), hg = gain(L, 0.0035); chain(h, hb, hg, bus); lfo(L, 0.37, 0.0015, hg.gain); lfo(L, 1.3, 0.001, hg.gain);
      L.tick = (t1) => {
        every(L, 'c', t1, () => (Math.random() < 0.25 ? rnd(0.05, 0.14) : rnd(0.18, 0.8)), (t) => crackle(t, 2 + Math.floor(Math.random() * 6), rnd(0.012, 0.03), bus));
        every(L, 'p', t1, () => rnd(1.8, 6.5), (t) => { pop(t, bus); if (Math.random() < 0.5) crackle(t + rnd(0.03, 0.09), 3 + Math.floor(Math.random() * 5), 0.014, bus); });
        every(L, 's', t1, () => rnd(8, 18), (t) => hiss(t, 1.8, 'bandpass', rnd(2600, 3800), 4, rnd(0.3, 0.6), rnd(0.8, 1.2), 0.003, 0, bus));
      };
    },
    gaslamp(L) {   // 가스등: 높고 가는 쉿(작게 떨린다)
      const s = src(L, 'white'), bp = filt(L, 'bandpass', 4200, 0.7), hp = filt(L, 'highpass', 2000, 0.5), g = gain(L, 0.012);
      chain(s, bp, hp, g, L.g); lfo(L, 0.23, 0.003, g.gain); lfo(L, 7.3, 0.001, g.gain);
    },
    clock(L) {   // 괘종시계: 1초 진자의 째깍·똑(두 박을 조금 다르게)
      L.k = 0;
      L.tick = (t1) => every(L, 'b', t1, () => 1, (t) => {
        const tock = L.k++ % 2;
        hiss(t, 0.04, 'bandpass', tock ? 1700 : 2300, 3, 0.001, 0.03, 0.06, 0, L.g);
        tone(t, 'sine', tock ? 820 : 1050, 0, 0.001, 0.05, 0.02, null, L.g);
      });
    },
    insects(L) {   // 여름밤 벌레: 귀뚜라미 둘(박자·높이가 다르다) + 옅게 떠는 높은 울음
      const s = src(L, 'white'), bp = filt(L, 'bandpass', 6800, 9), g = gain(L, 0.004); chain(s, bp, g, L.g); lfo(L, 38, 0.004, g.gain);
      [[4600, 0.62, 3], [5300, 0.9, 4]].forEach(([f, per, n], i) => {
        L['v' + i] = ctx.currentTime + rnd(0.2, 1.5);
        const tk = (t1) => every(L, 'v' + i, t1, () => (Math.random() < 0.06 ? rnd(2, 4) : per * rnd(0.92, 1.08)), (t) => {
          const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = f * rnd(0.99, 1.01);
          og.gain.setValueAtTime(0, t);
          for (let p = 0; p < n; p++) { const tp = t + p * 0.045; og.gain.linearRampToValueAtTime(0.012, tp + 0.006); og.gain.linearRampToValueAtTime(0, tp + 0.03); }
          o.connect(og); og.connect(L.g); o.start(t); o.stop(t + n * 0.045 + 0.05);
        });
        const prev = L.tick; L.tick = prev ? (t1) => { prev(t1); tk(t1); } : tk;
      });
    },
    crowd(L) {   // 먼 거리의 웅성임: 낮은 사람 소리 덩어리 + 띄엄띄엄 말소리(목소리 높이·모음 대역을 흔든다), 멀어서 높은 소리는 깎는다
      const bus = filt(L, 'lowpass', 1100, 0.5); bus.connect(L.g);
      const s = src(L, 'brown'), bp = filt(L, 'bandpass', 450, 0.8), g = gain(L, 0.1); chain(s, bp, g, bus); lfo(L, 0.17, 0.03, g.gain);
      // On a musical downbeat, sparsely catch the sound of two shoes
      // brushing the dance floor. No second score or independent metronome.
      let lastBar=-1;
      L.tick = (t1) => {
        // 14-nocturne is in 3/4. Use the same playhead as the musicians.
        const beat=bandBeat(),bar=beat==null?-1:Math.floor(beat/3);
        if(bar>=0&&bar!==lastBar&&bar%2===0&&beat-3*bar<.4&&!G.UI?.isOpen?.()){
          const t=ctx.currentTime+.017;
          hiss(t,.233,'bandpass',964,.8,.046,.171,.037,421,bus);
          tone(t+.061,'sine',213,135,.006,.121,.016,null,bus);
          hiss(t+.246,.216,'bandpass',756,.68,.023,.182,.024,394,bus);
        }
        lastBar=bar;
        every(L, 'v', t1, () => rnd(0.12, 0.4), (t) => {
          if(G.Play?.cur?.themeId==='14-main'&&G.Play.cur.n===1){
            // Broad vowel bands under music, no isolated pitched calls.
            const f=rnd(327,723);
            hiss(t,.66,'bandpass',f,2.2,.14,.48,.029,f*rnd(.77,1.23),bus);
            return;
          }
          if (Math.random() < 0.5) { const f = rnd(300, 900); hiss(t, 0.7, 'bandpass', f, rnd(4, 8), rnd(0.12, 0.27), rnd(0.3, 0.6), rnd(0.015, 0.03), f * rnd(0.8, 1.2), bus); } else {
            const p = rnd(110, 230); tone(t, 'sawtooth', p, p * rnd(0.85, 1.15), rnd(0.05, 0.1), rnd(0.15, 0.35), rnd(0.008, 0.016), [rnd(500, 900), 4], bus);
          }
        });
      };
    },
    train(L) {   // 먼 기차: 40~100초마다 한 번 지나간다. 낮은 굉음이 부풀었다 잦아들고, 이음매 덜컹·덜컹, 가끔 기적
      // One train bed survives a trip through adjacent rooms. A carriage
      // hears its own axle joints, never the scheduled wayside whistle.
      const wayside=gain(L,1),bus=filt(L,'lowpass',900,.5);chain(bus,wayside,L.g);
      const s = src(L, 'brown'), lp = filt(L, 'lowpass', 160, 0.7), g = gain(L, 0.0001); chain(s, lp, g, L.g);
      L.p = ctx.currentTime + rnd(10, 25); L.end = 0;
      let inside=false;
      L.tick = (t1) => {
        const room=G.Play?.cur,now=ctx.currentTime;
        const express=room?.themeId==='14-main'&&room.n===17;
        const coach=express||room?.themeId==='15-tomurai'&&room.n===0;
        if(coach!==inside){
          inside=coach;
          wayside.gain.setTargetAtTime(coach?0:1,now,.09);
          g.gain.cancelScheduledValues(now);
          g.gain.setTargetAtTime(coach?.144:.0001,now,.38);
          lp.frequency.setTargetAtTime(coach?343:160,now,.22);
          L.axle=now+rnd(.76,1.22);L.p=now+rnd(10,25);L.end=0;L.cl=Infinity;
        }
        if(coach){
          every(L,'axle',t1,()=>express?rnd(.92,1.153):rnd(1.21,1.47),t=>{
            // The second bogie transfers less energy to the seat frame.
            const force=rnd(.56,1.12);
            for(const dt of [0,rnd(.129,.177)]){
              const k=(dt?.65:1)*force*(express?.72:1);
              tone(t+dt,'sine',118,74,.006,.144,.052*k,null,L.g);
              // The wooden seat transfers a short, higher knock even if
              // the low end of the wheel is lost on a small speaker.
              tone(t+dt+.002,'sine',337,276,.005,.087,.043*k,null,L.g);
              hiss(t+dt,.135,'lowpass',rnd(1020,1610),.73,.006,.11,.087*k,420,L.g);
            }
          });
          return;
        }
        if (L.p < t1 && L.p > L.end) {
          const t = Math.max(L.p, ctx.currentTime + 0.05), dur = rnd(14, 20);
          L.st = t; L.dur = dur; L.end = t + dur; L.cl = t + 1.5;
          g.gain.setTargetAtTime(0.16, t, dur * 0.25); g.gain.setTargetAtTime(0.0001, t + dur * 0.6, dur * 0.12);
          if (Math.random() < 0.6) {   // 기적: 두 음을 겹쳐 1초 남짓 불고, 끝에서 살짝 처진다
            [560, 700].forEach((f) => {
              const o = ctx.createOscillator(), og = ctx.createGain(), w = t + dur * 0.3;
              o.type = 'triangle'; o.frequency.setValueAtTime(f, w); o.frequency.linearRampToValueAtTime(f * 0.97, w + 1.5);
              og.gain.setValueAtTime(0, w); og.gain.linearRampToValueAtTime(0.008, w + 0.15); og.gain.setValueAtTime(0.008, w + 1.1); og.gain.linearRampToValueAtTime(0, w + 1.6);
              o.connect(og); og.connect(bus); o.start(w); o.stop(w + 1.7);
            });
          }
          L.p = L.end + rnd(40, 80);
        }
        if(L.cl<now-.05)L.cl=now+.08;
        while (L.cl < t1 && L.cl < L.end - 1) {   // 대차 하나가 이음매를 지날 때 덜컹·덜컹(두 번)
          const k = Math.sin(Math.PI * (L.cl - L.st) / L.dur), pk = 0.045 * Math.max(0.05, k);
          [0, 0.16].forEach((dt) => { tone(L.cl + dt, 'sine', 95, 60, 0.003, 0.09, pk, null, bus); hiss(L.cl + dt, 0.06, 'lowpass', 700, 0.7, 0.002, 0.04, pk * 0.5, 0, bus); });
          L.cl += rnd(1.0, 1.3);
        }
      };
    },
    drip(L) {   // 갱도 물방울: 0.9~4.4초마다 똑(음이 살짝 올라간다), 짧은 메아리 + 아주 낮은 갱 안 공기
      // The return used to tap the line before its feedback gain, making
      // the first reflection nearly as sharp and loud as the original.
      const bus = gain(L, 1), dl = keep(L, ctx.createDelay(1)), dlp = filt(L, 'lowpass', 1550, 0.5), fb = gain(L, 0.31);
      dl.delayTime.value = 0.174; bus.connect(L.g); bus.connect(dl); chain(dl, dlp, fb, dl); fb.connect(L.g);
      const s = src(L, 'brown'), lp = filt(L, 'lowpass', 110, 0.6), g = gain(L, 0.06); chain(s, lp, g, L.g);
      L.tick = (t1) => every(L, 'd', t1, () => rnd(0.9, 4.4), (t) => {
        const c=G.Play?.cur,mine=c?.themeId==='03-koki';
        const cave=c?.themeId==='07-kotou-no-oni'&&c.n===12;
        const bath=c?.themeId==='19-dogura-magura'&&c.n===3||c?.themeId==='18-furenzoku'&&c.n===11;
        // A drop on rock is dry at the front. The low second pulse is
        // reserved for a pocket of standing water or a filled bath.
        if(mine){
          const f=rnd(416,833),p=rnd(.017,.033);
          hiss(t,.076,'bandpass',f*1.68,1.1,.002,.061,p*2.3,601,bus);
          tone(t+.004,'sine',f,f*.78,.002,.051,p*.71,null,bus);
          if(c.n===9||c.n===1||c.n===8){
            hiss(t+.025,.103,'bandpass',1306,.94,.009,.085,p,0,bus);
            tone(t+.013,'sine',347,268,.003,.095,p*.45,null,bus);
          }
          return;
        }
        if(cave||bath){
          const f=rnd(495,757),p=rnd(.017,.026);
          hiss(t,.091,'bandpass',1094,.72,.004,.081,p*2,490,bus);
          tone(t+.004,'sine',f,f*1.41,.003,.073,p,null,bus);
          tone(t+.052,'sine',f*.64,f*.93,.004,.059,p*.56,null,bus);
          hiss(t+.065,cave?.281:.134,'bandpass',723,.71,.016,cave?.225:.102,p*1.4,382,bus);
          return;
        }
        const f=rnd(740,1480),p=rnd(.015,.028);
        hiss(t,.041,'bandpass',f*1.36,1.1,.002,.027,p*2.15,0,bus);
        tone(t+.004,'sine',f,f*1.26,.0015,.041,p*.78,null,bus);
        hiss(t+.014,.08,'bandpass',f*.89,.65,.005,.051,p*1.21,0,bus);
        if(Math.random()<.38)tone(t+.046,'sine',f*1.31,f*1.55,.001,.022,p*.39,null,bus);
      });
    },
    bell(L) {   // 먼 종, 가끔: 30~70초마다 1~3번. 어긋난 배음(험·프라임·단3도·5도·옥타브…)을 길게 울리고 멀어서 높은 소리를 깎는다
      const bus = filt(L, 'lowpass', 1500, 0.5); bus.connect(L.g);
      const f0 = [196, 220, 247][Math.floor(Math.random() * 3)];
      L.b = ctx.currentTime + rnd(6, 18);
      L.tick = (t1) => every(L, 'b', t1, () => rnd(30, 70), (t) => {
        const n = 1 + Math.floor(Math.random() * 3);
        for (let k = 0; k < n; k++) [[0.5, 0.6, 6], [1, 1, 4.5], [1.19, 0.45, 3.2], [1.5, 0.3, 2.6], [2, 0.4, 2.2], [2.52, 0.15, 1.5], [3.01, 0.1, 1.1]]
          .forEach(([r, a, dec]) => tone(t + k * 2.6, 'sine', f0 * r, 0, 0.004, dec, a * 0.012, null, bus));
      });
    },
    hum(L) {   // 전등 웅웅: 전원 50 Hz 의 두 배(100 Hz)와 배음, 아주 작게 + 가는 지지직
      const g = gain(L, 1); g.connect(L.g);
      [[100, 0.006], [200, 0.003], [300, 0.0015]].forEach(([f, a]) => chain(osc(L, 'sine', f), gain(L, a), g));
      const b = osc(L, 'sawtooth', 100), bb = filt(L, 'bandpass', 1400, 5), bg = gain(L, 0.0012); chain(b, bb, bg, g); lfo(L, 0.13, 0.0008, bg.gain);
    },
    foghorn(L) {   // 霧笛·기선 고동: 25~55초마다 낮고 긴 울림 한 번(가끔 잠시 뒤 한 번 더), 멀어서 높은 소리를 깎는다
      const bus = filt(L, 'lowpass', 380, 0.5); bus.connect(L.g);
      const f0 = [82, 98, 110][Math.floor(Math.random() * 3)];
      L.h = ctx.currentTime + rnd(5, 14);
      L.tick = (t1) => every(L, 'h', t1, () => rnd(25, 55), (t) => {
        horn(t, f0, rnd(2.4, 3.4), 0.025, 'sawtooth', bus);
        if (Math.random() < 0.3) horn(t + rnd(6, 8), f0 * 1.12, rnd(1.8, 2.6), 0.02, 'sawtooth', bus);
      });
    },
    tram(L) {   // 노면 전차: 20~50초마다 한 대 지나간다. 멀리서 부푸는 바퀴 굴러가는 소리, 레일 이음매 덜컹, 땡땡(두세 번)
      const bus = filt(L, 'lowpass', 2600, 0.5); bus.connect(L.g);
      const s = src(L, 'brown'), lp = filt(L, 'lowpass', 260, 0.7), g = gain(L, 0.0001); chain(s, lp, g, L.g);
      L.q = ctx.currentTime + (G.Play?.cur?.themeId==='17-nisen-douka'?rnd(1.86,3.36):rnd(4,12));
      L.tick = (t1) => every(L, 'q', t1, () => rnd(20, 50), (t) => {
        if(G.Play?.cur?.themeId==='17-nisen-douka'){
          // A short streetcar coasts past. The bell belongs to the street,
          // never to a puzzle or a tap on the shop counter.
          const roll=rnd(3.5,4.8),wheel=rnd(330,383);
          g.gain.setTargetAtTime(.086,t,.54);
          g.gain.setTargetAtTime(.0001,t+roll*.58,.55);
          hiss(t,roll,'bandpass',wheel,.84,roll*.36,roll*.64,.065,211,bus);
          for(let k=.18;k<roll-.38;k+=rnd(.47,.65)){
            const weight=.027*Math.sin(Math.PI*k/roll);
            hiss(t+k,.118,'bandpass',931,1.09,.009,.083,weight,463,bus);
          }
          if(G.Play.cur.n!==8){
            const bell=rnd(913,977);
            for(const [ratio,d,v] of [[1,.63,.012],[2.37,.215,.0036]])
              tone(t+.69,'sine',bell*ratio,0,.005,d,v,null,bus);
          }
          return;
        }
        const dur = rnd(5, 8);
        g.gain.setTargetAtTime(0.06, t, dur * 0.2); g.gain.setTargetAtTime(0.0001, t + dur * 0.55, dur * 0.15);
        for (let k = 0.4; k < dur * 0.9; k += rnd(0.28, 0.4)) {   // 이음매
          const w = Math.max(0.1, Math.sin(Math.PI * k / dur));
          hiss(t + k, 0.05, 'bandpass', rnd(900, 1500), 1.5, 0.002, 0.03, 0.02 * w, 0, bus);
        }
        const n = 2 + Math.floor(Math.random() * 2), f = rnd(1250, 1450), t0 = t + dur * rnd(0.25, 0.4);
        for (let k = 0; k < n; k++) [[1, 1, 0.55], [2.76, 0.35, 0.25], [5.4, 0.12, 0.12]].forEach(([r, a, d]) => tone(t0 + k * 0.26, 'sine', f * r, 0, 0.002, d, a * 0.016, null, bus));
      });
    },
    steam(L) {   // 증기: 40~80초마다 한 번. 칙·칙 소리가 점점 빨라지다 잦아들고, 반쯤은 높은 기적 한 번
      const bus = filt(L, 'lowpass', 2400, 0.5); bus.connect(L.g);
      const depot=()=>G.Play?.cur?.themeId==='15-tomurai'&&[1,2].includes(G.Play.cur.n);
      L.s = ctx.currentTime + (depot()?rnd(1.36,2.48):rnd(6,16));
      L.tick = (t1) => every(L,'s',t1,()=>depot()?rnd(13,26):rnd(40,80),t=>{
        if(depot()){
          // Stationary pressure vent. No accelerating departure or whistle
          // while looking at a parked engine in the shed.
          const span=rnd(.68,1.27);
          hiss(t,span,'bandpass',1530,.8,.04,span-.04,.052,544,bus);
          hiss(t+.046,span,'lowpass',606,.64,.08,span-.08,.048,254,bus);
          return;
        }
        let k = 0, iv = rnd(0.65, 0.8);
        for (let i = 0; i < 14; i++) {
          const v = Math.sin(Math.PI * (i + 1) / 15) * 0.9 + 0.1;   // 가운데가 가장 센 소리
          hiss(t + k, 0.2, 'bandpass', rnd(1000, 1500), 0.8, 0.012, 0.1, 0.03 * v, 0, bus);
          tone(t + k, 'sine', 70, 45, 0.004, 0.09, 0.02 * v, null, bus);
          k += iv; iv = Math.max(0.28, iv * 0.9);
        }
        if (Math.random() < 0.5) {
          const w = t + k * 0.5, f = [330, 392, 440][Math.floor(Math.random() * 3)];
          horn(w, f, rnd(1.0, 1.6), 0.008, 'triangle', bus); horn(w, f * 1.5, rnd(1.0, 1.6), 0.005, 'triangle', bus);
        }
      });
    },
    shakuhachi(L) {   // 멀리서 들리는 척팔: 60~120초마다 짧은 한 소절(음 4~6개), 숨소리 섞인 부드러운 소리와 떨림
      const bus = filt(L, 'lowpass', 2200, 0.5); bus.connect(L.g);
      const sc = [293.7, 349.2, 392, 440, 523.3, 587.3];   // 레·파·솔·라·도·레
      L.k = ctx.currentTime + rnd(8, 20);
      L.tick = (t1) => every(L, 'k', t1, () => rnd(60, 120), (t) => {
        const n = 4 + Math.floor(Math.random() * 3); let idx = Math.floor(Math.random() * 4), at = t;
        for (let i = 0; i < n; i++) {
          const last = i === n - 1, dur = last ? rnd(2.2, 3.2) : rnd(0.9, 1.9);
          shaku(at, sc[idx], dur, 0.012, bus);
          at += dur * 0.8 + rnd(0.15, 0.4);
          idx = Math.max(0, Math.min(sc.length - 1, idx + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
        }
      });
    },
  };

  // Reuse one tiny routing graph per ambient layer. The level node is separate
  // from fade-in/out, so moving a meter never restarts a wave or a clock tick.
  // The band follows the already playing score, including a saved seek.
  // First downbeat and tempo come from nocturnes.cjs / nocturnes-score.cjs.
  // During a crossfade only the incoming player's clock owns the stage.
  function bandBeat(){
    const c=G.Play?.cur,m=G.Music;
    if(c?.themeId!=='14-main'||c.n!==1||document.hidden||!m?.original||m.muted)return null;
    const s=m.state;
    if(s?.ctx!=='running'||s.lead!=='14'||!s.source?.includes('14-nocturne.'))return null;
    const lead=s.voices.find(v=>v.busy&&v.key==='14'&&!v.handed&&!v.stopAt);
    return lead&&lead.gain>0&&Number.isFinite(lead.t)?(lead.t-.074)*78/60:null;
  }

  // Preserve each room's existing sound sources, direction and audibility.
  // Only attenuate: e.g. a stopped clock with level 0 must stay silent.
  function colourField(a,name){
    const c=G.Play?.cur;
    if(!c)return;
    const n=c.n,street=name==='crowd'||name==='wind'||name==='tram';
    let level=1,cut=Infinity;
    switch(c.themeId){
      case '03-koki':
        if(name==='drip'){level=n===4?.49:n===7?.96:.84;cut=n===4?910:n===7?3220:2380}
        else if(name==='hum'){level=n===9?.89:.72;cut=n===9?1410:970}
        else if(name==='crowd'){level=.61;cut=1060}
        else if(name==='wind'){level=n===2?.84:.68;cut=n===2?1950:1240}
        break;
      case '07-kotou-no-oni':
        if(name==='sea'){level=n===12?.62:n===4||n===8?.75:.94;cut=n===12?846:n===4||n===8?1330:5350}
        else if(name==='drip'){level=.91;cut=3360}
        else if(name==='clock'){level=.79;cut=2540}
        else if(name==='tram'||name==='crowd'){level=n===5?.86:.64;cut=n===5?3390:1300}
        else if(name==='foghorn'){level=.69;cut=1620}
        break;
      case '12-crystal-stopper':
        if(name==='bell'){level=n===7?.81:.58;cut=n===7?2130:1150}
        else if(name==='wind'){level=n===7||n===8?.94:.68;cut=n===7||n===8?4050:1280}
        else if(name==='drip'){level=n===8?.77:.89;cut=n===8?2350:3020}
        else if(name==='sea'||name==='crowd'){level=.72;cut=1430}
        else if(name==='clock'){level=.84;cut=2960}
        break;
      case '13-kokushikan':
        // Never pass off the distant ambient bell for a key the user played.
        if(name==='bell'){level=n===6?.16:.74;cut=n===6?741:1920}
        else if(name==='wind'){level=n===1?.93:n===11?.6:.72;cut=n===1?4290:n===11?920:1760}
        else if(name==='clock'){level=n===7?.68:.85;cut=n===7?1760:2680}
        else if(name==='drip'){level=.73;cut=2040}
        break;
      case '14-main':
        if(name==='crowd'){level=n===1?.89:n===2?.51:n===17?.63:.78;cut=n===1?2450:n===2?773:n===17?1110:1980}
        else if(name==='hum'){level=n===1?.52:.73;cut=983}
        else if(name==='wind'){level=n===14||n===18?.88:.67;cut=n===14||n===18?4250:1540}
        else if(name==='clock'){level=n===6?.6:.76;cut=n===6?1610:2550}
        else if(name==='train'){if(n===17)a.pan=0;else{level=.62;cut=970}}
        else if(name==='tram'){level=n===18?.58:.83;cut=n===18?1070:2120}
        break;
      case '18-furenzoku':
        if(name==='insects'){level=n===7||n===9?.91:.62;cut=n===7||n===9?6700:2780}
        else if(name==='clock'){level=n===10?.63:.8;cut=n===10?1710:2820}
        else if(name==='crowd'||name==='wind'){level=n===7||n===9?.92:.7;cut=n===7||n===9?3950:1580}
        else if(name==='drip'){level=n===4?.7:.93;cut=n===4?1740:2770}
        break;
      case '19-dogura-magura':
        if(name==='clock'){level=n===1||n===10?.56:.75;cut=n===1||n===10?1450:2460}
        else if(name==='hum'){level=n===2?.89:.68;cut=1340}
        else if(name==='drip'){level=n===8?.63:.88;cut=n===8?1690:3320}
        else if(name==='wind'&&n!==6){level=.66;cut=1280}
        else if(name==='bell'){level=.66;cut=1610}
        break;
      case '02-leavenworth':
        if(n===5&&name==='rain'){level=.91;cut=3270}
        else if(name==='clock'){level=.86;cut=3720}
        else if(name==='crowd'){level=.75;cut=1220}
        break;
      case '04-injuu':
        if(n===5||n===8){level=.74;cut=1130}
        else if(n===10&&name==='steam'){level=.72;cut=1540}
        else if(name==='clock'){level=.9;cut=3640}
        break;
      case '08-yaneura':
        if(n===2||n===3||n===6){level=name==='clock'?.68:.88;cut=name==='clock'?1160:1860}
        else if(n!==0&&street){level=.81;cut=1680}
        break;
      case '05-trent':
        if(name==='sea'&&n!==1&&n!==3&&n!==14){level=n===8?.85:.7;cut=n===8?2380:1280}
        else if(name==='crowd'){level=n===16?.88:.71;cut=n===16?2150:1420}
        else if(name==='clock'){level=n===0?.84:.76;cut=n===0?3410:2900}
        else if(name==='wind'){level=n===7?.73:.91;cut=n===7?1700:4930}
        break;
      case '06-big-bow':
        if(name==='wind'&&n===2){level=.68;cut=1110}
        else if(name==='clock'){level=n===2||n===3?.65:.84;cut=n===2||n===3?1880:3140}
        else if(name==='crowd'){level=n===4?.91:n===5?.62:.8;cut=n===4?3840:n===5?1260:2130}
        else if(name==='gaslamp'){level=.86;cut=3450}
        else if(name==='bell'){level=.73;cut=n===4?2260:1170}
        break;
      case '09-greene':
        if(n===3){level=name==='wind'?.89:.63;cut=name==='wind'?3640:1200}
        else if(name==='clock'){level=n===5?.55:.74;cut=n===5?1320:2360}
        else if(name==='wind'){level=n===7?.64:.76;cut=n===7?980:1740}
        else if(name==='crowd'||name==='hum'){level=.79;cut=1900}
        break;
      case '10-toudaiki':
        if(name==='sea'){level=n===4?1:n===1||n===7?.91:.73;cut=n===4?8290:n===1||n===7?5320:n===3?2180:1310}
        else if(name==='foghorn'){level=.7;cut=1770}
        else if(name==='wind'&&n===3){level=.7;cut=1720}
        else if(name==='gaslamp'||name==='hum'){level=.83;cut=2450}
        break;
      case '15-tomurai':
        if(n===0&&name==='train'){
          // Contact through the coach floor, not a window in the carriage.
          a.pan=0;
        }else if(name==='train'){level=n===6||n===7?.55:.86;cut=n===6||n===7?690:1690}
        else if(name==='steam'){level=n===7?.62:.88;cut=n===7?1280:2390}
        else if(name==='crowd'){level=n===0?.68:.82;cut=n===0?1170:2310}
        else if(name==='clock'){level=.79;cut=2840}
        else if(name==='wind'&&n===2){level=.76;cut=1540}
        break;
      case '17-nisen-douka':
        if(name==='tram'){level=n===8?.68:.9;cut=n===8?1210:2340}
        else if(name==='crowd'){level=n===7?.97:n===2?.87:.69;cut=n===7?3390:n===2?2950:1380}
        else if(name==='clock'){level=.78;cut=2870}
        else if(name==='hum'&&n===6){level=.64;cut=1390}
        break;
      case '11-shinri-shiken':
        if(name==='clock'){level=n===8?.57:.87;cut=n===8?1770:3960}
        else if(n===6&&street){level=.84;cut=2170}
        break;
      case '16-d-zaka':
        if(name==='insects'){level=c.stage?.outdoor?.9:.73;cut=c.stage?.outdoor?6700:3690}
        else if(name==='shakuhachi'){level=.68;cut=2550}
        else if(n===1&&street){level=.83;cut=2090}
        break;
      default:return;
    }
    if(G.Foley?.inDialogue?.()){
      level*=name==='crowd'||name==='shakuhachi'?.51:.74;
      cut=Math.min(cut,street?1210:2490);
    }
    a.level*=level;a.cut=Math.min(a.cut,cut);
  }
  function place(L,first=false){
    if(!L.level)return;
    const a=G.RoomTone?.field?.(L.name)||{pan:0,level:1,cut:16000};
    colourField(a,L.name);
    const t=ctx.currentTime;
    const smooth=(param,value,eps)=>{
      if(!param||!Number.isFinite(value))return;
      if(first)param.setValueAtTime(value,t);
      else if(Math.abs(param.value-value)>eps)param.setTargetAtTime(value,t,.21);
    };
    // Leave space for a close action under several simultaneous ambience beds.
    const count=first?wanted.length:Object.keys(loops).length;
    const reveal=t<answerUntil;
    smooth(L.level.gain,a.level*(reveal?.76:1)/Math.sqrt(1+Math.max(0,count-1)*.34),.007);
    smooth(L.pan?.pan,a.pan,.012);
    smooth(L.air?.frequency,Math.min(a.cut,reveal?2200:ctx.sampleRate*.44),45);
  }
  function swell(param,at,seconds,up){
    const from=up?0:Math.max(.0001,param.value);
    param.cancelScheduledValues(at);
    param.setValueAtTime(from,at);
    for(let i=1;i<=12;i++){
      const x=i*Math.PI/24;
      param.linearRampToValueAtTime(up?Math.sin(x):from*Math.cos(x),at+seconds*i/12);
    }
  }
  function startLoop(name) {
    const L = { name, nodes: [], g: ctx.createGain() }, t = ctx.currentTime;
    swell(L.g.gain,t,FADE_IN,true);
    L.level=gain(L,1);
    L.air=filt(L,'lowpass',10000,-3);
    L.pan=ctx.createStereoPanner?keep(L,ctx.createStereoPanner()):null;
    chain(L.g,L.air,L.level,...(L.pan?[L.pan]:[]),ambOut);
    place(L,true);
    AMB[name](L);
    return L;
  }
  function dispose(L){
    if(L.disposed)return;
    L.disposed=true;
    if(fading.get(L.name)===L)fading.delete(L.name);
    if(L.clean!=null&&typeof clearTimeout==='function')clearTimeout(L.clean);
    L.tick=null;
    L.g.disconnect();
    for(const n of L.nodes){
      try { n.stop?.() } catch {}
      n.disconnect();
    }
    L.nodes.length=0;
  }
  function endLoop(L) {
    swell(L.g.gain,ctx.currentTime,FADE_OUT,false);
    fading.set(L.name,L);
    const token=L.token={};
    L.clean=setTimeout(()=>{
      if(fading.get(L.name)===L&&L.token===token)dispose(L);
    }, FADE_OUT * 1000 + 150);
  }
  function restoreLoop(name){
    const L=fading.get(name);
    if(!L)return startLoop(name);
    fading.delete(name);L.token=null;
    if(L.clean!=null&&typeof clearTimeout==='function')clearTimeout(L.clean);
    const t=ctx.currentTime,p=L.g.gain,from=Math.max(0,Math.min(1,p.value));
    p.cancelScheduledValues(t);p.setValueAtTime(from,t);
    // Match the remaining power of the outgoing scene. Do not retrigger
    // the current wave, clock or crackle on a quick out-and-back.
    for(let i=1;i<=12;i++){
      const rise=Math.sin(i*Math.PI/24);
      p.linearRampToValueAtTime(Math.sqrt(from*from+(1-from*from)*rise*rise),t+FADE_IN*i/12);
    }
    place(L);
    return L;
  }
  function ambTick() {
    if (!ctx) return;
    const t1 = ctx.currentTime + AHEAD;
    Object.values(loops).forEach((L) => {
      place(L);
      if (L.tick) try { L.tick(t1); } catch (e) { L.tick = null; }
    });
  }
  // 바라는 목록(wanted)과 지금 도는 루프를 맞춘다: 음소거·입력 전·탭 숨김이면 모두 끈다
  function applyAmb() {
    if (!ctx || !unlocked || !ambOut) return;
    const silent=muted()||document.hidden;
    const want=silent?[]:wanted;
    if(silent)for(const L of fading.values())dispose(L);
    Object.keys(loops).forEach((k) => { if (!want.includes(k)) { if(silent)dispose(loops[k]);else endLoop(loops[k]); delete loops[k]; } });
    want.forEach((k) => { if (!loops[k]) try { loops[k] = restoreLoop(k); } catch (e) { /* 소리 장치 없음 */ } });
    // Rapid room changes must not leave a tower of fading weather beds.
    while(fading.size>AMB_MAX)dispose(fading.values().next().value);
    const any = Object.keys(loops).length;
    if (any && !ambTimer) { ambTimer = setInterval(ambTick, 200); ambTick(); }
    if (!any && ambTimer) { clearInterval(ambTimer); ambTimer = null; }
  }
  function ambience(list) {
    wanted = [...new Set((Array.isArray(list) ? list : []).filter((k) => AMB[k]))].slice(0, AMB_MAX);
    applyAmb();
  }
  document.addEventListener('visibilitychange', ()=>{levels();applyAmb();if(unlocked)resume()});   // 다른 앱·탭으로 가면 끄고, 돌아오면 서서히 켠다(휴대폰 전지)

  // 점검용: 소리 하나를 소리 없이 그려(OfflineAudioContext) 크기를 잰다. G.Sound.measure('rain', 20) → { rms, peak } (dBFS)
  async function measure(name, secs = 12) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const off = new OAC(1, 44100 * secs, 44100), saved = [ctx, out, noise, bufs, ambOut,pending,turn,lastPage,answerUntil,answerPaper];
    try {
      ctx = off; noise = null; bufs = {};turn=null;lastPage=-1;answerUntil=-1;answerPaper=false;
      out = off.createGain(); out.gain.value = 0.55; out.connect(off.destination);
      ambOut = off.createGain(); ambOut.gain.value = AMB_GAIN; ambOut.connect(off.destination);
      if (AMB[name]) { const L = startLoop(name); L.g.gain.cancelScheduledValues(0); L.g.gain.value = 1; if (L.tick) L.tick(secs); } else SOUNDS[name](0.01);
    } finally { [ctx, out, noise, bufs, ambOut,pending,turn,lastPage,answerUntil,answerPaper] = saved; }
    const d = (await off.startRendering()).getChannelData(0);
    let s = 0, p = 0;
    for (let i = 0; i < d.length; i++) { s += d[i] * d[i]; p = Math.max(p, Math.abs(d[i])); }
    const db = (v) => Math.round(20 * Math.log10(Math.max(v, 1e-9)) * 10) / 10;
    return { rms: db(Math.sqrt(s / d.length)), peak: db(p) };
  }

  return {
    play, yellowCue, bandBeat, bookSound, stopBooks, setMute, stopIntro, setVolume, ambience, measure, spaceForAnswer, yieldPage, KINDS: AMB_KINDS.slice(),
    foleyBus:()=>unlocked&&ctx?.state==='running'&&!muted()&&!document.hidden?{ctx,out,buffers}:null,
    get volume() { return vol(); },
    context: () => (unlocked ? ctx : null), tryStart,   // 배경음악(G.Music)이 같은 소리 장치를 쓴다
    get muted() { return muted(); },
    // 점검용: 소리 장치 상태, 도는 환경음 루프와 그 오래 사는 노드 수
    get amb() { return { state: ctx ? ctx.state : 'none', unlocked, wanted: wanted.slice(), loops: Object.keys(loops), nodes: Object.values(loops).reduce((a, L) => a + L.nodes.length + 1, 0) }; },
  };
})();
