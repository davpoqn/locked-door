// 첫 출근은 같은 방 묶음의 1번만 사용한다. 미완료 우편마차의 기록은 남긴다.
window.G=window.G||{};
G.Tutorial=(()=>{
  const id='00-tutorial',book=()=>G.Save.theme(id);
  let active=false;
  function start(){
    active=true;
    const t=book(),s=G.Save.data;
    if(!s.tutorial)s.tutorial='started';
    if(!t.states[1])t.office19={};
    t.office19||={};
    if(t.office19.key){
      if(!t.bag.inv.includes('key'))t.bag.inv.push('key');
      if(t.office19.key==='held')t.bag.held='key';
      delete t.office19.key;
    }
    G.Save.persist();G.Play.start(id,1);
  }
  function clearOffice(){
    const t=book();
    delete t.office19;delete t.states[1];
    t.journal=t.journal.filter(e=>e.n!==1);
    t.bag.inv=t.bag.inv.filter(x=>x!=='key');
    if(t.bag.held==='key')t.bag.held=null;
  }
  function stop(){active=false;G.Post.tip('')}
  function skip(){
    stop();
    if(G.Save.data.tutorial!=='done')G.Save.data.tutorial='skipped';
    G.Save.persist();
    if(G.Inspect.open)G.Inspect.close();
    if(G.UI.isOpen())G.UI.hide();
    G.Play.leave();
  }
  function finish(){
    stop();clearOffice();
    G.Save.data.tutorial='done';
    G.Post.confident();G.Save.persist();G.FX?.solve();
    G.UI.modal({title:'첫 출근',html:'<p>서재에서 선생님이 기다리고 있다.</p><div class="paper">“열쇠는 직접 찾아야 오래 기억하지. 자, 들어오게.”</div>',
      actions:[{label:'서재로',primary:true}],close:()=>G.Screens.show('library')});
  }
  function guidance(st,m){
    if(st.flags.door_open)return '열린 문을 눌러 서재로 나가세요.';
    if(st.held==='key')return '열쇠를 든 채 사무소 문을 누르세요.';
    if(st.flags.drawer)return '사무소 문에 놋쇠 열쇠를 써 보세요.';
    return G.Post.field(m,true)||(!st.seen.letter?'책상 위의 쪽지를 누르세요.':
      !st.seen.vase?'창가의 도자기 단지를 누르세요.':
      !st.seen.clock?'벽시계를 눌러 바늘을 살펴보세요.':
      '책상을 눌러 서랍의 다이얼을 맞추세요.');
  }
  function tick(c){
    if(!active||c?.themeId!==id||c.n!==1)return;
    const m=book().office19;
    G.Post.track(c,m);
    const {st}=c;
    const target=st.flags.door_open||st.flags.drawer||st.held==='key'?'door':
      G.Post.field(m,true)?null:
      !st.seen.letter?'letter':!st.seen.vase?'vase':!st.seen.clock?'clock':'desk';
    const walk={letter:'쪽지가 있는 책상으로',vase:'창가의 단지에',clock:'벽시계에',desk:'선생님 책상으로',door:'사무소 문에'};
    const text=target&&!G.Space.practiceClose(target)?walk[target]+' 가까이 다가가세요.':guidance(st,m);
    G.Post.coach(c,text,target,true);
  }
  function offer(){
    if(G.Save.data.postLesson==='done')return false;
    G.Post.start();return true;
  }
  return {start,stop,skip,finish,offer,tick,id,get active(){return active}};
})();
