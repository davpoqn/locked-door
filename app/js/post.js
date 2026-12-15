// The folded timetable remains the pickup marker for saves from build 179.
window.G = window.G || {};
G.Post = (() => {
  const id='00-tutorial';
  const isCase=c=>c?.themeId===id&&(c.n===2||c.n===3);
  const hasKey=c=>!!(c.n===2?c.st:G.Save.theme(id).states[2])?.seen?.slip;
  const key='<svg width="62" height="26" viewBox="0 0 84 34" aria-hidden="true" style="vertical-align:middle"><path d="M31 17H77M73 17V29M61 17V25" stroke="#6c4920" stroke-width="7"/><circle cx="18" cy="17" r="13" fill="none" stroke="#6c4920" stroke-width="5"/><path d="M31 15H77M7 14Q18 -5 29 14" fill="none" stroke="#d59a39" stroke-width="2"/></svg>';
  let card,last;
  function start(){
    const save=G.Save.data;
    if(save.postLesson==='done')G.Save.resetTheme(id);
    else{save.postLesson='started';delete save.mailStep;G.Save.persist()}
    const saveRoom=G.Save.theme(id),rooms=saveRoom.states;
    // Replace retired clock-puzzle notes only in an unfinished practice save.
    if(rooms[2]?.seen?.slip&&!saveRoom.keyLesson){
      saveRoom.journal=[{k:'2:slip:',n:2,name:'초록 벤치의 운행표',text:'운행표 안에 음표가 새겨진 황동 열쇠가 있었다.'}];
    }
    saveRoom.keyLesson=true;G.Save.persist();
    last='';
    G.Play.start(id,rooms[2]?.seen?.slip&&rooms[3]?3:2);
  }
  function guide(c){
    if(c.n===3)return [3,'<b>책상</b>을 눌러 황동 열쇠를 써 보세요.'];
    if(hasKey(c))return [2,'열쇠를 챙겼어요. <b>분류실 문</b>을 누르세요.'];
    return [1,'<b>초록 벤치</b>를 눌러 조사하세요. 왼쪽 스틱을 밀면 걸어요.'];
  }
  function tick(c){
    if(!isCase(c))return;
    if(!card){
      card=document.createElement('div');
      card.id='post-guide';
      card.innerHTML='<small></small><p aria-live="polite"></p><button type="button">서재로</button>';
      card.querySelector('button').onclick=()=>G.Play.leave();
      document.getElementById('screen-play').appendChild(card);
    }
    card.hidden=!!(G.UI.blocking()||G.Menu?.isOpen||G.Space.magOn);
    if(card.hidden)return;
    const [n,text]=guide(c);
    if(last!==text){
      last=text;
      card.querySelector('small').textContent='연습 '+n+'/3';
      card.querySelector('p').innerHTML=text;
    }
  }
  function interact(c,p,solve){
    if(!isCase(c))return false;
    G.Save.persist();
    if(c.n===2&&p.id==='slip'){
      G.UI.modal({title:'초록 벤치',html:'<p>'+p.look+'</p><div class="paper">'+key+'　황동 열쇠</div>',
        focus:p,actions:[{label:'주머니에 넣기',primary:true}]});
    }else if(c.n===2&&p.id==='entry'){
      if(hasKey(c))G.Play.start(id,3);
      else G.UI.modal({title:'분류실 문',html:'<p>바스락. 초록 벤치 위에서 종이 한 장이 바람에 나부낀다.</p>',focus:p,actions:[{label:'돌아가기',primary:true}]});
    }else if(c.n===3&&p.id==='ledger'){
      if(!hasKey(c)){G.Play.start(id,2);return true}
      G.UI.modal({title:'책상 서랍',focus:p,html:'<p>'+p.look+'</p>',actions:[{
        label:key+'　황동 열쇠로 열기',primary:true,onClick:()=>{
          if(G.Play.cur!==c||!hasKey(c))return;
          G.Sound?.play('keyturn');
          solve(p);
        }
      }]});
    }else return false;
    return true;
  }
  function notes(c){
    const notes=G.Save.theme(id).journal||[];
    G.UI.modal({title:'추리 수첩',html:notes.map(e=>'<p><b>'+G.UI.esc(e.name)+'</b><br>'+G.UI.esc(e.text)+'</p>').join('')||'<p>조사한 물건이 여기에 기록돼요.</p>',
      actions:[{label:'닫기',primary:true}]});
  }
  function help(c){
    const next=c.n===3?'주머니에서 챙긴 물건의 모양과 방 안에서 잠겨 있는 곳을 비교해 보세요.':
      hasKey(c)?'이제 안에서 편지를 분류하는 곳으로 건너갈 길을 찾아보세요.':
      '사람이 앉았다 간 자리에서 바람에 들리는 종이를 찾아보세요.';
    G.UI.modal({title:'다음 한 걸음',html:'<p>'+next+'</p>',actions:[{label:'계속 조사',primary:true}]});
  }
  function exit(done){
    if(card)card.hidden=true;
    if(done){G.Save.data.postLesson='done';delete G.Save.data.mailStep}
    G.Save.persist();
    if(G.Save.data.postLesson==='done')G.Save.resetTheme(id);
    if(!done)return G.Screens.show('library');
    G.FX?.solve();
    G.UI.modal({title:'첫 사건 해결 · 마지막 우편마차',
      html:'<p>철컥. 서랍에서 찾은 악보 첫 장에 짧은 편지가 있다.</p><div class="paper">첫 무대에 서는 딸에게.\n떨리면 맨 앞줄을 보렴. 아빠가 앉아 있을게.</div><p>첫 음이 울리기 전, 소녀는 맨 앞줄을 보고 웃었다.</p>',
      close:()=>{G.Screens.afterPractice=true;G.Screens.show('library')},
      actions:[{label:G.Themes.picksLeft()?'책 고르기':'서재로',primary:true}]});
  }
  return {isCase,hasKey,start,interact,tick,notes,help,exit};
})();
