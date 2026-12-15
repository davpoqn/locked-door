// 1장 체험은 무료 선택 목록과 별도다. 광고 SDK가 보상을 확인한 뒤 기기에 한 번만 기록한다.
window.G = window.G || {};
G.Sampler = (() => {
  const pass=id=>!!G.Save.data.chapterPass?.[id];
  const inside=(id,n)=>G.Themes.locked(id)&&pass(id)&&G.Themes.chapterOf(id,n)===0;
  const canEnter=(id,n)=>!G.Themes.locked(id)||inside(id,n);
  function lockedBook(t){
    if(G.Themes.chosen().length<3)return G.Screens.pickBooks(t.id);
    const id=t.id, free=G.Shop.adFree(id), owned=pass(id);
    const back=()=>lockedBook(t);
    const play=()=>{
      G.loadRooms(id,()=>{
        const rooms=G.Themes.stages(id)?.[0]?.rooms;
        if(!rooms?.length||!rooms.every(n=>G.Themes.roomData(id,n)))return G.UI.toast('첫 장을 불러오지 못했어요.');
        const begin=ok=>{
          if(!ok)return back();
          const d=G.Save.data;
          (d.chapterPass ||= {})[id]=true;
          const save=G.Save.theme(id);
          const n=rooms.find(x=>!save.cleared[x])??rooms[0];
          G.Save.persist();
          if(G.Music)G.Music.scene(id);
          G.Play.start(id,n);
        };
        if(owned||free)begin(true);else G.Shop.showAd('trial',begin);
      });
    };
    const summary=G.Bindings?.synopsis(t) || '<p>'+G.UI.esc(t.hook+' '+(t.teaser||''))+'</p>';
    G.UI.modal({title:t.title,cls:'book-choice',html:summary+'<p class="shop-note">삽화는 무료입니다. '+
      (owned?'열어 둔 1장은 언제든 다시 플레이할 수 있어요.':free?'광고 없이 1장을 체험할 수 있어요.':'광고 1회 시청을 완료하면 이 책의 1장만 열려요. 중간에 닫으면 열리지 않아요.')+
      ' 무료 선택권은 그대로 남습니다.</p>',actions:[
        {label:'삽화 미리보기',onClick:()=>art(t,back)},
        ...(G.Themes.picksLeft()?[{label:'책 고르기',primary:true,onClick:()=>G.Screens.pickBooks(id)}]:[]),
        {label:owned?'1장 다시 열기':free?'1장 체험':'광고 보고 1장 체험',primary:owned||free,onClick:play}
      ]});
  }
  function art(t,back){
    G.Storybook.load(t.id,()=>{
      const pages=G.STORIES[t.id]?.(G.StoryKit);
      if(!pages?.length){back();return G.UI.toast('삽화를 불러오지 못했어요.')}
      const svg=G.StoryKit.svgWithCast(pages[0].svg).svg;
      G.UI.modal({title:t.title+' · 첫 삽화',html:'<div class="trial-art">'+svg+'</div>',actions:[{label:'책으로',primary:true,onClick:back}]});
    });
  }
  function end(leave){
    G.UI.modal({title:'1장 체험 완료',html:'<p>지금까지의 단서를 수첩에 남겼어요. 이 책을 정식으로 고르면 2장부터 이어집니다.</p>',actions:[{label:'서재로',primary:true}],close:leave});
  }
  function demo(c,gate,back){
    const id=gate.lock.id, learned=!!c.st.demos?.[id], free=learned||G.Shop.adFree(c.themeId);
    return {label:free?'조작 시범':'광고 보고 조작 시범',quiet:true,onClick:()=>{
      const show=ok=>{
        if(G.Play.cur!==c)return;
        if(!ok)return back();
        (c.st.demos ||= {})[id]=true;G.Save.persist();G.Lesson(c,gate,back);
      };
      if(free)show(true);else G.Shop.showAd('demo',show);
    }};
  }
  return {pass,inside,canEnter,lockedBook,art,end,demo};
})();
