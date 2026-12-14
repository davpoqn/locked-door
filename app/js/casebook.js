// All optional. Never set puzzle flags or count an interview as a required hint.
window.G = window.G || {};
G.Casebook = (() => {
  const key = c => c.themeId.slice(0,2) + '.' + c.n;
  const data = c => c && G.caseData[key(c)];
  const active = c => c?.metric && G.CATALOG.some(t => t.id === c.themeId);
  const esc = s => G.UI.esc(String(s || ''));
  const save = c => G.Save.theme(c.themeId);
  const known = (c,id) => !!(c.st.seen?.[id] || c.st.astra?.[id]?.seen);
  const item = (c,id) => c.stage.props.find(p => p.id === id);
  const caption = (c,id) => {
    const r = (save(c).journal || []).find(e=>e.n===c.n && e.k?.split(':')[1]===id);
    return r?.name || item(c,id)?.name || '조사 지점';
  };

  // Expose only the current room's sources. A flag-dependent object must actually be in view.
  function visible(c,id) {
    return G.Play.cur === c && G.Space?.debug?.entries?.some(e=>e.id===id && e.visible && e.group?.visible);
  }
  function rules(c) {
    const d = data(c);
    if (!d?.pair) return [];
    const names = d.pair.map(id=>known(c,id) ? caption(c,id) : '미확인');
    return [[d.pair.join(' '), names[0]===names[1] ? (names[0]==='미확인' ? '이곳에서 함께 살펴볼 기록 두 가지는?' : names[0]+' · 두 시점 사이에 무엇이 달라졌을까?') : names.join('  ×  ') + ' · 두 기록의 관계는?', d.h]];
  }
  function progress(c) {
    const t = G.Themes.get(c.themeId), s=save(c);
    const done=t.rooms.filter(r=>s.cleared[r.n]).length;
    const joined=t.rooms.filter(r=>Object.keys(s.states?.[r.n]?.deductions||{}).length).length;
    return {total:t.rooms.length, done, joined, pct:Math.round(100*done/t.rooms.length)};
  }
  function actions(c,p,arr) {
    if (!active(c)) return;
    const v=data(c)?.voice;
    if (v && v[0] === p.id) arr.push({label:c.st.interview?'진술 다시 듣기':'증거 제시', onClick:()=>interview(c)});
    const need=G.Inquiry.rules(c).some(([ids])=>ids.split(' ').includes(p.id));
    if (need && G.Inquiry.rules(c).some(([ids])=>ids.split(' ').every(id=>known(c,id))))
      arr.push({label:'수첩에서 대조', onClick:()=>G.Inquiry.open(c)});
  }
  function interview(c) {
    const v=data(c)?.voice;
    if (!v || !known(c,v[0])) return;
    const [who,proof,name,ask,reply,fact]=v;
    const rows=G.Inquiry.entries(c).filter(([id])=>id!==who);
    const back={label:'추리 수첩',onClick:()=>G.Inquiry.open(c)};
    if (c.st.interview) return G.UI.modal({title:name+' · 추가 진술',
      html:'<div class="cb-dialog"><small>제시한 증거 · '+esc(caption(c,proof))+'</small><p>'+esc(ask)+'</p><blockquote>“'+esc(reply)+'”</blockquote><p class="cb-seal">✓ '+esc(fact)+'</p></div>',
      actions:[back,{label:'계속 조사',primary:true}]});
    G.UI.modal({title:name+' · 증거 제시',html:'<p>'+esc(ask)+'</p><p>이 질문과 관련된 현장 기록을 한 장 보여 주세요.</p>'+
      '<div class="cb-proof">'+rows.map(([,r],i)=>'<button type="button" data-proof="'+i+'">'+esc(r.name)+'</button>').join('')+'</div>'+
      '<p role="status" class="cb-reply">'+(known(c,proof)?'':'아직 현장에서 확인하지 못한 근거가 있어요.')+'</p>',
      actions:[back,{label:'현장으로'}],after:body=>{
        body.querySelectorAll('[data-proof]').forEach((b,i)=>b.onclick=()=>{
          if(c!==G.Play.cur) return;
          if(rows[i][0]!==proof){
            b.disabled=true;
            const msg=body.querySelector('.cb-reply');
            msg.textContent='이 기록으로는 질문의 핵심을 확인하기 어렵다. '+(known(c,proof)?'다른 기록을 제시해 보자.':'현장을 더 조사하자.');
            msg.scrollIntoView({block:'nearest'}); G.FX.tick();return;
          }
          if(item(c,who)?.model==='common:person')react(item(c,who));
          c.st.interview=true;G.Save.persist();G.FX.noted(b);interview(c);
        });
      }});
  }
  function prior(c) {
    if (!active(c)) return '';
    const s=save(c), t=G.Themes.get(c.themeId), pages=[];
    for(const room of t.rooms){
      if(room.n===c.n) continue;
      const st=s.states?.[room.n];
      if(!st || (!st.interview && !st.deductions)) continue;
      const other={themeId:t.id,n:room.n,st,stage:G.ROOMS[t.id]?.[room.n]};
      const lines=[];
      const d=data(other);
      if(d?.pair){
        if(st.deductions?.[d.pair.join(' ')]) lines.push(d.h);
      } else for(const [id,,text] of G.Inquiry.rules(other)) if(st.deductions?.[id]) lines.push(text);
      if(d?.voice && st.interview) lines.push(d.voice[2]+' · '+d.voice[5]);
      if(lines.length) pages.push('<h4>'+esc(room.title)+'</h4>'+lines.map(s=>'<p>'+esc(s)+'</p>').join(''));
    }
    return pages.length?'<details><summary>다른 공간에서 밝힌 사실 · '+pages.length+'곳</summary>'+pages.join('')+'</details>':'';
  }
  function panel(c,list) {
    if(!active(c)||!list.length) return '';
    const {done,total}=progress(c);
    const d=data(c), v=d?.voice, ids=list[0][0].split(' ');
    const target=ids.find(id=>!known(c,id)&&visible(c,id));
    const seen=ids.filter(id=>known(c,id)).length;
    const linked=list.filter(([k])=>c.st.deductions?.[k]).length;
    const connected=linked>0;
    const gate=c.stage.props.find(p=>p.lock&&!p.lock.then&&known(c,p.id)&&visible(c,p.id)&&G.Play.lockReady(p));
    const complete=!!save(c).cleared[c.n];
    const next=complete?'이 공간의 추리를 마쳤습니다.':connected?(gate?esc(caption(c,gate.id))+'에서 추리를 확인해 보세요.':'새로 밝혀낸 사실을 아래에서 확인하세요. 남은 의문은 선택 조사예요.'):
      seen===ids.length?'두 기록을 체크하고 근거 연결을 누르세요.':
      target?'다음 조사 지점을 보려면 아래 안내를 펼치세요.':'다른 시점으로 바꾸거나 현장에서 물건을 조작해 보세요.';
    const live=target?'<details><summary>조사 방향 보기</summary><button type="button" data-seek>찾아가기 · '+esc(caption(c,target))+'</button></details>':'';
    const talk=v&&known(c,v[0])?'<button type="button" data-ask>'+esc(v[2])+' · '+(c.st.interview?'추가 진술':'증거 제시')+'</button>':'';
    const study=connected?'<button type="button" data-study>'+(c.st.rebuilt?'✓ 다시 보기':'현장 복원')+' · '+G.Rebuild.title(c)+'</button>':'';
    const score=G.Honors.summary(G.Themes.get(c.themeId));
    return '<section class="cb-sheet"><div><b>이곳의 근거 연결 '+linked+' / '+list.length+'</b></div>'+
      '<progress max="'+list.length+'" value="'+linked+'"></progress><div>해결 '+done+' / '+total+'곳 · 현재 '+score.score+'점</div>'+
      '<p>'+next+'</p>'+live+talk+study+'</section>';
  }
  function bind(c,body,list) {
    if(!active(c)) return;
    const seek=body.querySelector('[data-seek]'),ask=body.querySelector('[data-ask]'),study=body.querySelector('[data-study]');
    if(seek) seek.onclick=()=>{
      const id=list[0][0].split(' ').find(id=>!known(c,id)&&visible(c,id));
      if(!id) return;
      G.UI.hide();G.Space.goTo(item(c,id));
    };
    if(ask) ask.onclick=()=>interview(c);
    if(study) study.onclick=()=>G.Rebuild.open(c,list[0][0].split(' '));
  }
  function celebrate(c,ids){
    if(!active(c)) return;
    c.st.lastPair=ids;
    G.Sound?.play('evidence'); G.FX?.haptic('medium');
  }
  function seal(c) {
    if (!active(c)||!c.st.lastPair) return '';
    const [a,b]=c.st.lastPair.split(' ');
    return '<div class="cb-chain"><span>'+esc(caption(c,a))+'</span><i></i><span>'+esc(caption(c,b))+'</span></div>';
  }
  // An optional field marker follows the evidence in 3D, outside the raycast/collision lists.
  let marks=[], motion=null;
  // 동작 줄이기 설정: 매 프레임 새로 묻지 않고 한 번 만든 질의를 본다(matches 는 설정이 바뀌면 따라 바뀐다)
  const rmq=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const reduced=()=>!!rmq?.matches;
  const _wq=new THREE.Quaternion();
  function clear() {
    for(const m of marks)m.mat.dispose();
    marks=[];motion=null;
  }
  function react(p){
    G.Sound?.play(['desk','screen','bench'].includes(p.trace?.[0])?'sift':'pop');
    const e=G.Space?.debug?.entries?.find(e=>e.p===p);
    if(!e || reduced())return;
    if(motion)motion.draw(0);
    const type=p.trace?.[0] || 'voice';
    const g=e.group, z=g.rotation.z, y=g.position.y, yaw=g.rotation.y;
    const original=g.children.map(m=>({m,x:m.position.x,y:m.position.y,z:m.position.z,rx:m.rotation.x,ry:m.rotation.y}));
    function draw(t) {
      const a=Math.sin(t*Math.PI);
      if(type==='voice') {g.rotation.y=yaw+.12*a;return}
      if(['can','pot','jar','chair','bench'].includes(type)){
        g.rotation.z=z+a*(type==='can' ? .85 : .18);
        g.position.y=y+a*(type==='bench' ? .16 : .19);
        return;
      }
      for(const part of original){
        const m=part.m;
        if(type==='cart' && Math.abs(part.y-.274)<.001 && m.geometry.type==='BoxGeometry')m.rotation.x=part.rx+Math.PI*a;
        if(type==='crate' && part.y>.46){
          m.rotation.x=part.rx-.87*a;m.position.y=part.y+.24*a;m.position.z=part.z-.1*a;
        }
        if(type==='desk' && part.y>.79 && part.y<.81){m.position.y=part.y+.11*a;m.rotation.x=part.rx-.5*a}
        if(type==='lamp' && m.material?.color && part.y>.31 && part.y<.35 && m.geometry.parameters?.height>.2)m.material.emissive?.setRGB(.48*a,.21*a,.06*a);
        if(type==='screen' && part.x>.3){
          const angle=.78*a;
          m.rotation.y=part.ry-angle;
          m.position.x=.205+(part.x-.205)*Math.cos(angle)-part.z*Math.sin(angle);
          m.position.z=part.z*Math.cos(angle)+(part.x-.205)*Math.sin(angle);
        }
      }
    }
    motion={start:performance.now(),draw};
  }
  function setup(c,group,entries) {
    marks=[];
    if(!active(c)) return;
    // Allocate only three markers. Mark every selected item equally until a deduction succeeds.
    for(let i=0;i<3;i++){
      const pin=new THREE.Group();
      const mat=new THREE.MeshBasicMaterial({color:0xeab863,transparent:true,opacity:.86,depthWrite:false});
      const ring=new THREE.Mesh(new THREE.RingGeometry(.054,.067,18),mat);
      const dot=new THREE.Mesh(new THREE.CircleGeometry(.019,10),mat);
      pin.add(ring,dot);pin.visible=false;group.add(pin);
      marks.push({entries,pin,mat});
    }
  }
  function frame(c,group,camera,time,fp) {
    if(motion){
      const f=Math.max(0,(performance.now()-motion.start)/1250);
      motion.draw(f>=1?0:f);if(f>=1)motion=null;
    }
    if(!marks.length||!c)return;
    const st=c.st;
    const drift=reduced()?0:Math.sin(time/480)*.024;
    const chosen=st.pinned||[];
    for(let i=0;i<marks.length;i++){
      const {entries,pin,mat}=marks[i],id=chosen[i];
      if(!id){pin.visible=false;continue}
      const e=entries.find(x=>x.id===id);
      const linked=Object.keys(st.deductions||{}).some(key=>key.split(' ').includes(id));
      pin.visible=!!(e && e.visible && e.group.visible && !G.Space.magOn);
      if(!pin.visible)continue;
      pin.position.set(e.center.x,e.top+.13+drift,e.center.z);
      // 조감은 잘라 낸 벽 쪽에 따라 방 전체(pivot)를 돌린다: 방 그룹의 월드 회전을 빼야 고리가 카메라를 본다(안 그러면 북쪽을 자른 방에서 옆으로 누워 안 보였다)
      pin.quaternion.copy(group.getWorldQuaternion(_wq)).invert().multiply(camera.quaternion);
      mat.color.setHex(linked?0x89ddc3:0xf3bc67);
      pin.scale.setScalar(fp ? .74:1.28);
    }
  }
  return {clear,react,data,active,caption,progress,rules,prior,actions,interview,bind,panel,celebrate,seal,setup,frame};
})();
