window.G=window.G||{};
G.Presentation=(()=>{
  const esc=x=>G.UI.esc(String(x || ''));
  function sheet(name,ask,rows) {
    const notes=rows.map(([,r],i)=>'<button type="button" data-proof="'+i+'"><span class="offer-image" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span>'+esc(r.name)+'</button>').join('');
    return '<div class="offer"><div class="offer-to"><span class="offer-image" aria-hidden="true">'+esc(Array.from(name)[0])+'</span><p>'+esc(ask)+'</p></div>'+
      '<p class="cb-reply" role="status">'+(rows.length?'사진을 누르거나 위로 끌어 건네세요.':'현장을 조사한 뒤 다시 말을 걸어 보세요.')+'</p>'+
      (rows.length?'<div class="offer-row">'+notes+'</div>':'')+'</div>';
  }
  function attach(body,who,rows,c) {
    const target=body.querySelector('.offer-to'),row=body.querySelector('.offer-row');
    const live=()=>G.Play.cur===c&&target.isConnected;
    let obs,drag,ghost;
    function paint(box,id){
      if(!live())return;
      const url=G.Space?.evidencePhoto?.(id);
      if(!url)return;
      const img=document.createElement('img');
      img.src=url;img.alt='';img.draggable=false;
      box.querySelector('.offer-image').replaceChildren(img);
    }
    paint(target,who);
    if(!row)return;
    // Only render visible photographs. Long rows still scroll horizontally.
    if(window.IntersectionObserver)obs=new IntersectionObserver(list=>{
      for(const e of list)if(e.isIntersecting){
        obs.unobserve(e.target);paint(e.target,rows[e.target.dataset.proof][0]);
      }
    },{root:row});
    function reset(){
      ghost?.remove();ghost=null;drag=null;
      target.classList.remove('receiving');
    }
    function over(ev){
      const r=target.getBoundingClientRect();
      return ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top-8&&ev.clientY<=r.bottom+8;
    }
    for(const b of row.querySelectorAll('[data-proof]')){
      if(obs)obs.observe(b);else paint(b,rows[b.dataset.proof][0]);
      let suppress=false;
      b.addEventListener('click',ev=>{
        if(suppress&&ev.detail!==0){ev.stopImmediatePropagation();ev.preventDefault()}
        suppress=false;
      },true);
      b.onpointerdown=ev=>{
        if(!ev.isPrimary||ev.button!==0||!live())return;
        suppress=false;
        drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
        b.setPointerCapture?.(ev.pointerId);
      };
      b.onpointermove=ev=>{
        if(!drag||ev.pointerId!==drag.id)return;
        const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
        if(!ghost){
          if(Math.hypot(dx,dy)<10)return;
          suppress=true;
          if(dy>=0||Math.abs(dx)>Math.abs(dy)){reset();return}
          ghost=b.querySelector('.offer-image').cloneNode(true);
          ghost.classList.add('offer-ghost');document.body.append(ghost);
        }
        ghost.style.transform='translate('+(ev.clientX-36)+'px,'+(ev.clientY-54)+'px) rotate(-6deg)';
        target.classList.toggle('receiving',over(ev));
      };
      b.onpointerup=ev=>{
        if(!drag||ev.pointerId!==drag.id)return;
        const accepted=ghost&&over(ev)&&live();
        reset();
        if(accepted)b.click();
      };
      b.onlostpointercapture=b.onpointercancel=ev=>{
        if(ev.pointerId===drag?.id){suppress=true;reset()}
      };
    }
    return ()=>{obs?.disconnect();reset()};
  }
  return {sheet,attach};
})();
