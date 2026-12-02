// 상점: 테마 소장, 광고, 결제의 자리와 흐름. 실제 광고·결제 SDK 는 아직 없다.
// 수익 구조는 design/09-play-redesign.md 6·7절, design/10-app-release.md 3-0절.
//   - 모든 테마는 무료로 끝까지 한다. 소장하지 않은 테마는 장과 장 사이에 광고(showAd('stage')).
//   - 테마를 사면 영구 소장, 그 테마는 광고 없음(adFree).
//   - 힌트 1·2 무료, 힌트 3부터 보상형 광고(showAd('hint')) 또는 결제. 정답 보기·탐정의 기록은 결제.
// 구매 기록은 G.Save(저장의 purchases)에 둔다. 앱에서는 스토어 영수증이 진짜 기록이고, 여기 저장은 그 사본이다.
//
// 개발 모드(localhost·127.0.0.1 이거나 주소에 ?dev=1): 광고와 결제를 작은 확인 창으로 흉내 낸다.
// 개발 모드가 아니면 "준비 중" 안내만 띄우고 열지 않는다(장 사이 광고는 보여 줄 것이 없으니 그냥 지나간다).
// ※ 출시 빌드에서는 ?dev=1 을 막아야 한다(아무나 결제 없이 연다).
window.G = window.G || {};

