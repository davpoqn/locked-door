// 앱 스토어 연결: 광고(AdMob)와 인앱 결제(RevenueCat). 앱(Capacitor) 안에서만 움직인다.
// 웹에서는 플러그인이 없으니 ads·iap 가 false 이고, shop.js 가 예전처럼 흉내 창이나 "준비 중"으로 처리한다.
//
// 광고 단위 id 와 결제 키는 tools/build_web.mjs 가 빌드할 때 환경 변수에서 G.KEYS 로 넣는다(저장소에는 적지 않는다).
//   광고 id 가 없으면 구글의 시험 광고 단위를 쓴다(진짜 광고 수익은 없고, 계정 정지 걱정도 없다).
//   결제 키가 없으면 결제는 꺼진 것으로 친다(ads 는 그대로 움직인다).
// 플러그인: @capacitor-community/admob 7.2.0, @revenuecat/purchases-capacitor 11.3.3 (mobile/package.json)
window.G = window.G || {};

G.Store = (() => {
  const C = window.Capacitor;
  const native = !!(C && C.isNativePlatform && C.isNativePlatform());
  const platform = native && C.getPlatform ? C.getPlatform() : 'web';   // 'ios' | 'android' | 'web'
  const plugin = (name) => (native && C.Plugins && C.Plugins[name]) || null;
  const K = G.KEYS || {};
  const AdMob = plugin('AdMob');
  const Purchases = plugin('Purchases');
  const rcKey = ((K.rc || {})[platform] || '').trim().replace(/^["'`]+|["'`]+$/g, '').trim();   // 비밀값에 따옴표가 함께 들어가도 키만 쓴다

  // ── 광고 ──────────────────────────────────────────────
  // 구글 공식 시험 광고 단위(https://developers.google.com/admob/ios/test-ads, /android/test-ads)
  const TEST = {
    ios: { stage: 'ca-app-pub-3940256099942544/4411468910', hint: 'ca-app-pub-3940256099942544/1712485313' },
    android: { stage: 'ca-app-pub-3940256099942544/1033173712', hint: 'ca-app-pub-3940256099942544/5224354917' },
  };
  const realUnit = (kind) => (((K.ad || {})[platform] || {})[kind] || '').trim();
  // 진짜 광고 단위는 출시판(G.RELEASE)에서만. TestFlight·개발 빌드는 늘 시험 광고(내 기기에서 진짜 광고를 보거나 누르면 무효 트래픽으로 계정이 막힐 수 있다)
  const unit = (kind) => (G.RELEASE && realUnit(kind)) || (TEST[platform] || {})[kind];
  const loaded = { stage: false, hint: false };
  const loading = { stage: null, hint: null };
  let adInit = null, canAds = true, privacyRequired = false, showing = false;

  // 시작: 광고 SDK 를 켜고, 유럽 등 동의가 필요한 곳이면 구글 동의 창(UMP), 아이폰이면 추적 허용 질문(ATT).
  // 추적을 거절해도 광고는 나온다(맞춤 광고가 아닐 뿐). 한 번만 돈다.
  function initAds() {
    if (!AdMob) return Promise.resolve(false);
    if (adInit) return adInit;
    adInit = (async () => {
      try {
        await AdMob.initialize({});
      } catch (e) { return false; }
      try {
        let info = await AdMob.requestConsentInfo();
        if (info.status === 'REQUIRED' && info.isConsentFormAvailable) info = await AdMob.showConsentForm();
        privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
        if (info.canRequestAds === false) canAds = false;
      } catch (e) { /* 동의 정보를 못 받으면(오프라인 등) 광고 요청은 SDK 판단에 맡긴다 */ }
      if (platform === 'ios') {
        try {
          const s = await AdMob.trackingAuthorizationStatus();
          if (s.status === 'notDetermined') await AdMob.requestTrackingAuthorization();
        } catch (e) { /* 무시 */ }
      }
      if (canAds) { prepare('stage'); prepare('hint'); }
      return canAds;
    })();
    return adInit;
  }

  // 미리 불러 두기. 성공하면 true.
  function prepare(kind) {
    if (loaded[kind]) return Promise.resolve(true);
    if (loading[kind]) return loading[kind];
    const opts = { adId: unit(kind), isTesting: !realUnit(kind) };
    const call = kind === 'stage' ? AdMob.prepareInterstitial(opts) : AdMob.prepareRewardVideoAd(opts);
    loading[kind] = call.then(() => (loaded[kind] = true), () => false).finally(() => { loading[kind] = null; });
    return loading[kind];
  }
  const within = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(false), ms))]);

  // 광고가 떠 있는 동안 게임 소리(배경음악·효과음이 같은 소리 장치)를 멈춘다
  function hold(on) {
    const c = G.Sound && G.Sound.context && G.Sound.context();
    if (!c) return;
    try { if (on) c.suspend(); else c.resume(); } catch (e) { /* 무시 */ }
  }

  // 보여 주기. kind 'stage'(전면) | 'hint'(보상형). wait: 아직 안 불러왔으면 기다릴 최대 시간(ms).
  // 결과: true(전면은 닫힘, 보상형은 보상 받음) · false(보상형을 끝까지 안 봄) · null(광고를 못 띄움)
  async function showAd(kind, wait) {
    if (!AdMob || showing) return null;
    if (!(await initAds()) || !canAds) return null;
    if (!loaded[kind] && !(await within(prepare(kind), wait || 0))) return null;
    loaded[kind] = false;
    showing = true;
    hold(true);
    return new Promise((resolve) => {
      let rewarded = false, over = false;
      const subs = [];
      const on = (ev, fn) => subs.push(Promise.resolve(AdMob.addListener(ev, fn)));
      const fin = (v) => {
        if (over) return;
        over = true;
        subs.forEach((h) => h.then((x) => x && x.remove && x.remove(), () => {}));
        showing = false;
        hold(false);
        setTimeout(() => prepare(kind), 500);   // 다음 것을 미리
        resolve(v);
      };
      if (kind === 'stage') {
        on('interstitialAdDismissed', () => fin(true));
        on('interstitialAdFailedToShow', () => fin(null));
        AdMob.showInterstitial().catch(() => fin(null));
      } else {
        on('onRewardedVideoAdReward', () => { rewarded = true; });
        // 닫힘 알림이 보상 알림보다 먼저 올 때가 있어 잠깐 기다렸다 정한다
        on('onRewardedVideoAdDismissed', () => setTimeout(() => fin(rewarded), 400));
        on('onRewardedVideoAdFailedToShow', () => fin(null));
        AdMob.showRewardVideoAd().then((item) => { if (item) rewarded = true; }, () => fin(rewarded ? true : null));
      }
    });
  }
  // 유럽 이용자용 "광고 개인정보 설정"(동의 바꾸기). 필요한 곳에서만 설정 화면에 줄이 생긴다.
  async function privacyForm() {
    if (!AdMob) return;
    try { await AdMob.showPrivacyOptionsForm(); } catch (e) { /* 무시 */ }
  }

  // ── 인앱 결제 ──────────────────────────────────────────
  // 스토어 상품 id. App Store Connect·Play Console 에 이 이름 그대로 만든다(마침표·밑줄만, 하이픈 불가).
  //   theme_<테마> / pack3_01_02_03       비소모성. 선택한 세 권은 정렬한 번호로 영수증에 남긴다.
  //   theme_all 은 기존 광고 면제도 보존하는 복원 전용 상품이다.
  //   theme_all_19 는 전권만, adfree 는 광고 제거만, master 는 둘 다.
  //   record_<테마>                    비소모성(탐정의 기록)
  //   hint 소모성. 예전 answer 소모성은 이 기기에 저장된 열람 내역만 보존한다.
  const PREFIX = 'com.detectivestudy.app.';
  const safe = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const CONSUMABLE = new Set(['hint']);
  const permanent = new Map([['all','theme_all'], ['all19','theme_all_19'], ['master','master'], ['adfree','adfree']]);
  const books = () => (G.CATALOG || []).filter(t => !t.tutorial);
  function packSku(ids) {
    if (!Array.isArray(ids) || ids.length !== 3 || new Set(ids).size !== 3) return null;
    const numbers = ids.map(id => books().find(t => t.id === id)?.id.slice(0,2));
    if (numbers.some(n => !/^(0[1-9]|1\d)$/.test(n)) || new Set(numbers).size !== 3) return null;
    return 'pack:3:' + numbers.sort().join('_');
  }
  function packBooks(sku) {
    const m = /^pack:3:(\d\d_\d\d_\d\d)$/.exec(sku);
    if (!m) return [];
    const ids = m[1].split('_').map(n => books().find(t => t.id.startsWith(n + '-'))?.id);
    return packSku(ids) === sku ? ids : [];
  }
  function pidOf(sku) {
    if (permanent.has(sku)) return PREFIX + permanent.get(sku);
    if (packBooks(sku).length) return PREFIX + 'pack3_' + sku.slice(7);
    const [k, a] = String(sku).split(':');
    if (/^outfit:[1-5]$/.test(sku)) return PREFIX+'outfit_'+a;
    if ((k === 'theme' || k === 'record') && sku === k + ':' + a && books().some(t=>t.id === a)) return PREFIX + k + '_' + safe(a);
    if (CONSUMABLE.has(k)) return PREFIX + k;
    return null;
  }
  // 되살리기: 스토어 상품 id → 비소모성 sku (소모성은 null)
  function skuOf(pid) {
    const id = String(pid || '');
    if (!id.startsWith(PREFIX)) return null;
    const rest = id.slice(PREFIX.length);
    if (/^outfit_[1-5]$/.test(rest)) return 'outfit:'+rest.slice(-1);
    for (const [sku, key] of permanent) if (rest === key) return sku;
    if (rest.startsWith('pack3_')) {
      const sku = 'pack:3:' + rest.slice(6);
      return packBooks(sku).length ? sku : null;
    }
    const m = /^(theme|record)_(.+)$/.exec(rest);
    if (!m) return null;
    const t = books().find((c) => safe(c.id) === m[2]);
    return t ? `${m[1]}:${t.id}` : null;
  }
  function allPids() {
    const ids = [PREFIX + 'hint'];
    if (books().length === 19) ids.push(...['all19','adfree','master',...(G.KR19?.packs || [])].map(pidOf).filter(Boolean));
    for(let i=1;i<=5;i++)ids.push(pidOf('outfit:'+i));
    (G.CATALOG || []).filter((t) => !t.tutorial).forEach((t) => ids.push(pidOf('theme:' + t.id), pidOf('record:' + t.id)));
    return ids;
  }

  const products = Object.create(null);
  let iapInit = null;
  let onOwned = null;    // shop.js 가 정한다: 스토어가 알려 준 비소모성 sku 목록을 저장에 되살린다

  function initIap() {
    if (!Purchases || !rcKey) return Promise.resolve(false);
    if (iapInit) return iapInit;
    iapInit = (async () => {
      try {
        await Purchases.configure({ apiKey: rcKey });
      } catch (e) { iapInit = null; return false; }
      // 앱을 다시 깔았거나 다른 기기에서 산 것: 조용히 되살린다(비소모성만)
      try { const r = await Purchases.getCustomerInfo(); owned(r && r.customerInfo); } catch (e) { /* 오프라인 저장을 보존한다 */ }
      return true;
    })();
    return iapInit;
  }
  async function fetchProducts(ids) {
    const r = await Purchases.getProducts({ productIdentifiers: ids, type: 'NON_SUBSCRIPTION' });
    ids.forEach(id => { delete products[id]; });
    ((r && r.products) || []).forEach((p) => { if (ids.includes(p.identifier) && p.priceString) products[p.identifier] = p; });
  }
  async function refresh(sku) {
    if (!(await initIap())) return false;
    const ids = sku ? [pidOf(sku)].filter(Boolean) : allPids();
    if (!ids.length) return false;
    try { await fetchProducts(ids); return ids.some(id => !!products[id]); }
    catch (e) { return false; }
  }
  function owned(info, notify = true) {
    if (!info) return [];
    const pids = new Set([...(info.allPurchasedProductIdentifiers || []), ...(info.nonSubscriptionTransactions || []).map((t) => t.productIdentifier)]);
    const skus = [...pids].map(skuOf).filter(Boolean);
    if (notify && onOwned && skus.length) onOwned(skus);
    return skus;
  }
  const cancelled = (e) => !!(e && (e.userCancelled || (e.data && e.data.userCancelled) || String(e.code) === '1'));

  // 사기. 결과 { ok, tx } | { cancelled } | { error: 'off'|'noproduct'|글자 }
  async function purchase(sku) {
    const pid = pidOf(sku);
    if (!pid || sku === 'all' || (books().length !== 19 && (permanent.has(sku) || packBooks(sku).length))) return { error: 'noproduct' };
    if (!(await initIap())) return { error: 'off' };
    if (!products[pid]) { try { await fetchProducts([pid]); } catch (e) { /* 아래에서 처리 */ } }
    const p = products[pid];
    if (!p) return { error: 'noproduct' };
    if (G.Shop && !G.Shop.canBuy(sku)) return { cancelled: true };
    try {
      const r = await Purchases.purchaseStoreProduct({ product: p });
      const purchased = r?.productIdentifier || r?.transaction?.productIdentifier;
      if (!r || (purchased && purchased !== pid) || (!purchased && !owned(r.customerInfo, false).includes(sku))) return { error: 'unconfirmed' };
      return { ok: true, tx: (r && r.transaction && r.transaction.transactionIdentifier) || '' };
    } catch (e) {
      if (cancelled(e)) return { cancelled: true };
      // 원인 찾기용 덧붙임(시험판 결제 창에만 보인다, shop.js): 오류 번호·속 원인, 쓰고 있는 공개 키의 앞부분과 길이(appl_ 로 시작해야 한다)
      const why = [e && e.code, e && (e.underlyingErrorMessage || (e.data && e.data.underlyingErrorMessage))].filter(Boolean).join(' · ');
      return { error: ((e && e.message) || '결제를 마치지 못했습니다.') + (why ? ` [${why}]` : '') + ` [키 ${rcKey.slice(0, 5)}… ${rcKey.length}자]` };
    }
  }
  // 구매 복원: 되살린 비소모성 sku 목록, 실패하면 null
  async function restore() {
    if (!(await initIap())) return null;
    try {
      const r = await Purchases.restorePurchases();
      return r?.customerInfo ? owned(r.customerInfo, false) : null;
    } catch (e) { return null; }
  }
  const priceText = (sku) => { const p = products[pidOf(sku)]; return (p && p.priceString) || ''; };
  const sameKRW = sku => {
    const p = products[pidOf(sku)];
    return p?.currencyCode === 'KRW' && Number(p.price) === G.Shop.price(sku);
  };

  // 앱을 켜고 조금 뒤에 준비(첫 화면을 그리는 데 방해되지 않게).
  // 복원이 끝난 뒤 광고 제거 권한을 확인한다. 전체 소장만 산 경우 광고가 유지된다.
  function start() {
    if (!native) return;
    setTimeout(async () => {
      if (await initIap()) refresh();
      if (!G.Shop?.adFree() && G.Themes?.chosen().length>=3) initAds();
    }, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  return {
    get ads() { return !!AdMob; },
    get iap() { return !!(Purchases && rcKey); },
    get privacyRequired() { return privacyRequired; },
    set onOwned(fn) { onOwned = fn; },
    platform, showAd, privacyForm, purchase, restore, refresh, priceText, sameKRW, pidOf, skuOf, allPids, packSku, packBooks,
  };
})();
