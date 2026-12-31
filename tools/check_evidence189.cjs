// Run through check_passage188.cjs <app> <trace.json> --evidence.
// Minimal routes are independent of the lock predicates. Every step must
// exist on a real menu, every prefix must still withhold the conclusion.
const assert=require('node:assert/strict');
const recent={
  '05.1.road':'bayE',
  '05.2.habits':'stock:0 collar',
  '15.7.shop':'receipt',
  '12.1.panel':'win:0 cdoor:0',
  '12.8.bar':'tunnel:1 tunnel:2',
  '14.8.trace':'floor:0',
  '14.12.photo':'watch:0',
  '14.13.eye':'stairs:0 table',
  '14.14.shot':'oh:0 rocks:3',
  '14.17.seat':'corner',
  '14.19.yuseo':'house:0',
  '01.6.larsan6':'cane:0 shoe',
  '02.2.night':'molly',
  '03.4.alibi':'nlog',
  '10.1.roster':'tower',
  '16.3.shoji':'shoji:1',
  '19.7.statue':'miroku:1',
  '01.7.inn':'counter:0 fire:0 bag:watch:1 cat',
  '03.7.inside':'crack:mylamp',
  '04.6.plan':'shizuko:0 ceil:0',
  '04.8.owner':'driver:2 driver:1 driver:0 rear:0',
  '12.2.climber':'stair:0 gdoor:0',
  '12.9.where':'page:take',
  '13.2.knights':'kn_l:0',
  '14.2.wound':'knife:0',
  '14.9.drop':'entry:0 sujip',
  '15.0.where':'oldman:0 ticket',
  '15.10.where':'desk:1 desk:0 combine:sheet:pencil butsudan',
  '16.5.uraguchi':'door:0',
  '16.7.nikai':'uramado:0 degoushi',
  '17.0.who':'phone:0 ashtray',
  '17.3.up':'okami:0',
  '18.4.ch2':'yomisugi:0',
  '18.5.tamao':'yae:0',
};
// Different first observations, including turning the clock back, moving
// furniture back and closing the door. No earlier attempt at a lock.
const alternate={
  '05.1.road':['manager','cupples:0'],
  '05.2.habits':['shoes stock:0'],
  '04.6.plan':['ceil:0 shizuko:0'],
  '04.8.owner':['driver:0 combine:botan:tebukuro rear:0 driver:1 driver:2'],
  '15.7.shop':['ledger'],
  '12.1.panel':['cdoor:0 win:0'],
  '12.2.climber':['gdoor:0 stair:0'],
  '12.8.bar':['tunnel:2 tunnel:1'],
  '14.9.drop':['sujip entry:0'],
  '14.13.eye':['table stairs:0'],
  '14.14.shot':['rocks:3 oh:0'],
  '14.17.seat':['mid:0'],
  '01.6.larsan6':['bike cane:0','boot cane:0'],
  '02.2.night':['kate','thomas','rec:take'],
  '03.4.alibi':['junsa','nurse'],
  '10.1.roster':['h2','mitamura'],
  '01.7.inn':['counter:0 fire:0 bag:watch:2 cat bag:watch:3'],
  '03.7.inside':['z3:mylamp'],
  '13.2.knights':['anatomy','kn_l:0 kn_l2:0'],
  '15.0.where':['ticket bundle:0'],
  '15.10.where':['butsudan desk:0 desk:1 combine:sheet:pencil'],
  '16.5.uraguchi':['door:0 door:1'],
  '16.7.nikai':['degoushi uramado:0'],
  '17.0.who':['ashtray:0 phone:0'],
};
const insufficient={
  '05.1.road':'cupples',
  '05.2.habits':['stock:0','collar'],
  '15.7.shop':'phone1',
  '12.1.panel':'cdoor:0',
  '12.8.bar':'tunnel:2',
  '14.8.trace':'floor:1',
  '14.12.photo':'watch',
  '14.13.eye':['table','stairs:0'],
  '14.14.shot':['hong','rocks:3','oh:0'],
  '14.17.seat':'mid',
  '14.19.yuseo':'house',
  '01.6.larsan6':'shoe',
  '02.2.night':'gryce',
  '03.4.alibi':'board',
  '10.1.roster':'azumaya',
  '16.3.shoji':'shoji:0',
  '19.7.statue':'miroku:2',
  '01.7.inn':'counter:0 fire:0 bag:watch:0 win',
  '03.7.inside':'crack',
  '04.6.plan':['shizuko:0','ceil:0'],
  '04.8.owner':[
    'driver:2 driver:1 rear:0', 'driver:2 driver:1 driver:0',
    'driver:1 driver:0 rear:0', 'driver:2 driver:0 rear:0',
    'driver:0 combine:botan:tebukuro driver:1 driver:2',
  ],
  '12.2.climber':['stair:0','gdoor:0'],
  '12.9.where':'page',
  '13.2.knights':'kn_l',
  '14.2.wound':'knife',
  '14.9.drop':['entry:0','sujip'],
  '15.0.where':['oldman:1 ticket','oldman:0','bundle:0'],
  '15.10.where':['desk:1 desk:0 combine:sheet:pencil','butsudan desk:1 desk:0'],
  '16.5.uraguchi':'door',
  '16.7.nikai':['uramado','uramado:0','degoushi uramado'],
  '17.0.who':['ashtray:0','phone:0'],
  '17.3.up':'okami',
  '18.4.ch2':'yomisugi',
  '18.5.tamao':'yae:1',
};
const paths={
  ...recent,
  '01.2.card':'sabots:0 lavdoor:0 dust vwin',
  '04.0.note':'ccase:0 woman:0',
  '05.12.reread':'esc:0 mabel:0',
  '07.1.draw':'hatsuyo:0',
  '07.7.cipher':'moroto:0 bust:0 bust:1 bag:keizu',
  '08.0.note0':'benchB:take',
  '09.2.ada1':'bed:0',
  '10.0.log':'watchprop:take window:watch window:2',
  '11.1.genkan1':'musume:0',
  '11.8.memo8':'hyou',
  '12.5.sample':'nt:0 nt:2',
  '12.10.south':'letter:0',
  '14.10.dagger':'chair:0',
  '14.13.pil':'pildamp:take',
  '15.11.train':'window',
  '18.1.guests':'kazuma:0',
  '19.3.mirror':'box:1',
};
function walk(G,key,readModal,checkpoint=()=>{},steps=paths[key]){
  for(const step of steps.split(' ')){
    const [prop,action,b]=step.split(':');
    const check=o=>o&&(!o.if||G.Play.cond(o.if));
    checkpoint(step);
    // The checkpoint may reload the save. Read the active bag after it.
    const c=G.Play.cur;
    c.st.held=null;
    if(prop==='combine'){
      assert.ok([action,b].every(id=>c.st.inv.includes(id)),key);
      const pair=G.Play.combos().find(x=>(x.a===action&&x.b===b)||(x.a===b&&x.b===action));
      assert.ok(pair?.result,key+' missing recipe '+step);
      G.Bag.combine(action,b);
      assert.ok(c.st.inv.includes(pair.result)&&![action,b].some(id=>c.st.inv.includes(id)),key+' failed '+step);
    }else if(prop==='bag'){
      const a=c.stage.items[action].actions[Number(b||0)];
      assert.ok(c.st.inv.includes(action)&&check(a),key);
      G.Play.itemAct(action,a);
    }else{
      const p=c.stage.props.find(t=>t.id===prop);
      assert.ok(check(p)&&!(p.take&&c.st.flags['got_'+p.take]),key+' hidden '+prop);
      if(action&&p.use?.[action]){
        assert.ok(G.Play.tryItem(p,action),key);
        continue;
      }
      G.Play.examine(p);
      if(action==null)continue;
      const label=action==='take'?'가져가기':p.actions[action].label;
      const button=readModal().actions.find(a=>a.label===label);
      assert.ok(button,key+' missing '+step);
      button.onClick();
    }
  }
}
function audit({G,themes,store,enter,roundTrip,readModal,opened,reset}){
  // No store calls or paid hints. Stubs only model already viewed hint pages.
  G.Shop={has:()=>false,adFree:()=>true};
  let count=0,prefixes=0,early=0,rejected=0,others=0,oldSeen=0,priorImmediate=0;
  const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  for(const [key] of Object.entries(paths)){
    const [theme,num,id]=key.split('.'),n=Number(num);
    const t=themes.find(v=>v.id.slice(0,2)===theme);
    if(!t)continue;
    const p=G.ROOMS[t.id][n].props.find(v=>v.lock?.id===id),l=p.lock;
    const label=G.Studies186.info(key)?'관찰 대조하기':l.button||'자물쇠 풀기';
    const fresh=(earlyReceipt=false)=>{
      store.clear(); G.Save.load();
      assert.ok(G.Themes.choose([t.id,...themes.filter(v=>v!==t).slice(0,2).map(v=>v.id)]));
      const progress=G.Save.theme(t.id);
      for(const m of G.ROOM_INDEX[t.id]){
        if(m===n)break;
        progress.cleared[m]={stars:5,hints:0};
      }
      if(key==='15.7.shop'){
        // Arrive by the real telephone route before testing the receipt gate.
        enter(t.id,n);
        if(earlyReceipt)walk(G,key,readModal,undefined,'receipt');
        roundTrip();enter(t.id,4);
        walk(G,key,readModal,undefined,'ando:1');
        roundTrip();enter(t.id,n);
        walk(G,key,readModal,undefined,'phone0:ando-reply');
        assert.ok(G.Play.cond(p.if),key+' phone not available');
        roundTrip();
      }
      return enter(t.id,n);
    };
    const resume=()=>{roundTrip();return enter(t.id,n)};
    function inspect(live){
      const c=G.Play.cur,st=c.st;
      reset();st.held=null;
      assert.equal(G.Play.lockReady(p),live,key+' ready');
      G.Play.examine(p);
      const modal=readModal(),button=modal.actions.find(a=>a.label===label);
      assert.ok(!opened(),key+' launched on inspection');
      assert.equal(!!button,live,key+' button');
      assert.equal(modal.html.includes(l.need.say),!live,key+' wait line');
      if(live){
        if(l.need.anySeen)assert.notEqual(G.Play.todoOf()?.p,p,key+' one trace is not the whole case');
        button.onClick();
        assert.equal(opened(),l,key+' wrong destination');
      }else{
        assert.ok(!st.locks[id]&&!st.flags[id+'_open']&&!st.wrong,key+' altered progress');
        assert.equal(G.Play.lockReady(p),false,key+' self-unlock');
        assert.notEqual(G.Play.todoOf()?.p,p,key+' premature todo');
        prefixes++;
      }
      const hints=st.hints;
      G.Guidance.focus(c,id);
      const title=G.Guidance.place(c,p);
      assert.equal(G.Guidance.target(c),id,key);
      for(const a of [l.answer].flat()){
        const part=norm(a);
        const line=norm([l.need.say,l.todo||'',title].join(' '));
        if(part.length>1||/^\d+$/.test(part))assert.ok(!line.includes(part),key+' answer in cues');
      }
      for(const k of [1,2,3]){
        st.hints=k;G.Play.hint();
        const h=readModal();
        assert.ok(h.html.includes(G.Guidance.forRoom(c)[k-1]),key+' lost hint');
        assert.equal(h.actions.some(a=>a.label==='조작 시범'),live,key+' premature demo');
        if(!live)assert.ok(!h.actions.some(a=>a.label.includes('🔒'))&&!h.html.includes('hint-where'),key+' early route');
      }
      st.hints=hints;
    }
    if(key==='01.2.card'){
      const old=fresh();
      // One-shot testimony earned in an old save, before the current card set.
      old.st.inv.push('jtale');old.st.flags.got_jtale=true;
      G.Play.examine(old.stage.props.find(o=>o.id==='lavdoor'));
      readModal().actions.find(a=>a.label===old.stage.props.find(o=>o.id==='lavdoor').actions[0].label).onClick();
      G.Play.examine(old.stage.props.find(o=>o.id==='dust'));
      const testimony=old.stage.items.jtale;
      G.Play.itemAct('jtale',testimony.actions[0]);
      G.Play.examine(old.stage.props.find(o=>o.id==='vwin'));
      resume();inspect(false);
      G.Play.itemAct('jtale',testimony.actions[1]);
      G.Play.examine(old.stage.props.find(o=>o.id==='vwin'));
      resume();inspect(true);
    }
    fresh();
    walk(G,key,readModal,()=>{inspect(false);resume()});
    inspect(true);
    resume();inspect(true);
    if(recent[key]){
      // First meet the evidence, then approach the conclusion after reload.
      fresh();walk(G,key,readModal);resume();inspect(true);
      for(const route of [insufficient[key]].flat()){
        fresh();walk(G,key,readModal,undefined,route);inspect(false);resume();inspect(false);rejected++;
      }
      early++;
      for(const route of alternate[key]||[]){
        fresh();walk(G,key,readModal,undefined,route);resume();inspect(true);others++;
      }
      if(l.need.observe){
        const legacy=fresh();
        legacy.st.seen[l.need.observe.at]=true;
        // An old sighting replaces only the old action, not the other clue.
        const followUp={'15.0.where':'ticket','16.7.nikai':'degoushi'}[key];
        if(followUp){
          resume();inspect(false);
          walk(G,key,readModal,undefined,followUp);
        }
        resume();inspect(true);oldSeen++;
      }
      if(key==='15.7.shop'){
        // Reading the original paper before leaving to speak with the witness
        // must work just as well as getting it when the call is over.
        fresh(true);resume();inspect(true);
      }
      if(key==='12.9.where'){
        fresh();walk(G,key,readModal);
        const progress=G.Save.theme(t.id);
        for(const m of [9,10])progress.cleared[m]={stars:5,hints:0};
        roundTrip();
        const next=enter(t.id,11), packet=next.stage.props.find(x=>x.id==='packet');
        assert.ok(next.st.inv.includes('marie')&&G.Play.cond(packet.if));
        G.Play.examine(packet);
        const back=packet.actions.find(a=>a.revisit===3);
        assert.ok(readModal().actions.some(a=>a.label===back.label),'no return route with notebook');
      }
    }
    let c=fresh();
    // The prior version already offered the question. Keep its saved picks,
    // counts and eligible hint level, even without any new observation.
    const state={wrong:1,total:1,heats:0,until:0,draft:[null],hand:[null]};
    if(l.type==='choice')state.hand[0]=state.draft[0]=(l.slotOptions?.[0]||l.options)[0];
    c.st.locks[id]=state;c.st.hints=2;c.st.wrong=1;
    c=resume();inspect(true);
    assert.equal(JSON.stringify(c.st.locks[id]),JSON.stringify(state),key+' lost draft');
    assert.equal(c.st.hints,2);assert.equal(c.st.wrong,1);
    c.st.flags[id+'_open']=true;delete c.st.locks[id];
    c=resume();assert.equal(G.Play.lockReady(p),false,key+' solved lock');
    reset();G.Play.examine(p);
    assert.ok(!opened()&&!readModal().html.includes(l.need.say),key+' re-locked solved game');
    count++;
  }
  // Both binary questions already include the observation. Do not turn
  // either into a mandatory survey of every other object in the room.
  const main14=themes.find(v=>v.id.startsWith('14-'));
  if(main14)for(const [n,id] of [[14,'trapl'],[18,'cut']]){
    const t=main14;
    store.clear();G.Save.load();G.Themes.choose([t.id,...themes.filter(v=>v!==t).slice(0,2).map(v=>v.id)]);
    for(const m of G.ROOM_INDEX[t.id]){
      if(m===n)break;
      G.Save.theme(t.id).cleared[m]={stars:5,hints:0};
    }
    const c=enter(t.id,n),p=c.stage.props.find(o=>o.lock?.id===id);
    if(id==='trapl'){
      assert.equal(G.Play.cond(p.if),false);
      walk(G,id,readModal,undefined,'rocks:0');
      assert.equal(G.Play.cond(p.if),false);
      roundTrip();enter(t.id,n);
      walk(G,id,readModal,undefined,'trap0:0');
      roundTrip();enter(t.id,n);
      assert.ok(G.Play.cond(p.if));
    }
    reset();assert.ok(G.Play.lockReady(p));
    G.Play.examine(p);
    assert.ok(readModal().html.includes(p.look));
    const label=id==='cut'?'관찰 대조하기':p.lock.button;
    readModal().actions.find(a=>a.label===label).onClick();
    assert.equal(opened(),p.lock);
  }
  if(main14)console.log('191 both binary observation routes, including phase save, passed');
  if(themes.some(t=>t.id.startsWith('15-')))console.log('191 receipt before the phone call, passed');
  for(const [theme,n,id] of [['14',2,'wound'],['17',3,'up']]){
    const t=themes.find(v=>v.id.slice(0,2)===theme);
    if(!t)continue;
    store.clear();G.Save.load();G.Themes.choose([t.id,...themes.filter(v=>v!==t).slice(0,2).map(v=>v.id)]);
    for(const m of G.ROOM_INDEX[t.id]){
      if(m===n)break;
      G.Save.theme(t.id).cleared[m]={stars:5,hints:0};
    }
    const c=enter(t.id,n),p=c.stage.props.find(o=>o.lock?.id===id);
    // P197 moved these questions behind the knife and the landlady.
    // Keep the original inspection readable before and after that step.
    const key=theme+'.'+n+'.'+id;
    assert.ok(p.lock.need&&!G.Play.lockReady(p),key+' missing observation gate');
    G.Play.examine(p);assert.ok(readModal().html.includes(p.look),key+' lost first look');
    walk(G,key,readModal);roundTrip();enter(t.id,n);
    assert.ok(G.Play.lockReady(p),key+' missing after observation');
    G.Play.examine(p);assert.ok(readModal().html.includes(p.look),key+' lost second look');
    priorImmediate++;
  }
  assert.deepEqual([count,early,rejected,others,oldSeen,priorImmediate],
    themes.length===19?[51,34,51,31,8,2]:[24,14,23,14,4,1]);
  console.log('197 first evidence',early,'insufficient',rejected,'alternate',others,'legacy sightings',oldSeen,'newly gated',priorImmediate);
  console.log('evidence',count,'minimal routes + drafts + solved saves,',prefixes,'pending prefixes');
}
module.exports={paths,walk,audit};
