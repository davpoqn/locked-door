// The work surface is deliberately answer-blind. The engine owns all validation.
window.G=window.G||{};
G.Workbench=(()=>{
  const titles={
  "01.2.card": "별채의 저녁",
  "01.9.gal": "복도와 교차점",
  "01.10.yard": "안뜰의 빛",
  "02.3.third": "열쇠와 서류",
  "02.4.chrono": "혼인 기록",
  "03.5.lamp121": "사라진 갱내등",
  "03.8.argument": "어둠 속의 증언",
  "04.3.up": "벽장 위의 틈",
  "04.11.planted": "남겨진 물건",
  "05.4.returned": "귀가 기록",
  "05.8.balcony": "발코니의 시야",
  "05.11.manuscript": "원고의 모순",
  "06.4.win": "창가의 풍경",
  "06.10.dark": "불이 꺼진 집",
  "06.11.door": "문 앞의 두 주장",
  "07.5.sand": "모래 위의 흔적",
  "07.6.night": "그날 밤의 행적",
  "07.8.house": "사방등의 불빛",
  "08.5.gaku": "네 밤의 잠자리",
  "08.6.night6": "천장 밑의 밤",
  "09.2.ada1": "복도의 증언",
  "09.8.two": "첫날 밤의 두 문",
  "10.3.memo": "등실 바닥의 흔적",
  "10.8.truth": "등탑의 순간",
  "11.1.genkan1": "현관에서 본 것",
  "11.7.sosaku7": "하숙집의 기록",
  "12.1.room1": "잠긴 침실",
  "12.3.search": "수색표와 편지",
  "12.6.order": "안락의자의 기억",
  "12.12.verdict": "특별 상자",
  "13.2.knights": "기사의 표식",
  "13.5.arcade": "갑옷 회랑",
  "13.10.concert": "연주회의 순서",
  "14.5.env": "붉은 봉투",
  "14.8.eye": "시야의 빈틈",
  "14.10.dagger": "의자의 흔적",
  "14.13.pil": "두 가지 증언",
  "14.14.shot": "두 자리의 시야",
  "14.16.partner": "동행의 기록",
  "14.17.och": "열차에서 본 것",
  "15.0.where": "객실과 정차역",
  "15.7.fruit": "식물도감",
  "15.8.flowers": "물통과 꽃",
  "16.7.nikai": "이층의 진술",
  "16.9.accuse": "격자 너머",
  "16.9.verdict": "고발 메모",
  "17.3.up": "계단 위와 아래",
  "17.5.route": "신문 여백의 가설",
  "17.7.plan": "도쿄 행선지",
  "18.5.tamao": "목격담의 대조",
  "18.8.ch4a": "인물의 연결",
  "19.3.mirror": "거울에 비친 모습",
  "19.8.reizou": "냉장 서랍의 기록",
  "19.9.date": "두 신문의 날짜",
  "19.10.loop": "마지막 고리"
};
  const key=(c,l)=>c?.themeId?.slice(0,2)+'.'+c?.n+'.'+l.id;
  const title=(c,l)=>titles[key(c,l)];

  function mount(body,c,L,mode){
    const work=body.querySelector('.fw-work');
    if(!work?.ownerDocument||!work.querySelector('.fw-field'))return;
    work.dataset.tool=mode;
    const leaf=document.createElement('div'),tray=document.createElement('div');
    leaf.className='wb-file';tray.className='wb-tray';
    const top=work.querySelector('.fw-top'),msg=body.querySelector('.lock-msg');
    for(const child of Array.from(body.children)){
      if(child===work)break;
      leaf.append(child);
    }
    for(const child of Array.from(work.children)){
      if(child===top||child.matches('.fw-field,.fw-foot,.fw-tip'))tray.append(child);
      else leaf.append(child);
    }
    const extras=document.createElement('div');extras.className='wb-content';
    extras.append(...leaf.childNodes);
    const fold=document.createElement('button');
    fold.type='button';fold.className='wb-fold';fold.textContent='조사 기록 펼치기';
    fold.setAttribute('aria-expanded','false');
    fold.onclick=()=>{
      const on=leaf.classList.toggle('open');
      fold.setAttribute('aria-expanded',String(on));fold.textContent=on?'기록 접기':'조사 기록 펼치기';
    };
    leaf.append(fold,extras);
    if(extras.querySelector('svg,.ve-reference,.ve-print,img,table'))leaf.classList.add('has-art');
    if(leaf.classList.contains('has-art'))work.classList.add('wb-illustrated');
    tray.append(msg);work.append(leaf,tray);work.classList.add('wb-open');
    if(title(c,L))top.querySelector('b').textContent=title(c,L);
    body.scrollTop=0;
    // The outer scroll and both independent panes must all reset on re-open.
    const field=work.querySelector('.fw-field');
    const topOfTray=()=>{if(tray.scrollHeight>tray.clientHeight+12)tray.scrollTop=0};
    requestAnimationFrame(()=>{if(work.isConnected){topOfTray();leaf.scrollTop=0}});
    field.addEventListener('click',()=>{
      const tip=tray.querySelector('.fw-tip');
      if(tip?.classList.contains('wb-miss'))tip.classList.remove('wb-miss');
    },true);
  }
  function retry(body,tip,times){
    tip.classList.add('wb-miss');
    const field=body.querySelector('.fw-field');
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      const el=field.querySelector('.now,[data-set]')||field;
      el.animate?.([{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(2px)'},{transform:'translateX(0)'}],{duration:235});
    }
    if(times>=3&&G.Play?.hint){
      const help=document.createElement('button');
      help.type='button';help.className='wb-help';help.textContent='힌트 보기';
      help.onclick=()=>G.Play.hint();tip.append(' ',help);
    }
    // Scroll only as far as needed to bring the contradiction back into view.
    tip.scrollIntoView?.({block:'nearest',inline:'nearest'});
  }
  function render({mode,field,opt,v,active,labels,btn,esc,draw,set,layout,tip,bindSlots,tabs}){
    const options=opt(active),value=v[active],idx=options.indexOf(value);
    const commit=j=>{if(j>=0&&j<options.length){set(active,options[j]);draw()}};
    const show=html=>{layout(html);bindSlots()};
    const number=i=>('0'+(i+1)).slice(-2);
    const header=()=>'<div class="wb-question"><em>'+number(active)+'</em> '+esc(labels[active])+'</div>';
    if(mode==='splice'){
      // Film gate. The dial under the glass and the two transport keys move the
      // same strip. Nothing is recorded until the player presses the splice lever.
      tip('필름을 밀어 장면을 고르고 아래 손잡이로 이어 붙이세요.');
      let j=Math.max(0,idx);
      show(tabs()+header()+'<div class="wb-film">'+btn('‹','data-prev aria-label="앞 장면"')+
        '<output></output>'+btn('›','data-next aria-label="뒤 장면"')+'</div>'+
        '<input class="wb-shuttle" aria-label="필름 위치" type="range" step="1" min="0" max="'+(options.length-1)+'" value="'+j+'">'+
        btn('이어 붙이기','data-splice','fw-set'));
      const scroll=field.querySelector('.wb-shuttle'),out=field.querySelector('output');
      const seek=k=>{
        j=(k+options.length)%options.length;scroll.value=j;
        out.innerHTML='<small>'+number(j)+' / '+number(options.length-1)+'</small>'+esc(options[j]);
        scroll.setAttribute('aria-valuetext',options[j]);
      };
      seek(j);
      scroll.oninput=()=>seek(+scroll.value);
      field.querySelector('[data-prev]').onclick=()=>seek(j-1);
      field.querySelector('[data-next]').onclick=()=>seek(j+1);
      field.querySelector('[data-splice]').onclick=()=>commit(j);
      let grab;
      out.onpointerdown=e=>{if(!e.isPrimary)return;grab=[e.clientX,j,e.pointerId];out.setPointerCapture(e.pointerId)};
      out.onpointermove=e=>{if(grab?.[2]===e.pointerId)seek(grab[1]+Math.round((grab[0]-e.clientX)/54))};
      out.onpointerup=()=>{grab=null};
      out.onpointercancel=()=>{if(grab)seek(grab[1]);grab=null};
      return;
    }
    if(mode==='press'){
      tip('판단할 기록을 고른 뒤 알맞은 도장을 찍으세요. 다시 찍으면 바뀝니다.');
      show('<div class="wb-ledger">'+labels.map((lab,i)=>btn('<small>'+number(i)+'</small><span>'+esc(lab)+'</span><b>'+esc(v[i]??'미결')+'</b>','data-slot="'+i+'"',i===active?'now':v[i]?'ink':'')).join('')+'</div><div class="wb-stamps">'+options.map((x,j)=>btn(esc(x),'data-seal="'+j+'"',j===idx?'ink':'')).join('')+'</div>');
      field.querySelectorAll('[data-seal]').forEach(b=>b.onclick=()=>{
        commit(+b.dataset.seal);
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches)field.querySelectorAll('.wb-ledger b')[active]?.animate?.([{opacity:0,transform:'scale(1.34) rotate(-9deg)'},{opacity:1,transform:'scale(1) rotate(-3deg)'}],{duration:190});
      });
      return;
    }
    if(mode!=='thread')return false;
    tip('왼쪽 기록을 고르고 붉은 핀에서 어울리는 쪽지까지 실을 이으세요. 쪽지만 눌러도 됩니다.');
    show('<div class="wb-board">'+tabs()+'<div class="wb-strings">'+
      '<svg aria-hidden="true"><line/></svg><button type="button" class="wb-pin" aria-label="실을 끌어 연결"></button></div><div class="wb-stack">'+
      options.map((x,j)=>btn(esc(x),'data-tie="'+j+'"',j===idx?'ink':'')).join('')+'</div></div>');
    const pin=field.querySelector('.wb-pin'),wire=field.querySelector('line'),candidates=field.querySelectorAll('[data-tie]');
    candidates.forEach(node=>node.onclick=()=>commit(+node.dataset.tie));
    // The line lives in an oversized overflow-visible svg between the banks.
    let drag=null;
    const clean=()=>{drag=null;wire.style.display='none';candidates.forEach(x=>x.classList.remove('taking'))};
    pin.onclick=()=>candidates[0]?.focus({preventScroll:true});
    pin.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      const r=pin.getBoundingClientRect(),svg=wire.ownerSVGElement.getBoundingClientRect();
      drag={id:e.pointerId,x:svg.left,y:svg.top};
      wire.setAttribute('x1',r.left+r.width/2-svg.left);wire.setAttribute('y1',r.top+r.height/2-svg.top);
      pin.setPointerCapture(e.pointerId);
    };
    const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-tie]');
    pin.onpointermove=e=>{
      if(e.pointerId!==drag?.id)return;
      wire.style.display='block';wire.setAttribute('x2',e.clientX-drag.x);wire.setAttribute('y2',e.clientY-drag.y);
      const target=hit(e);candidates.forEach(x=>x.classList.toggle('taking',x===target));
    };
    pin.onpointerup=e=>{if(drag?.id===e.pointerId){const node=hit(e);clean();if(node&&field.contains(node))commit(+node.dataset.tie)}};
    pin.onpointercancel=pin.onlostpointercapture=clean;
  }
  return {title,mount,retry,render};
})();
