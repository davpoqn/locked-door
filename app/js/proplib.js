// 테마별 소품 라이브러리.
// 각 테마 파일(js/props/<테마>.js)이 G.PropLib.register 로 소품을 등록한다.
// 방 데이터에서는 model: '<테마>:<소품키>' 로 불러 쓴다(예: model: '09-greene:linen-closet').
window.G = window.G || {};

G.PropLib = (() => {
  const lib = {};      // themeId -> key -> def
  const meta = {};     // themeId -> { title }

  // def: { name, desc, room, kind: 'floor'|'wall'|'hand', size: [w, h, d](m), build: (o) => THREE.Object3D }
  function register(themeId, key, def) {
    if (!lib[themeId]) lib[themeId] = {};
    lib[themeId][key] = Object.assign({ key, themeId, kind: 'floor' }, def);
  }
  function theme(themeId, info) { meta[themeId] = Object.assign(meta[themeId] || {}, info); }
  function get(id) {
    const i = id.indexOf(':');
    if (i < 0) return null;
    const t = id.slice(0, i), k = id.slice(i + 1);
    return (lib[t] && lib[t][k]) || null;
  }
  function build(id, o) {
    const d = get(id);
    if (!d) return null;
    const g = d.build(o || {});
    g.userData.propDef = d;
    return g;
  }
  const themes = () => Object.keys(lib).sort();
  const list = (themeId) => Object.values(lib[themeId] || {});
  const info = (themeId) => meta[themeId] || {};

  return { register, theme, get, build, themes, list, info };
})();

// 19개 테마의 소품 파일 이름. 갤러리와 게임이 이 목록으로 소품 파일을 불러온다.
G.PROP_THEMES = [
  '01-yellow-room', '02-leavenworth', '03-koki', '04-injuu', '05-trent', '06-big-bow', '07-kotou-no-oni',
  '08-yaneura', '09-greene', '10-toudaiki', '11-shinri-shiken', '12-crystal-stopper', '13-kokushikan',
  '14-main', '15-tomurai', '16-d-zaka', '17-nisen-douka', '18-furenzoku', '19-dogura-magura',
];

// 테마 하나의 소품 파일을 필요할 때 불러온다(게임은 방에 들어갈 때만 그 테마 소품을 받는다).
G.loadPropTheme = (() => {
  const state = {};   // id -> 'loading' | 'done'
  const waiting = {};
  return (id, done) => {
    if (state[id] === 'done' || (G.PropLib.list(id).length && !state[id])) { state[id] = 'done'; if (done) done(); return; }
    (waiting[id] = waiting[id] || []).push(done);
    if (state[id] === 'loading') return;
    state[id] = 'loading';
    const s = document.createElement('script');
    s.src = `js/props/${id}.js?v=7`;
    s.onload = s.onerror = () => { state[id] = 'done'; (waiting[id] || []).forEach((f) => f && f()); waiting[id] = []; };
    document.head.appendChild(s);
  };
})();

// 소품 파일을 있는 것만 불러온다(없는 파일은 건너뛴다). 갤러리용.
G.loadPropThemes = (base, done) => {
  let left = G.PROP_THEMES.length;
  G.PROP_THEMES.forEach((t) => {
    const s = document.createElement('script');
    s.src = `${base}js/props/${t}.js?t=${Date.now()}`;
    s.onload = s.onerror = () => { if (--left === 0 && done) done(); };
    document.head.appendChild(s);
  });
};
