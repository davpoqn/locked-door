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
    { text: () => (coarse() ? '왼쪽 아래 <b>토글</b>을 밀어 책상 앞까지 걸어가 보세요.' : '<b>WASD</b>로 걸어 책상 앞까지 가 보세요.'), done: nearDesk },
    { text: () => (coarse() ? '화면 오른쪽을 손가락으로 <b>끌어</b> 방을 둘러보세요.' : '화면을 <b>끌거나 ← →</b>로 방을 둘러보세요.'), done: () => turned > 0.7 },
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
        + '<p>이제 서재에서 읽고 싶은 책 세 권을 고르세요. 고른 세 권을 모두 해결하면 세 권을 더 고를 수 있습니다.</p>',
      actions: [{ label: '서재로', primary: true, onClick: () => G.Screens.show('library') }],
    });
  }
  // 처음 서재에 들어왔을 때 한 번 권한다
  // then: 건너뛰었을 때 이어서 할 일(책을 고른 뒤 권했으면 그 책으로 들어간다). 없으면 책 고르기
  function offer(then) {
    if (G.Save.data.postLesson) return false;
    G.Save.data.postLesson = 'offered'; G.Save.persist();
    G.UI.modal({
      title: '연습 사건 · 마지막 우편마차',
      html: '<p>오늘 밤 첫 무대에 설 소녀의 악보가 사라졌어요. 마당과 분류실을 조사해 <b>추리 수첩</b>으로 첫 사건을 풀어 볼까요?</p><p><small>건너뛰어도 설정에서 언제든 다시 할 수 있습니다.</small></p>',
      actions: [{ label: '건너뛰기', onClick: () => { G.Save.data.postLesson = 'skipped'; G.Save.persist(); setTimeout(() => { if (then) then(); else if (G.Themes.picksLeft() > 0 && !G.UI.isOpen()) G.Screens.pickBooks(); }, 300); } }, { label: '연습 시작', primary: true, onClick: () => G.Post.start() }],
    });
    return true;
  }
  return { start, stop, skip, finish, offer, id: ID, get active() { return active; } };
})();
