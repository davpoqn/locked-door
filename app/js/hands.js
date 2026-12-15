// The field journal is a record. Selecting evidence is an optional, separate task.
window.G=window.G||{};
G.Hands=(()=>{
  function notes(page=0){
    const c=G.Play.cur;
    if(!c)return;
    if(G.Post.isCase(c))return G.Post.notes(c);
    if(!c.metric)return G.Memo.show();
    const esc=G.UI.esc, entries=G.Inquiry.entries(c).reverse();
    const n=entries.length;
    page=Math.min(Math.max(0,page),Math.max(0,n-1));
    const [id,r]=entries[page]||[];
    const img=id&&G.Space.evidencePhoto?.(id);
    const nav=n>1?'<div class="recall-nav"><button type="button" data-newer aria-label="최근 기록" '+(!page?'disabled':'')+'>‹</button><span>'+(n-page)+' / '+n+'</span><button type="button" data-older aria-label="이전 기록" '+(page===n-1?'disabled':'')+'>›</button></div>':'';
    G.UI.modal({title:'추리 수첩',cls:'recall',
      html:r?'<div class="recall-file">'+(img?'<img alt="" src="'+img+'">':'')+'<article><h4>'+esc(r.name)+'</h4><p>'+esc(r.text||'')+'</p></article></div>'+nav:'<p>살펴본 물건이 이곳에 기록됩니다.</p>',
      actions:[...(n>1?[{label:'사진 보드',onClick:()=>G.Inquiry.open(c)}]:[]),{label:'계속 조사',primary:true}],
      after:body=>{
        if(n<2)return;
        function turn(delta){if(c===G.Play.cur&&page+delta>=0&&page+delta<n)notes(page+delta)}
        body.querySelector('[data-newer]').onclick=()=>turn(-1);
        body.querySelector('[data-older]').onclick=()=>turn(1);
        const file=body.querySelector('.recall-file');
        let from;file.onpointerdown=e=>{from=e.isPrimary&&!e.target.closest('.ko-strip')?[e.clientX,e.clientY]:null};
        file.onpointercancel=()=>{from=null};
        file.onpointerup=e=>{
          if(!from||!e.isPrimary)return;
          const dx=e.clientX-from[0],dy=e.clientY-from[1];from=null;
          if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*2)turn(dx<0?1:-1);
        };
      }});
  }
  return {notes};
})();
