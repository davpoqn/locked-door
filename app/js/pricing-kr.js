// 한국 19편판 가격안. 실제 거래 금액과 권한은 스토어 연동 단계에서 별도로 검증한다.
G.KR19 = (() => {
  const prices = Object.freeze({ theme: 3300, 'pack:3': 8900, all: 44900, adfree: 6600, master: 49000 });
  const available = () => !!G.WEBTEST && !G.RELEASE && G.Themes.all().length === 19;
  function quote(sku) {
    if (!Object.hasOwn(prices, sku)) throw new Error('Unknown KR19 SKU');
    const amount = prices[sku];
    const base = { 'pack:3': prices.theme * 3, all: prices.theme * 19,
      master: prices.theme * 19 + prices.adfree }[sku] || amount;
    return { amount, base, saved: base - amount, percent: Math.round((base-amount)*100/base) };
  }
  function preview() {
    if (!available()) return;
    const won = G.Shop.won;
    const row = (id, title, desc) => {
      const p = quote(id);
      return `<div class="kr-offer"><div><strong>${title}</strong><small>${desc}</small></div>
        <div><b>${won(p.amount)}</b>${p.saved ? '<small>'+p.percent+'% 할인</small>' : ''}</div></div>`;
    };
    const p = quote('master');
    G.UI.modal({
      title: '서재 소장 안내', cls: 'kr-preview',
      html: `<div class="kr-sheet"><div class="kr-special">
          <div class="kr-cap">탐정의 서재　·　전 19권</div>
          <strong>마스터 에디션</strong>
          <div>전체 19편 영구 소장 + 광고 제거</div>
          <div class="kr-total"><b>${won(p.amount)}</b><span>${p.percent}% 할인</span></div>
          <div>개별 구매 합계 ${won(p.base)} 대비<br><b>${won(p.saved)} 절약</b></div>
        </div>
        ${row('theme','한 편 소장','원하는 한 편을 바로 열기')}
        ${row('pack:3','세 편 소장','원하는 세 편을 바로 열기')}
        ${row('all','전체 소장','19편 모두 열기 · 광고 유지')}
        ${row('adfree','광고 제거','테마 소장 별도')}
        <div class="kr-note">할인율은 같은 구성을 한 편씩 구매한 합계 기준입니다. 마스터 에디션은 광고 제거 가격을 더해 비교합니다.</div>
        <div class="kr-foot">한국 가격 미리보기 · 결제되지 않습니다</div></div>`,
      actions: [{ label: '설정으로', primary: true, onClick: () => G.Screens.settings() }]
    });
  }
  return { prices, quote, preview, available };
})();
