// 시작: 저장 불러오기, 버튼 연결, 게임 루프.
(() => {
  const $ = (id) => document.getElementById(id);
  G.Save.load();
  G.Room.setup($('room'));
  G.Space.init($('space'));
  // 테마별 원작 소품(js/props/<테마>.js)은 그 테마의 방에 들어갈 때 불러온다(G.loadPropTheme).
  G.Input.bindPad();
  G.Memo.setup();
  G.Pen.setup();

  // 화면 이동. 휴대폰은 세로·가로 모두 지원한다(세로는 캐릭터를 따라가는 확대 화면, 가로는 방 전체).
  // 처음 입장하면 캐릭터부터 꾸민다
  $('btn-enter').onclick = () => { G.Screens.walkNext = true; G.Screens.show('library'); };   // 탐정은 남자 한 명(고르기 없음, 2026-12-02)
  $('btn-settings').onclick = () => G.Screens.settings();
  const refit = () => { G.Room.fit(); G.Space.resize(); };
  window.addEventListener('orientationchange', () => setTimeout(refit, 200));
  window.addEventListener('resize', () => G.Space.resize());
  // 이어하기: 서재에서 그 책을 바로 펼친다(촤라락 → 책갈피 → "여기서부터 이어 하기")
  $('btn-continue').onclick = () => { const l = G.Save.data.last; G.Screens.openNext = l.theme; G.Screens.show('library'); };
  document.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => G.Screens.show(b.dataset.go); });
  $('btn-leave').onclick = () => G.Play.leave();
  $('play-phase').onclick = () => G.Play.cur && G.Play.cyclePhase();
  $('modal-close').onclick = () => G.UI.hide();
  $('modal').addEventListener('pointerdown', (e) => { if (e.target.id === 'modal') G.UI.hide(); });
  const pen = $('modal-pen'); if (pen) pen.onclick = () => G.Pen.toggle();

  // 도구 버튼
  const tools = {
    bag: () => (G.UI.isOpen() ? G.UI.hide() : G.Bag.open()),
    memo: () => G.Memo.toggle(),
    map: () => (G.UI.isOpen() ? G.UI.hide() : G.Screens.mapModal()),
    pen: () => G.Pen.toggle(),
    hint: () => G.Play.hint(),
    zoom: () => { const e = G.Play.cur && G.Play.cur.metric ? G.Space : G.R3D; e.zoomBy(e.zoom > 0.5 ? -1 : 1); },
  };
  document.querySelectorAll('[data-tool]').forEach((b) => { b.onclick = () => G.Play.cur && tools[b.dataset.tool](); });

  const playing = () => $('screen-play').classList.contains('active') && G.Play.cur;
  G.Input.on('act', () => {
    if (!playing() || G.UI.blocking()) return;
    const m = G.Play.move;
    if (m.act) m.act(); else if (m.near) G.Play.examine(m.near);   // 실제 치수 방은 엔진이 맡는다(1인칭은 다가가기 → 조사)
  });
  G.Input.on('bag', () => { if (playing() && !G.Memo.open && !G.Pen.open && !G.Inspect.open) tools.bag(); });
  G.Input.on('memo', () => { if (playing() && !G.Inspect.open) tools.memo(); });
  G.Input.on('pen', () => { if (playing()) tools.pen(); });
  G.Input.on('map', () => { if (playing() && !G.Memo.open && !G.Pen.open && !G.Inspect.open) tools.map(); });
  G.Input.on('escape', () => {
    if (G.Inspect.open) G.Inspect.close();
    else if (G.Pen.open) G.Pen.hide();
    else if (G.Memo.open) G.Memo.hide();
    else if (G.UI.isOpen()) G.UI.hide();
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
      const ready = !!(n && !frozen);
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
