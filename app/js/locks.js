// 자물쇠: 입력, 시도 제한, 과열(대기 시간은 실제 시간, 게임을 꺼도 흐른다).
window.G = window.G || {};

G.Locks = (() => {
  const COOLDOWN = [60, 300, 900];  // 1분, 5분, 15분

  function state(lock) {
    const st = G.Play.cur.st;
    if (!st.locks[lock.id]) st.locks[lock.id] = { wrong: 0, heats: 0, until: 0, total: 0 };
    return st.locks[lock.id];
  }

  function open(obj) {
    const L = obj.lock;
    const s = state(L);
    const max = L.maxTries || 3;
    let ticker = null;
    // 선택형(choice): 칸마다 정해진 보기(방향, 별자리, 이름 등)를 눌러 돌린다. 답은 보기 배열.
    const choice = L.type === 'choice';
    const optsOf = (i) => (L.slotOptions && L.slotOptions[i]) || L.options || [];
    // 칸마다 처음 보이는 보기: 자물쇠 id 로 정해지는 자리(매번 같다). 정답이면 한 칸 옆으로 옮긴다.
    // 방 데이터에서 정답을 첫 보기에 둔 자물쇠가 많아, 0번에서 시작하면 "입력"만 눌러도 열렸다.
    const startAt = (i) => {
      const opts = optsOf(i), n = opts.length;
      if (n < 2) return 0;
      let h = 7;
      for (const ch of `${L.id}:${i}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      let k = h % n;
      const ans = Array.isArray(L.answer) ? L.answer[i] : null;
      if (ans !== null && opts[k] === ans) k = (k + 1) % n;
      return k;
    };
    const values = L.labels.map((_, i) => (choice ? startAt(i) : 0));
    const slots = L.labels.map((lab, i) => (choice
      ? `<label class="lock-slot choice"><span>${lab}</span><button type="button" class="lock-pick" data-i="${i}">${optsOf(i)[values[i]]}</button></label>`
      : `<label class="lock-slot"><span>${lab}</span>
      <input data-i="${i}" maxlength="1" inputmode="${L.type === 'digits' ? 'numeric' : 'text'}" autocomplete="off"></label>`)).join('');

    G.UI.modal({
      title: obj.name,
      html: `<p>${L.prompt}</p><div class="lock-slots">${slots}</div><p class="lock-msg"></p><p class="lock-tries"></p>${L.feedback ? '<div class="sb-list"></div>' : ''}`,
      actions: [{ label: '입력', primary: true, keep: true, onClick: () => submit() }],
      close: () => clearInterval(ticker),
      focus: obj,
      after: (body) => {
        const inputs = [...body.querySelectorAll(choice ? '.lock-pick' : 'input')];
        if (choice) inputs.forEach((b, i) => {
          const turn = (d) => { const n = optsOf(i).length; values[i] = (values[i] + d + n) % n; b.textContent = optsOf(i)[values[i]]; };
          b.onclick = (e) => turn(e.shiftKey ? -1 : 1);
          b.oncontextmenu = (e) => { e.preventDefault(); turn(-1); };
        });
        else inputs.forEach((inp, i) => {
          inp.addEventListener('input', () => {
            if (L.type === 'digits') inp.value = inp.value.replace(/\D/g, '');
            if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
          });
          inp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); submit(); }
            if (e.key === 'Backspace' && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
          });
        });
        const render = () => {
          const left = Math.ceil((s.until - Date.now()) / 1000);
          const msg = body.querySelector('.lock-msg');
          const hot = left > 0;
          inputs.forEach((x) => { x.disabled = hot; });
          if (hot) { msg.className = 'lock-msg bad'; msg.textContent = `과열됨. ${G.Screens.fmtTime(left)} 뒤에 다시 입력할 수 있습니다.`; }
          else if (msg.dataset.hot) { msg.className = 'lock-msg'; msg.textContent = '다시 입력할 수 있습니다.'; }
          msg.dataset.hot = hot ? '1' : '';
          body.querySelector('.lock-tries').textContent = `연속 오답 ${s.wrong}/${max} · ${max}회 틀리면 잠시 입력할 수 없습니다.`;
          const list = body.querySelector('.sb-list');
          if (list) list.innerHTML = (s.history || []).map((h, i) => `<div class="sb-row"><span class="sb-n">${i + 1}</span>
            <span class="sb-g">${[...h.g].map((d) => `<i>${d}</i>`).join('')}</span>
            <b class="sb-s${h.s ? '' : ' zero'}">${h.s}S</b><b class="sb-b${h.b ? '' : ' zero'}">${h.b}B</b></div>`).join('');
        };
        render();
        ticker = setInterval(render, 500);
        if (!choice && !inputs[0].disabled) setTimeout(() => inputs[0].focus(), 50);

        function submit() {
          if (s.until > Date.now()) return;
          const msg = body.querySelector('.lock-msg');
          const picked = choice ? values.map((v, i) => optsOf(i)[v]) : null;
          const val = choice ? picked.join('·') : inputs.map((x) => x.value.trim()).join('');
          if (!choice && val.length < L.labels.length) { msg.className = 'lock-msg bad'; msg.textContent = '칸을 모두 채우세요.'; return; }
          if (L.distinct && new Set(choice ? picked : val).size < (choice ? picked.length : val.length)) { msg.className = 'lock-msg bad'; msg.textContent = '같은 것은 두 번 쓸 수 없습니다.'; return; }
          const right = choice ? JSON.stringify(picked) === JSON.stringify(L.answer) : val.toUpperCase() === String(L.answer).toUpperCase();
          if (right) {
            clearInterval(ticker);
            msg.className = 'lock-msg ok'; msg.textContent = '딸깍.';
            // 방을 끝내는 자물쇠가 아니라 서랍·상자를 여는 자물쇠면(then) 효과만 적용한다
            setTimeout(() => (L.then ? G.Play.unlocked(obj) : G.Play.solve(obj)), 500);
            return;
          }
          const st = G.Play.cur.st;
          s.wrong++; s.total++; st.wrong++;
          let note = '삐빅. 틀렸다.';
          if (L.feedback === 'sb') {
            // 숫자야구식: S는 숫자와 자리가 모두 맞음, B는 숫자만 맞음
            const ans = String(L.answer);
            const S = [...val].filter((d, i) => d === ans[i]).length;
            const B = [...val].filter((d) => ans.includes(d)).length - S;
            (s.history = s.history || []).push({ g: val, s: S, b: B });
            note = `삐빅. ${S}S ${B}B`;
          }
          if (s.wrong >= max) {
            s.heats++; s.wrong = 0;
            s.until = Date.now() + COOLDOWN[Math.min(s.heats - 1, COOLDOWN.length - 1)] * 1000;
          } else { msg.className = 'lock-msg bad'; msg.textContent = note; }
          G.Save.persist();
          if (!choice) inputs.forEach((x) => { x.value = ''; });
          render();
          if (!choice && !inputs[0].disabled) inputs[0].focus();
        }
        open.submit = submit;
      },
    });
    function submit() { if (open.submit) open.submit(); }
  }

  return { open };
})();