G.Shop = (() => {
  // 상품(sku)
  //   theme:<테마>                 테마 1개 소장 3,300원
  //   pack:5 · pack:10 · all        5개 14,900원 · 10개 27,900원 · 19개 전부 49,000원(묶음은 상점 화면을 만들 때 고른 테마마다 theme:<테마>를 함께 남긴다)
  //   hint:<테마>:<방>:<번호>       힌트 3 이상 낱개(가격 미정. 보상형 광고로도 연다)
  //   answer:<테마>:<방>:<자물쇠>   정답 보기 2,200원(보지 말라는 억지력 가격)
  //   record:<테마>                 탐정의 기록 1,100원(한 번 사면 그 테마 내내)
  const PRICE = { theme: 3300, 'pack:5': 14900, 'pack:10': 27900, all: 49000, hint: null, answer: 2200, record: 1100 };
  const kindOf = (sku) => (PRICE[sku] !== undefined ? sku : String(sku).split(':')[0]);
  const price = (sku) => PRICE[kindOf(sku)];
  const won = (v) => (v == null ? '가격 미정' : `${v.toLocaleString('ko-KR')}원`);

  // 출시 빌드: G.RELEASE = true 를 index.html 에서 먼저 정하면 개발 모드는 절대 켜지지 않는다.
  // Capacitor 앱은 http(s)://localhost 로 돌기 때문에, 앱 안(window.Capacitor)에서는 주소와 ?dev=1 을 보지 않는다.
  const dev = (() => {
    try {
      if (G.RELEASE) return false;
      // 시험판(tools/build_web.mjs 가 index.html 에 G.WEBTEST 를 넣는다. 웹 시험판과 안드로이드 시험 앱): 결제가 없으니 흉내 창으로 연다.
      if (G.WEBTEST) return true;
      if (window.Capacitor) return false;
      const h = location.hostname;
      return ['localhost', '127.0.0.1', '[::1]', '::1'].includes(h) || /\.localhost$/.test(h) || new URLSearchParams(location.search).get('dev') === '1';
    } catch (e) { return false; }
  })();

  const has = (sku) => G.Save.bought(sku);
  // 테마 소장: 그 테마를 샀거나 전부를 샀다
  const owns = (themeId) => has('theme:' + themeId) || has('all');
  // 광고 없이 하기: 지금은 소장과 같다. 나중에 '광고 제거' 상품이 생기면 여기서 함께 본다.
  const adFree = (themeId) => owns(themeId);

  // 상품 이름(확인 창에 쓴다)
  function label(sku) {
    const [k, a, b, c] = String(sku).split(':');
    const tt = (id) => { const t = G.Themes && G.Themes.get(id); return t ? `〈${t.title}〉` : ''; };
    if (k === 'theme') return `${tt(a)} 테마 소장`;
    if (k === 'pack') return `테마 ${a}개 묶음`;
    if (k === 'all') return '테마 19개 전부';
    if (k === 'hint') return `${tt(a)} 공간 ${b} · 힌트 ${c}`;
    if (k === 'answer') return `${tt(a)} 공간 ${b} · 정답 보기`;
    if (k === 'record') return `${tt(a)} 탐정의 기록`;
    return sku;
  }

  // 작은 확인 창. done(true) 는 "예"를 눌렀을 때만. 닫기·바깥 누르기는 false.
  function ask({ title, html, yes, no }, done) {
    let ok = false;
    const actions = [];
    if (no !== false) actions.push({ label: no || '취소', quiet: true });
    actions.push({ label: yes, primary: true, keep: true, onClick: () => { ok = true; G.UI.hide(); } });
    G.UI.modal({ title, html, cls: 'shop', actions, close: () => done(ok) });
  }
  function notReady(what, done) {
    G.UI.modal({ title: '준비 중', cls: 'shop', html: `<p>${what}은(는) 앱 출시 때 열립니다.</p>`, actions: [{ label: '확인', primary: true }], close: () => done(false) });
  }

  // 광고. kind: 'stage'(장 사이) | 'hint'(힌트를 여는 보상형). 끝나면 done(본 것으로 칠지).
  function showAd(kind, done) {
    done = done || (() => {});
    // ── SDK 자리 ── Capacitor 광고 플러그인(예: AdMob)을 붙이면 여기서 부른다.
    //   'stage' → 전면 광고. 닫히면(보았든 건너뛰었든) done(true).
    //   'hint'  → 보상형 광고. 보상 이벤트를 받았을 때만 done(true), 중간에 닫으면 done(false).
    //   광고를 못 불러오면(오프라인 등) 'stage' 는 그냥 지나가고, 'hint' 는 안내 뒤 done(false).
    if (!dev) return kind === 'stage' ? done(true) : notReady('광고 보고 힌트 열기', done);
    if (kind === 'stage') {
      return ask({ title: '개발용 · 광고 자리', html: '<p>장과 장 사이 광고가 나올 자리입니다. 테마를 소장하면 나오지 않습니다.</p>', yes: '광고 시청 완료로 처리', no: false }, () => done(true));
    }
    ask({ title: '개발용 · 보상형 광고', html: '<p>광고를 끝까지 보면 다음 힌트가 열립니다.</p>', yes: '광고 시청 완료로 처리' }, done);
  }

  // 결제. 이미 샀으면 바로 done(true). 산 것은 G.Save 에 남는다.
  function buy(sku, done) {
    done = done || (() => {});
    if (has(sku)) return done(true);
    // ── SDK 자리 ── Capacitor 결제 플러그인(예: RevenueCat, cordova-plugin-purchase)을 붙이면 여기서 부른다.
    //   스토어 상품 id 는 sku 를 그대로 쓰거나 표로 잇는다(answer·hint 처럼 방마다 다른 것은 소모성 상품 하나 + 이 sku 를 기록).
    //   결제가 끝나면 G.Save.addPurchase(sku, { receipt }) 후 done(true). 앱을 다시 깔면 '구매 복원'에서 theme·record 를 되살린다.
    if (!dev) return notReady('결제', done);
    ask({ title: '개발용 · 결제', html: `<p><b>${label(sku)}</b><br>${won(price(sku))}</p><p class="shop-note">개발 모드라 실제로 결제하지 않습니다.</p>`, yes: '결제 없이 열기' }, (ok) => {
      if (ok) G.Save.addPurchase(sku, { dev: true });
      done(ok);
    });
  }

  // 장과 장 사이: themeId 테마의 fromIdx 장을 끝내고 toIdx 장을 시작하기 직전(둘 다 G.THEME_STAGES[themeId] 의 0부터 번호).
  // 이야기 조각을 다 보여 준 뒤, "제n장" 시작 카드보다 먼저 부른다. 소장하지 않은 테마만 광고를 거친다. 끝나면 반드시 done().
  function betweenStages(themeId, fromIdx, toIdx, done) {
    if (adFree(themeId)) return done();
    showAd('stage', () => done());
  }

  return { owns, adFree, showAd, buy, has, betweenStages, price, won, label, get dev() { return dev; } };
})();
