// 「출처와 저작권」 창. 문구 원본: design/release/credits.md 1절. 내부 메모(국가별 주의·법무 질문)는 싣지 않는다.
// 19편의 원어 제목·작가·연도는 G.CATALOG(themes/catalog.js)를 그대로 쓰고, 여기에는 "근거 한 줄"과 기술 목록만 둔다.
window.G = window.G || {};
G.Credits = (() => {
  const RAN = '작가가 1965년에 사망했고, 일본에서 사후 50년이 지나 보호 기간이 끝났다.';
  const OSA = '작가가 1945년에 사망해 사후 보호 기간이 지났다.';
  const PROOF = {
    '01-yellow-room': '작가가 1927년에 사망해 사후 보호 기간이 지났다.',
    '02-leavenworth': '작가가 1935년에 사망해 사후 보호 기간이 지났다.',
    '03-koki': OSA,
    '04-injuu': RAN,
    '05-trent': '작가가 1956년에 사망했고, 발표 후 100년이 넘었다.',
    '06-big-bow': '작가가 1926년에 사망해 사후 보호 기간이 지났다.',
    '07-kotou-no-oni': RAN,
    '08-yaneura': RAN,
    '09-greene': '작가가 1939년에 사망했고, 미국에서는 1928년 발표작의 보호가 2024년에 끝났다.',
    '10-toudaiki': OSA,
    '11-shinri-shiken': RAN,
    '12-crystal-stopper': '작가가 1941년에 사망해 사후 보호 기간이 지났다.',
    '13-kokushikan': '작가가 1946년에 사망해 일본·한국에서 보호 기간이 지났다.',
    '14-main': '작가가 1957년에 사망해 한국에서 보호 기간이 지났다.',
    '15-tomurai': OSA,
    '16-d-zaka': RAN,
    '17-nisen-douka': RAN,
    '18-furenzoku': '작가가 1955년에 사망해 일본·한국에서 보호 기간이 지났다.',
    '19-dogura-magura': '작가가 1936년에 사망해 사후 보호 기간이 지났다.',
  };
  // 쓰고 있는 외부 구성요소(index.html 의 script·글꼴 링크 기준)
  const TECH = [
    { name: 'three.js r128', note: '3D 그래픽 · MIT 라이선스 · © 2010–2021 three.js authors (cdnjs 에서 불러옴)' },
    { name: 'Black Han Sans', note: '글꼴 · SIL Open Font License 1.1 (Google Fonts)' },
    { name: 'Noto Sans KR', note: '글꼴 · SIL Open Font License 1.1 · © Google / Adobe (Google Fonts)' },
    { name: 'Noto Serif KR', note: '글꼴 · SIL Open Font License 1.1 · © Google / Adobe (Google Fonts)' },
    { name: 'Noto Serif JP', note: '글꼴 · SIL Open Font License 1.1 · © Google / Adobe (Google Fonts)' },
    { name: 'Cormorant Garamond', note: '글꼴 · SIL Open Font License 1.1 · © Christian Thalmann (Google Fonts)' },
  ];

  function html() {
    const esc = G.UI.esc;
    const rows = (G.CATALOG || []).map((t, i) => `<li class="cr-item">
      <div class="cr-no">${String(i + 1).padStart(2, '0')}</div>
      <div class="cr-main"><b lang="und">${esc(t.original)}</b>
        <span>${esc(t.author)}${t.authorKo && t.authorKo !== t.author ? ' (' + esc(t.authorKo) + ')' : ''} · ${esc(t.year)}</span>
        <small>〈${esc(t.title)}〉 · ${esc(PROOF[t.id] || '')}</small></div></li>`).join('');
    const tech = TECH.map((x) => `<li><b>${esc(x.name)}</b><span>${esc(x.note)}</span></li>`).join('');
    return `<div class="credits-body">
      <p>〈잠긴 문〉은 고전 추리소설 19편을 바탕으로 만든 게임입니다. 각 테마의 이야기, 인물, 장소는 원작에서 가져왔고, 방의 구조와 퍼즐, 글, 그림, 소리는 이 게임을 위해 새로 만들었습니다.</p>
      <p><b>게임은 원작을 바탕으로 각색한 것이며, 원작과 같지 않습니다.</b> 원작의 문장은 원어판을 읽고 새로 썼으며, 어떤 번역본의 문장도 옮기지 않았습니다. 아래 작품은 모두 저작자 사후 보호 기간이 끝난 것으로 확인한 작품입니다. 원작의 결말은 이 화면에 없습니다.</p>
      <h4>원작 19편</h4><ol class="cr-list">${rows}</ol>
      <h4>게임에 쓴 기술</h4><ul class="cr-tech">${tech}</ul>
      <p class="cr-foot">〈잠긴 문〉에 나오는 그림, 글, 소리, 프로그램은 제작자가 만들었습니다. 영화, 드라마, 다른 게임의 각색에서 나온 모습(배우의 얼굴, 의상, 로고)은 따라 하지 않았습니다.</p>
    </div>`;
  }

  function show() {
    G.UI.modal({ title: '출처와 저작권', cls: 'credits', html: html(), actions: [{ label: '닫기', primary: true }] });
  }
  return { show, html };
})();
