// Room lifetime, interaction cues and the musical response share one clock.
// Each row is a tonal centre, third, pace and decay chosen for the corresponding recording.
G.Direction=(()=>{
  const colours=[[5,3,.24,1.2],[11,4,.31,1.6],[0,4,.35,2.1],[1,3,.29,1.6],[0,3,.18,.84],
    [1,3,.27,1.1],[0,4,.38,1.9],[2,4,.28,1.6],[10,3,.27,1.5],[7,3,.39,2],
    [4,3,.26,1.4],[0,4,.23,1],[0,3,.31,1.7],[3,4,.18,1],[0,3,.21,1.3],
    [2,4,.2,.8],[8,4,.16,.83],[2,4,.25,1.2],[10,3,.4,2.4]];
  let cur,debug,active=[],rest=0,base=1,curve,solved,group,until=0,lastClue=-Infinity,lastPuzzle=-Infinity;
  let lastMix=-1;
  const live=()=>cur&&cur===G.Play.cur&&!document.hidden;
  function quiet(){
    curve=null;until=0;rest=0;
    if(group){
      const old=group,at=old.context.currentTime;
      old.gain.cancelScheduledValues(at);
      old.gain.setTargetAtTime(0,at,.012);
      setTimeout(()=>old.disconnect(),120);
      group=null;
    }
    lastMix=-1; G.Music?.mix?.(1);
  }
  // Soft felt attack. The upper partials fade before the soundboard resonance.
  function phrase(ctx,out,key,event){
    const [root,legacyThird,pace,tail]=colours[key-1];
    const third=G.Music?.original?3:legacyThird;
    const pitches={
      clue:[7,12],deduce:[0,7,12+third],doubt:[-12,1],
      last:[-12,-5,0],win:[0,7,12],ending:[-12,0,third,7,12,12+third,19]
    }[event];
    if(!pitches)return;
    const start=ctx.currentTime+(/win|ending/.test(event)?.85:event==='doubt'?.35:.16);
    const muted=/last|doubt/.test(event),soft=muted||event==='clue';
    const gain=(soft?.052:.094)*(event==='ending'?.87:1);
    pitches.forEach((step,i)=>{
      const t=start+i*pace*(muted?1.9:1),dur=tail*(muted?1.75:1)*(event==='clue'?.6:1);
      const hz=440*2**((48+root+step-69)/12);
      for(const [ratio,vol,decay] of [[.9993,.6,1],[1.0007,.4,.94],[2.001,.30,.64],[3.006,.12,.36],[4.012,.052,.21]]){
        const o=ctx.createOscillator(),g=ctx.createGain();
        o.frequency.value=hz*ratio;
        const peak=gain*vol*(1-.083*i),rise=muted?.115:.009;
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+rise);
        g.gain.exponentialRampToValueAtTime(.00001,t+rise+dur*decay);
        o.connect(g);g.connect(out);o.onended=()=>{o.disconnect();g.disconnect()};
        o.start(t);o.stop(t+rise+dur*decay+.025);
      }
    });
  }
  function cue(c,event){
    if(c!==cur||!live())return;
    const s=G.Music?.scoreBus?.();
    if(!s||s.key!==c.themeId.slice(0,2))return;
    const {ctx,bus}=s,now=ctx.currentTime;
    if(event==='puzzle'){
      if(now<until||now-lastPuzzle<14)return;lastPuzzle=now;
      const rooms=G.Themes.get(c.themeId)?.rooms;
      const last=rooms?.every(r=>r.n===c.n||G.Save.theme(c.themeId).cleared[r.n]);
      event=last?'last':'think';
    }
    if(event==='clue'){if(now-lastClue<6||now<until)return;lastClue=now}
    const win=event==='win'||event==='ending';
    if(!win&&now<until&&event!=='deduce')return;
    if(!group||win||event==='deduce'){
      if(group){const old=group;old.gain.setTargetAtTime(0,now,.045);setTimeout(()=>old.disconnect(),240)}
      group=ctx.createGain();group.connect(bus);
    }
    const pause=event==='ending'?4:win?2.15:event==='last'?3:1.45;
    G.Music.mix(win?.22:event==='think'?.53:.42,win?.072:.23);
    curve=ctx;rest=now+pause;until=now+(win?pause:.45);
    phrase(ctx,group,Number(s.key),event);
  }
  function clear(){
    for(const m of active)try{m.clear()}catch(e){console.error('Room cleanup',e)}
    active=[];cur=debug=solved=null;lastPuzzle=lastClue=-Infinity;quiet();
  }
  function start(c,d){
    if(cur)clear();
    if(!c||!d||!colours[Number(c.themeId.slice(0,2))-1])return;
    cur=c;debug=d;
    for(const m of [G.AtmosLight,G.Living,G.Foley]){
      if(!m)continue;
      try{m.start(c,d);active.push(m)}catch(e){console.error('Scene start',e);m.clear()}
    }
    base=1;rest=0;
  }
  function frame(dt,time){
    if(!live())return;
    for(let i=active.length-1;i>=0;i--){
      const m=active[i];
      try{m.frame(cur,debug,dt,time)}catch(e){active.splice(i,1);console.error('Scene frame',e);m.clear()}
    }
    // Keep the same performance across doorways. Move it behind the room
    // while evidence is open, especially for a puzzle requiring close listening.
    const level=G.UI.isOpen()?.47:cur.stage?.outdoor?.72:.82;
    if(curve&&curve.currentTime<rest)return;
    if(curve||level!==base||lastMix!==level){lastMix=level;
      G.Music.mix(level,curve?.65:.35);base=level;curve=null;
    }
  }
  function solve(c,p,phys){
    if(!live()||c!==cur)return false;
    const prop=p&&c.stage.props.find(x=>x._id===(p._id||p.id))||p;
    solved=p;
    const ending=!p?.lock?.then && G.Themes.get(c.themeId)?.rooms.every(r=>r.n===c.n||G.Save.theme(c.themeId).cleared[r.n]);
    cue(c,ending?'ending':'win');
    if(active.includes(G.Foley))G.Foley.solve(c,prop,phys);
    const owner=debug;
    setTimeout(()=>{if(live()&&debug===owner&&active.includes(G.Living))G.Living.solve(c,debug,prop)},390);
    return active.includes(G.Foley);
  }
  function conclude(c,p){
    if(!live()||c!==cur)return false;
    if(solved&&solved===p)return active.includes(G.Foley);
    return solve(c,p,false);
  }
  const inspect=(c,p)=>{if(c!==cur||!live())return;
    if(active.includes(G.Living))G.Living.inspect?.(p);
    if(active.includes(G.Foley))G.Foley.inspect(c,p)};
  const act=(c,p,a)=>{if(c===cur&&live()&&active.includes(G.Foley))G.Foley.act(c,p,a)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){quiet();base=1}});
  return {start,frame,clear,cue,inspect,act,solve,conclude,quiet,phrase};
})();
