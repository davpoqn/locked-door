// Reconstruction from the player's own journal. The diagram uses local X/Z coordinates.
window.G = window.G || {};
G.Rebuild = (() => {
  const mode=c=>(G.ROOM_INDEX[c.themeId].indexOf(c.n)+parseInt(c.themeId,10)-1)%3;
  const title=c=>['찢긴 약도','지워진 기록','겹쳐진 도면'][mode(c)];
  const esc=s=>G.UI.esc(String(s||''));
  const plain=s=>String(s||'').replace(/<br\s*\/?>/ig,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  const short=(s,n)=>{
    if(s.length<=n)return s;
    const end=s.lastIndexOf('. ',n);
    const cut=end>n/2?end+1:s.lastIndexOf(' ',n);
    return cut>0?s.slice(0,cut)+'…':s;
  };
  function drawing(c,ids) {
    const [w,d]=c.stage.size;
    const at=p=>[18+264*p.at[0]/w,16+128*p.at[1]/d];
    const points=ids.map(id=>c.stage.props.find(p=>p.id===id)).filter(Boolean).map(at);
    let marks='';
    for(const p of c.stage.props){
      if(!p.at || !p.id || !c.st.seen[p.id] || ids.includes(p.id)) continue;
      const [x,y]=at(p);
      marks+='<rect x="'+(x-3)+'" y="'+(y-3)+'" width="6" height="6" fill="#816b50"/>';
    }
    const route=points.map(pt=>pt.join(',')).join(' ');
    const dots=points.map(([x,y],i)=>{
      if(i && Math.hypot(x-points[0][0],y-points[0][1])<22) x+=x>150?-22:22;
      return '<g transform="translate('+x+','+y+')"><circle r="10" fill="#873825"/><text text-anchor="middle" y="4" fill="#fff5cf" font-size="12">'+(i+1)+'</text></g>';
    }).join('');
    return '<svg viewBox="0 0 300 160" aria-label="조사 지점 약도" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="160" fill="#e5d3ad"/><path fill="none" stroke="#806447" d="M5 5H295V155H5Z M9 9H291V151H9Z M16 31V16H31 M24 14V32 M269 138h14"/>'+
      '<g stroke="#af9567" stroke-width=".5">'+Array.from({length:14},(_,i)=>'<path d="M'+(20+i*20)+' 10v140 M10 '+(10+i*10)+'h280"/>').join('')+
      '</g>'+marks+'<polyline points="'+route+'" fill="none" stroke="#993f2b" stroke-width="2" stroke-dasharray="5 3"/>'+dots+'</svg>';
  }
  function open(c,ids){
    if(c!==G.Play.cur || !c.st.deductions?.[ids.join(' ')])return;
    const k=mode(c), svg=drawing(c,ids);
    const rec=G.Inquiry.entries(c);
    const names=ids.map((id,i)=>(i+1)+' · '+esc(G.Casebook.caption(c,id)));
    const lines=ids.map(id=>short(rec.find(([key])=>key===id)?.[1].text||'',100));
    const focus=G.Casebook.data(c)?.focus;
    const fact=focus?.ids===ids.join(' ')?focus.f:'현장 복원 완료. 기록을 직접 대조해 보세요.';
    const order=(c.n%2?[1,2,0]:[2,0,1]);
    const pieces=order.map((j,i)=>'<button data-piece="'+i+'" aria-label="조각 '+(i+1)+'"><span style="left:-'+(100*j)+'%">'+svg+'</span><small>'+['왼쪽','가운데','오른쪽'][j]+'</small></button>').join('');
    const scene=[
      '<div class="cb-pieces">'+pieces+'</div>',
      '<div class="cb-rub">'+lines.map((s,i)=>'<div><b>'+names[i]+'</b><p>'+esc(s)+'</p><canvas width="420" height="94" aria-label="문질러 기록 드러내기"></canvas></div>').join('')+'</div><button type="button" data-wipe>한 줄씩 닦기</button>',
      '<div class="cb-glass">'+svg+'<div>'+svg+'</div></div><input aria-label="도면 회전" type="range" min="-180" max="180" step="5" value="'+(c.n%2?-85:105)+'">'
    ][k];
    G.UI.modal({title:title(c),html:'<section class="cb-work"><p>'+[
      '조각을 끌어 자리를 바꾸세요. 두 장을 차례로 눌러도 됩니다. 왼쪽 위 십자와 오른쪽 아래 눈금을 맞추세요.',
      '손가락으로 기록의 흑연을 문질러 아래 문장을 드러내세요.',
      '아래 손잡이로 투명 도면을 돌려 십자와 두 지점을 하나로 겹치세요.'
    ][k]+'</p>'+scene+'<p class="cb-feedback" role="status"></p><details><summary>복원 도움말</summary><p>'+[
      '조각 아래의 위치 표시를 참고해 왼쪽, 가운데, 오른쪽으로 놓으세요.',
      '버튼을 두 번 누르면 기록 두 장이 보입니다.',
      '손잡이를 정중앙에 놓으면 두 도면이 일치합니다.'
    ][k]+'</p></details></section>',actions:[{label:'추리 수첩',onClick:()=>G.Inquiry.open(c)},{label:'계속 조사',primary:true}],
      after:body=>{
        const root=body.querySelector('.cb-work'), msg=root.querySelector('.cb-feedback');
        let done=false;
        const win=()=>{
          if(done || G.Play.cur!==c)return;
          done=true;
          const fresh=!c.st.rebuilt;c.st.rebuilt=true;G.Save.persist();
          root.innerHTML='<div class="cb-seal">복원 완료 · '+esc(c.stage.title)+'</div>'+svg+
            names.map((n,i)=>'<p><b>'+n+'</b><br>'+esc(lines[i])+'</p>').join('')+'<blockquote>'+esc(fact)+'</blockquote>';
          if(fresh)G.FX?.noted(root);
          root.scrollIntoView({block:'nearest'});
        };
        if(k===0){
          const boxes=[...root.querySelectorAll('[data-piece]')];
          let pick=-1;
          function swap(i,j){
            if(i===j)return;
            [order[i],order[j]]=[order[j],order[i]];
            const html=boxes[i].innerHTML;boxes[i].innerHTML=boxes[j].innerHTML;boxes[j].innerHTML=html;
            pick=-1;boxes.forEach(e=>e.classList.remove('chosen'));G.FX.tick();
            if(order.every((v,i)=>i===v))win();
            else msg.textContent=order.some((v,i)=>i===v)?'조각 한 장이 제자리에 놓였어요. 나머지 두 장을 비교하세요.':'아직 제자리에 놓인 조각이 없어요. 두 장씩 바꿔 맞춰 보세요.';
          }
          boxes.forEach((b,i)=>{
            let origin=null,dragged=false;
            b.onpointerdown=e=>{origin=e.clientX;dragged=false;b.setPointerCapture?.(e.pointerId)};
            b.onpointermove=e=>{if(origin!==null)b.style.transform='translateX('+(e.clientX-origin)+'px)'};
            b.onpointercancel=()=>{origin=null;b.style.transform=''};
            b.onpointerup=e=>{
              if(origin===null)return;
              origin=null;b.style.transform='';
              const j=boxes.findIndex(n=>{const r=n.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right});
              if(j>=0&&j!==i){dragged=true;swap(i,j)}
            };
            b.onclick=()=>{
              if(dragged){dragged=false;return}
              if(pick===-1){pick=i;b.classList.add('chosen')}
              else if(pick===i){pick=-1;b.classList.remove('chosen')}
              else swap(pick,i);
            };
          });
        }else if(k===1){
          const canvases=[...root.querySelectorAll('canvas')];
          function reveal(cv){
            cv.hidden=true;
            G.FX.tick();
            if(canvases.every(x=>x.hidden))win();
          }
          canvases.forEach(cv=>{
            const paint=cv.getContext('2d'),cells=new Set();
            paint.fillStyle='#685b49';paint.fillRect(0,0,420,94);
            paint.strokeStyle='#83735e';for(let x=-90;x<430;x+=8){paint.beginPath();paint.moveTo(x,0);paint.lineTo(x+94,94);paint.stroke()}
            paint.globalCompositeOperation='destination-out';
            const rub=e=>{
              const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
              if(x<0||x>=1||y<0||y>=1)return;
              cells.add(Math.floor(x*7)+7*Math.floor(y*2));
              paint.beginPath();paint.arc(x*420,y*94,36,0,Math.PI*2);paint.fill();
              if(cells.size>=6)reveal(cv);
            };
            cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);rub(e)};
            cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)&&!cv.hidden)rub(e)};
          });
          root.querySelector('[data-wipe]').onclick=()=>reveal(canvases.find(x=>!x.hidden));
        }else{
          const slider=root.querySelector('input'), layer=root.querySelector('.cb-glass div');
          const draw=()=>{layer.style.transform='rotate('+slider.value+'deg)';msg.textContent='엇갈린 각도 '+Math.abs(+slider.value)+'°'};
          slider.oninput=draw;slider.onchange=()=>{draw();if(Math.abs(+slider.value)<=5)win();else G.FX.tick()};draw();
        }
      }});
  }
  // Playback uses solved fragments only. This is the investigation order, not the culprit's route.
  function replay(t,host){
    if(!G.Themes.solved(t.id))return;
    const saved=G.Save.theme(t.id);
    const pages=t.rooms.filter(r=>saved.cleared[r.n] && G.ROOMS[t.id]?.[r.n]?.fragment?.text);
    if(!pages.length)return;
    const panel=document.createElement('details');panel.className='cb-replay';
    panel.innerHTML='<summary>수사 과정 재구성 · '+pages.length+'곳</summary><section></section><button type="button">이전</button> <button type="button">다음 장면</button>';
    const [prev,next]=panel.querySelectorAll('button');
    let i=0;
    const show=()=>{
      const r=pages[i],stage=G.ROOMS[t.id][r.n],st=saved.states[r.n]||{seen:{}};
      const c={themeId:t.id,n:r.n,stage,st};
      const ids=(st.lastPair||Object.keys(st.deductions||{})[0]||'').split(' ').filter(Boolean);
      if (!ids.length) {
        for (const e of saved.journal||[]) {
          if(e.n!==r.n)continue;
          const id=e.k?.split(':')[1];
          if(id && stage.props.some(p=>p.id===id) && !ids.includes(id))ids.push(id);
          if(ids.length>=2)break;
        }
      }
      const sec=panel.querySelector('section');
      sec.getAnimations?.().forEach(a=>a.cancel());
      sec.innerHTML='<b>'+(i+1)+' / '+pages.length+' · '+esc(stage.title)+'</b>'+
        (ids.length?drawing(c,ids)+'<small>조사 지점 · '+ids.map(id=>esc(G.Casebook.caption(c,id))).join(' · ')+'</small>':'')+
        '<p>'+esc(plain(stage.fragment.text))+'</p>';
      prev.disabled=i===0;next.disabled=i===pages.length-1;
      if(panel.open)panel.scrollIntoView({block:'start'});
    };
    prev.onclick=()=>{if(i>0){i--;show();G.FX.tick()}};
    next.onclick=()=>{if(i<pages.length-1){i++;show();G.FX.tick()}};
    show();host.append(panel);
  }
  return {mode,title,open,replay,drawing};
})();
