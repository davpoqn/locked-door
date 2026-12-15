// 상점: 테마 소장, 광고, 결제의 흐름. 앱에서는 store.js(AdMob·RevenueCat)로 진짜 광고·결제를 부른다.
// 수익 구조는 design/09-play-redesign.md 6·7절, design/10-app-release.md 3-0절.
//   - 모든 테마는 무료로 끝까지 한다. 소장하지 않은 테마는 장과 장 사이에 광고(showAd('stage')).
//   - 테마를 사면 영구 소장, 그 테마는 광고 없음(adFree).
//   - 힌트 1 무료, 힌트 2부터 보상형 광고(showAd('hint')) 또는 결제. 정답 보기는 과거 구매 내역만 유지.
// 구매 기록은 G.Save(저장의 purchases)에 둔다. 앱에서는 스토어 영수증이 진짜 기록이고, 여기 저장은 그 사본이다.
//
// 개발 모드(localhost·127.0.0.1 이거나 주소에 ?dev=1): 광고와 결제를 작은 확인 창으로 흉내 낸다.
// 개발 모드가 아니면 "준비 중" 안내만 띄우고 열지 않는다(장 사이 광고는 보여 줄 것이 없으니 그냥 지나간다).
// ※ 출시 빌드에서는 ?dev=1 을 막아야 한다(아무나 결제 없이 연다).
window.G = window.G || {};

