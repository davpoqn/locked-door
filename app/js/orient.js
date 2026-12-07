// 화면 방향: 자동(폰을 돌리는 대로) · 가로 고정 · 세로 고정. 설정에서 고르고 저장한다(G.Save.data.orient).
// 앱(Capacitor)은 ScreenOrientation 플러그인으로 실제로 잠그고, 브라우저는 잠글 수 없을 때 "돌려 주세요" 안내를 띄운다.
window.G = window.G || {};

G.Orient = (() => {
  const MODES = ['auto', 'landscape', 'portrait'];
  const LABEL = { auto: '자동', landscape: '가로 고정', portrait: '세로 고정' };
  const plugin = () => { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.ScreenOrientation; };
  const mode = () => (MODES.includes(G.Save && G.Save.data && G.Save.data.orient) ? G.Save.data.orient : 'auto');
  function apply() {
    const m = mode(), P = plugin();
    document.body.classList.toggle('want-land', m === 'landscape' && !P);
    document.body.classList.toggle('want-port', m === 'portrait' && !P);
    try {
      if (P) { if (m === 'auto') P.unlock(); else P.lock({ orientation: m }); }
      else if (m !== 'auto' && screen.orientation && screen.orientation.lock) screen.orientation.lock(m).catch(() => { /* 전체 화면이 아니면 브라우저가 막는다 */ });
    } catch (e) { /* 방향 잠금 없음 */ }
    setTimeout(() => { if (G.Space) G.Space.resize(); if (G.Room && G.Room.fit) G.Room.fit(); }, 250);
  }
  function next() { const m = MODES[(MODES.indexOf(mode()) + 1) % MODES.length]; G.Save.data.orient = m; G.Save.persist(); apply(); return m; }
  return { apply, next, get mode() { return mode(); }, get label() { return LABEL[mode()]; } };
})();
