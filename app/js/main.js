// 시작: 저장 불러오기, 버튼 연결, 게임 루프.
(() => {
  const $ = (id) => document.getElementById(id);
  G.Save.load();
  // Record first-install eligibility before the intro writes introSeen.
  const save=G.Save.data;
  if(save.studyHints===undefined){
    save.studyHints=save.introSeen||save.last||save.shelfVisited||save.postLesson?3:0;
    G.Save.persist();
  }
  // 자유 탐색(시험, design/14): 주소 ?free=1(켜기)·?free=0(끄기), 없으면 설정에 저장한 값. 켜면 모든 공간 열림 + 안내 끄기 + 돋보기.
  G.FREE = false;   // 시험판도 같은 서재 규칙을 따른다.
  document.body.classList.toggle('free', G.FREE);
  G.Room.setup($('room'));
  G.Space.init($('space'));
  // 테마별 원작 소품(js/props/<테마>.js)은 그 테마의 방에 들어갈 때 불러온다(G.loadPropTheme).
  G.Input.bindPad();
  if (G.Orient) G.Orient.apply();   // 화면 방향(자동·가로 고정·세로 고정)
  G.Memo.setup();
  G.Pen.setup();

  // 화면 이동. 휴대폰은 세로·가로 모두 지원한다(세로는 캐릭터를 따라가는 확대 화면, 가로는 방 전체).
  // 처음 입장하면 캐릭터부터 꾸민다
  // 열쇠로 문을 연 뒤 저장된 사건이 있으면 이어하기를 제안한다.
  const enterIntro=()=>{if($('screen-intro').classList.contains('active')&&!G.UI.isOpen())G.Intro3D.enter()};
  $('screen-intro').addEventListener('click',enterIntro);
  document.addEventListener('keydown',e=>{
    if(e.repeat||e.defaultPrevented||!['Enter',' '].includes(e.key)||!$('screen-intro').classList.contains('active')||G.UI.isOpen())return;
    e.preventDefault();enterIntro();
  });
  $('btn-settings').onclick = () => G.Screens.settings();
  $('lib-pick').onclick = () => G.Screens.pickBooks();   // 서재: 읽을 책 고르기(남은 권수가 있을 때만 보인다)
  const refit = () => { G.Room.fit(); G.Space.resize(); };
  window.addEventListener('orientationchange', () => setTimeout(refit, 200));
  window.addEventListener('resize', () => G.Space.resize());
  if(window.ResizeObserver){
    const playSize=new ResizeObserver(entries=>{
      const r=entries[0].contentRect;
      if(r.width>0&&r.height>0)refit();
    });
    playSize.observe($('space').parentElement);
  }
  document.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => G.Screens.show(b.dataset.go); });
  $('btn-leave').onclick = () => G.Play.leave();
  $('play-phase').onclick = () => G.Play.cur && G.Play.cyclePhase();
  $('modal-close').onclick = () => G.UI.dismiss();
  $('modal').addEventListener('pointerdown', (e) => { if (e.target.id === 'modal') G.UI.dismiss(); });
  const pen = $('modal-pen'); if (pen) pen.onclick = () => G.Pen.toggle();

  // 도구 버튼
  const tools = {
    inquiry: () => G.Inquiry.open(),
    bag: () => (G.UI.isOpen() ? G.UI.hide() : G.Bag.open()),
    memo: () => G.Memo.toggle(),
    map: () => (G.UI.isOpen() ? G.UI.hide() : G.Screens.mapModal()),
    pen: () => G.Pen.toggle(),
    hint: () => G.Play.hint(),
    people: () => (G.UI.isOpen() ? G.UI.hide() : G.People.open()),
    settings: () => G.Screens.settings(),
    zoom: () => { const e = G.Play.cur && G.Play.cur.metric ? G.Space : G.R3D; e.zoomBy(e.zoom > 0.5 ? -1 : 1); },
  };
  document.querySelectorAll('[data-tool]').forEach((b) => { b.onclick = () => G.Play.cur && tools[b.dataset.tool](); });
  // 자유 탐색(시험): 돋보기 단추. 같은 돋보기 그림이던 확대 단추는 네 모서리 그림으로 바꾼다.
  const magBtn = $('btn-mag');
  if (magBtn) magBtn.onclick = () => {
    if (!G.Play.cur || !G.Play.cur.metric || G.UI.blocking()) return;
    const on = G.Space.mag(!G.Space.magOn);
    if (on && !magBtn.told) { magBtn.told = true; G.UI.toast('<small>화면을 누른 채 움직이면 그 자리를 확대해 봅니다. 오른쪽 위 <b>돋보기 끄기</b>로 끕니다.</small>', 3600); }
  };
  if ($('btn-mag-off')) $('btn-mag-off').onclick = () => G.Space.mag(false);
  if (G.FREE) {
    const zb = document.querySelector('[data-tool=zoom]');
    if (zb) { zb.title = '가까이/멀리 보기'; { const s = zb.querySelector('svg'); if (s) s.outerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; } }
  }

  // 메뉴: 가방 말고 나머지 도구는 오른쪽 위 메뉴 하나에. 항목을 누르거나 바깥을 누르면 닫힌다.
  const menu = $('hud-menu'), menuBtn = $('btn-menu');
  const setMenu = (on) => {
    if (!menu || !menuBtn) return;
    menu.hidden = !on; menuBtn.hidden = !!on; menuBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { G.People && G.People.mark(); const f = menu.querySelector('.menu-row:not([hidden])'); if (f && !window.matchMedia('(pointer: coarse)').matches) f.focus(); }
  };
  G.Menu = {
    open: () => setMenu(true), close: () => setMenu(false), get isOpen() { return !!menu && !menu.hidden; },
    blink: () => { if (!menuBtn) return; menuBtn.classList.remove('blink'); void menuBtn.offsetWidth; menuBtn.classList.add('blink'); setTimeout(() => menuBtn.classList.remove('blink'), 2600); },
  };
  if (menuBtn) menuBtn.onclick = () => setMenu(true);
  if ($('btn-menu-close')) $('btn-menu-close').onclick = () => setMenu(false);
  if (menu) menu.addEventListener('click', (e) => { if (e.target.closest('.menu-row')) setMenu(false); });
  document.addEventListener('pointerdown', (e) => {   // 바깥을 누르면 닫기만 하고, 그 누름은 게임에 넘기지 않는다
    if (!G.Menu.isOpen || menu.contains(e.target) || (menuBtn && menuBtn.contains(e.target))) return;
    setMenu(false); e.stopPropagation(); e.preventDefault();
  }, true);
  window.addEventListener('keydown', (e) => {
    if (!$('screen-play').classList.contains('active')) return;
    if (e.key === 'Escape' && G.Menu.isOpen) { setMenu(false); e.stopPropagation(); }
    else if (e.key === 'Tab' && !G.UI.blocking() && !(e.target.matches && e.target.matches('input, textarea'))) { e.preventDefault(); setMenu(!G.Menu.isOpen); }
  }, true);

  const playing = () => $('screen-play').classList.contains('active') && G.Play.cur;
  G.Input.on('act', () => {
    if (!playing() || G.UI.blocking()) return;
    const m = G.Play.move;
    if (m.act) m.act(); else if (m.near) G.Play.examine(m.near);   // 실제 치수 방은 엔진이 맡는다(1인칭은 다가가기 → 조사)
  });
  G.Input.on('tap', (x, y) => { if (playing() && G.Play.cur.metric) G.Space.tapAt(x, y); });   // 토글 자리를 짧게 누른 것은 화면 누르기
  G.Input.on('bag', () => { if (playing() && !G.Memo.open && !G.Pen.open && !G.Inspect.open) tools.bag(); });
  G.Input.on('memo', () => { if (playing() && !G.Inspect.open) tools.memo(); });
  G.Input.on('pen', () => { if (playing()) tools.pen(); });
  G.Input.on('map', () => { if (playing() && !G.Memo.open && !G.Pen.open && !G.Inspect.open) tools.map(); });
  G.Input.on('escape', () => {
    if (G.Inspect.open) G.Inspect.close();
    else if (G.Pen.open) G.Pen.hide();
    else if (G.Memo.open) G.Memo.hide();
    else if (G.UI.isOpen()) G.UI.dismiss();
    else if (playing() && G.Space.magOn) G.Space.mag(false);   // 자유 탐색(시험): 돋보기 모드 끄기
    else if (playing() && G.Play.cur.metric) G.Space.back();   // 1인칭: 다가간 자리에서 물러난다
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden) G.Save.persist(); });
  window.addEventListener('beforeunload', () => G.Save.persist());

  // 루프
  const prompt = $('prompt');
  const actBtn = $('btn-act'), actLabel = actBtn && actBtn.querySelector('span');
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (playing()) {
      const eng = G.Play.move;
      const frozen = G.UI.blocking();
      eng.update(dt, frozen);
      eng.draw(now);
      G.Play.tick(dt);
      const n = eng.near;
      // 안내는 하나만: 물건 위 이름표가 이미 떠 있으니, 휴대폰에서는 아래 안내 대신 조사 버튼이 빛나고 글자가 바뀐다
      const verb = (G.Play.cur.metric && G.Space.verb) || '조사';
      const ready = !!(n && !frozen) && !G.FREE;   // 자유 탐색(시험): 조사 버튼이 빛나지 않고 "E 키로 조사" 안내도 없다
      if (actBtn) { actBtn.classList.toggle('ready', ready); if (actLabel && actLabel.textContent !== verb) actLabel.textContent = ready ? verb : '조사'; }
      if (ready && !coarse) {
        const name = n.name || G.Space.nameOf(n);
        prompt.textContent = `E 키로 ${verb}: ${name}`; prompt.hidden = false;
      } else prompt.hidden = true;
    } else { prompt.hidden = true; if (actBtn) actBtn.classList.remove('ready'); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  G.Screens.show('intro');
  // 개발용: index.html?room=01-yellow-room:4 로 그 방을 바로 연다
  const direct = new URLSearchParams(location.search).get('room');
  if (direct) { const [t, n] = direct.split(':'); setTimeout(() => G.Play.start(t, +n), 50); }
})();
