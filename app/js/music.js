// 배경음악: 서재(첫 화면·조작 연습 포함)와 19개 테마마다 한 곡을 끊기지 않게 되풀이한다.
//   G.Music.scene('library' | '<테마 id>')   지금 장면의 곡으로(같은 곡이면 그대로 이어 간다)
//   G.Music.volume / setVolume(0~100) / muted / setMuted(bool)   설정의 소리 줄과 음소거 단추(저장 데이터 musicVol·musicMute)
// 이음새: 곡 끝나기 F초 전에 같은 곡을 처음부터 하나 더 틀고, F초 동안 앞 것은 줄이고 뒤 것은 키운다(합친 세기가 고른 곡선).
//  기존 녹음은 tools/make_music.mjs 가 앞뒤 무음·박수를 잘라 두었으므로, 끝의 여운이 다음 처음 속으로 녹아든다.
//  장면이 바뀔 때도 같은 식으로 새 곡에 넘긴다. 음량은 Web Audio 의 GainNode 로 바꾼다(아이폰은 audio.volume 을 바꿀 수 없다).
// 다른 앱·탭으로 가면 멈추고, 돌아오면 멈춘 곳에서 서서히 다시 튼다.
window.G = window.G || {};

G.Music = (() => {
  // 기본 악보는 tools/nocturnes.cjs에서 렌더한다. 서재와 선택 가능한 고전 녹음은 그대로 둔다.
  // 곡마다 겹쳐 넘기는 길이 f(초). 박자가 뚜렷한 곡(래그·재즈·행진곡풍)은 박이 엉키지 않게 짧게, 느린 곡은 길게.
  // 소리 크기는 파일을 만들 때 맞춰 두었다(make_music.mjs).
  const TRACKS = {
    library: { f: 7 }, '01': { f: 7 }, '02': { f: 6 }, '03': { f: 9 }, '04': { f: 7 }, '05': { f: 3 },
    '06': { f: 6 }, '07': { f: 7 }, '08': { f: 6 }, '09': { f: 6 }, '10': { f: 4 }, '11': { f: 8 },
    '12': { f: 4 }, '13': { f: 5 }, '14': { f: 4 }, '15': { f: 6 }, '16': { f: 2 }, '17': { f: 1.5 },
    '18': { f: 7 }, '19': { f: 8 },
  };
  // 크기: 0~100. 70 이 예전 '켜짐'(0.42)이고, 제곱 곡선이라 작은 쪽을 잘게 고른다(100 이면 약 0.86).
  const BASE = 0.42, DEF = 70;
  const SWITCH = 2.45, RESUME_IN = 1.6, MAX_VOICES = 3;
  const alternate = k => k && k !== "library" && !prefs().classicMusic;
  const url = (k) => `music/${k}${alternate(k) ? "-nocturne" : ""}.${G.MUSIC_EXT || 'm4a'}`;   // 웹 시험판(아티팩트)은 .mp4 로 싣는다(같은 MPEG-4 파일, build_web.mjs)
  const keyOf = (scene) => {
    const m = /^(\d\d)-/.exec(scene || '');
    return m && TRACKS[m[1]] ? m[1] : 'library';   // 서재·첫 화면·조작 연습(00-…)은 서재 곡
  };

  let bed = null, ctx = null, bus = null, lead = null, want = null, timer = null, unlocked = false;
  const voices = [];
  // Page-local bookmarks, keyed by the actual recording. A visit to the
  // shelf must not restart the opening bars of the book, or vice versa.
  const positions = new Map();
  const overlap = v => v.path.includes('-nocturne.') ? 8 : TRACKS[v.key].f;
  // Some recordings release to silence immediately before the open fifth
  // at -8 s. Catch only that picked note, without raising the preceding rest.
  const tailStrike={'02':.66,'03':.78,'05':.75,'06':.8,'08':.48,'11':.52,'14':.75,'15':.54,'19':.66};
  function armTail(v,left){
    if(v.armed||!v.path.includes('-nocturne.')||!v.shape||!tailStrike[v.key]||left>9.1||left<7.66)return;
    const at=ctx.currentTime+left-8,p=v.shape.gain;
    if(at<ctx.currentTime-.08)return;
    v.armed=true;
    const t=Math.max(ctx.currentTime,at-.275);
    // There is no active shape here. Anchor the first ramp explicitly,
    // even on engines where cancelling a future hold inserts no event.
    p.cancelScheduledValues(t);
    p.setValueAtTime(1,t);
    p.linearRampToValueAtTime(tailStrike[v.key],Math.max(t+.016,at+.018));
    p.setValueAtTime(tailStrike[v.key],at+.195);
    p.linearRampToValueAtTime(.897,at+.804);
    p.linearRampToValueAtTime(1,at+1.39);
  }
  function remember(v) {
    if(!v?.busy||!v.path)return;
    const pos=v.pendingSeek ?? v.el.currentTime;
    if(!Number.isFinite(pos))return;
    positions.set(v.path,v.el.duration-pos<=overlap(v)+.3?0:pos);
  }
  // The shelf and archival recordings measure close to -20 LUFS except two
  // louder transfers. Match their perceived level to the -21 LUFS score.
  const trim = key => alternate(key)?1:key==='14'?.63:key==='19'?.65:.89;
  // 예전 저장(music: 'on'·'low'·'off')은 처음 읽을 때 크기·음소거로 옮긴다('작게' 0.18 → 45)
  function prefs() {
    const d = (G.Save && G.Save.data) || {};
    if (typeof d.musicVol !== 'number') { d.musicVol = d.music === 'low' ? 45 : DEF; d.musicMute = d.music === 'off'; }
    return d;
  }
  const vol = () => Math.max(0, Math.min(100, Math.round(prefs().musicVol)));
  const isMuted = () => !!prefs().musicMute || vol() === 0;
  const gainNow = () => (isMuted() ? 0 : BASE * Math.pow(vol() / DEF, 2));

  // The body of each score sits in a different part of the mid band. These
  // are subtractive cuts to the *music only*, never to the object or clue cue.
  // [centre Hz, maximum cut dB, broadband dip dB] for a close inspection.
  const masks=[
    [664,4.8,3.7],[440,2.8,2.3],[596,2.3,1.9],[997,3.6,2.9],[574,3.2,2.3],
    [421,3.2,2.6],[1092,3.3,2.6],[522,3.1,2.1],[895,3.4,2.5],[360,2.5,2],
    [648,3.8,3],[1340,3.9,3],[393,2.8,2.5],[618,3.8,3.2],[374,3.1,2.4],
    [856,3.4,2.9],[734,3.5,3],[695,2.7,2.3],[524,2.9,2.2]
  ];
  let foreground,notch,body,low,reply,heldUntil=0,lastFocus=-Infinity;
  function colour(centre,q){
    const f=ctx.createBiquadFilter();f.type='peaking';
    f.frequency.value=centre;f.Q.value=q;f.gain.value=0;return f;
  }
  function hold(p,t){
    if(p.cancelAndHoldAtTime){p.cancelAndHoldAtTime(t);return}
    const a=p.value;p.cancelScheduledValues(t);p.setValueAtTime(a,t);
  }
  function tune(){
    if(!foreground||!ctx)return;
    const t=ctx.currentTime,mine=want==='03'&&alternate(want);
    heldUntil=0;lastFocus=-Infinity;
    for(const [p,value] of [[foreground.gain,1],[notch?.gain,0],[body?.gain,mine?3.9:0],[low?.gain,mine?-1.25:0]]){
      if(!p)continue;
      hold(p,t);p.setTargetAtTime(value,t,.28);
    }
  }
  // Target a low partial of the score that masks the material. Values are
  // [centre Hz, added peaking cut in dB]. No extra bed, master or cue gain.
  const contactBands={
    cloth:[583,2.7],drape:[554,4.4],rope:[727,2.2],tide:[623,4.2],
    book:[544,3.4],paper:[658,3.2],slip:[689,2.5],sleeve:[608,3.1],
    receipts:[582,2.8],ink:[665,2.6],filament:[484,4],bead:[749,1.8]
  };
  // A single, non-stacking envelope driven by actual audible contacts.
  // It runs on the audio clock, with no JS timer or background polling.
  function focus(kind,space,delay=0,answer=false){
    if(!lead||!foreground||!ctx||isMuted()||document.hidden||!want||want==='library')return;
    const row=masks[Number(want)-1];if(!row)return;
    const paper=/^(book|paper|slip|pencil|trace|cloth|strips|receipts|drape|ink|sleeve)$/.test(kind);
    const latch=/^(drawer|bolt|crossbar|unlock|wheel|verdict|screen|hinge|door|lever|punch)$/.test(kind);
    const t=ctx.currentTime,on=t+Math.max(0,delay-.048);
    const repeated=t-lastFocus<.84;
    lastFocus=t;
    const depth=(answer?1.15:paper?1.08:latch?.88:.73)*(/^(mine|hall|vault)$/.test(space)?1.05:1);
    const tunnel=space==='mine'&&alternate(want);
    const cut=alternate(want)&&contactBands[kind];
    const span=kind==='tide'?.48:kind==='filament'?.32:paper?.58:latch?.79:kind==='bell'?.62:.33;
    const off=Math.max(heldUntil,on+span+(answer?.19:0));
    if(!answer&&on<t+.001&&off===heldUntil&&heldUntil-t>.14)return;
    heldUntil=off;
    const move=(p,dip,normal)=>{
      hold(p,t);
      if(on>t)p.setValueAtTime(p.value,on);
      p.linearRampToValueAtTime(dip,on+(repeated&&!answer?.096:.037));
      p.setValueAtTime(dip,off);
      p.setTargetAtTime(normal,off,answer?.3:repeated?.46:.234);
    };
    // The quiet edge of a sheet can be masked by the score's lower
    // harmonics too. Leave the cue and all other materials unchanged.
    const edge=cut&&/^(paper|book|slip|sleeve|rope|tide|filament)$/.test(kind);
    move(foreground.gain,10**(-(depth*row[2]+(edge?1.35:0))/20),1);
    if(!notch)return;
    const band=tunnel?(latch?325:435):alternate(want)?row[0]:690;
    notch.frequency.setTargetAtTime(cut?cut[0]:paper?Math.max(825,band):band,t,repeated&&!answer?.094:.016);
    move(notch.gain,-row[1]*depth*(tunnel&&!paper?1.47:1)-(cut?cut[1]:0),0);
  }
  // 소리 장치: 효과음(G.Sound)과 같은 것을 쓴다. 첫 입력 뒤에 생긴다.
  function audio() {
    if (ctx) return ctx;
    const c = G.Sound && G.Sound.context && G.Sound.context();
    if (!c) return null;
    ctx = c;
    bus = ctx.createGain(); bus.gain.value = gainNow(); bus.connect(ctx.destination);
    bed=ctx.createGain();bed.gain.value=1;
    foreground=ctx.createGain();foreground.gain.value=1;
    bed.connect(foreground);
    if(ctx.createBiquadFilter){
      // Keep the mine's existing low line audible on small speakers by
      // redistributing energy to its *existing* second and third partials.
      low=colour(86,.78);body=colour(253,.78);notch=colour(660,.82);
      foreground.connect(low);low.connect(body);body.connect(notch);notch.connect(bus);
      // The existing clue and resolution phrases reach the master through
      // one separate tone control. No additional voice, reverb or timer.
      reply=colour(440,.73);reply.connect(bus);
    }else foreground.connect(bus);
    tune();
    voices.forEach(wire);
    return ctx;
  }
  function wire(v) {
    if (!ctx || v.g) return;
    try {
      v.src=ctx.createMediaElementSource(v.el);
      v.g=ctx.createGain();v.g.gain.value=0;
      v.shape=ctx.createGain();v.shape.gain.value=1;
      v.src.connect(v.g);v.g.connect(v.shape);v.shape.connect(bed);v.el.volume=1;
    }
    catch (e) { v.g = null; }   // 이 브라우저는 audio 를 Web Audio 로 돌리지 못한다 → audio.volume 으로
  }
  function make() {
    const el = new Audio(); el.preload = 'auto'; el.volume = 0;
    const v = { el, g: null, src: null, busy: false, key: null, handed: false, vol: 0, fade: null, stopAt: 0 };
    el.addEventListener('ended', () => ended(v));
    voices.push(v); wire(v);
    return v;
  }
  const gainOf = (v) => (v.g ? v.g.gain.value : v.vol);
  function voice() {
    let v = voices.find((x) => !x.busy) || (voices.length < MAX_VOICES ? make() : null);
    if (!v) { v = voices.filter((x) => x !== lead).sort((a, b) => gainOf(a) - gainOf(b))[0]; release(v); }
    return v;
  }

  // 음량 곡선: 지금 값에서 to 까지 d 초. 키울 때는 sin, 줄일 때는 cos 모양(겹칠 때 합친 세기가 고르다).
  // 짧은 직선 여러 개로 그린다(곡선 한 번에 넣기는 겹치면 오류가 나는 브라우저가 있다).
  function ramp(v, to, d) {
    const from = gainOf(v);
    if (v.fade) { clearInterval(v.fade); v.fade = null; }
    // Preserve energy when a partly faded track is chosen again. Linear
    // interpolation of its amplitude on top of the outgoing curves swelled.
    const curve=x=>Math.hypot(from*Math.cos(x*Math.PI/2),to*Math.sin(x*Math.PI/2));
    d = Math.max(0.05, d);
    if (v.g && ctx) {
      const p = v.g.gain, t0 = ctx.currentTime, n = Math.max(6, Math.round(d * 8));
      try {
        p.cancelScheduledValues(t0); p.setValueAtTime(from, t0);
        for (let i = 1; i <= n; i++) p.linearRampToValueAtTime(Math.max(0, curve(i / n)), t0 + d * i / n);
      } catch (e) { try { p.value = to; } catch (e2) { /* 무시 */ } }
      return;
    }
    const t0 = performance.now();   // Web Audio 가 없을 때: audio.volume 을 조금씩
    v.fade = setInterval(() => {
      const x = Math.min(1, (performance.now() - t0) / (d * 1000));
      v.vol = curve(x); try { v.el.volume = Math.max(0, Math.min(1, v.vol * gainNow())); } catch (e) { /* 아이폰 */ }
      if (x >= 1) { clearInterval(v.fade); v.fade = null; }
    }, 50);
  }
  function release(v) {
    if (!v) return;
    v.playToken=null;
    if (v.fade) { clearInterval(v.fade); v.fade = null; }
    try { v.el.pause(); } catch (e) { /* 무시 */ }
    if (v.g && ctx) { try { v.g.gain.cancelScheduledValues(0); v.g.gain.value = 0; } catch (e) { /* 무시 */ } }
    else { try { v.el.volume = 0; } catch (e) { /* 무시 */ } }
    v.vol = 0; v.busy = false; v.handed = false; v.stopAt = 0;
    if (lead === v) lead = null;
  }
  function start(key, fadeIn, at, looping=false) {
    const v = voice();
    v.busy = true; v.key = key; v.handed = false; v.stopAt = 0;
    if (!v.el.src.endsWith(url(key))) v.el.src = url(key);
    const token=v.playToken={};
    v.pendingSeek=at||0;
    const seek = () => { if(v.playToken!==token)return;try { v.el.currentTime = at || 0; } catch (e) { /* 무시 */ } v.pendingSeek=null; };
    v.path=url(key);
    v.armed=false;
    if(v.shape){
      const t=ctx.currentTime,p=v.shape.gain;
      p.cancelScheduledValues(t);p.setValueAtTime(1,t);
      if(looping&&alternate(key)&&key==='11'){
        // The two muted piano pickups land under the outgoing low note.
        for(const [when,gain] of [[5.03,1],[5.37,.78],[5.85,.85],[6.59,1],[7.03,.70],[7.76,.76],[8.72,1]])
          p.linearRampToValueAtTime(gain,t+when);
      }
    }
    if (at && v.el.readyState < 1) v.el.addEventListener('loadedmetadata', seek, { once: true }); else seek();
    if (v.g && ctx) { try { v.g.gain.cancelScheduledValues(0); v.g.gain.value = 0; } catch (e) { /* 무시 */ } }
    else { v.vol = 0; try { v.el.volume = 0; } catch (e) { /* 무시 */ } }
    // 자동 재생이 거부되면 다음 사용자 입력 때 해당 곡만 다시 시작한다.
    const failed=()=>{
      if(v.playToken!==token)return;
      if(lead===v&&v.key===want)remember(v);
      release(v);
    };
    try{v.el.play()?.catch(failed)}catch{Promise.resolve().then(failed)}
    // Match the two markedly hotter archival transfers to the rest of the library.
    ramp(v, trim(key), fadeIn);
    return v;
  }
  function fadeAway(v, d) {
    if (!v || !v.busy) return;
    ramp(v, 0, d);
    v.stopAt = performance.now() + d * 1000 + 120;
  }

  // 0.2초마다: 끝이 다가온 곡은 처음부터 하나 더 틀어 겹쳐 넘기고, 다 줄어든 소리는 멈춘다
  function tick() {
    const now = performance.now();
    voices.forEach((v) => { if (v.busy && v.stopAt && now >= v.stopAt) release(v); });
    const v = lead;
    if (!v || !v.busy || v.handed || v.el.paused) return;
    const dur = v.el.duration, left = dur - v.el.currentTime, f = overlap(v);
    if(isFinite(left))armTail(v,left);
    if (!isFinite(dur) || dur < f * 3 || left > f + 0.1) return;
    v.handed = true;
    const seconds=Math.max(.3,left-.06);
    lead = start(v.key, seconds,0,true);
    fadeAway(v, seconds);
  }
  function ended(v) {   // 겹쳐 넘기기를 놓쳤을 때(잠깐 멈췄다 돌아옴 등): 곧바로 처음부터
    if (v === lead && v.busy && !v.handed) { v.handed = true; lead = start(v.key, 0.4); }
    if (v.busy) release(v);
  }

  function apply() {
    if (!unlocked || !audio()) return;
    if (!document.hidden && ctx.state !== 'running') { try { ctx.resume()?.catch(()=>{}); } catch {} }
    const on = !isMuted() && want && !document.hidden;
    if(isMuted()){
      G.Direction?.quiet?.();
      tune();
      remember(lead);
      voices.forEach(v=>{if(v.busy)release(v)});
      bus.gain.cancelScheduledValues(ctx.currentTime);
      bus.gain.setValueAtTime(0,ctx.currentTime);
      clearInterval(timer);timer=null;return;
    }
    bus.gain.setTargetAtTime(gainNow(), ctx.currentTime, 0.08);
    if (!on) {
      remember(lead);
      voices.forEach((v) => { if (v.busy) fadeAway(v, 0.8); });
      lead = null;
    } else if (!lead || lead.key !== want || lead.path!==url(want)) {
      tune();
      remember(lead);
      const path=url(want);
      const resume=voices.find(v=>v.busy&&v.path===path&&!v.handed&&!v.el.paused);
      const duration=lead?(want==='library'?1.84:SWITCH):RESUME_IN;
      if(resume){
        lead=resume;resume.stopAt=0;ramp(lead,trim(want),duration);
      }else lead = start(want,duration,positions.get(path));
      // Also reschedule a pending 8-second loop handoff. Otherwise it can
      // leak the old book for seconds after the library has become audible.
      voices.forEach(v=>{if(v!==lead&&v.busy)fadeAway(v,duration)});
    }
    if (!timer) timer = setInterval(tick, 200);
  }
  // 다른 앱·탭에 다녀오면 그 곡을 멈춘 곳부터(장면이 바뀌었으면 처음부터)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      remember(lead);
      if(ctx&&bus){
        bus.gain.cancelScheduledValues(ctx.currentTime);
        bus.gain.setValueAtTime(0,ctx.currentTime);
        tune();
      }
      voices.forEach((v) => { if (v.busy) release(v); });
      lead = null;clearInterval(timer);timer=null;
      return;
    }
    apply();
  });

  // 첫 입력: 소리 장치를 잇고, 아이폰 사파리처럼 audio 마다 입력이 필요한 브라우저를 위해 한 번씩 소리 없이 틀었다 멈춘다
  function unlock() {
    if(unlocked){
      if(!document.hidden && want && !isMuted() && (!lead||ctx?.state!=='running'))apply();
      return;
    }
    if (!G.Sound || !G.Sound.context || !G.Sound.context()) return;   // 소리 장치는 효과음 쪽이 먼저 잇는다
    unlocked = true;
    audio();
    while (voices.length < MAX_VOICES) make();
    voices.forEach((v) => {
      if (v.busy) return;
      if (!v.el.src) v.el.src = url(want || 'library');
      const p = v.el.play(); if (p && p.then) p.then(() => { if (!v.busy) v.el.pause(); }, () => {});
    });
    apply();
  }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach((t) => window.addEventListener(t, unlock, { passive: true }));

  // name 이 null 이면 음악을 서서히 끈다(처음 화면은 발소리만, 문이 열리면 서재 곡)
  function scene(name) { const k = name === null ? null : keyOf(name); if (k === want) return; G.Direction?.quiet?.(); want = k; apply(); }
  function useClassic(toggle) {
    if (!!prefs().classicMusic === !!toggle) return;
    prefs().classicMusic=!!toggle;
    G.Save?.persist?.();
    // Both versions of a case share the same book ID, but have different timelines.
    if (!want || want==='library') return;
    G.Direction?.quiet?.();
    apply();
  }
  function sync(save) {
    if (save && G.Save && G.Save.persist) G.Save.persist();
    voices.forEach((x) => { if(x.g)return;try { x.el.volume = Math.max(0, Math.min(1, x.vol * gainNow())); } catch (e) { /* 무시 */ } });
    apply();
  }
  // 줄을 끄는 동안에는 save=false 로 소리만 바꾸고, 손을 떼면 save=true 로 저장한다. 0 보다 크게 올리면 음소거가 풀린다.
  function setVolume(v, save = true) { const d = prefs(); d.musicVol = Math.max(0, Math.min(100, Math.round(+v || 0))); if (d.musicVol > 0) d.musicMute = false; sync(save); }
  // 음소거를 풀 때 크기가 0 이었으면 기본 크기로
  function setMuted(m) { const d = prefs(); d.musicMute = !!m; if (!m && !d.musicVol) d.musicVol = DEF; sync(true); }
  return {
    focus,
    focusAnswer:(kind,space,delay)=>focus(kind,space,delay,true),
    scoreBus(){
      if(!ctx||!bus||!bed||isMuted()||document.hidden||!want||want==='library')return null;
      if(reply){
        const place=G.Foley?.profile?.(G.Play?.cur?.stage||{});
        const deep=place==='mine'||place==='vault';
        reply.frequency.setTargetAtTime(deep?339:503,ctx.currentTime,.035);
        reply.gain.setTargetAtTime(deep?3.1:place==='outdoor'?.88:1.57,ctx.currentTime,.035);
      }
      return {ctx,bus:reply||bus,master:bus,bed,key:want};
    },
    mix(level,seconds=.22){
      if(!bed||!ctx)return;
      const t=ctx.currentTime;
      // Dialogue, evidence, and the short musical replies get extra headroom.
      // Shape the current scene's target, never multiply successive mix calls.
      const curved=level<.7?level*(.86+.14*level):level;
      hold(bed.gain,t);
      bed.gain.setTargetAtTime(Math.max(.15,Math.min(1,curved)),t,seconds);
      // Let the existing mid-range phrase occupy the same space as the
      // low score's overtone while a card is up. Return to exploration EQ.
      if(body&&want==='03'&&alternate(want)){
        hold(body.gain,t);
        body.gain.setTargetAtTime(level<.7?1.55:3.9,t,Math.max(.12,seconds*.7));
      }
    },
    scene, setVolume, setMuted, TRACKS, unlock, useClassic,
    get original() {return !!alternate(want);},
    get volume() { return vol(); },
    get muted() { return isMuted(); },
    // 점검용: 지금 곡을 끝 left 초 앞으로 옮기기(이음새 시험)
    seekEnd(left) { if (lead && isFinite(lead.el.duration)) lead.el.currentTime = Math.max(0, lead.el.duration - left); },
    // 점검용: 지금 도는 소리들(곡·위치·음량)
    get state() { return { want, source:lead?.path, lead: lead && lead.key, ctx: ctx && ctx.state, voices: voices.map((v) => ({ key: v.key, busy: v.busy, t: +(v.el.currentTime || 0).toFixed(2), dur: +(v.el.duration || 0).toFixed(1), gain: +gainOf(v).toFixed(3), handed: v.handed, stopAt: !!v.stopAt })) }; },
  };
})();
