// Run through check_passage188.cjs <app> <trace.json> --evidence.
// Minimal routes are independent of the lock predicates. Every step must
// exist on a real menu, every prefix must still withhold the conclusion.
const assert=require('node:assert/strict');
const recent={
  '01.7.inn':'counter:0 fire:0 bag:watch:1 cat',
  '03.7.inside':'crack:mylamp',
  '04.6.plan':'shizuko:0',
  '12.9.where':'page:take',
  '13.2.knights':'kn_l:0',
  '15.0.where':'oldman:0',
  '16.5.uraguchi':'door:0',
  '16.7.nikai':'uramado:0',
  '18.4.ch2':'yomisugi:0',
  '18.5.tamao':'yae:0',
};
// Different first observations, including turning the clock back, moving
// furniture back and closing the door. No earlier attempt at a lock.
const alternate={
  '01.7.inn':['counter:0 fire:0 bag:watch:2 cat bag:watch:3'],
  '03.7.inside':['z3:mylamp'],
  '13.2.knights':['anatomy','kn_l:0 kn_l2:0'],
  '15.0.where':['bundle:0'],
  '16.5.uraguchi':['door:0 door:1'],
};
const insufficient={
  '01.7.inn':'counter:0 fire:0 bag:watch:0 win',
  '03.7.inside':'crack',
  '04.6.plan':'shizuko',
  '12.9.where':'page',
  '13.2.knights':'kn_l',
  '15.0.where':'oldman:1 ticket',
  '16.5.uraguchi':'door',
  '16.7.nikai':'uramado',
  '18.4.ch2':'yomisugi',
  '18.5.tamao':'yae:1',
};
const paths={
  ...recent,
  '01.2.card':'sabots:0 lavdoor:0 dust vwin',
  '01.6.larsan6':'cane:0',
  '04.0.note':'ccase:0 woman:0',
  '04.8.owner':'driver:2 driver:1',
  '05.12.reread':'esc:0 mabel:0',
  '07.1.draw':'hatsuyo:0',
  '07.7.cipher':'moroto:0 bust:0 bust:1 bag:keizu',
  '08.0.note0':'benchB:take',
  '09.2.ada1':'bed:0',
  '10.0.log':'watchprop:take window:watch window:2',
  '11.1.genkan1':'musume:0',
  '11.8.memo8':'hyou',
  '12.2.climber':'stair:0',
  '12.5.sample':'nt:0 nt:2',
  '12.10.south':'letter:0',
  '14.9.drop':'entry:0',
  '14.10.dagger':'chair:0',
  '14.13.pil':'pildamp:take',
  '15.10.where':'desk:1 desk:0 combine:sheet:pencil',
  '15.11.train':'window',
  '17.0.who':'phone:0',
  '18.1.guests':'kazuma:0',
  '19.3.mirror':'box:1',
};
function walk(G,key,readModal,checkpoint=()=>{},steps=paths[key]){
  for(const step of steps.split(' ')){
    const c=G.Play.cur,[prop,action,b]=step.split(':');
    const check=o=>o&&(!o.if||G.Play.cond(o.if));
    checkpoint(step);
    c.st.held=null;
    if(prop==='combine'){
      assert.ok([action,b].every(id=>c.st.inv.includes(id)),key);
      G.Bag.combine(action,b);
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
  let count=0,prefixes=0,early=0,others=0,oldSeen=0,immediate=0;
  const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  for(const [key] of Object.entries(paths)){
    const [theme,num,id]=key.split('.'),n=Number(num);
    const t=themes.find(v=>v.id.slice(0,2)===theme);
    if(!t)continue;
    const p=G.ROOMS[t.id][n].props.find(v=>v.lock?.id===id),l=p.lock;
    const label=G.Studies186.info(key)?'관찰 대조하기':l.button||'자물쇠 풀기';
    const fresh=()=>{
      store.clear(); G.Save.load();
      assert.ok(G.Themes.choose([t.id,...themes.filter(v=>v!==t).slice(0,2).map(v=>v.id)]));
      const progress=G.Save.theme(t.id);
      for(const m of G.ROOM_INDEX[t.id]){
        if(m===n)break;
        progress.cleared[m]={stars:5,hints:0};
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
      fresh();walk(G,key,readModal,undefined,insufficient[key]);resume();inspect(false);
      early++;
      for(const route of alternate[key]||[]){
        fresh();walk(G,key,readModal,undefined,route);resume();inspect(true);others++;
      }
      if(l.need.observe){
        const legacy=fresh();
        legacy.st.seen[l.need.observe.at]=true;
        resume();inspect(true);oldSeen++;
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
  for(const [theme,n,id] of [['14',2,'wound'],['17',3,'up']]){
    const t=themes.find(v=>v.id.slice(0,2)===theme);
    if(!t)continue;
    store.clear();G.Save.load();G.Themes.choose([t.id,...themes.filter(v=>v!==t).slice(0,2).map(v=>v.id)]);
    for(const m of G.ROOM_INDEX[t.id]){
      if(m===n)break;
      G.Save.theme(t.id).cleared[m]={stars:5,hints:0};
    }
    const c=enter(t.id,n),p=c.stage.props.find(o=>o.lock?.id===id);
    assert.ok(G.Play.lockReady(p)&&!p.lock.need);
    G.Play.examine(p);assert.ok(readModal().html.includes(p.look));
    immediate++;
  }
  assert.deepEqual([count,early,others,oldSeen,immediate],themes.length===19?[33,10,6,6,2]:[19,5,2,2,1]);
  console.log('190 first evidence / insufficient',early,'alternate',others,'legacy sightings',oldSeen,'immediate',immediate);
  console.log('evidence',count,'minimal routes + drafts + solved saves,',prefixes,'pending prefixes');
}
module.exports={paths,walk,audit};
