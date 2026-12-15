// 현장 기록 장치. 보기와 현재 입력만 전달받고 판정은 공용 자물쇠에서 한다.
window.G=window.G||{};
G.Studio=(()=>{
  const names={faceprint:'목격자 몽타주',cloth:'의복 복원',switches:'기관 조정대',eclipse:'등대 관측계',weekday:'주간 당직표',doors:'골목 투시도',strike:'진술 검토',wheel:'해독 원판',tracks:'분기 선로'};
  const svg=(w,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const index=(a,x)=>a.indexOf(x);
  function portrait(v,old){
    const [hair,eye,mouth,detail]=v;
    let h=hair?('#1e252b'):'#b7aa90';
    if(hair==='희끗한 가발')h='#aaa9a1';
    const e=eye||'',glasses=/안경|모노클/.test(e),lens=e.includes('검은')?'#2f3236':e.includes('누런')?'#c39342':'#d8e4db';
    const side=i=>'<g transform="translate('+(94+i*18)+' 74)"><path d="M-10 -8Q-2 -13 9 -8" fill="none"/><path d="M-9 0Q0 '+(e==='가는 눈'?'-3':'-8')+' 9 0Q0 4 -9 0" fill="#fff5db"/><circle r="2.4" fill="#292729"/>'+
      (e==='긴 속눈썹'?'<path d="M-8 -1l-3 -5M-5 -3l-2 -5M-1 -4v-5M3 -4l2 -5M7 -2l3 -4"/>':'')+
      (glasses&&(i<0||!e.includes('모노클'))?'<circle r="13" stroke-width="3" fill="'+lens+'" fill-opacity=".78"/>':'')+'</g>';
    return svg(190,165,'<g stroke="#352c24" stroke-width="1.6" stroke-linejoin="round">'+
      '<path d="M25 165Q28 138 81 126H107Q160 139 164 165" fill="#343b41"/><path d="M70 131L95 159L118 131L108 115H80Z" fill="#ddbd92"/>'+
      (hair==='둥근 쪽머리'?'<circle cx="91" cy="23" r="21" fill="'+h+'"/>':hair==='양머리'?'<circle cx="49" cy="52" r="21"/><circle cx="139" cy="52" r="21"/>':hair==='긴 가발'?'<path d="M50 51L43 130H148L136 52" fill="'+h+'"/>':'')+
      '<path d="M54 57Q94 -9 134 57L132 90Q122 119 94 129Q64 118 56 90Z" fill="#dec39f"/>'+
      (hair==='맨머리'?'<path d="M54 60C52 0 138 0 134 60" fill="#dec39f"/>':'<path d="M53 78C32 0 158 -3 135 78L123 57Q91 50 80 36Q78 50 59 59Z" fill="'+h+'"/>'+
      (hair==='트레머리'?'<path d="M51 48Q91 -12 138 49" stroke-dasharray="6 2" stroke-width="14" fill="none"/>':''))+
      '<path d="M94 77L89 91L97 92M78 103Q94 112 110 103" fill="none"/>'+side(-1)+side(1)+(glasses&&!e.includes('모노클')?'<path d="M89 74H99"/>':'')+
      (old?(mouth&&mouth!=='맨턱'?'<path d="M57 88L80 105Q91 100 108 105L132 87Q128 126 94 143Q59 120 57 88" fill="'+(mouth==='흰 수염'?'#f4ecdc':'#28221e')+'"/>':'')+
      (detail?'<path d="M169 161V97Q169 84 156 93" stroke="'+(detail==='흑칠 단장'?'#201e21':detail==='등나무 스틱'?'#bb8a42':'#634735')+'" stroke-width="7" fill="none"/>':''):
      (mouth?'<path d="M78 102H110Q94 117 78 102Z" fill="#fffce8"/>'+(mouth==='덧니'?'<path d="M81 103L86 112L89 103" fill="white"/>':mouth==='금니'?'<path d="M89 104H95V108H89Z" fill="#deaa26"/>':''):'')+
      (detail?'<circle cx="'+(detail==='오른뺨'?68:detail==='왼뺨'?119:94)+'" cy="'+(detail==='턱'?117:89)+'" r="2.5" fill="#33251b"/>':''))+'</g>');
  }
  function clothes(v,disguise){
    const [a,b,c,d]=v;
    const fabric=x=>!x?'#9d917a':x.includes('줄무늬')?'url(#tailor)':x.includes('흰')?'#f6ead7':x==='갈색'?'#74492f':x==='카키'?'#848354':x==='명주 겉옷'?'#b58c6a':x==='잔무늬 옷'?'url(#spot)':'#22252c';
    return svg(180,190,'<defs><pattern id="tailor" width="7" height="9" patternUnits="userSpaceOnUse"><path fill="#eee0c4" d="M0 0H7V9H0Z"/><path d="M2 0V9" stroke="#313238" stroke-width="3"/></pattern><pattern id="spot" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#453731"/><circle r="2" cx="3" cy="3" fill="#ffdfb6"/></pattern></defs>'+
      '<g stroke="#493e2e" stroke-width="1.7"><ellipse cx="90" cy="27" rx="17" ry="22" fill="#d1b088"/><path d="M73 23Q70 -3 100 7L108 23L91 16Z" fill="#221d1c"/>'+
      (d==='대모테 안경'?'<g fill="none" stroke-width="3"><circle cx="82" cy="27" r="6"/><circle cx="98" cy="27" r="6"/></g>':d==='붙임수염'?'<path d="M79 38Q90 28 101 38H79"/>':d==='금니'?'<rect x="87" y="35" width="6" height="5" fill="#ffc928"/>':'')+
      '<path d="M65 102L61 183H83L90 127L98 183H120L115 102Z" fill="'+fabric(disguise?a:b)+'"/>'+
      '<path d="M58 52L78 46L90 57L102 46L122 52L146 113L128 120L115 78L118 110H62L65 78L52 120L34 113Z" fill="'+fabric(a)+'"/>'+
      (disguise?'<path d="M75 48L110 96M105 48L69 96"/><rect x="62" y="92" width="56" height="14" rx="'+(b==='각띠'?0:7)+'" fill="'+(b==='각띠'?'#632a29':'#aa8b56')+'"/>'+(c&&c!=='없이'?'<path d="M66 103H114L119 158H61Z" fill="'+fabric(c)+'"/>':''):'<path d="M90 58V107"/>')+'</g>');
  }
  function render({mode,v,opt,labels,active,set,draw,tip,field,layout,tabs,bindSlots,btn,esc,seq,wire,state,save,id}){
    const pool=opt(active),options=()=>pool.map((x,i)=>btn(esc(x),'data-pick="'+i+'"',v[active]===x?'ink':'')).join('');
    const pick=i=>{set(active,pool[i]);draw()};
    function show(html){
      layout(html);bindSlots();
      field.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>pick(+b.dataset.pick));
    }
    const row='<div class="st-pool">'+options()+'</div>';
    if(mode==='faceprint'||mode==='cloth'){
      tip('그림 아래에서 복원할 부분과 특징을 차례로 고르세요. 인물을 마주 본 그림입니다.');
      show('<div class="st-plate">'+(mode==='cloth'?clothes(v,id==='henso'):portrait(v,id==='face'))+'</div>'+tabs()+row);return;
    }
    if(mode==='weekday'||mode==='doors'){
      const doors=mode==='doors';
      tip(doors?'서쪽부터 세어 두 가게의 문패를 거세요. 가게를 고른 뒤 문을 누르세요.':'기록을 고른 뒤 요일에 표시하세요. 두 사건의 요일을 각각 지정합니다.');
      show(tabs()+'<div class="st-street '+(doors?'alley':'week')+'">'+pool.map((x,j)=>btn((doors?'<i></i>':'')+esc(x)+'<small>'+v.map((y,i)=>y===x?i+1:'').join('')+'</small>','data-pick="'+j+'"',v.includes(x)?'ink':'')).join('')+'</div>');return;
    }
    if(mode==='eclipse'){
      tip('등대의 섬광 간격과 불빛이 멎어 있던 시간을 맞추세요. 위는 100초, 아래는 10초 동안의 파형입니다.');
      const range=(i,a,b)=>'<label>'+a+' <b></b><input type="range" min="0" max="'+b+'" step="1" value="'+(+v.slice(i?2:0,i?3:2).join('')||0)+'"></label>';
      layout('<div class="st-beam"></div>'+range(0,'섬광 간격',99)+range(1,'고정광',9)+btn('두 눈금 기록','data-plot','fw-set'));
      const [x,y]=field.querySelectorAll('input');
      function plot(){
        const a=+x.value,b=+y.value;
        field.querySelectorAll('b').forEach((el,i)=>el.textContent=(i?b:a)+'초');
        field.querySelector('.st-beam').innerHTML=svg(300,99,'<path stroke="#6c8c7e" d="M0 38H300M0 84H300"/><path fill="none" stroke-width="3" stroke="#ffe495" d="'+seq(a?Math.ceil(100/a):0,i=>'M'+(i*a*3)+' 38v-28h2v28')+'M3 84V59h'+b*30+'V84"/>');
      }
      plot();for(const el of [x,y])el.oninput=()=>{v.fill(null);save();plot()};
      field.querySelector('[data-plot]').onclick=()=>{const s=x.value.padStart(2,'0')+y.value;for(let i=0;i<3;i++)set(i,s[i]);draw()};return;
    }
    if(mode==='wheel'){
      tip('바깥 고리를 돌려 위쪽 금빛 눈금에 단어 번호를 맞춘 뒤 새기세요. 아래 단어를 눌러도 됩니다.');
      let j=Math.max(0,index(pool,v[active]));
      const step=360/pool.length;
      const teeth=seq(48,k=>'<path d="M90 15V'+(k%4?18:21)+'" stroke="#ad9365" stroke-width=".8" transform="rotate('+k*7.5+' 90 90)"/>')+seq(pool.length,(k)=>'<g transform="rotate('+k*step+' 90 90)"><path d="M90 12V22" stroke="#efcc84" stroke-width="3"/><text x="90" y="40" text-anchor="middle" fill="#efcc84" font-size="15">'+(k+1)+'</text></g>');
      show(tabs()+'<div class="st-wheel">'+svg(180,180,'<circle cx="90" cy="90" r="79" fill="#193939" stroke="#956635" stroke-width="4"/><g class="st-ring">'+teeth+'</g><circle cx="90" cy="90" r="43" fill="#0d2323" stroke="#f4cc87"/><path fill="#e7a841" d="M78 0H102L90 19Z"/><text x="90" y="101" text-anchor="middle" font-size="32" fill="#ffe6b2"></text>')+'</div><div class="st-spin">'+btn('‹','data-rot="-1" aria-label="이전"')+btn('','data-etch')+btn('›','data-rot="1" aria-label="다음"')+'</div><div class="st-pool">'+pool.map((x,i)=>btn((i+1)+' '+esc(x),'data-pick="'+i+'"')).join('')+'</div>');
      const el=field.querySelector('.st-wheel'),ok=field.querySelector('[data-etch]');
      function spin(n){
        const next=((n%pool.length)+pool.length)%pool.length;
        if(j!==next)G.FX?.tick();j=next;
        el.querySelector('.st-ring').setAttribute('transform','rotate('+(-j*step)+' 90 90)');
        el.querySelector('svg>text').textContent=j+1;ok.textContent=pool[j]+' · 새기기';
      }
      const angle=e=>{const b=el.getBoundingClientRect();return Math.atan2(e.clientX-b.left-b.width/2,b.top+b.height/2-e.clientY)*180/Math.PI};
      let start=0;el.onpointerdown=e=>{start=angle(e)+j*step;el.setPointerCapture(e.pointerId)};
      el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))spin(Math.round((start-angle(e))/step))};
      field.querySelectorAll('[data-rot]').forEach(b=>b.onclick=()=>spin(j+(+b.dataset.rot)));
      ok.onclick=()=>pick(j);spin(j);return;
    }
    if(mode==='strike'){
      tip('진술에서 모순되는 항목을 그어 지우세요. 한 개만 남으면 채택됩니다. 지운 항목은 다시 눌러 살릴 수 있어요.');
      const marks=state.cross||(state.cross={});
      const excluded=marks[active]||(marks[active]=v[active]==null?[]:pool.map((x,i)=>x===v[active]?-1:i).filter(i=>i>=0));
      show(tabs()+'<div class="st-statements">'+pool.map((x,i)=>btn(esc(x),'data-eliminate="'+i+'" aria-pressed="'+excluded.includes(i)+'"',excluded.includes(i)?'struck':x===v[active]?'ink':'')).join('')+'</div>');
      field.querySelectorAll('[data-eliminate]').forEach(b=>b.onclick=()=>{
        const i=+b.dataset.eliminate;
        if(excluded.includes(i))excluded.splice(excluded.indexOf(i),1);
        else if(excluded.length<pool.length-1)excluded.push(i);
        else {tip('한 가지는 남겨 두세요. 다른 진술을 되살린 뒤 바꿀 수 있어요.');return}
        if(excluded.length===pool.length-1)set(active,pool.find((_,j)=>!excluded.includes(j)));
        else {v[active]=null;save()}
        draw();
      });return;
    }
    if(mode==='tracks'){
      tip('출발점부터 각 갈림길에서 한 곳씩 택하세요. 이전 갈림길을 다시 누르면 그 뒤의 경로만 지워집니다.');
      let last=v.indexOf(null);if(last<0)last=v.length-1;
      show(seq(v.length,i=>'<div class="st-branch"><small>'+esc(labels[i])+'</small><div>'+opt(i).map((x,j)=>btn(esc(x),'data-road="'+i+'" data-ix="'+j+'" '+(i>last?'disabled':''),v[i]===x?'ink':'')).join('')+'</div></div>'));
      field.querySelectorAll('[data-road]').forEach(b=>b.onclick=()=>{
        const keyboard=b.matches(':focus-visible'),i=+b.dataset.road;
        v.fill(null,i);set(i,opt(i)[b.dataset.ix]);draw();
        const next=field.querySelector('[data-road="'+(i+1)+'"]');
        if(next&&field.isConnected){
          next.closest('.st-branch').scrollIntoView({block:'nearest',inline:'nearest'});
          if(keyboard)next.focus({preventScroll:true});
        }
      });return;
    }
    tip('각 레버를 원하는 홈까지 밀어 맞추세요. 홈을 직접 눌러도 됩니다.');
    show(seq(v.length,i=>'<div class="st-lever"><small>'+esc(labels[i])+'</small><div>'+opt(i).map((x,j)=>btn(esc(x),'data-bar="'+i+'" data-at="'+j+'"',v[i]===x?'ink':'')).join('')+'</div></div>'));
    wire(field,(b,a,src)=>{
      if(!['tap','drop'].includes(a)||b.dataset.bar==null||(src&&src.dataset.bar!==b.dataset.bar))return;
      const i=+b.dataset.bar;set(i,opt(i)[b.dataset.at])
    },draw);
  }
  return {names,render};
})();
