// 조작 연습(튜토리얼) 〈첫 출근〉: 사무소 한 방에서 걷기·둘러보기·조사·손동작·다이얼·가방을 차례로 익힌다.
// 처음 서재에 들어오면 한 번 권하고(건너뛸 수 있다), 설정에서 언제든 다시 한다. 방 데이터: themes/00-tutorial/room01.js
// 단계마다 위쪽에 작은 안내 카드가 뜨고, 해내면 다음으로 넘어간다. 카드의 「건너뛰기」로 언제든 끝낸다.
// 저장: G.Save.data.tutorial = 'done' | 'skipped' (없으면 아직 안 권함)
window.G = window.G || {};

G.Tutorial = (() => {
  const ID = '00-tutorial';
  const $ = (id) => document.getElementById(id);
  const coarse = () => window.matchMedia('(pointer: coarse)').matches;
  let active = false, step = 0, timer = 0, turned = 0, lastYaw = null, unsub = null, card = null, entered = false;

  const cur = () => (G.Play && G.Play.cur && G.Play.cur.themeId === ID ? G.Play.cur : null);
  const st = () => (cur() ? cur().st : null);
  const seen = (id) => !!(st() && st().seen[id]);
  const flag = (f) => !!(st() && st().flags[f]);
  const nearDesk = () => { const s = G.Space.stand; return s && Math.hypot(s[0] - 2.3, s[1] - 1.5) < 1.55; };

  const STEPS = [
    { text: () => (coarse() ? '책상 앞 <b>바닥</b>을 눌러 걸어가 보세요.' : '<b>WASD</b>로 걸어 책상 앞까지 가 보세요.'), done: nearDesk },
    { text: () => (coarse() ? '화면을 손가락으로 <b>끌어</b> 방을 둘러보세요.' : '화면을 <b>끌거나 ← →</b>로 방을 둘러보세요.'), done: () => turned > 0.7 },
    { text: () => '책상 위 <b>쪽지</b>를 눌러 조사하세요. 처음 찾은 단서에는 도장이 찍힙니다.', done: () => seen('letter') },
    { text: () => '창가 작은 탁자 위 <b>도자기 단지</b>를 눌러 들어 보세요.', done: () => G.Inspect.open },
    { text: () => '단지를 손가락으로 잡고 좌우로 빠르게 <b>흔들어</b> 보세요.', gesture: 'shake' },
    { text: () => '이번엔 단지를 <b>꾹 누르고</b> 있어 보세요. 두드려 봅니다.', gesture: 'knock' },
    { text: () => '단지를 잡고 <b>위로 끌어</b> 들어 보세요. 다 됐으면 ✕로 닫습니다.', gesture: 'lift' },
    { text: () => '벽의 <b>뻐꾸기시계</b>를 조사해 몇 시에 멈췄는지 보세요.', done: () => seen('clock') },
    { text: () => '책상을 다시 눌러 <b>서랍 자물쇠</b>를 푸세요. 다이얼은 손가락으로 위아래로 굴립니다.', done: () => flag('drawer') },
    { text: () => '왼쪽 위 <b>가방</b>을 열어 놋쇠 열쇠를 「손에 들기」 하세요.', done: () => (st() && st().held === 'key') || flag('door_open') },
    { text: () => '열쇠를 든 채 오른쪽 <b>문</b>을 눌러 여세요.', done: () => flag('door_open') },
    { text: () => '「<b>서재로 나간다</b>」를 눌러 연습을 마치세요.', done: () => false },
  ];

  function ui() {
    if (card) return card;
    card = document.createElement('div');
    card.id = 'tut'; card.hidden = true;
    card.innerHTML = '<span class="tut-n"></span><p class="tut-t"></p><button type="button" class="tut-skip">건너뛰기</button>';
    card.querySelector('.tut-skip').onclick = () => skip();
    document.body.appendChild(card);
    return card;
  }
  function render(fresh) {
    const c = ui();
    c.querySelector('.tut-n').textContent = `연습 ${step + 1}/${STEPS.length}`;
    c.querySelector('.tut-t').innerHTML = STEPS[step].text();
    if (fresh) { c.classList.remove('next'); void c.offsetWidth; c.classList.add('next'); }
  }
  function next() {
    if (step >= STEPS.length - 1) return;
    step++;
    if (G.Sound) G.Sound.play('pop');
    if (G.FX) G.FX.haptic('light');
    render(true);
  }
  function tick() {
    if (!active) return;
    const c = ui();
    const here = !!cur() && $('screen-play') && $('screen-play').classList.contains('active');
    c.hidden = !here || !!((G.Memo && G.Memo.open) || (G.Pen && G.Pen.open));   // 수첩·펜을 펴면 비켜 준다
    c.classList.toggle('low', !!(G.Inspect.open || G.UI.isOpen()));   // 창이 열리면 왼쪽 아래로 비켜선다
    if (here) entered = true;
    // 연습 중에 나가기로 서재에 돌아오면 연습을 그만둔 것으로 본다
    if (!here && entered) { stop(); if (G.Save.data.tutorial !== 'done') { G.Save.data.tutorial = 'skipped'; G.Save.persist(); } return; }
    if (!here) return;
    const s = G.Space.stand;
    if (s) { if (lastYaw !== null) turned += Math.abs(Math.atan2(Math.sin(s[2] - lastYaw), Math.cos(s[2] - lastYaw))); lastYaw = s[2]; }
    // 순서를 건너뛰어 뒤 단계를 먼저 해냈으면(쪽지를 먼저 읽는 등) 안내도 그 뒤로 따라간다
    for (let k = STEPS.length - 2; k >= step; k--) {
      const S = STEPS[k];
      if (S.done && S.done()) { step = k; next(); break; }
    }
  }

  function start() {
    active = true; step = 0; turned = 0; lastYaw = null; entered = false;
    G.Save.data.tutorial = G.Save.data.tutorial || 'started';
    G.Save.resetTheme(ID);
    try { G.Save.persist(); } catch (e) { /* 저장소 막힘 */ }
    if (!unsub) unsub = G.Inspect.onGesture((kind) => { if (active && STEPS[step].gesture === kind) next(); });
    clearInterval(timer); timer = setInterval(tick, 250);
    render(true);
    G.Play.start(ID, 1);
  }
  function stop() { active = false; clearInterval(timer); if (card) card.hidden = true; G.Save.resetTheme(ID); }
  function skip() {
    G.Save.data.tutorial = G.Save.data.tutorial === 'done' ? 'done' : 'skipped';
    stop(); G.Save.persist();
    if (G.UI.isOpen()) G.UI.hide();
    if (G.Inspect.open) G.Inspect.close();
    G.Screens.show('library');
    G.UI.toast('조작 연습은 설정에서 언제든 다시 할 수 있습니다.', 3200);
  }
  // 마지막 문을 나서면(방의 solve) 여기로 온다
  function finish() {
    G.Save.data.tutorial = 'done';
    stop(); G.Save.persist();
    if (G.FX) G.FX.solve();
    G.UI.modal({
      title: '연습 끝',
      html: '<p>잘했습니다! 걷기, 둘러보기, 조사, 손동작, 다이얼, 가방까지 모두 익혔습니다.</p>'
        + '<p>오른쪽 위 <b>메뉴</b>(가로줄 세 개)를 누르면 <b>공간 지도 · 인물 수첩 · 추리 노트 · 힌트</b>가 나옵니다. 돋보기로는 어디든 확대해 볼 수 있고, 추리 노트에는 본 것을 직접 적어 둘 수 있습니다.</p>'
        + '<p>이제 서재에서 읽고 싶은 책 세 권을 고르세요. 한 편을 해결할 때마다 한 권을 더 고를 수 있습니다.</p>',
      actions: [{ label: '서재로', primary: true, onClick: () => G.Screens.show('library') }],
    });
  }
  // 처음 서재에 들어왔을 때 한 번 권한다
  // then: 건너뛰었을 때 이어서 할 일(책을 고른 뒤 권했으면 그 책으로 들어간다). 없으면 책 고르기
function offer() {
    const d=G.Save.data;
    if (d.postLesson === 'done') return false;
    // 두 연습 모두 실제로 맞혀야 다음 단계로 넘어간다.
    const saveStep=n=>{d.mailStep=n;G.Save.persist()};
    function puzzle(n) {
      if(n===2){G.Post.start();return}
      const order=n===1;
      const items=order?['우체국','극장','광장']:['서쪽 · 6','동쪽 · 7','동쪽 · 6'];
      const answer=order?[0,2,1]:[2];
      const picked=[];
      G.UI.modal({title:order?'튜토리얼 · 배달 경로':'튜토리얼 · 찢어진 소인',cls:'mail-case',
        html:'<small>연습 '+(n+1)+'/9 · 마지막 우편마차</small><p>'+(order?'마차는 우체국에서 출발해 광장을 지나 극장 앞에 섰어요. 정차한 순서대로 눌러 보세요.':'첫 공연을 앞둔 소녀의 악보가 사라졌어요. 봉투에 남은 <b>동쪽</b>과 <b>6</b>이 모두 맞는 소인을 찾으세요.')+'</p>'+
          '<div class="mail-marks">'+items.map((x,i)=>'<button type="button" data-mail="'+i+'"><b>'+x+'</b><small>'+(order?'정거장':'우편국')+'</small></button>').join('')+'</div>'+
          '<p class="mail-note" role="status">'+(order?'첫 정거장은 어디였나요?':'세 소인 중 하나를 눌러 보세요.')+'</p>',
        actions:[{label:'서재로'},{label:order?'마당 조사하기':'다음 단서',primary:true,onClick:()=>puzzle(n+1)}],
        after:body=>{
          const next=document.querySelector('#modal-actions .primary'), msg=body.querySelector('.mail-note');
          next.disabled=true;
          body.querySelectorAll('[data-mail]').forEach((b,i)=>b.onclick=()=>{
            if(i!==answer[picked.length]){
              msg.textContent=order?(picked.length?'지금까지 '+picked.map(k=>items[k]).join(' → ')+'. 다음에 들른 곳을 골라 보세요.':'마차가 출발한 곳부터 골라 보세요.'):i===0?'번호는 맞지만 방향이 달라요.':'방향은 맞지만 번호가 달라요.';
              return;
            }
            picked.push(i);b.disabled=true;b.querySelector('small').textContent=order?picked.length+'번째':'일치';
            G.FX?.tick();
            if(picked.length!==answer.length){msg.textContent=picked.map(k=>items[k]).join(' → ')+' → ?';return}
            body.querySelectorAll('[data-mail]').forEach(el=>el.onclick=null);
            next.disabled=false;saveStep(n+1);
            msg.textContent=order?'우체국 → 광장 → 극장. 이제 마당에서 운행표를 찾아보세요.':'동쪽 6번 우편국에서 보낸 악보예요. 마차의 경로를 따라가 볼까요?';
          });
        }});
    }
    puzzle(d.mailStep===2 || d.postLesson==='started' ? 2 : d.mailStep===1 ? 1 : 0);
    return true;
  }

  return { start, stop, skip, finish, offer, id: ID, get active() { return active; } };
})();
