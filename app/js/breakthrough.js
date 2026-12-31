// A result can only enter the notebook through an opened lock.
window.G=window.G||{};
G.Breakthrough=(()=>{
  const openings={
    "01.1.route":["덤불 속 눌린 흙","피가 남은 도랑","사라진 발자국 사이에 자갈길이 있었다. 피는 돌아가는 쪽에만 묻었다."],
    "02.1.gryce1":["의자가 향한 쪽","밖에서 잠근 문","문을 잠그고 열쇠까지 가져간 사람은 이 집의 구조를 알고 있었다."],
    "03.1.report":["전표의 등 번호","걸이대의 빈자리","오시나는 갱 밖에 있다. 돌아오지 않은 건 사람이 아니라 그 사람의 등이었다."],
    "04.0.note":["진열장 속 얼굴","같은 쪽을 보는 두 사람","둘이 같은 방향을 보고 서 있었다. 유리 속 점은 여인의 오른뺨에 있다."],
    "05.0.wire":["시간표의 각주","전화를 받은 시각","그 시간에 탈 수 있는 건 자정발 완행뿐이다. 전보에 적을 도착 시각은 아침 일곱 시다."],
    "06.1.rise":["선반 시계가 가리킨 6시 45분","불이 서기까지 15분","불이 붙은 시각에서 거꾸로 15분. 부인이 일어난 건 6시 반이다."],
    "07.0.call":["종이에 찍힌 HIGUCHI","세 소리로 나눈 이름","히, 구, 치. 명부와 다른 그 이름에 하쓰요가 망설임 없이 대답했다."],
    "08.0.note0":["꼬리에 금이 셋인 화살표","이로하 순번","같은 표식만 좇자 벤치가 남았다. 쪽지의 세 줄을 잇자 오늘 밤의 예고가 됐다."],
    "09.0.plan":["문 너머의 목소리","복도 양쪽의 증언","서쪽 가운데는 에이다, 동쪽 가운데는 체스터. 문패가 없는 여섯 방에 주인이 돌아왔다."],
    "10.0.log":["섬광 사이 15초","32초부터 34초까지","회전은 먼저 멎었다. 불이 꺼지기 전 두 초 동안 빛은 한곳을 비췄다."],
    "11.1.genkan1":["잠겨 있던 다른 출입구","소리 나지 않은 격자문","길은 하나뿐이다. 소리 없이 격자문을 다뤘다면 전에 와 본 사람일 수 있다."],
    "12.0.exit":["남겨진 저녁상","떨어진 수화기","기차를 탔어야 할 레오나르가 돌아와 있었다. 저녁상과 전화는 같은 사람의 흔적이다."],
    "13.1.crest":["검시 카드의 도해","큰 문 위 가문의 문장","올리브 잎 스물여덟 장. 앞뜰을 한 바퀴 돌아 찾은 문양이 카드 위의 선과 겹친다."],
    "14.1.clown":["캐스터네츠가 울린 곡","비어 있던 춤 카드","세 번째 곡이 울릴 때 공작부인은 홀에 없었다. 광대의 길은 동쪽 쌍문으로 이어진다."],
    "15.0.where":["H역행 승차권","선향과 흰 초, 염주","행선지는 표에, 목적은 보따리에 있었다. 노인은 성묘를 가는 길이다."],
    "16.1.when":["한 잔에 10분","빈 잔 세 개","세 잔이면 반 시간. 그 시간을 거슬러 올라가면 격자가 닫힌 여덟 시에도 안방은 밝았다."],
    "17.0.who":["기자를 자처한 손님","FIGARO 꽁초","가짜 기자가 떠난 뒤에도 그가 피우던 담배의 이름은 방에 남았다."],
    "18.0.mukae":["버스 도착 12시 20분","저택에서 한 시간","도착 시각에서 걸어갈 한 시간을 빼면 11시 20분. 그때 마중을 나서야 한다."],
    "19.1.wake":["한 시를 알린 종","푸른빛이 돈 젖빛유리","깨어난 시각과 새벽이 온 시각은 알아냈다. 아직도 찾지 못한 건 내 이름이다."]
  };
  const esc=x=>G.UI.esc(String(x??''));
  const key=(t,n,l)=>t.slice(0,2)+'.'+n+'.'+l.id;
  const locks=r=>(r?.props||[]).filter(p=>p.lock).map(p=>p.lock);
  const valid=c=>!!c?.metric&&!!G.CATALOG.find(t=>t.id===c.themeId&&!t.tutorial&&!t.legacy);
  function record(c,l){
    if(!valid(c)||!l||!c.st.flags[l.id+'_open'])return;
    const ids=c.st.verdicts||(c.st.verdicts=[]);
    if(!ids.includes(l.id))ids.push(l.id);
  }
  function solved(r,st){
    const order=st?.verdicts||[];
    return locks(r).filter(l=>st?.flags?.[l.id+'_open']).sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
  }
  function chain(t,n,l){
    const mode=G.Fieldwork.modeOf({themeId:t,n},l);
    const cells=Array.isArray(l.answer)?l.answer:[String(l.answer)];
    const title={route:'이동 경로',tracks:'이동 경로',faceprint:'복원한 인상',cloth:'복원한 옷차림',timeline:'복원 순서',link:'연결한 근거',stamp:'분류한 기록',clock:'시각',eclipse:'등대 관측',strike:'남은 진술',place:'배치',wheel:'해독한 기록',doors:'문패 위치',weekday:'요일',switches:'장치 상태'}[mode]||'나의 답';
    return '<details class="bt-proof"><summary>'+title+' 다시 보기</summary><div class="bt-chain">'+cells.map((x,i)=>'<span style="--i:'+Math.min(7,i)+'"><small>'+esc(cells.length===1?title:l.labels[i])+'</small>'+esc(x)+'</span>').join('')+'</div><p>'+esc(l.log)+'</p></details>';
  }
  function panel(c,l){
    if(!valid(c)||!l||!c.st.flags[l.id+'_open'])return '';
    const pair=openings[key(c.themeId,c.n,l)];
    const line=pair?pair[2]:l.aha||l.log;
    const full=String(line||'');
    const sentences=full.match(/[^.!?。]+[.!?。](?:\s|$)|.+$/g)||[full];
    const lead=full.length<=115?full:sentences.slice(0,2).join('').trim();
    return '<section class="bt-panel">'+(pair?'<div class="bt-join"><span>'+esc(pair[0])+'</span><i></i><span>'+esc(pair[1])+'</span></div>':'')+
      '<div class="bt-conclusion"><small>'+esc(l.conclusionTitle||'밝혀낸 사실')+'</small><p>'+esc(pair?line:lead)+'</p></div>'+chain(c.themeId,c.n,l)+'</section>';
  }
  function book(t,n,l){
    const c=G.Play.cur;
    if(!valid(c)||c.n!==n||c.themeId!==t.id)return '';
    return panel(c,l||solved(c.stage,c.st).at(-1));
  }
  function notebook(c){
    if(!valid(c))return '';
    const t=G.Themes.get(c.themeId),s=G.Save.theme(c.themeId),now=solved(c.stage,c.st);
    const rows=[];
    for(const r of t.rooms){
      const st=s.states[r.n];if(!st)continue;
      const data=G.Themes.roomData(t.id,r.n);
      for(const l of solved(data,st))rows.push('<section><b>'+esc(r.title)+'</b>'+chain(t.id,r.n,l)+'</section>');
    }
    return '<div class="bt-stage"><b>이곳에서 푼 퍼즐 '+now.length+' / '+locks(c.stage).length+'</b>'+
      (rows.length?'<details class="bt-album"><summary>이 책에서 푼 기록 '+rows.length+'건</summary>'+rows.reverse().join('')+'</details>':'')+
      '</div>';
  }
  function intermediate(c,l){
    const list=solved(c.stage,c.st);
    return '<div class="bt-stage"><b>✓ 퍼즐 해결　'+list.length+' / '+locks(c.stage).length+'</b></div>'+panel(c,l);
  }
  const resolutions={
    route:'동선 복원',tracks:'경로 확인',trail:'흔적 연결',clock:'시각 확인',calendar:'날짜 확인',
    compass:'방위 확인',signal:'신호 완성',code:'해독 완료',cipher:'해독 완료',wheel:'해독 완료',
    eclipse:'관측 재현',stamp:'분류 완료',timeline:'순서 복원',press:'판정 완료',thread:'실마리 연결',
    switches:'장치 재현',link:'근거 연결',faceprint:'인상 복원',cloth:'옷차림 복원',splice:'장면 연결',
    shutter:'대조 완료',file:'기록 복원',panel:'위치 확인',scale:'측정 완료',ledger:'계산 완료',
    strike:'진술 검토 완료',doors:'문패 확인',weekday:'요일 확인',place:'배치 복원'
  };
  function finishStroke(body,mode){
    if(!window.Element || !body.querySelectorAll || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    const field=body.querySelector('.fw-field')||body.querySelector('.lock-slots');
    if(!field)return;
    // Follow the player's actual strokes on the paper instead of revealing
    // a diagram of an ideal answer. All cells settle during the existing beat.
    let marks=Array.from(field.querySelectorAll('[data-slot],.dial-win,.lock-slot input'));
    if(mode==='route')marks=Array.from(field.querySelectorAll('[data-node].ink')).sort((a,b)=>
      Number(a.querySelector('i')?.textContent)-Number(b.querySelector('i')?.textContent));
    if(!marks.length)marks=Array.from(field.querySelectorAll('button.ink,.fw-face,.st-plate,.wb-film'));
    const sweep=Math.min(32,210/Math.max(1,marks.length));
    marks.forEach((el,i)=>el.animate?.([
      {boxShadow:'inset 0 0 0 0 #d4b16a00'},
      {boxShadow:'inset 0 0 0 2px #efcd7c, inset 0 0 15px #ffdc7166',offset:.36},
      {boxShadow:'inset 0 0 0 1px #d4b16a00'}
    ],{delay:i*sweep,duration:277,easing:'ease-out'}));
  }
  function impact(body,l,phys,scored=false,obj){
    const modal=body.closest('#modal');if(!modal)return;
    const bar=modal.querySelector('#modal-actions .primary');if(!bar)return;
    bar.disabled=true;
    bar.hidden=false;
    bar.classList.add('bt-correct');
    const n=Array.isArray(l.answer)?l.answer.length:String(l.answer).length;
    const mode=G.Fieldwork?.modeOf?.(G.Play.cur,l);
    bar.innerHTML='<span class="bt-notches" aria-hidden="true">'+Array.from({length:Math.min(12,n)},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</span>'+(phys?'잠금 해제':resolutions[mode]||'추리 성공')+'　✓';
    body.querySelector?.('.fw-tip')?.classList.remove('wb-miss');
    if(!scored)G.Sound?.play('resolve');
    let duration;
    try{duration=G.Mechanism?.show(body,bar,G.Play.cur,obj,phys)}
    catch(e){console.warn('Solve illustration unavailable',e)}
    // One focus. The paper settles only when the live prop did not already
    // take over the work surface. Keep the original transition duration.
    if(!G.Resonance?.presented?.(G.Play.cur,l)){
      try{finishStroke(body,mode)}catch(e){console.warn('Solve stroke unavailable',e)}
    }
    return duration;
  }
  return {book,record,notebook,intermediate,impact,valid,solved};
})();
