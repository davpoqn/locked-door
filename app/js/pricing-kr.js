// 19편판의 기준 가격과 상품 구성. 출시판에서는 스토어가 돌려준 가격으로만 구매한다.
G.KR19 = (() => {
  const prices = Object.freeze({ theme: 3300, 'pack:3': 8900, all: 44900, adfree: 6600, master: 49000,
    outfit: 1100, hint: 1100, answer: 2200, record: 1100 });
  // 추천 조합 시안. 출시 전 실제 등록한 조합만 나열하고, 판매를 끝낸 조합도 영수증에서 복원한다.
  const sets = Object.freeze({
    '01_06_08':'닫힌 방의 증인', '02_05_09':'저택의 그림자', '03_10_15':'기계가 멈춘 밤',
    '04_11_16':'의심의 심리학', '07_12_17':'감춰진 문서', '13_14_19':'가면과 환상', '06_09_18':'엇갈린 증언'
  });
  const packs = Object.freeze(Object.keys(sets).map(code => 'pack:3:' + code));
  const available = () => G.Themes.all().length === 19 && (!!G.Store?.iap || (!!G.WEBTEST && !G.RELEASE));
  // The smaller catalogue only exposes its own single-book offers.
  const canBrowse = () => available() || (G.Themes.all().length===11 &&
    (!!G.Store?.iap || (!!G.WEBTEST && !G.RELEASE)));
  function quote(sku) {
    if (!Object.prototype.hasOwnProperty.call(prices, sku)) throw new Error('Unknown KR19 SKU');
    const amount = prices[sku];
    const base = { 'pack:3': prices.theme * 3, all: prices.theme * 19,
      master: prices.theme * 19 + prices.adfree }[sku] || amount;
    return { amount, base, saved: base - amount, percent: Math.round((base-amount)*100/base) };
  }

  const esc = s => G.UI.esc(String(s));
  const name = id => G.Themes.get(id).title;
  const title = sku => sku.startsWith('pack:') ? sets[sku.slice(7)] || '세 편 소장' : G.Shop.label(sku);
  const desc = sku => {
    if (sku.startsWith('pack:')) return G.Store.packBooks(sku).map(name).join(' · ');
    if (sku.startsWith('theme:')) return G.Shop.adFree()?'이 책을 영구 소장합니다. 광고 제거는 그대로예요.':'이 책을 영구 소장하고 이 사건의 광고를 없앱니다.';
    if (sku === 'adfree') return '모든 광고 제거 · 책은 별도';
    if (sku === 'master') return '19권 영구 소장과 모든 광고 제거';
    return G.Shop.adFree()?'19권 영구 소장 · 광고 제거 유지':'19권 영구 소장 · 광고 제거 별도';
  };
  const simulated = () => !G.Store?.iap && G.Shop.dev;
  const price = sku => G.Shop.offerPrice(sku);
  const eligible = () => canBrowse() && G.Shop.picked();
  const hasOffer = () => eligible() && (['all19','master','adfree',...packs].some(s=>price(s)) ||
    G.Themes.all().some(t=>price('theme:'+t.id)));

  // This view also works offline. Opening it does not put a price list in front of a new reader.
  function holdings(renew=true,failed=false,status='') {
    const chosen=new Set(G.Themes.chosen());
    const books=G.Themes.all(), global=G.Shop.adFree(), free=G.Shop.picked();
    const open=books.filter(t=>chosen.has(t.id)||G.Shop.owns(t.id));
    const full=G.Shop.has('master')?'마스터 에디션':G.Shop.has('all')?'기존 전권 소장':G.Shop.has('all19')?'전체 소장':'';
    const line=(title,kind)=>'<li><strong>'+esc(title)+'</strong><span>'+esc(kind)+'</span></li>';
    const section=(title,rows)=>rows.length?'<h4>'+esc(title)+'</h4><ul>'+rows.join('')+'</ul>':'';
    const records=books.filter(t=>G.Shop.has('record:'+t.id)).map(t=>line(t.title,'기록'));
    const outfits=[1,2,3,4,5].filter(i=>G.Shop.has('outfit:'+i)).map(i=>line(G.Atelier?.styles?.[i]||'의상 '+i,'의상'));
    const about=free&&global?'모든 광고 제거 적용 중':'';
    const count=G.Themes.picksLeft();
    const next=count?'지금 '+count+'권을 무료로 더 고를 수 있어요.':'무료로 고른 사건을 하나 풀면 한 권 더 고를 수 있어요.';
    const row=t=>line(t.title,[chosen.has(t.id)&&'무료 선택',G.Shop.owns(t.id)&&'소장',free&&!global&&G.Shop.adFree(t.id)&&'광고 없음'].filter(Boolean).join(' · '));
    let current=true;
    const back=()=>G.Screens.settings();
    const options=!failed&&(!renew||simulated())&&hasOffer();
    const pending=free?G.Shop.pending():[];
    const stamp=time=>{
      const d=new Date(time),pad=n=>String(n).padStart(2,'0');
      return (d.getMonth()+1)+'월 '+d.getDate()+'일 '+pad(d.getHours())+':'+pad(d.getMinutes());
    };
    const waiting=pending.map(({sku,kind})=>{
      const state=kind==='approval'?'승인 대기':kind==='owned'?'복원 필요':'결과 확인 중';
      const checks=G.Shop.history(sku).map(h=>{
        const action=h.kind==='status'?'상태 확인':'구매 복원';
        const outcome=h.result==='waiting'?'응답 대기':h.result==='failed'?'조회 실패':'결과 미확정';
        return '<div class="kr-note" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 6px">'+
          '<b>'+action+' · '+outcome+'</b><time>'+stamp(h.time)+'</time></div>';
      });
      return '<li><strong>'+esc(title(sku))+'</strong><span>'+state+'</span>'+
        (checks.length?'<div style="flex-basis:100%">'+checks.join('')+'</div>':'')+'</li>';
    });
    const expired=free?G.Shop.ended().map(sku=>line(title(sku),'이용 종료')):[];
    const decisions=free?G.Shop.decisions().map(({sku,kind})=>line(title(sku),kind==='cancelled'?'결제 취소':'결제 제한')):[];
    const approval=pending.some(p=>p.kind==='approval');
    const guide=status==='failed'?'주문 상태를 확인하지 못했어요. 기존 내역은 그대로예요.':
      status==='waiting'?'아직 결과를 알 수 없어요. 다시 결제하지 마세요.':
      approval?'승인되면 자동으로 반영돼요.':'다시 결제하지 마세요.';
    let checking=false;
    const check=async()=>{
      if(checking)return;
      checking=true;
      const ok=await G.Shop.checkOrders();
      if(!current)return;
      checking=false;
      holdings(true,false,ok?'waiting':'failed');
    };
    const actions=pending.length?[
      {label:'상태 확인',onClick:check,keep:true},
      {label:'구매 복원',keep:true,onClick:()=>G.Shop.restore(()=>holdings())},
      ...(options?[{label:'소장 안내',onClick:preview}]:[])
    ]:[{label:'설정으로',onClick:back},...(failed?[{label:'다시 확인',onClick:()=>holdings()}]:
      options?[{label:'소장 안내',onClick:preview}]:[])];
    G.UI.modal({title:'내 책과 이용 내역',cls:'kr-preview kr-holdings'+(pending.length?' kr-pending':''),back,close:()=>{current=false},
      html:'<div class="kr-sheet"><div class="kr-special"><strong>열린 책 '+open.length+' / '+books.length+'권</strong>'+
        (open.length<books.length?'<div>'+next+'</div>':'')+'</div>'+
        (about?'<p>'+about+'</p>':'')+
        (failed&&!waiting.length?'<p>가격을 불러오지 못했어요. 보유한 책은 그대로예요.</p>':'')+
        section('확인 중인 주문',waiting)+
        (waiting.length?'<p role="status">'+guide+(approval?' 가족 승인 결과는 요청받은 분에게 확인하세요.':'')+
          '</p><p>스토어 구입 내역에 있다면 구매 복원을 누르세요. 기존 책과 의상은 그대로예요.</p>':'')+
        section('최근 결제 결과',decisions)+
        section('스토어에서 종료된 내역',expired)+
        (expired.length?'<p>환불 여부는 스토어 구입 내역에서 확인하세요.</p>':'')+
        section('무료로 고른 책',open.filter(t=>chosen.has(t.id)).map(row))+
        section(full || '소장한 책',open.filter(t=>!chosen.has(t.id)).map(row))+
        section('탐정의 기록과 의상',[...records,...outfits])+'</div>',actions});
    if(renew && eligible() && !simulated())G.Store.refresh().then(ok=>{
      if(!current||checking)return;
      if(!ok)return holdings(false,true,status);
      const body=document.querySelector?.('#modal-body'),top=body?.scrollTop;
      holdings(false,false,status);
      if(body)body.scrollTop=top;
    });
  }
  function confirm(sku, back) {
    const shown=price(sku);
    const scope=G.Shop.scope(sku);
    if (!shown || !G.Shop.canBuy(sku)) return back();
    const count = G.Themes.all().filter(t => G.Shop.owns(t.id)).length;
    const alreadyFree=G.Themes.chosen().filter(id=>!G.Shop.owns(id)).length;
    const overlap = (sku === 'all19' || sku === 'master')
      ? '<p>새로 열리는 책은 <b>'+(19-count-alreadyFree)+'권</b>이에요. 무료로 고른 '+alreadyFree+'권도 포함돼요.</p>'+
        (count?'<p>이미 소장한 '+count+'권의 가격은 차감되지 않아요.</p>':'') : '';
    const note = sku.startsWith('pack:') ? (G.Shop.adFree()?'<p>세 편을 영구 소장합니다. 광고 제거는 그대로예요.</p>':'<p>세 편을 영구 소장하고 해당 사건의 광고를 없앱니다.</p>') : '';
    let active=true;
    G.UI.modal({
      title: title(sku), cls:'kr-preview',
      html: '<div class="kr-sheet"><p>' + esc(desc(sku)) + '</p>' + note + overlap +
        (overlap?'':'<p>설정에서 구매 내역을 복원할 수 있습니다.</p>')+'</div>',
      actions:[{ label:'돌아가기', quiet:true, onClick:back },
        { label:esc(shown) + ' 구매', primary:true, keep:true, onClick:() => {
          const button=document.querySelector('#modal-actions .primary');
          if(button){button.disabled=true;button.textContent='확인 중…';button.setAttribute('aria-busy','true');}
          G.Shop.buy(sku, ok => {
            if (!active && G.UI.isOpen()) return;
            if (ok) G.UI.toast('서재에 반영했어요.');
            G.Shop.pending().some(p=>p.sku===sku)?holdings():back();
          },shown,scope,()=>active);
        }}], back, close:()=>{active=false;}
    });
  }
  function preview() {
    if (!eligible()) return;
    if (simulated()) return sheet();
    // 로딩 도중 닫았거나 다른 창으로 이동한 경우에는 끼어들지 않는다.
    let active = true;
    G.UI.modal({title:'서재 소장 안내',html:'<p>스토어에서 가격을 확인하고 있어요.</p>',
      actions:[{label:'설정으로',onClick:()=>G.Screens.settings()}], close:()=>{active=false;}});
    G.Store.refresh().then(ok => {
      if (!active) return;
      if (ok) return sheet();
      G.UI.modal({title:'서재 소장 안내',html:'<p>스토어에서 상품을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.</p>',
        actions:[{label:'설정으로',onClick:()=>G.Screens.settings()},{label:'다시 시도',onClick:preview}]});
    });
  }
  function sheet() {
    if (!eligible()) return;
    const full=available();
    const one = G.Themes.all().map(t=>'theme:'+t.id).filter(s=>G.Shop.canBuy(s) && price(s));
    const more = G.Themes.all().filter(t=>G.Shop.canBuy('theme:'+t.id));
    const registered = full ? packs.filter(s=>G.Shop.canBuy(s) && price(s)) : [];
    const action = (key,text,detail,amount='') =>
      '<button type="button" class="kr-offer" data-offer="'+esc(key)+'"><strong>'+esc(text)+'</strong>'+
      '<b>'+esc(amount)+' ›</b><small>'+esc(detail)+'</small></button>';
    const row = sku => {
      if(!G.Shop.canBuy(sku) || !price(sku))return '';
      if(sku.startsWith('theme:'))return action(sku,'〈'+name(sku.slice(6))+'〉','',price(sku));
      return action(sku,title(sku),desc(sku),price(sku));
    };
    const all = full ? ['master','all19','adfree'].map(row).join('') : '';
    const commonPrice = skus => skus.length && skus.every(s=>price(s)===price(skus[0])) ? price(skus[0]) : '';
    const perk=G.Shop.adFree()?'영구 소장 · 광고 제거 유지':'영구 소장 · 해당 사건 광고 제거';
    const cards = full ? (one.length ? action('single','한 편 소장',perk,commonPrice(one)) : '') +
      (registered.length ? action('bundle','세 편 소장',perk,commonPrice(registered)) : '') + all : one.map(row).join('');
    const count=G.Themes.all().filter(t=>G.Shop.owns(t.id)).length;
    // Free picks cannot all be purchased individually. Compare two actually available alternatives.
    const comparable = full && !simulated() && count===0 && ['master','adfree','all19'].every(s=>price(s)&&G.Store.sameKRW(s));
    const base=prices.all+prices.adfree;
    const discount = comparable && base>prices.master ? '<div class="kr-note">전체 소장과 광고 제거는 합쳐서 '+
      G.Shop.won(base)+'. 마스터로 '+G.Shop.won(base-prices.master)+'을 아껴요.</div>' : '';
    const note = '처음 3권은 무료예요. 무료로 고른 사건을 하나 풀면 한 권 더 골라요. '+
      (full?'소장해도 선택권은 그대로예요.':'소장한 책은 광고가 없어요.');
    const status = ['소장 '+count+' / '+G.Themes.all().length+'권', G.Shop.adFree()?'광고 제거 적용 중':''].filter(Boolean).join(' · ');
    G.UI.modal({title:'서재 소장 안내',cls:'kr-preview',html:
      '<div class="kr-sheet kr-overview"><div class="kr-special"><div class="kr-cap">무료 선택 '+G.Themes.chosen().length+'권</div>'+
      '<strong>'+esc(status)+'</strong></div>'+
      (cards || (more.length ? '<p>지금은 책 가격을 확인할 수 없어요. 잠시 후 다시 확인해 주세요.</p>' : '<p>더 구매할 수 있는 상품이 없습니다.</p>')) +
      (more.length ? '<div class="kr-note">'+note+'</div>' : '')+discount+
      (simulated()?'<div class="kr-foot">시험용 가격표 · 실제 결제 없음</div>':'')+'</div>',
      back:()=>holdings(false), actions:[{label:'내 책으로',onClick:()=>holdings(false)}],
      after:body=>body.querySelectorAll('[data-offer]').forEach(b=>b.onclick=()=>{
        const sku=b.dataset.offer;
        if (sku === 'single' || sku === 'bundle') {
          const multi=sku==='bundle';
          const rows = (multi?registered:one).map(row).join('');
          const info = multi?'<p>이미 고르거나 소장한 책이 없는 묶음만 보여요.</p>':'<p>사건을 소장하면 그 책의 광고가 사라져요.</p>';
          const actions = [{label:'목록으로',onClick:sheet}];
          if (multi) actions.push({label:'직접 고르기',primary:true,onClick:()=>choose(more,registered)});
          return G.UI.modal({title:multi?'세 편 소장':'한 편 소장',cls:'kr-preview',back:sheet,actions,
            html:'<div class="kr-sheet">'+info+rows+'</div>',after:el=>el.querySelectorAll('[data-offer]').forEach(
              button=>button.onclick=()=>confirm(button.dataset.offer,sheet))});
        }
        confirm(sku,sheet);
      })});
  }
  function choose(themes,registered) {
    const sets = registered.map(G.Store.packBooks);
    const possible = id => sets.some(ids=>ids.includes(id) && [...selected].every(s=>ids.includes(s)));
    const selected = new Set();
    let active=true;
    G.UI.modal({title:'세 편 고르기',cls:'kr-preview',close:()=>{active=false;},back:sheet,
      html:'<div class="kr-sheet">'+themes.filter(t=>possible(t.id)).map(t=>'<label class="kr-choose"><input type="checkbox" value="'+esc(t.id)+'">'+
        esc(t.title)+'</label>').join('')+'</div>',
      actions:[{label:'목록으로',onClick:sheet},{label:'0 / 3',keep:true,primary:true,onClick:()=>{
        if (selected.size !== 3) return;
        const sku=G.Store.packSku([...selected]);
        const ok=sku && registered.includes(sku);
        if (!active) return;
        if (ok && price(sku)) return confirm(sku,sheet);
        G.UI.toast('이 조합은 현재 스토어에서 구매할 수 없어요.',3500);
      }}],after:body=>{
        const btn=document.querySelector('#modal-actions .primary');
        btn.disabled=true;
        const checks=[...body.querySelectorAll('input')];
        checks.forEach(el=>el.onchange=()=>{
          if(el.checked)selected.add(el.value);else selected.delete(el.value);
          checks.forEach(c=>{c.disabled=!c.checked && (selected.size>=3 || !possible(c.value));});
          btn.disabled=selected.size!==3;btn.textContent=btn.disabled?selected.size+' / 3':'가격 확인';
        });
      }});
  }
  function onResume(){
    // Only refresh a visible store. Never reopen a closed sheet over the game.
    if(document.querySelector?.('#modal.kr-holdings:not([hidden])'))return holdings();
    if(document.querySelector?.('#modal.kr-preview:not([hidden])')&&!document.querySelector('#modal-actions [aria-busy]')) preview();
  }
  return { prices, quote, packs, sets, preview, holdings, available, canBrowse, onResume };
})();
