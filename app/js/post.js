// 마차 사건 안내. 실제 조사 기록과 수첩 상태가 바뀌어야 다음 안내를 보여 준다.
window.G = window.G || {};
G.Post = (() => {
  const id = '00-tutorial';
  const isCase = c => c?.themeId === id && (c.n === 2 || c.n === 3);
  const linked = c => !!c.st.deductions?.['slip ledger'];
  const touch = () => window.matchMedia('(pointer: coarse)').matches;
  let card, last, walked, turned, baseYaw;
  function start() {
    const save=G.Save.data;
    const replay=save.postLesson==='done';
    if(replay) G.Save.resetTheme(id);
    else { save.postLesson='started'; save.mailStep=2; G.Save.persist(); }
    const rooms=G.Save.theme(id).states;
    const inside=rooms[2]?.seen?.slip && rooms[3];
    walked = turned = false;
    baseYaw = null;
    last = '';
    G.Play.start(id, inside ? 3 : 2);
  }
  function guide(c) {
    const s = c.st;
    if (c.n === 2) {
      walked ||= Math.hypot(s.px - 4, s.py - 6.6) > 0.35;
      if (s.seen.slip) return [3, '운행표를 기록했어요. 건물 앞 <b>문</b>을 눌러 분류실로 들어가세요.'];
      if (!walked) return [1, '마당의 <b>빈 땅</b>을 눌러 걸어 보세요. ' + (touch() ? '화면을 끌면 지도가 움직여요.' : '방향키로도 움직여요.')];
      return [2, '<b>초록 벤치</b>를 눌러 보세요. 탐정이 다가가서 조사해요.'];
    }
    const [x,z,yaw] = G.Space.stand;
    baseYaw ??= yaw;
    turned ||= Math.abs(yaw - baseYaw) > 0.12 || Math.hypot(x - 2.4,z - 3.95) > 0.3;
    if (linked(c)) return [7, '<b>책상</b>을 다시 눌러 서랍을 여세요. 출발보다 10분 전이에요.'];
    if (s.seen.ledger) return [6, '오른쪽 위 <b>☰ → 추리 수첩</b>에서 운행표와 장부를 고르고 <b>근거 연결</b>을 누르세요.'];
    if (!turned || Math.hypot(x - 2.4,z - 1.55) > 1.55) return [4, '<b>바닥</b>을 누르면 걷고, 화면을 끌면 둘러봐요. <b>책상</b>을 누르면 다가가서 조사해요.'];
    return [5, '<b>책상 앞쪽 서랍</b>을 누르세요. 안 보이면 화면을 아래로 살짝 끌어 내려다보세요.'];
  }
  function tick(c) {
    if (!isCase(c)) return;
    if (!card) {
      card = document.createElement('div');
      card.id = 'post-guide';
      card.innerHTML = '<small></small><p aria-live="polite"></p><button type="button">서재로</button>';
      card.querySelector('button').textContent = '서재로';
      card.querySelector('button').onclick = () => G.Play.leave();
      document.getElementById('screen-play').appendChild(card);
    }
    card.hidden = !!(G.UI.blocking() || G.Menu?.isOpen || G.Space.magOn);
    if (card.hidden) return;
    const [n, text] = guide(c);
    if (last !== text) {
      last = text;
      card.querySelector('small').textContent = '연습 ' + (n+2) + '/9';
      card.querySelector('p').innerHTML = text;
    }
  }
  function help(c) {
    G.UI.modal({ title: '다음 한 걸음', html: '<p>' + guide(c)[1] + '</p>' +
      (linked(c) ? '<details><summary>번호 풀이 보기</summary>7시 20분에서 10분을 빼세요. 7시 10분이므로 7 · 1 · 0입니다.</details>' : ''),
      actions: [{ label: '계속 조사', primary: true }] });
  }
  function exit(done) {
    if (card) card.hidden = true;
    if (done) {G.Save.data.postLesson='done'; delete G.Save.data.mailStep;}
    G.Save.persist();
    if (G.Save.data.postLesson==='done') G.Save.resetTheme(id);
    if (!done) return G.Screens.show('library');
    G.FX?.solve();
    G.UI.modal({ title: '첫 사건 해결 · 마지막 우편마차',
      html: '<p>철컥. 악보 첫 장에 이렇게 적혀 있다.</p><div class="paper">첫 무대에 서는 딸에게.\n떨리면 맨 앞줄을 보렴. 아빠가 앉아 있을게.</div><p>그날 밤, 첫 음이 울리기 전 소녀는 맨 앞줄을 보고 웃었다.</p><p>운행표의 <b>7시 20분</b>과 장부의 <b>10분 전</b>을 연결해 서랍을 잠근 시각을 알아냈어요. 본편에서는 수첩에 기록을 세 개까지 고정할 수 있어요. 의문이 보일 때만 근거를 연결해 보세요.</p>',
      close: () => { G.Screens.afterPractice=true; G.Screens.show('library'); }, actions: [{ label: G.Themes.picksLeft()?'책 고르기':'서재로', primary: true }] });
  }
  return { isCase, linked, start, tick, help, exit };
})();