G.Shop = (() => {
  // 상품(sku)
  //   theme:<테마>                 테마 1개 소장 3,300원
  // 한국 19편판은 pricing-kr.js 기준. 출시판의 실제 표시는 스토어의 현지 가격.
  //   hint:<테마>:<방>:<번호>       힌트 2 이상 낱개(가격 미정. 보상형 광고로도 연다)
  //   answer:<테마>:<방>:<자물쇠>   과거 결제 기록만 유지한다.
  //   record:<테마>                 탐정의 기록 1,100원(한 번 사면 그 테마 내내)
  const PRICE = { outfit: 1100, theme: 3300, hint: 1100, answer: 2200, record: 1100 };
  const kindOf = (sku) => (PRICE[sku] !== undefined ? sku : String(sku).split(':')[0]);
  function price(sku) {
    const key = sku === 'all19' ? 'all' : String(sku).startsWith('pack:3:') ? 'pack:3' : kindOf(sku);
    if (G.KR19 && G.CATALOG?.filter(t => !t.tutorial).length === 19) {
      if (Object.prototype.hasOwnProperty.call(G.KR19.prices, sku)) return G.KR19.prices[sku];
      if (Object.prototype.hasOwnProperty.call(G.KR19.prices, key)) return G.KR19.prices[key];
    }
    return PRICE[kindOf(sku)];
  }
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

  const has = sku => G.Save.bought(sku) && !G.Save.data?.purchases?.[sku]?.inactive &&
    !(G.RELEASE && G.Save.data?.purchases?.[sku]?.dev);
  const individual = id => !!id && (has('theme:' + id) || Object.keys(G.Save.data?.purchases || {})
    .some(s => s.startsWith('pack:3:') && has(s) && G.Store?.packBooks?.(s).includes(id)));
  const allBooks = () => has('all') || has('all19') || has('master');
  const owns = id => allBooks() || individual(id);
  const adFree = id => has('adfree') || has('master') || has('all') || individual(id);
  const coveredHint = sku => sku.startsWith('hint:') && adFree(sku.split(':')[1]);
  const picked = () => (G.Themes?.chosen?.().length || 0) >= 3;
  // A device-only checkout journal. It never grants access and never travels with a save code.
  const journalKey='lockeddoor.pending.nonconsumables.v1';
  let journal={};
  try {
    const saved=JSON.parse(localStorage.getItem(journalKey)||'{}');
    if(saved && typeof saved==='object' && !Array.isArray(saved))journal=saved;
  } catch { /* the first write must succeed before a new order is sent */ }
  function updateOrder(sku,record) {
    const next={...journal};
    if(record)next[sku]=record;else delete next[sku];
    try {localStorage.setItem(journalKey,JSON.stringify(next));}
    catch {return false;}
    journal=next;
    return true;
  }
  const orders = kinds => Object.entries(journal).filter(([s,record])=>
    record && !has(s) && kinds.includes(record.kind) &&
    (G.Store?.pidOf(s)||G.Store?.packBooks(s)?.length)).map(([sku,v])=>({sku,kind:v.kind,at:v.at}));
  const pending = () => orders(['approval','owned','check']);
  // Store only the two most recent manual checks per outstanding order, never
  // a receipt, error text, account or transaction identifier. No expiry by date.
  function checking(kind){
    const tracked=[];
    const attempt={time:Date.now(),result:'waiting'};
    for(const {sku} of pending()){
      if(updateOrder(sku,{...journal[sku],[kind]:attempt}))tracked.push(sku);
    }
    return ok=>{
      for(const sku of tracked){
        // A newer attempt or a receipt may already have replaced this entry.
        if(journal[sku]?.[kind]!==attempt)continue;
        updateOrder(sku,{...journal[sku],[kind]:{...attempt,result:ok?'open':'failed'}});
      }
    };
  }
  function history(sku){
    const entries=[];
    for(const kind of ['status','restore']){
      const check=journal[sku]?.[kind];
      if(Number.isFinite(check?.time)&&['waiting','failed','open'].includes(check.result))
        entries.push({kind,time:check.time,result:check.result});
    }
    return entries.sort((a,b)=>b.time-a.time);
  }
  async function checkOrders(){
    const finish=checking('status');
    const ok=await G.Store.checkOwned().catch(()=>false);
    finish(ok);
    return ok;
  }
  const decisions = () => orders(['cancelled','notAllowed']);
  const ended = () => Object.entries(G.Save.data?.purchases||{}).filter(([s,v])=>
    v?.inactive && v.wasHeld && !pending().some(p=>p.sku===s) && (G.Store?.pidOf(s)||G.Store?.packBooks(s)?.length)).map(([s])=>s);
  const titles = sku => sku.startsWith('theme:')?[sku.slice(6)]:G.Store?.packBooks?.(sku)||[];
  function overlaps(a,b) {
    if(a===b)return true;
    if((a==='master'&&b==='adfree')||(b==='master'&&a==='adfree'))return true;
    const all=s=>s==='master'||s==='all19';
    const x=titles(a), y=titles(b);
    if(all(a))return !!(all(b)||y.length);
    return all(b)?x.length>0:x.some(id=>y.includes(id));
  }
  function settle(sku) {
    if(journal[sku])updateOrder(sku,null);
  }
  // A price is an invitation to buy. Do not expose placeholders or unlisted products.
  function offerPrice(sku) {
    if (!picked() || !canBuy(sku)) return '';
    if (G.Store?.iap) return G.Store.priceText(sku);
    return dev && G.WEBTEST && !G.RELEASE && price(sku)>0 ? won(price(sku)) : '';
  }
  function scope(sku) {
    if(sku!=='all19' && sku!=='master')return '';
    return [adFree()?'a':'', ...G.Themes.all().filter(t=>owns(t.id)).map(t=>t.id),'free',...G.Themes.chosen()].join('|');
  }
  function canBuy(sku) {
    if(typeof sku!=='string')return false;
    if(pending().some(p=>overlaps(p.sku,sku)))return false;
    if (has(sku) || coveredHint(sku) || sku === 'all' || sku === 'pack:3' || kindOf(sku) === 'answer') return false;
    if ((sku==='master'||sku==='all19'||sku==='adfree'||sku.startsWith('pack:')) &&
        G.CATALOG?.filter(t=>!t.tutorial).length!==19) return false;
    if (sku === 'adfree') return !adFree();
    const eligible = id => !owns(id) && !G.Themes?.chosen?.().includes(id);
    if (sku === 'master' || sku === 'all19') {
      return !allBooks() && !(sku === 'master' && adFree()) && G.CATALOG.some(t => !t.tutorial && eligible(t.id));
    }
    if (sku.startsWith('theme:')) return G.CATALOG.some(t=>!t.tutorial && t.id===sku.slice(6)) && eligible(sku.slice(6));
    if (sku.startsWith('pack:')) {
      const ids = G.Store?.packBooks?.(sku);
      return G.KR19?.packs?.includes(sku) && ids?.length === 3 && ids.every(eligible);
    }
    if(/^outfit:[1-5]$/.test(sku))return true;
    const [kind,id,room,level,...tail]=sku.split(':');
    const t=G.CATALOG?.find(t=>!t.tutorial && t.id===id);
    if (!t) return false;
    if(kind==='record')return sku==='record:'+id;
    return kind==='hint' && !tail.length && /^[1-9]\d*$/.test(room) && /^[23]$/.test(level)
      && t.rooms.some(r=>r.n===Number(room));
  }

  // 상품 이름(확인 창에 쓴다)
  function label(sku) {
    const [k, a, b, c] = String(sku).split(':');
    const tt = (id) => { const t = G.Themes && G.Themes.get(id); return t ? `〈${t.title}〉` : ''; };
    if (k === 'theme') return `${tt(a)} 테마 소장`;
    if (k === 'outfit') return G.Atelier?.styles?.[a]||'탐정 의상 '+a;
    if (k === 'master') return '마스터 에디션';
    if (k === 'adfree') return '광고 제거';
    if (k === 'pack') return `테마 ${a}개 묶음`;
    if (k === 'all' || k === 'all19') return '전체 소장';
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

  function note(title, text, done) {
    G.UI.modal({ title, cls: 'shop', html: `<p>${text}</p>`, actions: [{ label: '확인', primary: true }], close: () => done && done() });
  }
  // 기다리는 동안 띄우는 작은 창. 돌려준 함수를 부르면 닫힌다(그 사이 사용자가 닫았어도 괜찮다).
  function wait(text, back) {
    let open = true;
    G.UI.modal({ title: '잠시만요', cls: 'shop', html: `<p>${text}</p>`, actions: [], back, close: () => { open = false; } });
    const finish=() => { if (!open) return false; open = false; G.UI.hide(); return true; };
    finish.current=()=>open;
    return finish;
  }

  // 광고. kind: 'stage'(장 사이) | 'hint'(힌트를 여는 보상형). 끝나면 done(본 것으로 칠지).
  //   'stage' → 전면 광고. 닫히면(보았든 건너뛰었든) done(true). 못 불러오면 그냥 지나간다.
  //   'hint'  → 보상형 광고. 보상을 받았을 때만 done(true), 중간에 닫거나 못 불러오면 안내 뒤 done(false).
  function showAd(kind, done, book) {
    done = done || (() => {});
    if(kind==='demo')return done(true); // Older callers may still request a practice plate.
    const reward = {outfit:'선택한 탐정 의상 6시간 체험', hint:'힌트', trial:'이 책의 1장',interpretation:'탐정의 해석'}[kind];
    if(kind!=='stage' && !reward)return done(false);
    if (adFree(book)) return done(true);
    if (G.Store && G.Store.ads) {
      if (kind === 'stage') return G.Store.showAd('stage', 0,undefined,book).then(() => done(true), () => done(true));
      const close = wait('광고를 불러오는 중입니다.');
      return G.Store.showAd('hint', 8000,close.current,book).catch(()=>null).then((r) => {
        if (!close()) return done(false,true);
        if (adFree(book))return done(true);
        if (r === true) return done(true);
        if (r === false) return note('시청을 마치지 않았어요', reward+' 이용 권한은 변경되지 않았습니다.', () => done(false));
        note('광고를 불러오지 못했습니다', '인터넷 연결을 확인하고 잠시 뒤 다시 해 보세요.', () => done(false));
      });
    }
    if (!dev) return kind === 'stage' ? done(true) : notReady(reward+' 광고', done);
    if (kind === 'stage') {
      return ask({ title: '개발용 · 광고 자리', html: '<p>장과 장 사이 광고가 나올 자리입니다. 테마를 소장하면 나오지 않습니다.</p>', yes: '광고 시청 완료로 처리', no: false }, () => done(true));
    }
    ask({ title: '개발용 · 보상형 광고', html: '<p>광고 시청 완료 후 열리는 항목 · '+reward+'</p><p>중간에 닫으면 보상 없이 돌아갑니다.</p>', yes: '광고 시청 완료로 처리' }, done);
  }

  // 결제. 이미 샀으면 바로 done(true). 산 것은 G.Save 에 남는다.
  let busy = false;
  function buy(sku, done, quoted, shownScope=scope(sku), visible) {
    done = done || (() => {});
    if (has(sku) || coveredHint(sku)) return done(true);
    if (busy || !canBuy(sku) || scope(sku)!==shownScope) return done(false);
    // 동일한 힌트 거래를 두 방에 지급하지 않도록 자물쇠별 구매와 거래 번호를 함께 기록한다.
    if (G.Store && G.Store.iap) {
      busy = true;
      let marker;
      const mark=()=>{
        marker={at:Date.now(),kind:'check'};
        return updateOrder(sku,marker);
      };
      const apply=(r,background=false)=>{
        // A receipt listener can finish the order (and even deliver a refund) first.
        if(marker && journal[sku]?.at!==marker.at)return;
        if(r.ok&&!has(sku))G.Save.addPurchase(sku,{tx:r.tx,store:G.Store.platform,checkedAt:r.checkedAt});
        if(!marker)return;
        if(r.pending&&!has(sku))updateOrder(sku,{...journal[sku],kind:r.pending});
        else if(background && !has(sku) && (r.error==='purchase'||r.error==='unconfirmed'))
          updateOrder(sku,{...journal[sku],kind:'check'});
        else if(background && !has(sku) && (r.cancelled||r.error==='notAllowed'))
          updateOrder(sku,{...marker,kind:r.cancelled?'cancelled':'notAllowed'});
        else settle(sku);
      };
      const late=r=>{
        if(!marker||journal[sku]?.at!==marker.at)return;
        apply(r,true);
        if(!document.hidden)G.KR19?.onResume?.();
      };
      return G.Store.purchase(sku,quoted,shownScope,mark,late).catch(() => marker?{pending:'check'}:{error:'off'}).then((r) => {
        busy = false;
        const away=visible && !visible();
        apply(r,away||document.hidden);
        if(away){
          if(!document.hidden)G.KR19?.onResume?.();
          return done(has(sku));
        }
        // Returning from StoreKit can deliver an active receipt before the order callback.
        if (has(sku) || (coveredHint(sku) && !r.ok)) return done(true);
        if (r.ok) return done(has(sku));
        if (r.cancelled) return done(false);
        if (r.error==='notAllowed')return note('결제 제한','스토어에서 결제를 허용하지 않았어요. 기기의 구입 설정을 확인해 주세요.',()=>done(false));
        if (r.pending) {
          const waiting=r.pending==='approval';
          const text=waiting?'승인되면 자동으로 반영돼요.':r.pending==='owned'?'이미 구입한 상품으로 표시돼요.':'결제 결과를 아직 확인하지 못했어요.';
          const path=r.pending==='owned'?'설정에서 구매 복원을 눌러 주세요.':'설정의 ‘내 책과 이용 내역’에서 상태를 확인하세요.';
          return note(waiting?'승인 대기 중':'구매 내역 확인',text+' '+path+' 다시 결제하지 마세요.',()=>done(false));
        }
        if(r.error==='storage')return note('기기 저장 공간 확인','이용 내역을 저장할 수 없어 결제를 시작하지 않았어요.',()=>done(false));
        if (r.error === 'changed') return note('가격 변경', '새 가격을 확인한 뒤 다시 선택해 주세요.', () => done(false));
        const why = r.error === 'noproduct' ? '이 상품을 스토어에서 찾지 못했습니다. 잠시 뒤 다시 해 보세요.'
          : r.error === 'off' ? '스토어에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.'
          : r.error === 'unconfirmed' ? '결제 결과를 확인하지 못했습니다. 다시 결제하기 전에 스토어의 구매 내역을 확인해 주세요.'
          // 그 밖의 오류는 한국어로 짧게. 시험판에서만 원인 글을 작게 덧붙인다(출시판 이용자에게 영어 오류 문장을 보이지 않게)
          : '결제를 진행하지 못했습니다. 잠시 뒤 다시 해 보세요.' + (dev ? `<br><small class="shop-note">${G.UI.esc(r.error)}</small>` : '');
        note(r.error==='unconfirmed'?'구매 내역 확인':'결제하지 못했습니다', why, () => done(false));
      });
    }
    if (!dev) return notReady('결제', done);
    mock(sku, done);
  }
  function mock(sku, done) {
    ask({ title: '개발용 · 결제', html: `<p><b>${label(sku)}</b><br>${won(price(sku))}</p><p class="shop-note">개발 모드라 실제로 결제하지 않습니다.</p>`, yes: '결제 없이 열기' }, (ok) => {
      const accepted=ok && canBuy(sku);
      if (accepted) G.Save.addPurchase(sku, { dev: true });
      done(accepted);
    });
  }

  // 장과 장 사이: themeId 테마의 fromIdx 장을 끝내고 toIdx 장을 시작하기 직전(둘 다 G.THEME_STAGES[themeId] 의 0부터 번호).
  // 이야기 조각을 다 보여 준 뒤, "제n장" 시작 카드보다 먼저 부른다. 소장하지 않은 테마만 광고를 거친다. 끝나면 반드시 done().
  function betweenStages(themeId, fromIdx, toIdx, done) {
    if (adFree(themeId)) return done();
    showAd('stage', () => done(), themeId);
  }

  // 가격 글자: 앱에서 스토어 가격을 받아 왔으면 그것(나라마다 통화가 다르다), 아니면 정해 둔 원화 가격
  const priceText = (sku) => G.Store?.priceText?.(sku) || (G.RELEASE ? '가격 확인 중' : won(price(sku)));

  // 스토어가 "이 사람이 산 것"이라고 알려 준 비소모성(theme·all·record)을 저장에 되살린다. 새로 되살린 개수를 돌려준다.
  const observed = new Map();
  let restoreNotice=null;
  function revive(skus) {
    let n = 0;
    const purchases=G.Save.data.purchases ||= {};
    for(const s of skus){
      if(has(s)||purchases[s]?.inactive)continue;
      purchases[s]={at:Date.now(),restored:true,checkedAt:observed.get(s)};
      n++;
    }
    if(n)G.Save.persist();
    for(const s of skus)if(has(s))settle(s);
    restoreNotice?.();
    return n;
  }
  // An explicit inactive receipt overrides historical product IDs, even on a later restore.
  // Keep the transaction in the device copy so progress resets cannot revive a refunded item.
  function access(statuses) {
    if(!G.Save.data)return;
    const purchases=G.Save.data.purchases ||= {};
    let changed=false;
    for(const [sku,{active,at}] of statuses) {
      const item=purchases[sku];
      if(item?.checkedAt>=at || observed.get(sku)>=at || item?.dev)continue;
      observed.set(sku,at);
      if(!item && active)continue;
      purchases[sku]={...item,checkedAt:at,inactive:!active,wasHeld:!!(active||item?.wasHeld||(item&&!item.inactive))};
      // CustomerInfo describes rights, not the outcome of a pending order. Device and
      // server clocks also need not agree. Only a grant or the order callback settles it.
      changed=true;
    }
    if(changed){
      G.Save.persist();
      for(const [sku,{active}] of statuses)if(active&&has(sku))settle(sku);
      G.Atelier?.syncDress?.();
    }
  }
  if (G.Store) { G.Store.onOwned = revive; G.Store.onAccess = access; }

  // 설정 → 구매 복원. 앱을 다시 깔았거나 기기를 바꿨을 때 산 테마·탐정의 기록을 되살린다.
  function restore(done) {
    done = done || (() => {});
    const title=picked()?'구매 복원':'이용 내역 복원';
    if (!(G.Store && G.Store.iap)) return note(title, dev ? '개발 모드라 스토어가 없습니다.' : '앱에서만 할 수 있습니다.', done);
    if(busy)return;
    busy=true;
    const previouslyHeld=new Set(Object.keys(G.Save.data?.purchases||{}).filter(has));
    const checkingSkus=pending().map(p=>p.sku);
    const finish=checking('restore');
    const close = wait('이용 내역을 확인하고 있어요.',done);
    return G.Store.restore().catch(()=>null).then((skus) => {
      busy=false;
      if(skus!==null)revive(skus);
      finish(skus!==null);
      if(!close())return;
      if (skus === null && !checkingSkus.some(has)) {
        let retry=false;
        G.UI.modal({title,cls:'shop',html:'<p>스토어에 연결하지 못했거나 내역을 확인할 수 없어요. 기존 이용 내역은 그대로예요.</p>'+
            (picked()&&checkingSkus.length?'<p>응답이 늦을 수 있어요. 다시 결제하지 마세요.</p>':''),
          actions:[{label:'돌아가기',quiet:true},{label:'다시 복원',onClick:()=>{retry=true;restore(done)},keep:true}],
          close:()=>{restoreNotice=null;if(!retry)done()}});
        // Only replace our own open failure prompt. Never interrupt another screen.
        if(checkingSkus.length)restoreNotice=()=>{
          if(!checkingSkus.some(has))return;
          retry=true;
          note(title,'늦게 도착한 이용 내역을 반영했어요.'+(pending().length?' 확인 중인 주문이 더 있어요.':''),done);
        };
        return;
      }
      // A listener or another read may have reconciled newer data during this restore.
      const held=Object.keys(G.Save.data?.purchases||{}).filter(s=>has(s)&&!s.startsWith('hint:')&&!s.startsWith('answer:'));
      const n=held.filter(s=>!previouslyHeld.has(s)).length;
      const waiting=picked()&&pending().length, expired=picked()&&ended().length;
      const summary=n?`이용 내역 ${n}건을 복원했어요.`:held.length?'기존 이용 내역이 반영되어 있어요.':'';
      const detail=waiting?'아직 확인 중인 주문이 있어요. 다시 결제하지 마세요.':
        expired?'이용이 종료된 항목은 설정의 ‘내 책과 이용 내역’에서 확인하세요.':'';
      note(title, [summary,detail].filter(Boolean).join(' ')||'복원할 내역이 없어요.',done);
    });
  }

  return { owns, adFree, canBuy, picked, pending, history, checkOrders, decisions, ended, offerPrice, scope, showAd, buy, restore, has, betweenStages, price, priceText, won, label, get dev() { return dev; } };
})();
