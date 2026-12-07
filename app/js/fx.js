// 손맛 연출: 진동(햅틱) + 소리 + 화면 반응을 한곳에서. 헛짚기와 진짜 발견의 차이를 크게 둔다.
//   G.FX.tick()        다이얼 한 칸, 가벼운 손동작(아주 짧은 진동 + 딸깍)
//   G.FX.found()       단서를 처음 찾았을 때(쿵 + 화면 울림 + 수첩 머리에 "단서" 도장 + 묵직한 진동)
//   G.FX.item()        가방에 넣었을 때(퐁 + 가방 단추가 통 튄다 + 가벼운 진동)
//   G.FX.unlock(el)    자물쇠가 열렸을 때(딸깍딸깍 철컥 + 강한 진동), el 이 있으면 그 안의 걸쇠가 튀어 오른다
//   G.FX.noted(el)     수첩에 적는 추리가 맞았을 때(도장 소리 + 중간 진동)
//   G.FX.wrong(el)     틀렸을 때(덜컥 + 짧게 두 번 진동), el 을 흔든다
//   G.FX.solve()       공간을 풀었을 때(쿵 + 올라가는 화음 + 긴 진동)
// 진동: 앱(Capacitor)에서는 Haptics 플러그인, 브라우저(안드로이드 크롬)에서는 navigator.vibrate. 아이폰 사파리는 진동이 없다.
window.G = window.G || {};

G.FX = (() => {
  const $ = (id) => document.getElementById(id);
  const off = () => !!(G.Save && G.Save.data && G.Save.data.noHaptic);
  const plugin = () => { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.Haptics; };
  const VIB = { tick: 6, light: 12, medium: 24, heavy: 40, error: [30, 60, 30], long: [40, 50, 90] };
  let selOn = false;
  function haptic(kind) {
    if (off()) return;
    const H = plugin();
    try {
      if (H) {
        // 다이얼 딸깍은 선택 진동(가장 가볍다). 안드로이드는 selectionStart 를 먼저 불러야 selectionChanged 가 떨린다.
        if (kind === 'tick') { if (!selOn) { selOn = true; H.selectionStart(); } return H.selectionChanged(); }
        if (kind === 'error') return H.notification({ type: 'ERROR' });
        if (kind === 'long') return H.notification({ type: 'SUCCESS' });
        return H.impact({ style: { light: 'LIGHT', medium: 'MEDIUM', heavy: 'HEAVY' }[kind] || 'MEDIUM' });
      }
      // 브라우저는 사람이 화면을 한 번이라도 누른 뒤에만 진동을 허락한다
      if (navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(VIB[kind] || 20);
    } catch (e) { /* 진동 없음 */ }
  }
  const sfx = (n) => { if (G.Sound) G.Sound.play(n); };
  // CSS 애니메이션을 처음부터 다시 돌린다
  function replay(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  let lastTick = 0;
  function tick() {
    const now = performance.now();
    if (now - lastTick < 28) return;   // 빠르게 굴려도 딸깍이 뭉개지지 않게
    lastTick = now;
    sfx('tick'); haptic('tick');
  }
  function found() {
    sfx('thud'); haptic('heavy');
    replay($('stage-wrap'), 'jolt');
    const head = document.querySelector('#modal .modal-head');
    if (head) {
      head.querySelectorAll('.stamp').forEach((s) => s.remove());
      const s = document.createElement('span'); s.className = 'stamp'; s.textContent = '단서';
      head.appendChild(s);
    }
  }
  function item() {
    sfx('pop'); haptic('light');
    replay(document.querySelector('.hud-bag'), 'got');
  }
  function unlock(el) {
    sfx('unlock'); haptic('heavy');
    if (el) replay(el, 'open');
  }
  function noted(el) {   // 수첩에 적는 추리가 맞았을 때: 도장 찍는 소리 + 중간 진동
    sfx('stamp'); haptic('medium');
    if (el) replay(el, 'inked');
  }
  function wrong(el) {
    sfx('wrong'); haptic('error');
    if (el) replay(el, 'nope');
  }
  function solve() {
    sfx('solve'); haptic('long');
    replay($('stage-wrap'), 'jolt');
  }
  return { haptic, tick, found, item, unlock, noted, wrong, solve };
})();
