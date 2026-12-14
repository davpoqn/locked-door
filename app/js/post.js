// 마차 사건 안내. 실제 조사 기록과 수첩 상태가 바뀌어야 다음 안내를 보여 준다.
window.G = window.G || {};
G.Post = (() => {
  const id = '00-tutorial';
  const isCase = c => c?.themeId === id && (c.n === 2 || c.n === 3);
  const linked = c => !!c.st.deductions?.['slip ledger'];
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
      if (s.seen.slip) return [3, '운행표를 찾았어요. <b>분류실 문</b>을 누르세요.'];
      if (!walked) return [1, '<b>초록 벤치</b>를 누르면 바로 조사해요. 이동은 빈 땅을 누르세요.'];
      return [2, '<b>초록 벤치</b>를 눌러 보세요. 물건은 멀리서도 조사할 수 있어요.'];
    }
    const [x,z,yaw] = G.Space.stand;
    baseYaw ??= yaw;
    turned ||= Math.abs(yaw - baseYaw) > 0.12 || Math.hypot(x - 2.4,z - 3.95) > 0.3;
    if (linked(c)) return [7, '<b>책상</b>을 다시 눌러 서랍을 여세요. 출발보다 10분 전이에요.'];
    if (s.seen.ledger) return [6, '<b>추리 수첩</b>에서 운행표와 장부를 연결하세요. 수첩은 ☰에도 있어요.'];
    if (!turned || Math.hypot(x - 2.4,z - 1.55) > 1.55) return [4, '<b>책상</b>을 한 번 누르세요. 화면을 끌면 방을 둘러볼 수 있어요.'];
    return [5, '<b>책상</b>을 눌러 장부를 찾아보세요.'];
  }
  function tick(c) {
    if (!isCase(c)) return;
    if (!card) {
      card = document.createElement('div');
      card.id = 'post-guide';
      card.innerHTML = '<small></small><p aria-live="polite"></p><button type="button">서재로</button>';
      const notebook = document.createElement('button');
      notebook.type='button';
      notebook.textContent='수첩 열기';
      notebook.hidden=true;
      notebook.onclick=()=>{ if (!G.UI.blocking() && isCase(G.Play.cur)) G.Inquiry.open(); };
      card.appendChild(notebook);
      card.querySelector('button').onclick = () => G.Play.leave();
      document.getElementById('screen-play').appendChild(card);
    }
    card.hidden = !!(G.UI.blocking() || G.Menu?.isOpen || G.Space.magOn);
    if (card.hidden) return;
    const [n, text] = guide(c);
    if (last !== text) {
      last = text;
      card.lastElementChild.hidden = n!==6;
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
      html: '<p>철컥. 악보 첫 장에 이렇게 적혀 있다.</p><div class="paper">첫 무대에 서는 딸에게.\n떨리면 맨 앞줄을 보렴. 아빠가 앉아 있을게.</div><p>그날 밤, 첫 음이 울리기 전 소녀는 맨 앞줄을 보고 웃었다.</p><p>두 기록을 연결해 서랍을 열었어요. 본편에서는 <b>☰ → 추리 수첩</b>에 기록을 세 개까지 고정할 수 있어요.</p>',
      close: () => { G.Screens.afterPractice=true; G.Screens.show('library'); }, actions: [{ label: G.Themes.picksLeft()?'책 고르기':'서재로', primary: true }] });
  }
  return { isCase, linked, start, tick, help, exit };
})();
