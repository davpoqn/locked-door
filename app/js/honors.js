// 난이도는 책의 고정값. 평점은 각 공간에서 실제로 연 힌트를 합산한다.
window.G=window.G||{};
G.Honors=(()=>{
  const books=()=>G.CATALOG.filter(t=>!t.tutorial&&!t.legacy);
  const points=h=>h===0?5:h===1?4.5:Math.max(1,6-h);
  const esc=s=>G.UI.esc(String(s));
  const level=t=>'<span class="hon-level" aria-label="난이도 '+t.diff+'단계">난이도 <b>'+'★'.repeat(t.diff)+'☆'.repeat(5-t.diff)+'</b></span>';
  const count=r=>Math.max(0,Math.floor(Number(r?.hints)||0));
  function summary(t){
    const s=G.Save.theme(t.id);
    let hints=0,done=0;
    for(const {n} of t.rooms){
      const r=s.cleared[n];
      if(r)done++;
      hints+=count(r||s.states?.[n]);
    }
    return {hints,done,total:t.rooms.length,score:points(hints)};
  }
  function stars(score){
    const pieces=Array.from({length:5},(_,i)=>'<i style="--fill:'+Math.min(100,Math.max(0,(score-i)*100))+'%;--n:'+i+'">★</i>').join('');
    return '<span class="hon-stars" aria-hidden="true">'+pieces+'</span> <b>'+score+'점</b>';
  }
  function hint(c){
    const t=books().find(x=>x.id===c.themeId);
    if(!t)return '';
    const s=summary(t),fixed=G.Save.theme(t.id).cleared[c.n];
    return '<div class="hon-hint">'+(fixed?'이미 해결한 공간입니다. 기록은 유지됩니다.':
      '이 책에서 연 힌트 '+s.hints+'개 · 현재 '+s.score+'점'+
      (c.st.hints<(G.Guidance?.forRoom(c) || c.stage.hints || []).length?' → 다음 힌트 사용 시 '+points(s.hints+1)+'점':''))+
      '<small>같은 힌트를 다시 읽거나 틀려도 감점되지 않아요.</small></div>';
  }
  function record(t){
    if(t.legacy||t.tutorial)return '';
    const s=summary(t);
    return '<dt>평점</dt><dd class="hon-score">'+stars(s.score)+'<br>'+ (s.hints?'힌트 '+s.hints+'개 사용':'힌트 없이 완주')+'</dd>';
  }
  // Only use after the puzzle has been solved. Keep the full deduction optional.
  function recap(lock){
    if(!lock?.log)return '';
    const chain=Array.isArray(lock.answer)?lock.answer.map((x,i)=>'<span><small>'+esc(lock.labels[i])+'</small>'+esc(x)+'</span>').join(''):'';
    return '<details class="hon-trace"><summary>내가 밝혀낸 사실</summary>'+
      (chain?'<div>'+chain+'</div>':'')+'<p>'+esc(lock.log)+'</p></details>';
  }
  function result(t,n){
    if(!t||t.tutorial||t.legacy)return '';
    const s=summary(t),last=s.done===s.total;
    const r=G.Save.theme(t.id).cleared[n],room=count(r);
    return '<div class="hon-result" role="status"><div class="hon-seal">'+(last?'완결':'해결')+'</div><div><strong>'+esc(t.title)+' · '+s.done+' / '+s.total+'곳</strong>'+
      '<div class="hon-rail"><i style="--from:'+100*(s.done-1)/s.total+'%;width:'+100*s.done/s.total+'%"></i></div>'+
      '<div class="hon-score">'+(last?'최종':'현재')+' '+stars(s.score)+'</div><small>'+
      (last?'탐정 약장 획득 · 누적 힌트 '+s.hints+'개':(room?'이곳 힌트 '+room+'개':'이곳은 혼자 해결')+' · 누적 힌트 '+s.hints+'개')+'</small></div></div>';
  }
  function chosen(m){
    const earned=m.books.filter((_,i)=>m.earned(i));
    return earned.find(t=>t.id===G.Save.data.lapel)||earned.sort((a,b)=>(G.Save.theme(b.id).solved?.at||0)-(G.Save.theme(a.id).solved?.at||0))[0];
  }
  function collection(){
    const m=G.Medal.progress(),list=books();
    const wearing=chosen(m);
    const dlg=document.createElement('dialog');dlg.className='hon-case';
    dlg.setAttribute('aria-label','탐정 약장 보관함');
    dlg.innerHTML='<header><div>사건 기록부<small>도장 '+m.count+' / '+m.total+' · '+(m.season?'명탐정 훈장 획득':'전권 해결 시 명탐정 훈장')+'</small></div><button type="button" aria-label="닫기">✕</button></header>'+
      '<div class="pin-stage"></div>'+
      '<details><summary>평점은 어떻게 매기나요?</summary><p>한 권에서 새로 연 힌트를 합산합니다. 0개 5점 · 1개 4.5점 · 2개 4점 · 3개 3점 · 4개 2점 · 5개 이상 1점. 난이도와 오답 횟수는 평점에 영향을 주지 않습니다.</p></details>'+
      list.map((t,i)=>{
        const s=summary(t),won=m.earned(i);
        const glyph=G.Insignia.svg(t,'width="86" height="44" aria-hidden="true"');
        const tag=won?'button':'article';
        return '<'+tag+' class="pin-row '+(won?'awarded':'')+'" '+(won?'type="button" data-pin="'+i+'"':'')+'>'+
          glyph+'<span><b>'+esc(t.title)+'</b><small>'+level(t)+'</small></span><span>'+(won?'해결 · '+s.score+'점':s.done+' / '+s.total+'곳')+
          '<small>'+(won?(!s.hints?'무힌트 완주':'힌트 '+s.hints+'개'):'미획득')+'</small></span></'+tag+'>';
      }).join('');
    document.body.appendChild(dlg);
    G.FrontRow?.attach(dlg);
    dlg.querySelector('header button').onclick=()=>dlg.close();
    const stage=dlg.querySelector('.pin-stage');
    function exhibit(t){
      if(!t){
        stage.innerHTML='<small>첫 사건을 해결하면 약장을 받을 수 있어요.</small>';
        return;
      }
      const active=chosen(m)?.id===t.id;
      stage.innerHTML=G.Insignia.svg(t,'aria-hidden="true"')+'<b>'+esc(G.Insignia.title(t))+'</b><small>'+esc(G.Themes.get(t.id).title)+'</small>'+
        '<button type="button" '+(active?'disabled':'')+'>'+(active?'✓ 코트에 착용 중':'코트에 달기')+'</button>';
      stage.querySelector('button').onclick=()=>{
        G.Save.data.lapel=t.id;G.Save.persist();G.FX?.noted(stage);
        G.Library3D.refreshHero();exhibit(t);
      };
      dlg.querySelectorAll('[data-pin]').forEach(b=>b.setAttribute('aria-pressed',String(m.books[+b.dataset.pin].id===t.id)));
    }
    exhibit(wearing);
    for(const btn of dlg.querySelectorAll('[data-pin]'))btn.onclick=()=>{exhibit(m.books[+btn.dataset.pin]);dlg.scrollTop=0;stage.querySelector('button:not(:disabled)')?.focus({preventScroll:true})};
    dlg.onclose=()=>dlg.remove();
    dlg.onkeydown=e=>e.stopPropagation();
    dlg.showModal();
  }
  // VRM 0.x의 앞은 로컬 -Z. 코트의 곡면을 따라 선택한 약장을 달고 보행 중에도 가슴뼈에 고정한다.
  const racks=new WeakMap();
  function dress(v,kind){
    if(!v||!G.Save.data||!G.Themes||!G.Medal)return;
    const chest=v.humanoid.getBoneNode('chest');if(!chest)return;
    const m=G.Medal.progress(),old=racks.get(chest);
    const selected=chosen(m),key=m.key+':'+(selected?.id||'');
    if(old?.key===key)return;
    if(old){chest.remove(old.mesh);old.mesh.geometry.dispose();old.mesh.material.map.dispose();old.mesh.material.dispose();racks.delete(chest)}
    if(!m.count)return;
    const cv=document.createElement('canvas');cv.width=512;cv.height=480;
    const x=cv.getContext('2d'),female=kind==='f';
    const img=new Image();
    if(m.season){
      x.fillStyle='#ab3624';x.fillRect(187,332,138,54);
      x.beginPath();for(let k=0;k<20;k++){const a=k*Math.PI/10,r=k%2?49:68;x.lineTo(256+Math.sin(a)*r,407+Math.cos(a)*r)}
      x.fillStyle='#ffcb55';x.fill();x.fillStyle='#88311c';x.beginPath();x.arc(256,407,32,0,Math.PI*2);x.fill();
      x.fillStyle='#ffeabe';x.font='50px serif';x.textAlign='center';x.fillText('★',256,424);
    }
    const map=new THREE.CanvasTexture(cv);map.anisotropy=4;
    const geo=new THREE.PlaneGeometry(.096,.09,1,12),a=geo.attributes.position;
    for(let i=0;i<a.count;i++){const y=a.getY(i);a.setZ(i,-Math.max(0,y-.012)*(female?.83:.31))}
    const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map,alphaTest:.3,toneMapped:false}));
    mesh.rotation.y=Math.PI;mesh.position.set(female?-.067:-.082,female?.103:.106,female?-.126:-.146);
    mesh.name='detective-ribbons';mesh.userData.pin=selected.id;mesh.userData.hero=true;mesh.raycast=()=>{};
    chest.add(mesh);racks.set(chest,{key,mesh});
    img.onload=()=>{
      if(racks.get(chest)?.mesh!==mesh)return;
      x.drawImage(img,0,36,512,250);map.needsUpdate=true;
    };
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(G.Insignia.svg(selected,'width="512" height="250"'));
  }
  return {recap,points,summary,stars,level,record,result,hint,dress,collection};
})();
