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
    { name: 'three.js r128', note: '3D 그래픽 · MIT 라이선스 · © 2010–2021 three.js authors (앱 안에 포함)' },
    { name: 'Gowun Batang · Gowun Dodum', note: '글꼴 · SIL Open Font License 1.1 · © 류양희(Yanghee Ryu) (앱에서는 앱 안에 포함, 웹에서는 Google Fonts)' },
    { name: 'Cormorant Garamond', note: '글꼴 · SIL Open Font License 1.1 · © Christian Thalmann (앱 안에 포함)' },
    { name: 'Nanum Pen Script (나눔손글씨 펜)', note: '글꼴 · SIL Open Font License 1.1 · © NAVER (추리 노트·책갈피 손글씨, 인터넷이 있을 때 Google Fonts에서)' },
    { name: 'Noto Serif JP', note: '글꼴 · SIL Open Font License 1.1 · © Google / Adobe (일본어 표지 제목, 인터넷이 있을 때 Google Fonts에서)' },
  ];

  // 배경음악(app/music, tools/make_music.mjs). 모두 위키미디어 공용 파일 페이지에서 녹음의 라이선스를 확인했다(2026-12-08).
  // CC BY·BY-SA 는 곡명·연주자·라이선스·출처를 적고, 고친 사실을 밝힌다. 바탕: design/music/candidates.md
  const CC = { 'CC BY 3.0': 'by/3.0', 'CC BY 4.0': 'by/4.0', 'CC BY-SA 3.0': 'by-sa/3.0', 'CC BY-SA 4.0': 'by-sa/4.0', CC0: 'publicdomain/zero/1.0' };
  const MUSIC = [
    ['library', '쇼팽 — 녹턴 Op.55 1번', 'Luke Faulkner (Musopen)', 'CC0', 'Chopin_-_Nocturne-op-55-no-1.ogg'],
    ['01', '사티 — 그노시엔느 1번', 'La Pianista', 'CC BY-SA 3.0', 'Satie_-_Gnossienne_1.ogg'],
    ['02', '차이콥스키 — 안단테 칸타빌레(첼로와 현악 합주)', 'New York Classical Players · 첼로 Madeline Fayette · 지휘 Dongmin Kim', 'CC BY 3.0', 'NYCP_Tchaikovsky_Andante_cantabile.webm'],
    ['03', 'Long Note Three', 'Kevin MacLeod (incompetech.com)', 'CC BY 3.0', 'Long_Note_Three_(ISRC_USUAN1100424).mp3'],
    ['04', '사티 — 그노시엔느 1번', 'Jaan Patterson', 'CC0', 'Jaan_Patterson_-_05_-_Gnossiennes_No1_ric_Alfred_Leslie_Satie.ogg'],
    ['05', '엘가 — 「인도의 왕관」 모음곡 4. 간주곡(편곡 Frank Winterbottom)', '미국 해병대 군악대(United States Marine Band)', '공공 영역(미국 정부 저작물)', 'The_Crown_of_India_Suite,_4._Intermezzo_-_U.S._Marine_Band.ogg'],
    ['06', '베토벤 — 피아노 소나타 14번 「월광」 1악장', 'Paul Pitman (Musopen)', '공공 영역', "Ludwig_van_Beethoven_-_sonata_no._14_in_c_sharp_minor_'moonlight',_op._27_no._2_-_i._adagio_sostenuto.ogg"],
    ['07', '드뷔시 — 가라앉은 성당', 'Ivan Ilić', 'CC BY 3.0', 'La_Cathédrale_engloutie_-_Claude_Debussy_-_performed_by_Ivan_Ilic.ogg'],
    ['08', '사티 — 그노시엔느 4번', 'La Pianista', 'CC BY-SA 3.0', 'Gnossienne_4_(Satie).ogg'],
    ['09', '라흐마니노프 — 엘레지 Op.3 1번', 'Oksana Yevsyukova · 녹음 Павло Зубов', 'CC BY-SA 3.0', 'Рахманінов-елегія.ogg'],
    ['10', '시카노토오네(사슴의 먼 울음, 샤쿠하치 본곡)', '아라키 고도 3세(荒木古童) · 1930년대 SP 음반', '공공 영역(일본)', 'Shikanotoone_new.ogg'],
    ['11', 'Ishikari Lore', 'Kevin MacLeod (incompetech.com)', 'CC BY 3.0', 'Ishikari_Lore_(ISRC_USUAN1100192).mp3'],
    ['12', '드뷔시 — 가면', 'Eunmi Ko', 'CC BY-SA 4.0', 'Claude_Debussy_-_Masques_-_Eunmi_Ko.ogg'],
    ['13', '바흐 — 파사칼리아 다단조 BWV 582(앞부분)', 'Andreas Arand', 'CC BY-SA 4.0', '1009-Bach-Passacaglia_c-moll_582.mp3'],
    ['14', '구아리랑(국악기 연주)', '한국저작권위원회', 'CC BY 4.0', 'Old_Arirang.wav'],
    ['15', '쇼팽 — 장송행진곡 다단조 Op.72 2번', 'Aya Higuchi (Musopen)', 'CC0', 'Funeral_March_Chopin_Op_72_2.ogg'],
    ['16', 'Whispering (1920)', 'Paul Whiteman and His Ambassador Orchestra', '공공 영역(미국 1923년 이전 음반)', 'Paul_Whiteman_and_His_Ambassador_Orchestra_-_Whispering.flac'],
    ['17', '메이플 리프 래그(1916년 피아노롤)', 'Scott Joplin', '공공 영역', 'Maple_leaf_rag_-_played_by_Scott_Joplin_1916_V2.ogg'],
    ['18', '사티 — 짐노페디 1번', 'Robin Alciatore (Musopen)', '공공 영역', 'Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg'],
    ['19', '라벨 — 「밤의 가스파르」 2. 교수대', 'OE1FEU', 'CC BY-SA 4.0', 'Maurice_Ravel-_Gaspard_de_la_Nuit-_II_Le_Gibet.flac'],
  ];
  function musicHtml() {
    const esc = G.UI.esc;
    const where = (k) => (k === 'library' ? '서재' : ((G.CATALOG || []).find((t) => t.id.startsWith(k + '-')) || {}).title || k);
    return MUSIC.map(([k, title, who, lic, file]) => `<li><b>${esc(where(k))} · ${esc(title)}</b><span>연주 ${esc(who)} · ${esc(lic)}${CC[lic] ? ' (creativecommons.org/licenses/' + CC[lic] + ')' : ''}<br>출처: 위키미디어 공용 File:${esc(file)}</span></li>`).join('');
  }

  function html() {
    const esc = G.UI.esc;
    // 원작은 발표 연도 순으로 적는다(서재 순서와 다르게). 어느 사건이 어느 원작인지는 그 사건을 해결한 뒤에만 보인다.
    const solved = (t) => !!(G.Themes && G.Themes.solved && G.Themes.solved(t.id));
    const rows = (G.CATALOG || []).slice().sort((x, y) => x.year - y.year || String(x.original).localeCompare(String(y.original))).map((t, i) => `<li class="cr-item">
      <div class="cr-no">${String(i + 1).padStart(2, '0')}</div>
      <div class="cr-main"><b lang="und">${esc(t.original)}</b>
        <span>${esc(t.author)}${t.authorKo && t.authorKo !== t.author ? ' (' + esc(t.authorKo) + ')' : ''} · ${esc(t.year)}</span>
        <small>${solved(t) ? `〈${esc(t.title)}〉 · ` : '〈사건을 해결하면 이어집니다〉 · '}${esc(PROOF[t.id] || '')}</small></div></li>`).join('');
    const tech = TECH.map((x) => `<li><b>${esc(x.name)}</b><span>${esc(x.note)}</span></li>`).join('');
    return `<div class="credits-body">
      <p>〈탐정의 서재〉은 고전 추리소설 19편을 바탕으로 만든 게임입니다. 각 테마의 이야기, 인물, 장소는 원작에서 가져왔고, 방의 구조와 퍼즐, 글, 그림, 효과음은 이 게임을 위해 새로 만들었습니다. 배경음악은 저작권이 끝났거나 자유 이용이 허락된 녹음을 썼습니다.</p>
      <p><b>게임은 원작을 바탕으로 각색한 것이며, 원작과 같지 않습니다.</b> 원작의 문장은 원어판을 읽고 새로 썼으며, 어떤 번역본의 문장도 옮기지 않았습니다. 아래 작품은 모두 저작자 사후 보호 기간이 끝난 것으로 확인한 작품입니다. 원작의 결말은 이 화면에 없습니다.</p>
      <h4>원작 19편</h4><ol class="cr-list">${rows}</ol>
      <h4>배경음악</h4><p class="cr-note">게임에 맞게 앞뒤를 자르고, 곡마다 소리 크기를 맞추고, 모노로 줄였습니다(흑사관의 파사칼리아는 앞부분만). CC BY-SA 곡을 이렇게 고친 파일도 원래와 같은 CC BY-SA 조건으로 쓸 수 있습니다.</p><ul class="cr-tech">${musicHtml()}</ul>
      <h4>게임에 쓴 기술</h4><ul class="cr-tech">${tech}</ul>
      <p class="cr-foot">〈탐정의 서재〉에 나오는 그림, 글, 효과음, 프로그램은 제작자가 만들었습니다(배경음악은 위 목록). 영화, 드라마, 다른 게임의 각색에서 나온 모습(배우의 얼굴, 의상, 로고)은 따라 하지 않았습니다.</p>
    </div>`;
  }

  function show() {
    G.UI.modal({ title: '출처와 저작권', cls: 'credits', html: html(), actions: [{ label: '닫기', primary: true }] });
  }
  return { show, html, MUSIC };
})();
