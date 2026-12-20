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
  let adInit = null, canAds = false, privacyRequired = false, showing = false;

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
        canAds = info.canRequestAds === true;
      } catch (e) { return false; }
      if (canAds && platform === 'ios') {
        try {
          const s = await AdMob.trackingAuthorizationStatus();
          if (s.status === 'notDetermined') await AdMob.requestTrackingAuthorization();
        } catch (e) { /* 무시 */ }
      }
      if (canAds) { prepare('stage'); prepare('hint'); }
      return canAds;
    })().then(ok => { if (!ok) adInit = null; return ok; });
    return adInit;
  }

  // 미리 불러 두기. 성공하면 true.
  function prepare(kind) {
    if (loaded[kind]) return Promise.resolve(true);
    if (loading[kind]) return loading[kind];
    const opts = { adId: unit(kind), isTesting: !G.RELEASE || !realUnit(kind) };
    // A dropped connection can leave the native preload unresolved. Bound the
    // shared request as well as its callers so a later tap can retry. A result
    // arriving after this deadline must not mark a newer slot as loaded.
    const request = Promise.resolve().then(()=>kind === 'stage' ? AdMob.prepareInterstitial(opts) : AdMob.prepareRewardVideoAd(opts))
      .then(() => true, () => false);
    loading[kind] = within(request, 8000).then(ok => (loaded[kind] = ok))
      .finally(() => { loading[kind] = null; });
    return loading[kind];
  }
  const within = (p, ms) => {
    if (typeof setTimeout !== 'function') return Promise.resolve(p);
    let timer;
    return Promise.race([p, new Promise(r=>{timer=setTimeout(()=>r(false),ms);})]).finally(()=>clearTimeout(timer));
  };

  // 광고가 떠 있는 동안 게임 소리(배경음악·효과음이 같은 소리 장치)를 멈춘다
  function hold(on) {
    const c = G.Sound && G.Sound.context && G.Sound.context();
    if (!c) return;
    try { if (on) c.suspend(); else c.resume(); } catch (e) { /* 무시 */ }
  }

  // 보여 주기. kind 'stage'(전면) | 'hint'(보상형). wait: 아직 안 불러왔으면 기다릴 최대 시간(ms).
  // 결과: true(전면은 닫힘, 보상형은 보상 받음) · false(보상형을 끝까지 안 봄) · null(광고를 못 띄움)
  async function showAd(kind, wait, current=()=>true, book) {
    if (kind === 'demo') return true;
    if (!['stage','hint'].includes(kind)) return null;
    if (G.Shop?.adFree(book)) return true;
    if (!AdMob || showing) return null;
    // Reserve before the first await. Two fast taps must never share a reward.
    showing = true;
    try {
      // The presentation watchdog starts only after initialization and consent.
      // Bound this attempt too. A late SDK response may warm the cache, but it
      // cannot present this expired ad or deliver a reward for it.
      const startupLimit = kind === 'stage' ? 3000 : 8000;
      if (!(await within(initAds(), startupLimit)) || !canAds) return null;
      if (!current()) return null;
      if (!loaded[kind] && !(await within(prepare(kind), wait || 0))) return null;
      if (!current()) return null;
      if (G.Shop?.adFree(book)) return true;
      loaded[kind] = false;
      return await present(kind,current,book,startupLimit);
    } catch { return null; }
    finally { showing=false; }
  }
  function present(kind,current,book,setupLimit) {
    return new Promise((resolve) => {
      let rewarded = false, over = false, presenting = false;
      const subs = [];
      // The SDK's events are global. A callback arriving while listeners are
      // still being attached cannot belong to this presentation.
      const on = (ev, fn) => subs.push(Promise.resolve().then(()=>AdMob.addListener(ev,item=>{
        if (presenting && !over) fn(item);
      })));
      // A missing listener handle must not pause the game as if an ad were on screen.
      let timeout = setTimeout(()=>fin(null),setupLimit);
      const fin = (v) => {
        if (over) return;
        over = true;
        clearTimeout(timeout);
        subs.forEach(h=>h.then(x=>x?.remove?.()).catch(()=>{}));
        if (presenting) hold(false);
        setTimeout(() => { if(!G.Shop?.adFree())prepare(kind); }, 500);
        resolve(v);
      };
      const show = () => {
        if (over || !current()) return fin(null);
        // A concurrent purchase restore can remove this ad during setup.
        if (G.Shop?.adFree(book)) return fin(true);
        clearTimeout(timeout);
        // Keep an earned reward if the native close callback alone goes missing.
        timeout = setTimeout(()=>fin(rewarded ? true : null),120000);
        hold(true);
        presenting = true;
        return kind === 'stage' ? AdMob.showInterstitial() : AdMob.showRewardVideoAd();
      };
      if (kind === 'stage') {
        on('interstitialAdDismissed', () => fin(true));
        on('interstitialAdFailedToShow', () => fin(null));
        Promise.all(subs).then(show).catch(()=>fin(null));
      } else {
        const reward = item => {
          if (!over && Number.isFinite(item?.amount) && item.amount > 0) rewarded = true;
        };
        on('onRewardedVideoAdReward',reward);
        // 닫힘 알림이 보상 알림보다 먼저 올 때가 있어 잠깐 기다렸다 정한다
        on('onRewardedVideoAdDismissed', () => setTimeout(() => fin(rewarded), 400));
        on('onRewardedVideoAdFailedToShow', () => fin(null));
        Promise.all(subs).then(show).then(reward,()=>fin(rewarded ? true : null));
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
    const nums = m[1].split('_');
    if (!nums.every((n,i)=> +n>=1 && +n<=19 && (!i || nums[i-1] < n))) return [];
    // Keep the original receipt. A smaller edition still grants the books that it contains.
    return nums.map(n=>books().find(t=>t.id.startsWith(n+'-'))?.id).filter(Boolean);
  }
  function pidOf(sku) {
    if (permanent.has(sku)) return PREFIX + permanent.get(sku);
    if (packBooks(sku).length===3) return PREFIX + 'pack3_' + sku.slice(7);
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
  // Bound read-only calls. Never race an active native purchase with a retry.
  const readLimit = 12000;
  let iapInit = null;
  let observing = false;
  let onAccess = null;
  let onOwned = null;    // shop.js 가 정한다: 스토어가 알려 준 비소모성 sku 목록을 저장에 되살린다

  function initIap() {
    if (!Purchases || !rcKey) return Promise.resolve(false);
    if (iapInit) return iapInit;
    iapInit = (async () => {
      try {
        await Purchases.configure({ apiKey: rcKey });
      } catch (e) { iapInit = null; return false; }
      // A deferred transaction can finish while the app remains open.
      if (!observing && typeof Purchases.addCustomerInfoUpdateListener === 'function') {
        observing=true;
        try {
          Promise.resolve(Purchases.addCustomerInfoUpdateListener(update=>{
            const info=update?.customerInfo||update;
            if(!validInfo(info))return;
            owned(info);
            if(!document.hidden)G.KR19?.onResume?.();
          })).catch(()=>{observing=false;});
        } catch { observing=false; }
      }
      // 앱을 다시 깔았거나 다른 기기에서 산 것: 조용히 되살린다(비소모성만)
      await within(loadOwned(),readLimit);
      return true;
    })();
    return iapInit;
  }
  // The UI may time out before a deferred transaction is delivered. Only consume a
  // dated, explicit grant for the same outstanding order, never a stale revocation,
  // an empty list, or a historical product ID from a timed-out read.
  async function readCustomer(request,limit) {
    const awaiting=new Map((G.Shop?.pending?.()||[]).map(p=>[p.sku,p.at]));
    const response=await within(request,limit);
    if(response===false && awaiting.size){
      Promise.resolve(request).then(r=>{
        const info=r?.customerInfo;
        if(!validInfo(info)||!Number.isFinite(Date.parse(info.requestDate)))return;
        const grants=new Map(),statuses=accessOf(info);
        for(const {sku,at} of G.Shop.pending()){
          if(awaiting.has(sku)&&awaiting.get(sku)===at&&statuses.get(sku)?.active)grants.set(sku,statuses.get(sku));
        }
        if(!grants.size)return;
        onAccess?.(grants);
        onOwned?.([...grants.keys()]);
        if(!document.hidden)G.KR19?.onResume?.();
      }).catch(()=>{ /* keep the unresolved order */ });
    }
    return response?.customerInfo;
  }
  async function loadOwned() {
    try {
      const info=await readCustomer(Purchases.getCustomerInfo(),readLimit);
      if(!validInfo(info))return false;
      owned(info);
      return true;
    } catch {return false;}
  }
  async function checkOwned() {
    if(!(await within(initIap(),readLimit)))return false;
    return loadOwned();
  }
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && iapInit)iapInit.then(async ok=>{
      if(!ok)return;
      await within(loadOwned(),readLimit);
      if(!document.hidden)G.KR19?.onResume?.();
    });
  });
  let generation = 0;
  const latest = new Map();
  async function fetchProducts(ids) {
    const seq=++generation;
    ids.forEach(id=>latest.set(id,seq));
    let rows=[];
    try {
      const r = await within(Purchases.getProducts({ productIdentifiers: ids, type: 'NON_SUBSCRIPTION' }),readLimit);
      if (Array.isArray(r?.products)) rows=r.products;
    } finally {
      for(const id of ids)if(latest.get(id)===seq) {
        delete products[id];
        const matches=rows.filter(p=>p?.identifier===id),p=matches[0];
        if(matches.length!==1 || !Number.isFinite(p.price) || p.price<=0 ||
           !/^[A-Z]{3}$/.test(p.currencyCode) || typeof p.priceString!=='string' || !p.priceString.trim())continue;
        if(p.currencyCode==='KRW' && Number(p.priceString.replace(/KRW|[₩원,\s]/gi,''))!==p.price)continue;
        products[id]=p;
      }
    }
    return seq;
  }
  async function refresh(sku) {
    if (!(await within(initIap(),readLimit))) return false;
    const ids = sku ? [pidOf(sku)].filter(Boolean) : allPids();
    if (!ids.length) return false;
    try { const seq=await fetchProducts(ids); return ids.some(id => latest.get(id)===seq && !!products[id]); }
    catch (e) { return false; }
  }
  const failed = info => info?.entitlements?.verification === 'FAILED' ||
    [info?.entitlements?.all,info?.entitlements?.active].some(rows=>Object.values(rows||{}).some(e=>e?.verification==='FAILED'));
  const object = value => !!value && typeof value==='object' && !Array.isArray(value);
  const validInfo = info => object(info) && !failed(info) &&
    ['allPurchasedProductIdentifiers','nonSubscriptionTransactions'].every(k=>!(k in info)||Array.isArray(info[k])) &&
    (!('entitlements' in info)||(object(info.entitlements)&&
      ['all','active'].every(k=>!(k in info.entitlements)||object(info.entitlements[k]))));
  function accessOf(info) {
    // Purchase history is not an active-access list. Only act on an explicit, dated
    // response for this exact product. Missing, offline or unverifiable rows never revoke.
    const at=Date.parse(info?.requestDate);
    const statuses = new Map();
    if (info?.entitlements) {
      const ent=info.entitlements;
      for(const e of [...Object.values(ent?.all||{}), ...Object.values(ent?.active||{})]){
        const sku=skuOf(e?.productIdentifier);
        if(!sku || typeof e.isActive!=='boolean' || e.verification==='FAILED')continue;
        const old=statuses.get(sku);
        if(!old || e.isActive)statuses.set(sku,{active:e.isActive, at});
      }
    }
    return statuses;
  }
  function owned(info, notify = true) {
    if (!info || failed(info)) return [];
    const pids = new Set([...(info.allPurchasedProductIdentifiers || []), ...(info.nonSubscriptionTransactions || []).map(t=>t?.productIdentifier)]);
    const statuses=accessOf(info);
    const eligible = new Set([...pids].map(skuOf).filter(sku=>sku && statuses.get(sku)?.active!==false));
    for (const [sku,status] of statuses) if (status.active) eligible.add(sku);
    const skus = [...eligible];
    // An undated denial vetoes the history row, but cannot revoke a saved purchase.
    if(onAccess && statuses.size && Number.isFinite(Date.parse(info.requestDate)))onAccess(statuses);
    if (notify && onOwned && skus.length) onOwned(skus);
    return skus;
  }
  const cancelled = e => e?.userCancelled===true || e?.data?.userCancelled===true ||
    String(e?.code??e?.data?.code)==='1';

  // 사기. 결과 { ok, tx } | { cancelled } | { error: 'off'|'noproduct'|글자 }
  async function purchase(sku, quoted, shownScope=G.Shop?.scope?.(sku), mark, late) {
    const pid = pidOf(sku);
    if (!pid || !allPids().includes(pid)) return { error: 'noproduct' };
    const shown=quoted ?? priceText(sku);
    if (!(await within(initIap(),readLimit))) return { error: 'off' };
    let seq;
    try {
      seq=await fetchProducts([pid]);
      if(latest.get(pid)!==seq)return {error:'changed'};
    } catch { return {error:'off'}; }
    const p = products[pid];
    if (!p) return { error: 'noproduct' };
    if (shown && shown!==p.priceString) return {error:'changed'};
    // The other device may have bought a pack or all books since this page opened.
    if (!(await loadOwned())) return {error:'off'};
    // A newer quote may still be pending while the previous product is cached.
    if (latest.get(pid)!==seq || products[pid]!==p || (G.Shop && G.Shop.scope(sku)!==shownScope))return {error:'changed'};
    if (G.Shop && !G.Shop.canBuy(sku)) return { cancelled: true };
    // Do not create a durable entitlement for a consumable transaction.
    const tracked=pid!==PREFIX+'hint' && typeof mark==='function';
    if(tracked && !mark())return {error:'storage'};
    const operation=finishPurchase(sku,pid,p);
    if(!tracked || typeof late!=='function')return operation;
    const result=await within(operation,45000);
    if(result!==false)return result;
    // Only the UI wait ends. Keep the ledger entry, never start a second order.
    operation.then(late);
    return {pending:'check'};
  }
  async function finishPurchase(sku,pid,p) {
    try {
      const r = await Purchases.purchaseStoreProduct({ product: p });
      const ids = [r?.productIdentifier,r?.transaction?.productIdentifier].filter(Boolean);
      const tx = r?.transaction?.transactionIdentifier || '';
      const prior=G.Save?.data?.purchases?.[sku],at=Date.parse(r?.customerInfo?.requestDate);
      if (pid!==PREFIX+'hint' && (!ids.length || ids.some(id=>id!==pid) ||
          (r?.customerInfo!=null && !validInfo(r.customerInfo))))return {pending:'check'};
      if (!r || failed(r.customerInfo) || ids.some(id=>id!==pid) || accessOf(r.customerInfo).get(sku)?.active===false ||
        !ids.length ||
        (prior?.inactive && (!Number.isFinite(at) || at<=prior.checkedAt || (tx && tx===prior.tx)))) return {error:'unconfirmed'};
      if (pid===PREFIX+'hint' && (!tx || Object.values(G.Save?.data?.purchases||{}).some(row=>row?.tx===tx))) return {error:'unconfirmed'};
      return { ok:true, tx, checkedAt:Number.isFinite(at)?at:Date.now() };
    } catch (e) {
      if (cancelled(e)) return { cancelled: true };
      const code=String(e?.code??e?.data?.code??'');
      const name=e?.data?.readableErrorCode||e?.readableErrorCode||code;
      if(name==='PURCHASE_CANCELLED_ERROR')return {cancelled:true};
      if(code==='3'||name==='PURCHASE_NOT_ALLOWED_ERROR')return {error:'notAllowed'};
      if(code==='20'||name==='PAYMENT_PENDING_ERROR')return {pending:'approval'};
      if(code==='6'||name==='PRODUCT_ALREADY_PURCHASED_ERROR')return {pending:'owned'};
      if(code==='10'||name==='NETWORK_ERROR')return {pending:'check'};
      return pid===PREFIX+'hint'?{error:'purchase'}:{pending:'check'};
    }
  }
  // 구매 복원: 되살린 비소모성 sku 목록, 실패하면 null
  async function restore() {
    if (!(await within(initIap(),readLimit))) return null;
    try {
      const info=await readCustomer(Purchases.restorePurchases(),20000);
      return validInfo(info) ? owned(info, false) : null;
    } catch (e) { return null; }
  }
  const priceText = (sku) => { const p = products[pidOf(sku)]; return (p && p.priceString) || ''; };
  const sameKRW = sku => {
    const p = products[pidOf(sku)];
    const text=p?.priceString?.replace(/KRW|[₩원,\s]/gi,'');
    return p?.currencyCode === 'KRW' && Number(p.price) === G.Shop.price(sku) && Number(text)===Number(p.price);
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
    set onAccess(fn) { onAccess = fn; },
    platform, showAd, privacyForm, purchase, restore, refresh, checkOwned, priceText, sameKRW, pidOf, skuOf, allPids, packSku, packBooks,
  };
})();
