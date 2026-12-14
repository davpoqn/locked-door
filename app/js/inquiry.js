// 선택 추리. 본편의 flags, seen, lock.need에는 쓰지 않는다.
window.G = window.G || {};
G.Inquiry = (() => {
  const links = {
    '01': [
      [
        'pin pout',
        '창가의 두 발자국은 어떻게 다른가?',
        '창으로 향한 짧은 걸음과 담으로 멀어지는 긴 보폭. 돌아가는 쪽에만 핏방울이 따른다.',
      ],
      [
        'bush steps',
        '흙에서 끊긴 발자국이 길에 없는 이유는?',
        '덤불 안의 흙은 무르지만 자갈은 단단하다. 빈 구간도 경로의 일부일 수 있다.',
        'bush.open',
      ],
      [
        'astra0 pin',
        '작은 구멍이 전부 장화의 징 자국일까?',
        '수레가 남긴 구멍은 바퀴가 한 바퀴 돌 때마다 반복된다. 창 아래에서는 발의 윤곽부터 찾자.',
        '@astra0',
      ],
      [
        'astra1 pout',
        '붉은 흔적을 모두 같은 경로에 넣어도 될까?',
        '물뿌리개 아래의 녹물은 제외한다. 창에서 멀어지는 발자국 옆 얼룩만 따로 따라가자.',
        '@astra1',
      ],
    ],
    '02': [
      [
        'ms ink',
        '탁자 위 원고는 방금 쓰던 종이일까?',
        '원고는 비서가 정서한 묶음이다. 고인이 쓰던 낱장이 어디 있는지는 아직 설명되지 않는다.',
      ],
    ],
    '03': [
      [
        'log rack',
        '사람이 돌아왔는지 어떤 두 기록으로 확인할까?',
        '장부에는 사람이, 걸이대에는 등이 돌아온다. 같은 번호를 두 곳에서 대조해야 한다.',
      ],
    ],
    '04': [
      [
        'wcase ccase',
        '유리 너머의 형체가 전시물인지 어떻게 가릴까?',
        '벽장에는 내 얼굴도 비친다. 사방이 유리인 중앙 진열장은 위치를 바꿔 반사와 실물을 가릴 수 있다.',
      ],
    ],
    '05': [
      [
        'sketchP placard',
        '신문 속 이름을 내가 만난 사람과 잇는 근거는?',
        '벽보의 맨더슨은 배에서 직접 그린 인물이다. 눈으로 확인한 얼굴과 신문의 주장을 구분하자.',
      ],
    ],
    '06': [
      [
        'range window',
        '부엌에 들어온 아침의 빛과 온도는 어땠나?',
        '밖은 안개로 어둡고 주전자도 미지근했다. 막 불을 붙인 부엌에서 바깥을 분간하기 어려웠다.',
      ],
    ],
    '07': [
      [
        'tw crumple',
        '같은 일곱 글자를 오늘 처음 쳤을까?',
        '기계에 남은 글자는 어제 버린 편지에도 찍혔다. 한 번의 실수로 보기 어렵다.',
      ],
    ],
    '08': [
      [
        'benchB tree',
        '그늘에 숨어 쪽지를 지켜볼 수 있는 자리는?',
        '가로등 끝의 벤치가 지난주 숨어 있던 은행나무와 가깝다. 쪽지를 두는 자리와 보는 자리를 구별하자.',
      ],
    ],
    '09': [
      [
        'rail sproot',
        '중앙계단의 구조를 가장 오래 봐 온 사람은?',
        '난간에서 보이는 계단은 홀로 이어진다. 서른 해를 일한 집사에게 밤에 이 길을 쓴 사람을 물어보자.',
      ],
    ],
    10: [
      [
        'window list',
        '안개 속 점멸이 정상인지 어떻게 비교할까?',
        '창에서는 불빛의 간격을, 등대표에서는 정해진 주기를 확인할 수 있다. 탑의 모습보다 간격이 중요하다.',
      ],
    ],
    11: [
      [
        'kido gate',
        '길에서 집 안까지 두 문 중 어느 쪽을 시험해야 할까?',
        '쪽문에는 소리를 낼 장치가 없다. 격자문은 여는 방법을 바꿔 시험해 보자.',
      ],
      [
        'gate musume',
        '옆집에서 들리지 않으면 아무도 안 들어왔을까?',
        '같은 문도 들어 올려 열면 조용하다. 이웃이 못 들었다는 사실은 아무도 오지 않았다는 증명이 아니다.',
        'quiet',
      ],
    ],
    12: [
      [
        'table fchair',
        '식사가 도중에 끊겼다는 두 흔적은?',
        '미지근한 수프가 남은 식탁 옆에 잘린 끈이 감긴 의자가 넘어져 있다. 식사와 소동을 같은 시간대에 놓아 보자.',
      ],
    ],
    13: [
      [
        'rose fountain',
        '원형 표시와 밟는 장치를 대조할 기준은?',
        '창에는 열두 칸, 분수에는 사방의 돌이 있다. 한 방향을 어느 칸에 맞출지 먼저 정해야 한다.',
      ],
    ],
    14: [
      [
        'band prog',
        '연주 시각을 좁힐 악기와 문서는?',
        '무대의 캐스터네츠는 순서표에서 한 곡에만 적혀 있다. 시각 대신 악기 소리로 목격담을 대조할 수 있다.',
      ],
    ],
    15: [
      [
        'ticket watch',
        '노인이 가진 물건으로 날짜와 시각을 나눈다면?',
        '차표는 날짜와 방향을, 시계는 시각을 준다. 표에 찍힌 날짜가 곧 사건 날짜인지는 별개다.',
      ],
    ],
    16: [
      [
        'empties waitress',
        '이미 마신 커피에 걸린 시간은?',
        '빈 잔의 수와 한 잔에 걸린다는 시간을 함께 놓아 보자. 막 받은 잔은 세지 않는다.',
      ],
      [
        'clock empties waitress',
        '아케치가 들어온 시각에서 첫 잔까지 거슬러 가려면?',
        '아케치가 들어온 시각에서 다 마신 잔의 시간만큼 거슬러 가 보자. 그때 보인 빛은 창가의 기억에서 확인하자.',
      ],
    ],
    17: [
      [
        'card ashtray',
        '방문객이 가져온 물건과 원래 방에 있던 물건은?',
        '명함은 접수처에 내밀었지만 성냥갑은 비치품이다. 두 물건을 모두 손님의 소지품으로 볼 수 없다.',
      ],
    ],
    18: [
      [
        'post torii',
        '버스에서 내린 뒤 저택까지 바로 도착할까?',
        '표지의 시각은 정류장 기준이다. 도리이에서 저택까지 산길을 걷는 시간도 따로 넣어야 한다.',
      ],
    ],
    19: [
      [
        'grille westwall',
        '목소리가 유리창 너머에서 들렸을까?',
        '창에는 내 그림자가 비친다. 두드림과 목소리가 들린 쪽은 창 없는 서쪽 벽이다.',
      ],
    ],
  };
  function rules(c) {
    if (G.Post?.isCase(c) && c.n === 3) return [['slip ledger', '악보를 서랍에 넣고 잠근 시각은?', '출발은 7시 20분. 장부에 적힌 10분 전으로 거슬러 가세요. 수첩을 닫고 책상을 다시 누르면 두 기록을 보며 번호를 맞출 수 있어요.']];
    const first = G.ROOM_INDEX[c.themeId]?.[0];
    return first === c.n ? links[c.themeId.slice(0, 2)] || [] : (G.Casebook?.rules(c) || []);
  }
  function available(st, condition) {
    if (!condition) return true;
    return condition.startsWith('@') ? !!st.astra?.[condition.slice(1)]?.done : !!st.flags[condition];
  }
  function match(c, keys) {
    return rules(c).find(([ids]) => ids.split(' ').sort().join(' ') === [...new Set(keys)].sort().join(' '));
  }
  function compare(picked, answer) {
    if (picked.length < 3 || !Array.isArray(answer) || picked.length !== answer.length)
      return '기록을 대조하고 다시 판단해 보자.';
    const misses = picked.reduce((n, x, i) => n + Number(x !== answer[i]), 0);
    if (misses <= Math.floor(picked.length / 3)) return '가설이 거의 맞는다. 남은 모순을 찾아보자.';
    return misses <= picked.length / 2
      ? '절반 이상이 맞는다. 연결 순서를 다시 보자.'
      : '가설의 출발점부터 다시 살펴보자.';
  }
  function entries(c) {
    const byId = new Map();
    for (const e of G.Save.theme(c.themeId).journal || []) {
      if (!e.k) continue;
      if (e.n !== c.n && !(G.Post?.isCase(c) && c.n === 3 && e.k === '2:slip:')) continue;
      const id = e.k.split(':')[1];
      if (id) byId.set(id, e);
    }
    return [...byId];
  }
  function open(c = G.Play.cur, discovery = null) {
    if (!c || c !== G.Play.cur) return;
    let message;
    const t = G.Themes.get(c.themeId),
      save = G.Save.theme(c.themeId),
      st = c.st;
    const list = rules(c),
      facts = (st.deductions ||= {}),
      rows = entries(c);
    const selected = new Set(st.pinned || []);
    const done = t.rooms.filter((r) => save.cleared[r.n]).length;
    const esc = G.UI.esc;
    const goals = list
      .map(
        ([ids, q, fact]) =>
          '<p>' + (facts[ids] ? '<b>✓ ' + esc(q) + '</b><br>' + esc(fact) : '◇ ' + esc(q)) + '</p>',
      )
      .join('');
    const traces = Object.values(st.astra || {});
    const notes = rows
      .map(
        ([id, e]) =>
          '<label class="inq-row"><input type="checkbox" value="' +
          esc(id) +
          '" ' +
          (selected.has(id) ? 'checked' : '') +
          '><span><b>' +
          esc(e.name) +
          '</b><br>' +
          esc(e.text) +
          '</span></label>',
      )
      .join('');
    const prior = [];
    const first = G.ROOM_INDEX[c.themeId]?.[0];
    if (!G.Casebook && first !== c.n && save.states?.[first]?.deductions) {
      for (const [id, , fact] of links[c.themeId.slice(0, 2)] || []) {
        if (save.states[first].deductions[id]) prior.push('<p>✓ ' + esc(fact) + '</p>');
      }
    }
    const history = prior.length
      ? '<details><summary>첫 공간에서 이은 근거 ' + prior.length + '개</summary>' + prior.join('') + '</details>'
      : '';
    const summary = G.Post?.isCase(c) ? '추리 연습 · ' + (c.n - 1) + '/2 장소' : t.title + ' · ' + done + '/' + t.rooms.length + ' 공간 해결';
    G.UI.modal({
      title: '추리 수첩',
      html:
        '<small>' +
        esc(summary) +
        '</small><h4>' +
        esc(c.stage.title) +
        '</h4>' +
        (G.Casebook?.seal(c) || '') + (discovery?'<div class="bt-discovery" role="status"><strong>새 근거를 연결했다</strong><p>'+esc(discovery)+'</p></div>':'')+
        (G.Casebook?.panel(c,list) || '') + G.Breakthrough.notebook(c) + history + (G.Casebook?.prior(c) || '') +
        (G.Post?.isCase(c) && c.n === 3 && !G.Post.linked(c) ? '<p>운행표와 보관 장부만 체크하고 <b>근거 연결</b>을 누르세요. 빠진 기록은 현장에서 조사하면 생겨요.</p>' : '') +
        (goals || '<p>다시 볼 기록을 골라 두면 답을 입력할 때 함께 볼 수 있다.</p>') +
        (traces.length
          ? '<p>살펴본 흔적 ' + traces.length + '개 중 ' + traces.filter((o) => o.done).length + '개 확인</p>'
          : '') +
        (rows.length
          ? '<p>기록을 골라 답안에 고정하세요.' + (G.Casebook?.active(c) ? ' 현장에서는 금색 고리로, 연결에 성공하면 옥색 고리로 표시됩니다.' : '') +
            (list.length ? ' 의문에 맞는 두세 개를 골라 연결해 보세요.' : '') +
            '</p>'
          : '<p>현장에서 물건과 사람을 조사하면 기록이 쌓입니다.</p>') +
        (G.Breakthrough.valid(c)?'<button type="button" class="bt-clear" '+(selected.size?'':'hidden')+'>선택한 기록 풀기</button>':'')+
        notes +
        '<p class="inq-msg" role="status"></p>',
      actions: [
        ...(list.length && rows.length
          ? [{ label: '근거 연결', primary: true, keep: true, onClick: connect }]
          : []),
        { label: '계속 조사' },
      ],
      after(body) {
        G.Casebook?.bind(c,body,list);
        G.Breakthrough.bind(c,body);
        message = body.querySelector('.inq-msg');
        const clear=body.querySelector('.bt-clear');
        if(clear)clear.onclick=()=>{
          selected.clear();st.pinned=[];G.Save.persist();clear.hidden=true;
          body.querySelectorAll('.inq-row input').forEach(x=>x.checked=false);
          message.textContent='';
        };
        for (const input of body.querySelectorAll('.inq-row input'))
          input.onchange = () => {
            if (input.checked && selected.size >= 3) {
              input.checked = false;
              tell('세 개까지 고정할 수 있다. 먼저 하나를 풀어 두자.');
              return;
            }
            input.checked ? selected.add(input.value) : selected.delete(input.value);
            if(clear)clear.hidden=!selected.size;
            st.pinned = [...selected];
            G.Save.persist();
            message.textContent = '답안에 고정한 기록 ' + selected.size + '개';
          };
      },
    });
    function tell(s) {
      message.textContent = s;
      message.scrollIntoView({ block: 'nearest' });
    }
    function connect() {
      if (selected.size < 2) return tell('어떤 두 기록을 함께 보면 좋을까?');
      const link = match(c, selected);
      if (!link && G.Post?.isCase(c)) return tell(c.st.seen.ledger ? '벽시계는 지금 시각을 가리켜요. 운행표와 보관 장부 두 개만 체크해 보세요.' : '마차 출발 시각을 찾았다면 큰 책상을 조사해 보세요.');
      if (!link) return tell('이 조합만으로는 위 의문을 설명하기 어렵다. 관찰한 사실을 다시 대조해 보자.');
      const [ids, , fact, condition] = link;
      if (!available(st, condition))
        return tell('두 기록은 관련이 있다. 현장으로 돌아가 물건을 한 번 더 조작해 보자.');
      if (facts[ids])return tell("이미 연결한 근거예요. 체크를 풀고 다른 기록을 이어 보세요.");
      if (!facts[ids]) {
        facts[ids] = true;
        G.Casebook?.celebrate(c,ids);
        G.Save.persist();
        G.FX?.found?.();
      }
      open(c,fact);
    }
  }
  function pinned(c) {
    const chosen = entries(c).filter(([id]) => c.st.pinned?.includes(id));
    if (!chosen.length) return '';
    return (
      '<details><summary>고정한 조사 기록 ' +
      chosen.length +
      '개</summary>' +
      chosen.map(([, e]) => '<p><b>' + G.UI.esc(e.name) + '</b><br>' + G.UI.esc(e.text) + '</p>').join('') +
      '</details>'
    );
  }
  return { open, compare, pinned, entries, rules, match, available };
})();
