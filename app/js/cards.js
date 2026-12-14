// 단서 카드(2026-12-09 시범: 노란 방): 핵심 단서 원문을 카드로 모아 가방에 넣고, 답을 넣는 화면에서 바로 꺼내 본다.
// 답을 맞히면 그 답에 쓰인 카드가 가운데로 모여 맞붙고 "여긴 이런 거였다" 한 줄이 뜬다.
//
// 방 데이터: cards: [{ id, title, text, at: '<소품 id>', act?: '<행동 이름>', use?: '<물건 id>', if?: '<조건>', item?: '<물건 id>' }]
//   at 만 있으면 그 소품을 조사할 때(if 가 있으면 그 조건일 때), act 가 있으면 그 행동을 할 때, use 면 그 물건을 손에 들고 그 소품에 쓸 때,
//   item 이면 그 물건을 얻을 때 들어온다.
// 자물쇠: lock.cards: ['카드 id', …](답에 쓰인 카드, 다른 방 카드도 된다), lock.aha: '한두 문장 풀이'
// 모은 카드는 테마 저장(save.themes[id].cards)에 원문째 남는다(다른 방에 가도 그대로 보인다).
window.G = window.G || {};

G.Cards = (() => {
  const esc = (s) => (G.UI && G.UI.esc ? G.UI.esc(s) : String(s));
  // 태그는 떼고 줄바꿈은 살린다(시간표·명단 같은 표 모양 카드)
  const plain = (h) => String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/[ \t\f\v]+/g, ' ').replace(/ *\n */g, '\n').trim();
  const box = (themeId) => { const t = G.Save.theme(themeId); return (t.cards = t.cards || []); };
  let pending = [], pendTimer = null;

  // Replayed rooms can still have old theme cards. Require evidence from this investigation.
  function collected(themeId) {
    const list=box(themeId);
    if(themeId!=='01-yellow-room')return list;
    const st=G.Save.theme(themeId).states?.[1];
    const room=G.ROOMS?.[themeId]?.[1];
    if(!room||!st)return list;
    return list.filter(c=>{
      const src=room.cards.find(x=>x.id===c.id);
      return !src||!!(st.seen?.[src.at]&&(!src.if||st.flags?.[src.if]));
    });
  }
  const defOf=(themeId,id)=>collected(themeId).find(c=>c.id===id);
  function add(cur, c) {
    const list = box(cur.themeId);
    if (list.some((x) => x.id === c.id)) return false;
    const rec = { id: c.id, title: c.title, text: plain(c.text), n: cur.n, place: cur.stage.place || cur.stage.title || '', at: Date.now() };
    list.push(rec);
    G.Direction?.cue(cur,"clue");
    G.Save.persist();
    pending.push(rec);
    clearTimeout(pendTimer);
    pendTimer = setTimeout(flushToast, 500);   // 조사 창이 받아 가지 않았으면(물건 얻기 등) 알림으로
    const b = document.querySelector('[data-tool=bag]') || document.getElementById('btn-bag');
    if (b) { b.classList.remove('blink'); void b.offsetWidth; b.classList.add('blink'); setTimeout(() => b.classList.remove('blink'), 2600); }
    return true;
  }
  function flushToast() {
    if (!pending.length) return;
    const t = pending.map((c) => `<b>${esc(c.title)}</b>`).join(', ');
    pending = [];
    if (G.UI && G.UI.toast) G.UI.toast(`단서 카드를 가방에 넣었다: ${t}`, 3200);
  }
  // 조사 창에 붙일 "카드를 넣었다" 줄(받아 가면 알림은 띄우지 않는다)
  function takeHtml() {
    if (!pending.length) return '';
    clearTimeout(pendTimer);
    const h = pending.map((c) => `<div class="card-got"><i></i><span>단서 카드</span><b>${esc(c.title)}</b></div>`).join('');
    pending = [];
    if (G.Sound) G.Sound.play('page');
    return h;
  }

  const cardsHere = (cur) => (cur && cur.metric && cur.stage.cards) || [];
  // 소품을 조사했을 때
  function seen(cur, p, cond) {
    cardsHere(cur).forEach((c) => { if (c.at === p._id && !c.act && !c.item && !c.use && (!c.if || cond(c.if))) add(cur, c); });
  }
  // 소품의 행동을 했을 때
  function acted(cur, p, a) {
    cardsHere(cur).forEach((c) => { if (c.at === p._id && c.act && c.act === a.label) add(cur, c); });
  }
  // 손에 든 물건을 소품에 썼을 때(방 데이터: at + use: '<물건 id>')
  function used(cur, p, itemId) {
    cardsHere(cur).forEach((c) => { if (c.at === p._id && c.use === itemId) add(cur, c); });
  }
  // 물건을 얻었을 때
  function got(cur, id) {
    cardsHere(cur).forEach((c) => { if (c.item === id) add(cur, c); });
  }

  const cardHtml = (c, cls = '') => `<div class="clue-card${cls}" data-card="${esc(c.id)}"><b>${esc(c.title)}</b><p>${esc(c.text)}</p><small>${c.n ? `${c.n}. ` : ''}${esc(c.place || '')}</small></div>`;

  // 모은 카드: 지금 방 것 먼저, 그다음 최근 것부터
  function ordered(themeId, n) {
    const list = collected(themeId).slice();
    return list.sort((a, b) => ((b.n === n) - (a.n === n)) || (b.at || 0) - (a.at || 0));
  }

  // 가방: 단서 카드 칸
  function bagHtml(themeId, n) {
    const list = ordered(themeId, n);
    if (!list.length) return '<div class="bag-cards-head">단서 카드</div><div class="bag-empty">핵심 단서를 보면 여기에 카드로 들어온다.</div>';
    return `<div class="bag-cards-head">단서 카드 <em>${list.length}</em></div><div class="bag-cards">${list.map((c) => `<button class="card-mini" data-card="${esc(c.id)}"><b>${esc(c.title)}</b><small>${c.n ? `${c.n}. ` : ''}${esc(c.place || '')}</small></button>`).join('')}</div>`;
  }
  function detail(themeId, id, back) {
    const c = defOf(themeId, id);
    if (!c) return;
    G.UI.modal({ title: '단서 카드', html: cardHtml(c, ' big'), actions: [{ label: '가방으로', primary: true, onClick: back }] });
  }

  // 답 넣는 화면: "단서 카드 꺼내기"를 누르면 화면 위쪽(돋보기 그림 자리)에 카드 띠가 펼쳐진다.
  // 아래 자물쇠 창은 그대로 보여 넣던 칸을 보며 카드를 옆으로 넘겨 볼 수 있다. 다시 누르거나 창을 닫으면 접힌다.
  function stripHtml(themeId, n) {
    const list = ordered(themeId, n).filter(c=>themeId!=='01-yellow-room'||n!==1||c.n===1);
    if (!list.length) return '';
    return `<div class="lock-cards"><button class="lock-cards-tab" type="button">단서 카드 꺼내기 <em>${list.length}</em></button><template class="lock-cards-src">${list.map((c) => cardHtml(c)).join('')}</template></div>`;
  }
  function popEl() {
    let pop = document.getElementById('lock-cards-pop');
    if (!pop) { pop = document.createElement('div'); pop.id = 'lock-cards-pop'; pop.hidden = true; document.body.appendChild(pop); }
    return pop;
  }
  function bindStrip(body) {
    const tab = body.querySelector('.lock-cards-tab'), src = body.querySelector('.lock-cards-src');
    if (!tab || !src) return;
    const pop = popEl();
    pop.innerHTML = `<div class="lcp-row">${src.innerHTML}</div><button class="lcp-close" type="button" aria-label="카드 접기">접기</button>`;
    pop.hidden = true;
    const row = pop.querySelector('.lcp-row');
    const set = (on) => { pop.hidden = !on; tab.classList.toggle('on', on); tab.firstChild.textContent = on ? '단서 카드 넣기 ' : '단서 카드 꺼내기 '; if (on) row.scrollLeft = 0; };
    tab.onclick = () => set(pop.hidden);
    pop.querySelector('.lcp-close').onclick = () => set(false);
    row.querySelectorAll('.clue-card').forEach((el) => { el.onclick = () => { row.querySelectorAll('.clue-card.pick').forEach((x) => { if (x !== el) x.classList.remove('pick'); }); el.classList.toggle('pick'); }; });
  }
  function closeStrip() { const pop = document.getElementById('lock-cards-pop'); if (pop) { pop.hidden = true; pop.innerHTML = ''; } }

  // 답을 맞힌 뒤: 쓰인 카드가 양옆에서 모여 겹치고, "여긴 이런 거였다" 한 줄. 누르면 done().
  function reveal(themeId, L, done) {
    closeStrip();
    const ids = (L.cards || []).filter(Boolean);
    const cs = ids.map((id) => defOf(themeId, id)).filter(Boolean);
    if (!cs.length && !L.aha) return done();
    let el = document.getElementById('card-reveal');
    if (!el) { el = document.createElement('div'); el.id = 'card-reveal'; document.body.appendChild(el); }
    const k = cs.length, mid = (k - 1) / 2;
    el.innerHTML = `<div class="cr-stack" style="--n:${k}">${cs.map((c, i) => `<div class="cr-card" style="--k:${i};--i:${i - mid};--s:${i % 2 ? 1 : -1}">${cardHtml(c)}</div>`).join('')}</div>`
      + `${L.aha ? `<div class="cr-aha"><small>여긴 이런 거였다</small><p>${esc(L.aha)}</p></div>` : ''}<div class="cr-tap">누르면 계속</div>`;
    if (G.UI && G.UI.glue) G.UI.glue(el);
    el.hidden = false;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    if (G.Sound) setTimeout(() => G.Sound.play('page'), 380);
    let over = false;
    const end = () => { if (over) return; over = true; el.classList.remove('show'); el.classList.add('hide'); setTimeout(() => { el.hidden = true; el.classList.remove('hide'); el.innerHTML = ''; done(); }, 260); };
    setTimeout(() => { el.onclick = end; }, 700);   // 맞붙는 동안은 넘기지 않는다
  }

  // These are post-verdict connections only. IDs are real prop positions in the scene.
  const openingEvidence={
    '02.1.gryce1':['arm pdoor ldoor','의자의 방향과 문턱','범인은 밖에서 문을 잠그고 열쇠를 가져갔다.'],
    '03.1.report':['slip log rack','안전등 하-122','오시나는 밖에 있다. 등만 갱 안에 남았다.'],
    '04.0.note':['wcase ccase woman','유리에 비친 얼굴','마주 보던 여인의 오른뺨에 점이 있었다.'],
    '05.0.wire':['clock brad phone','패딩턴 자정 열차','시간표 각주와 맞는 도착 시각은 아침 일곱 시.'],
    '06.1.rise':['range aunt','불이 붙기까지 15분','6시 45분에서 거슬러 올라가면 6시 30분.'],
    '07.0.call':['tw crumple','H I G U C H I','히, 구, 치. 그 이름에 하쓰요가 대답했다.'],
    '07.0.books':['soro ledger','주판과 출납장','장부를 닫았다. 합계는 1,528.'],
    '08.0.note0':['tree benchB','화살표 끝의 쪽지','세 줄을 이었다. “오늘 밤, 사람을 죽인다.”'],
    '09.0.plan':['dW3 dE2','복도 양편의 목소리','가운데 방은 서쪽이 에이다, 동쪽이 체스터였다.'],
    '10.0.log':['window watchprop list','멈춘 뒤의 2초','32초에 회전이 멎었다. 불이 꺼진 건 34초.'],
    '11.1.genkan1':['kido gate','소리 없는 출입','격자문을 들어 올리는 법을 알고 있었다.'],
    '12.0.exit':['table fchair phone','식사 도중의 구조 요청','묶여 있던 레오나르가 수화기를 떨어뜨렸다.'],
    '12.0.placard':['keys placard','네 개 중 한 개','빈 대롱에 홈 셋. 벽장에 맞는 열쇠는 라였다.'],
    '13.1.crest':['genkan','검시 카드의 무늬','문 위의 올리브관에도 잎이 스물여덟 장이다.'],
    '14.1.clown':['prog cardp door','세 번째 곡','파소도블레가 울릴 때 공작부인은 자리에 없었다.'],
    '15.0.where':['ticket bundle','노인의 행선지','차표는 H역까지. 보따리는 성묘를 위한 것이었다.'],
    '16.1.when':['empties clock window','세 잔에 30분','여덟 시에도 격자 너머에 불이 켜져 있었다.'],
    '17.0.who':['card ashtray','명함과 담배꽁초','가짜 기자가 떠난 뒤에도 FIGARO가 남았다.'],
    '18.0.mukae':['post genan','마중 가는 길','12시 20분 도착. 한 시간 앞선 11시 20분에 출발한다.'],
    '19.1.wake':['bed grille','한 시의 종과 새벽빛','시간은 알아냈다. 아직 내 이름은 모른다.']
  };
  const techniques={
    timeline:['시간순으로 놓인 기록','time'],clock:['시곗바늘이 가리킨 때','time'],calendar:['달력의 날짜','time'],weekday:['엇갈린 두 날','time'],
    wheel:['원판의 눈금','dial'],compass:['나침반의 방향','dial'],scale:['눈금의 차이','dial'],eclipse:['빛과 어둠의 간격','light'],
    faceprint:['증언으로 그린 얼굴','focus'],cloth:['기억 속의 옷차림','focus'],shutter:['시야에 남은 단서','focus'],file:['복원한 기록','focus'],
    place:['다시 찾은 자리','place'],panel:['숨은 칸','place'],doors:['문과 문 사이','place'],switches:['장치의 상태','place'],
    strike:['모순을 지운 뒤','proof'],stamp:['분류한 기록','proof'],link:['이어진 근거','proof'],ledger:['장부 대조','proof'],
    tracks:['추적한 흔적','thread'],trail:['흔적을 잇다','thread'],cipher:['암호의 의미','thread'],code:['해독한 글자','thread'],signal:['신호의 순서','signal']
  };
  function replayPlan(c,L,d) {
    const opening=openingEvidence[c.themeId.slice(0,2)+'.'+c.n+'.'+L.id];
    const mode=G.Fieldwork?.modeOf(c,L);
    const [title,style]=techniques[mode]||[L.then?'잠금 해제':'추리 확인','proof'];
    const prop=d.entries.find(e=>e.p?.lock?.id===L.id);
    const ids=new Set(opening ? opening[0].split(' ') : [
      ...(L.need?.seen||[]),...(c.stage.cards||[]).filter(k=>L.cards?.includes(k.id)).map(k=>k.at),
      ...Object.keys(c.st.deductions||{}).filter(k=>c.st.deductions[k]).flatMap(k=>k.split(' '))
    ]);
    const sources=[...ids].map(id=>d.entries.find(e=>e.id===id))
      .filter(e=>e?.visible&&e.center&&e.group?.visible&&(opening||c.st.seen?.[e.id])).slice(-3);
    if(!opening&&!sources.length&&!mode&&!c.st.seen?.[prop?.id])return null;
    const points=sources.length?sources:prop?.visible&&prop.center&&prop.group?.visible?[prop]:[];
    if(!opening&&!points.length)return null;
    const sentence=String(L.log||'').match(/[^.!?。]+[.!?。]/g)?.map(v=>v.trim()).find(v=>v.length>=8&&v.length<=42);
    const last=Array.isArray(L.answer)?L.answer.length-1:0;
    const result=Array.isArray(L.answer)?[L.labels?.[last],L.answer[last]].filter(Boolean).join(' · '):L.answer;
    return {points,title:opening?.[1]||title,style,caption:opening?.[2]||sentence||String(result||''),duration:opening?2150:L.then?920:1330};
  }
  // The line links observations, not a walking route. Off-screen points stay on the plan.
  function sketch(ctx,style,spots,t,u){
    if(!spots.length)return;
    ctx.save();
    ctx.strokeStyle='#ffe6a7';ctx.lineWidth=1.7*u;ctx.shadowColor='#110900';ctx.shadowBlur=3*u;
    const arc=(r,a=2*Math.PI)=>{ctx.beginPath();ctx.arc(0,0,r,-Math.PI/2,a-Math.PI/2);ctx.stroke()};
    const drawLine=(x,y,X,Y)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()};
    const pace=Math.min(1,t*1.8)*spots.length;
    for(let i=0;i<spots.length;i++){
      const p=Math.min(1,pace-i);
      if(p<=0)break;
      const [x,y]=spots[i];
      if(i){
        const [a,b]=spots[i-1];
        ctx.save();ctx.setLineDash([4*u,4*u]);drawLine(a,b,a+(x-a)*p,b+(y-b)*p);ctx.restore();
      }
      ctx.save();ctx.translate(x,y);ctx.scale(u,u);
      ctx.lineWidth=1.6;ctx.globalAlpha=Math.min(1,p*3);
      if(style==='time'||style==='dial'){
        arc(20);ctx.rotate(p*Math.PI*1.5);drawLine(0,0,0,-17);
        if(style==='time')drawLine(0,0,8,3);
        for(let j=0;j<12;j++){ctx.rotate(Math.PI/6);drawLine(0,17,0,20)}
      }else if(style==='focus'||style==='place'){
        const r=28-11*p;
        for(let j=0;j<4;j++){ctx.rotate(Math.PI/2);drawLine(r,r,r-8,r);drawLine(r,r,r,r-8)}
        if(style==='place')ctx.strokeRect(-9,-9,18,18);
      }else if(style==='light'||style==='signal'){
        for(let j=0;j<3;j++)arc(5+((t*32+10*j)%30));
        if(style==='light'){ctx.fillStyle='#ffde903b';ctx.rotate(t*4);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(180,40);ctx.lineTo(180,-40);ctx.fill()}
      }else if(style==='thread'){
        arc(8);arc(15,p*2*Math.PI);
      }else{
        arc(16);ctx.rotate(-.2);drawLine(-7,0,-2,5);drawLine(-2,5,-2+p*11,5-p*12);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // Photograph the active scene once. The replay has no meshes, physics or save state.
  function reconstruct(c,L,done){
    const d=G.Space?.debug;
    if(!d?.roomG||!d.scene||!d.renderer||!c.metric||!G.Breakthrough?.valid(c)||
      d.room!==c.stage||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return done();
    const route=c.themeId==='01-yellow-room'&&c.n===1&&L.id==='route';
    let plan;
    try{if(!route)plan=replayPlan(c,L,d)}catch(e){console.warn('Evidence unavailable',e)}
    if(!route&&!plan)return done();
    // Leave enough time to read the evidence. A tap still skips immediately.
    const duration=route?4700:Math.max(plan.duration,Math.min(4200,950+Array.from(plan.caption||'').length*74));
    const overlay=document.createElement('button');
    let timer,frame,ended=false;
    const end=()=>{
      if(ended)return;
      ended=true;clearTimeout(timer);cancelAnimationFrame(frame);overlay.remove();
      if(G.Play.cur===c)done();
    };
    try{
      const {roomG,renderer,scene}=d;
      const shot=document.createElement('canvas'),marks=document.createElement('canvas');
      const size=renderer.domElement;
      if(!size.width||!size.height)throw Error('No scene');
      const ratio=size.width/size.height;
      const camera=route ? new THREE.OrthographicCamera(-8.5,8.5,8.5,-8.5,.1,65) : d.camera;
      if(route){camera.position.set(0,22,3);camera.lookAt(0,0,0)}
      const w=shot.width=marks.width=route?900:Math.round(Math.min(1080,900*ratio));
      const h=shot.height=marks.height=route?900:Math.round(w/ratio);
      // The short-lived overhead camera only renders into this photograph.
      try{
        renderer.render(scene,camera);
        shot.getContext('2d').drawImage(size,0,0,w,h);
      }finally{if(route)renderer.render(scene,d.camera)}
      const toScreen=v=>{
        v=roomG.localToWorld(v.clone()).project(camera);
        return [(v.x+1)*w/2,(1-v.y)*h/2,v.z];
      };
      const loc=(x,z)=>toScreen(new THREE.Vector3(x,.12,z));
      const anchor=id=>{
        const p=c.stage.props.find(p=>p.id===id);
        return loc(...p.at);
      };
      const path=route ? [anchor('bush'),anchor('steps'),loc(5.7,11.1),anchor('pin'),anchor('vwin'),anchor('pout'),anchor('hedge'),loc(.9,1.7)] : [];
      const spots=(plan?.points||[]).map(e=>toScreen(e.center));
      const inset=spots.some(([x,y,z])=>z< -1||z>1||x<w*.09||x>w*.91||y<h*.14||y>h*.8);
      const ctx=marks.getContext('2d'),u=Math.min(w,h)/390;
      overlay.className='cr-replay';overlay.type='button';overlay.setAttribute('aria-label','현장 재구성 건너뛰기');
      const head=document.createElement('b'),caption=document.createElement('span');
      head.textContent=route?'범인의 동선':plan.title;
      caption.textContent=plan?.caption||'';
      const photo=document.createElement('div');
      photo.style.aspectRatio=w+' / '+h;
      if(route){
        photo.className='cr-map';
        // Extend the photographed materials behind the square map at a low resolution.
        const wash=document.createElement('canvas');
        wash.width=wash.height=72;wash.className='cr-wash';
        wash.getContext('2d').drawImage(shot,0,0,72,72);
        overlay.append(wash);
      }
      photo.append(shot,marks);overlay.append(photo,head,caption);
      if(plan?.points.length){
        const tags=document.createElement('div');tags.className='cr-points'+(inset?' cr-index':'');
        for(const e of plan.points){
          const tag=document.createElement('em');
          tag.textContent=G.Space.nameOf(e.p).split('(')[0];tags.append(tag);
        }
        overlay.append(tags);
      }
      overlay.onclick=end;
      document.body.appendChild(overlay);
      const start=performance.now();
      const ring=(x,y,t)=>{
        ctx.strokeStyle='#ffe8ad';ctx.shadowColor='#bd681d';ctx.shadowBlur=5*u;
        ctx.lineWidth=1.7*u;ctx.globalAlpha=Math.min(1,(1-t)*3);
        ctx.beginPath();ctx.arc(x,y,u*(9+27*t),0,2*Math.PI);ctx.stroke();ctx.globalAlpha=1;
      };
      const draw=now=>{
        if(ended)return;
        if(G.Play.cur!==c)return end();
        const t=Math.min(1,Math.max(0,(now-start)/duration));
        ctx.clearRect(0,0,w,h);
        if(route){
          const k=Math.min(7,7.6*t);
          caption.textContent=k<1?'덤불에서 기다렸다':k<3?'자갈 위에는 자국이 남지 않았다':k<4.4?'장화 자국이 창 아래에서 끊겼다':k<6?'돌아가는 발자국에만 피가 묻었다':'산울타리를 넘어 연못 쪽으로';
          for(let j=0;j<k;j++){
            const [x,y]=path[j],[a,b]=path[j+1],dx=a-x,dy=b-y,f=Math.min(1,k-j);
            ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));
            ctx.shadowColor='#170f06';ctx.shadowBlur=3*u;
            ctx.fillStyle=j>=4?'#ffb6a0':'#ffe4a4';
            const n=Math.ceil(Math.hypot(dx,dy)/(12*u));
            for(let i=0;i<n*f;i++){
              const q=i*Math.hypot(dx,dy)/n,z=(i%2?1:-1)*2.5*u;
              ctx.fillRect(q,z,2*u,4*u);
              ctx.beginPath();ctx.ellipse(q+5*u,z+2*u,2.6*u,2*u,0,0,2*Math.PI);ctx.fill();
            }
            ctx.restore();if(j===Math.ceil(k)-1)ring(x+dx*f,y+dy*f,t>.875?Math.min(1,(t-.875)*8):.16+.27*f);
          }
        }else{
          if(inset){
            const panelW=232*u,panelH=132*u,left=(w-panelW)/2,top=(h-panelH)/2;
            ctx.save();ctx.fillStyle='#14231feb';ctx.strokeStyle='#d4bb81';ctx.lineWidth=u;
            ctx.fillRect(left,top,panelW,panelH);ctx.strokeRect(left,top,panelW,panelH);
            ctx.globalAlpha=.14;ctx.fillStyle='#e0ca96';
            for(let i=1;i<8;i++)ctx.fillRect(left+panelW*i/8,top,u,panelH);
            ctx.fillStyle='#e0ca96';
            for(let i=1;i<6;i++)ctx.fillRect(left,top+panelH*i/6,panelW,u);
            ctx.restore();
            const xs=plan.points.map(e=>e.center.x),zs=plan.points.map(e=>e.center.z);
            const span=a=>Math.max(...a)-Math.min(...a);
            const zoom=Math.min(166/Math.max(.01,span(xs)),76/Math.max(.01,span(zs)));
            const delta=(a,i)=>zoom*(a[i]-Math.min(...a)-span(a)/2);
            const anchors=plan.points.map((e,i)=>[w/2+delta(xs,i)*u,h/2+delta(zs,i)*u]);
            sketch(ctx,plan.style,anchors,t,u*.78);
            ctx.save();ctx.font='bold '+12*u+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
            ctx.fillStyle='#fff3d1';ctx.shadowColor='#000';ctx.shadowBlur=3*u;
            anchors.forEach(([x,y],i)=>ctx.fillText(String(i+1),x+(x>w/2?-23:23)*u,y));
            ctx.restore();
          }else sketch(ctx,plan.style,spots,t,u);
        }
        if(t<1)frame=requestAnimationFrame(draw);else end();
      };
      timer=setTimeout(end,duration+100);frame=requestAnimationFrame(draw);
    }catch(err){console.warn('Scene replay skipped',err);end()}
  }

  return { reconstruct, seen, acted, used, got, takeHtml, bagHtml, detail, stripHtml, bindStrip, closeStrip, reveal, defOf, list: collected };
})();
