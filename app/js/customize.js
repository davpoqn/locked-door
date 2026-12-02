// 탐정 고르기 화면: 남자·여자 탐정 그림(평면 만화풍, js/detective.js) 둘 중 하나를 누른다.
window.G = window.G || {};

G.Customize = (() => {
  const $ = (id) => document.getElementById(id);
  let pick = 'm', back = 'library', ready = false;

  function init() {
    const stage = $('pick-stage');
    stage.innerHTML = ['m', 'f'].map((s) => `
      <button class="pick-fig" data-sex="${s}" role="radio" aria-checked="false">
        ${G.Detective.svg(s, 'aria-hidden="true" preserveAspectRatio="xMidYMax meet"')}
        <span>${G.Detective.LOOK[s].name}</span>
      </button>`).join('');
    stage.querySelectorAll('[data-sex]').forEach((b) => { b.onclick = () => choose(b.dataset.sex); });
    $('avatar-back').onclick = () => G.Screens.show(back);
    $('avatar-save').onclick = () => {
      G.Avatar.save(pick);
      if (G.R3D) G.R3D.refreshPlayer();
      if (G.Space) G.Space.refreshPlayer();
      if (G.Intro3D) G.Intro3D.refreshHero();
      if (G.Library3D) G.Library3D.refreshHero();
      G.UI.toast(`${G.Detective.LOOK[pick].name}으로 정했습니다.`);
      G.Screens.show(back);
    };
    ready = true;
  }

  function choose(s) {
    pick = s === 'f' ? 'f' : 'm';
    document.querySelectorAll('.pick-fig').forEach((b) => {
      const on = b.dataset.sex === pick;
      b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  function open(from, firstTime) {
    back = from || 'library';
    if (!ready) init();
    choose(G.Avatar.sex());
    $('avatar-save').textContent = firstTime ? '이 탐정으로 입장' : '이 탐정으로 정하기';
    G.Screens.show('avatar');
  }
  function close() {}

  return { open, close };
})();
