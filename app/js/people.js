// 인물 수첩(2026-12-11, design/PLAN.md 2번): 이 사건에 나오는 사람을 카드로. 이름 · 한 줄 소개 · 이어진 단서 수 · 내 메모 한 줄.
// 스포일러 금지: 소개는 그림책(사건 시작) 수준까지만. 아직 그 장에 이르지 않은 사람은 ???로 가린다.
// 단서 수는 엔진이 쌓는 조사 기록(save.journal)에서 그 사람 이름이 나온 조사 수만 센다(글은 보여 주지 않는다: 글은 유료 '탐정의 기록').
// 인물 자료가 없는 사건은 메뉴에서 인물 수첩 줄을 감춘다. 다른 사건은 아래 CAST 에 더한다.
G.People = (() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => G.UI.esc(String(s == null ? '' : s));
  // from: 그 사람이 드러나는 장(0 = 1장). keys: 조사 기록에서 이 사람을 가리키는 말
  const CAST = {
    '01-yellow-room': [
      { name: '조제프 루르타비유', line: '나. 『에포크』의 열여덟 살 기자', keys: ['루르타비유'], from: 0, me: true },
      { name: '마틸드 스탕제르송', line: '교수의 딸이자 조수. 노란 방에서 습격당했다', keys: ['마틸드', '스탕제르송 양'], from: 0 },
      { name: '스탕제르송 교수', line: '늙은 과학자. 별채 실험실의 주인', keys: ['스탕제르송 교수', '스탕제르송 씨'], from: 0 },
      { name: '자크 영감', line: '교수 집안에서 오래 일한 늙은 하인', keys: ['자크'], from: 0 },
      { name: '로베르 다르작', line: '소르본의 교수. 마틸드와 곧 결혼한다', keys: ['다르작'], from: 0 },
      { name: '프레데릭 라르상', line: '파리 경찰청의 이름난 형사', keys: ['라르상'], from: 0 },
      { name: '베르니에 부부', line: '성 문을 지키는 문지기 부부', keys: ['베르니에', '문지기'], from: 0 },
      { name: '산지기', line: '성의 숲을 지키는 사내', keys: ['산지기'], from: 0 },
    ],
  };
  const COLORS = ['#a3202a', '#5b4a7a', '#4a6a5a', '#2f3b5a', '#7a4a2a', '#6b6b6b', '#8a6a3a', '#3f6a7a'];
  // Build a roster only from encounters actually recorded in the save.
  function cast(id) {
    const t=G.catalog(id);
    if(!t || t.tutorial)return null;
    const list=(CAST[id]||[]).map(p=>({...p}));
    const save=G.Save.theme(id);
    const seen=new Map();
    for(const e of save.journal||[]){
      if(!e.k || !e.name)continue;
      const k=e.k.split(':')[1], room=G.ROOMS[id]?.[e.n];
      const v=G.caseData?.[id.slice(0,2)+'.'+e.n]?.voice;
      const speaker=v?.[0]===k;
      const p=room?.props.find(p=>p.id===k);
      if(!room || (!speaker && p?.model!=='common:person'))continue;
      const name=speaker?v[2]:(p.name||e.name);
      if(typeof name!=='string')continue;
      let record=list.find(person=>person.name===name) || seen.get(name);
      if(!record){
        record={name,keys:[name],line:'만난 곳 · '+room.title,from:0};
        list.push(record);seen.set(name,record);
      }
      if(speaker && save.states?.[e.n]?.interview)record.line='추가 진술 · '+v[5];
    }
    return list.length?list:null;
  }
  const curId = () => G.Play.cur && G.Play.cur.themeId;

  function clueCount(save, p) {
    return (save.journal || []).filter((e) => e && p.keys.some((k) => (e.text || '').includes(k) || (e.name || '').includes(k))).length;
  }

  // 메뉴를 열 때: 인물 자료가 없는 사건이면 줄을 감추고, 처음이면 '새로' 표시
  function mark() {
    const id = curId(), row = document.querySelector('.menu-row[data-tool=people]'), badge = $('people-new');
    const has = !!(id && cast(id));
    if (row) row.hidden = !has;
    if (badge) badge.hidden = !has || !!G.Save.theme(id).peopleSeen;
  }

  function open() {
    const id = curId(), list = id && cast(id);
    if (!list) return G.UI.toast('이 사건의 인물 수첩은 아직 준비 중입니다.');
    const save = G.Save.theme(id);
    save.peopleSeen = true; save.people = save.people || {};
    const ch = save.chapter || 0;
    const shown = list.filter((p) => ch >= (p.from || 0) || clueCount(save, p) > 0);
    const hidden = list.length - shown.length;
    const card = (p, i) => {
      const n = clueCount(save, p);
      return `<div class="ppl-card"><div class="ppl-ini" style="background:${COLORS[i % COLORS.length]}">${esc(p.me ? '나' : p.name[0])}</div>
        <div class="ppl-body"><div><span class="ppl-name">${esc(p.name)}</span>${n ? `<span class="ppl-met">단서 ${n}</span>` : ''}</div>
        <div class="ppl-role">${esc(p.line)}</div>
        <input class="ppl-memo" data-who="${esc(p.name)}" maxlength="60" placeholder="내 메모 (알게 된 것)" value="${esc(save.people[p.name] || '')}"></div></div>`;
    };
    const locked = Array.from({ length: hidden }, () => '<div class="ppl-card locked"><div class="ppl-ini" style="background:#8f8676">?</div><div class="ppl-body"><div class="ppl-name">???</div><div class="ppl-role">아직 만나지 않은 사람. 사건을 진행하면 채워집니다.</div></div></div>').join('');
    G.UI.modal({
      title: '인물 수첩', cls: 'people',
      html: `<p class="ppl-sub">만난 사람 ${shown.length} / ${list.length} · 메모 칸에 그 사람에 대해 알게 된 것을 적어 두면 조립이 쉬워집니다.</p>
        <div class="ppl-list">${shown.map((p) => card(p, list.indexOf(p))).join('')}${locked}</div>`,
      after: (body) => body.querySelectorAll('.ppl-memo').forEach((inp) => {
        let t = null;
        inp.addEventListener('input', () => { save.people[inp.dataset.who] = inp.value; clearTimeout(t); t = setTimeout(G.Save.persist, 400); });
        inp.addEventListener('keydown', (e) => e.stopPropagation());   // 메모를 쓰는 동안 게임 단축키가 먹지 않게
      }),
    });
    G.Save.persist(); mark();
  }

  return { open, mark, has: (id) => !!cast(id) };
})();
