// The field journal is a record. Selecting evidence is an optional, separate task.
window.G=window.G||{};
G.Hands=(()=>{
  // A short question, independent of the discovered entries and of L.answer.
  // Keep the full testimony, rules, notes and illustrations in their original nodes.
  const questions={
    '05.0.wire':'부검 전에 닿는 열차는 몇 시에 도착하나? (24시간제)',
    '05.1.road':'역에서 바다까지 무엇을 차례로 지나나?',
    '05.2.habits':'평소 차림과 어디가 달라졌나?',
    '05.3.route':'총성은 어디서 났고 그는 어떤 길로 헛간에 왔나?',
    '05.4.returned':'마틴이 본 귀가 모습은 평소와 같았나?',
    '05.5.exit':'계단과 걸쇠로 짚어 본 출구는 어디인가?',
    '05.6.loan':'책상에서 가져간 돈은 몇 파운드 몇 실링인가?',
    '05.7.impostor':'밤 11시 반에 방에 들어온 사람은 누구였나?',
    '05.8.balcony':'방 안에서 무엇이 보였고 그는 어디로 나갔나?',
    '05.9.telegram':'옥스퍼드에 보낼 전보에서 빠진 영어 여섯 글자는?',
    '05.10.depart':'아침 6시 30분에 닿으려면 늦어도 몇 시에 떠나야 하나? (24시간제)',
    '05.11.manuscript':'그 밤의 죽음과 위장은 어떤 순서로 벌어졌나?',
    '05.12.reread':'오늘 들은 말과 앞서 쓴 추측은 맞아떨어지나?',
    '05.13.trap':'덫의 각 조각은 무슨 역할을 했나? 같은 역할도 가능하다.',
    '05.14.third':'멍과 총구의 거리로 본 그 순간은 어땠나?',
    '05.15.who':'누가 어떤 길로 돌아왔고 왜 쏘았나?',
    '05.16.final':'그 밤의 흔적은 각각 누구의 손에서 나왔나?',
    '06.1.rise':'이모가 일어난 시각은 몇 시 몇 분인가?',
    '06.2.door4':'누가 어디로 나갔고 집에는 누가 남았나?',
    '06.3.shut':'문과 빗장의 상태로 본 다른 출입구는?',
    '06.4.win':'밤사이 바깥에서 창까지 오를 수 있었나?',
    '06.5.sorted':'누가 언제 손댔고 무엇은 그대로였나?',
    '06.6.board':'각 주장과 모순되는 증거는? 한 증거를 여러 번 써도 된다.',
    '06.7.denzil':'그날 아침의 행선지와 글쓴이의 사정은?',
    '06.8.heard':'엿들은 말은 각각 누구를 가리켰나?',
    '06.9.window':'가장 이른 귀가와 가장 늦은 출발 시각은?',
    '06.10.dark':'누가 불을 껐고 톰은 어디로 나갔나?',
    '06.11.door':'이모가 늦잠을 잔 사이 침실에 들어갈 수 있었나?',
    '06.12.judge':'문을 연 순간과 첫 투고를 어떻게 설명할까?',
    '09.0.plan':'서쪽 진입로와 동쪽 강가의 방 주인은 각각 누구인가?',
    '09.1.rebut':'손의 위치와 두 총성 사이의 간격은 맞아떨어지나?',
    '09.2.ada1':'에이다가 쓰러질 무렵 방 안에서 무슨 일이 있었나?',
    '09.3.report':'눈길의 두 줄은 어떤 신발로 언제 찍혔나?',
    '09.4.chester':'총을 쏜 자리와 덧신의 주인은 어떻게 이어지나?',
    '09.5.inside':'아침에 자국을 낸 사람은 어느 길로 움직였나?',
    '09.6.panel':'위에서 몇 번째 줄, 왼쪽에서 몇 번째 칸이 열리나?',
    '09.6.device':'렉스가 총에 맞았을 때 장치는 어떻게 움직였나?',
    '09.7.reader':'누가 어떻게 서재에 드나들며 책을 읽었나?',
    '09.8.two':'그날 밤 두 방과 복도에서는 무슨 일이 있었나?',
    '09.9.pages':'네 사건과 수법이 맞는 쪽은? 맞는 쪽이 없으면 ‘없음’.',
    '09.9.name':'만하임 부인이 감싸려던 사람의 이름은?',
    '09.9.final':'연표에서 빠진 일과 지금 가는 곳은 어떻게 이어지나?',
    '10.0.log':'섬광의 주기와 빛이 멈춰 있던 시간은 각각 몇 초인가?',
    '10.1.roster':'증언에 따르면 그 시각 각자는 어디에 있었나?',
    '10.2.order':'두 사람이 들은 다섯 소리의 순서는? 같은 소리는 한 번만.',
    '10.3.memo':'자국과 끊어진 밧줄은 그날의 일을 어떻게 설명하나?',
    '10.4.origin':'바위는 어디에서 어떻게 30 m 위 등실로 올라갔나?',
    '10.5.ledger':'밧줄과 끈을 자른 때와 남은 토막은?',
    '10.6.tsurube':'추와 바위를 움직이면 빛과 소리의 순서가 맞나?',
    '10.7.who':'땅울림 때 끈을 당긴 사람은? 한글 세 글자로 적는다.',
    '10.8.truth':'탑 위에서 본 것과 아래에서 들은 것은 무엇이었나?',
    '15.0.where':'노인은 어디서 내려 무엇을 하러 가나?',
    '15.1.down':'칠칠일이 되는 날은 몇 월 며칠인가?',
    '15.2.what':'오늘 새벽 444호는 어디서 무엇을 쳤나?',
    '15.3.route':'새끼의 양 끝과 돼지의 위치는 어디였나?',
    '15.4.days':'사고가 난 아침과 돼지를 훔친 밤은 무슨 요일이었나?',
    '15.4.why':'B읍을 거듭 찾을 만한 행사는 어느 줄인가?',
    '15.5.how':'그날 밤 문을 열고 돼지를 꾀어낸 방법은?',
    '15.6.poison':'어떤 독을 썼고 왜 돼지를 선로에 묶었나?',
    '15.7.fruit':'미끼의 열매는 무엇이고 어디에 쓰이나?',
    '15.7.train':'11일 새벽 4시 47~49분에 묶었다면 어느 열차를 노렸나?',
    '15.7.shop':'어느 장의사가 그 영수증을 발행했나?',
    '15.8.match':'미끼와 가게 물건은 어디까지 일치하나?',
    '15.8.flowers':'꽃은 어디서 왔고 언제 샀나?',
    '15.9.mood':'딸의 마음이 바뀐 때와 기다리던 기관사는?',
    '15.10.where':'편지와 기관고 기록을 견주면 딸은 어디로 갔나?',
    '15.11.train':'오늘 새벽 육교 밑을 지난 사고 열차는?',
    '15.12.truth':'누가 누구를 오게 하려 했고 노인은 누구인가?',
    '15.12.down':'이 화환의 칠칠일은 몇 월 며칠인가?',
    '17.0.who':'그 신사는 누구며 무엇을 두고 갔나?',
    '17.1.amount':'한 다발에 100장이라면 모두 몇 엔이 사라졌나?',
    '17.2.yado':'어느 손님의 방에서 어디를 살펴야 할까?',
    '17.2.report':'그 사내는 언제 들어와 어떤 차림으로 돈을 옮겼나?',
    '17.3.up':'방금 2층에 다녀간 사람은 누구고 지금은 어디에 있나?',
    '17.4.kimi':'누가 어디에서 온 동전을 책상에 놓았나?',
    '17.4.count':'글자의 가짓수와 묶음 수, 묶음 안의 차례는?',
    '17.5.route':'종이가 옥중에서 왔다면 어떤 길을 거쳤나?',
    '17.6.first':'첫 일곱 묶음을 점자로 읽으면 어떤 세 글자가 되나?',
    '17.6.msg':'어디에서 무엇을 누구 이름으로 받아야 하나?',
    '17.7.henso':'그 가게 점원처럼 보이려면 어떻게 꾸며야 하나?',
    '17.7.plan':'내일 갈 구와 물건을 받을 때 댈 이름은?',
    '17.8.shelf':'정면에서 본 20단과 10단 꾸러미는 각각 어디에 있나?',
    '17.8.name':'어떤 이름을 대고 어떻게 셈해야 하나?',
    '17.9.final':'암호와 보자기 속 돈은 어떤 사연으로 이어지나?',
    '17.9.jodan':'붙여 쓴 해독문에서 여덟 글자마다 뽑은 네 글자는?',
    '02.1.gryce1':'총을 쏜 자리에서 무슨 일이 있었나?',
    '02.2.night':'문단속 전후에 일곱 사건이 어떤 순서로 일어났나?',
    '02.3.third':'열쇠와 꼬인 띠는 어떻게 화격자에 들어갔나?',
    '02.4.chrono':'명함과 혼인 증명서는 누구의 이야기인가?',
    '02.4.glue':'띠 A부터 D까지 어느 장의 몇째 자리인가?',
    '02.5.telegram':'고백서와 가루는 어떻게 한나에게 전해졌나?',
    '02.6.paper':'고백서의 묶음과 괘선은 각각 몇 번째인가?',
    '02.7.final':'보고서에 적힌 여섯 가지 일은 실제로 누가 했나?',
    '04.0.note':'진열실에서 마주 본 여인의 얼굴은 어땠나?',
    '04.1.concl':'편지의 주인과 그날 밤 행적은 무엇인가?',
    '04.2.where':'그는 어느 소설을 흉내 내 어디서 엿보았나?',
    '04.3.up':'옷장 위 소리와 천장판의 틈을 어떻게 설명할 수 있나?',
    '04.4.peep':'그는 어디서 무엇을 보고 알아냈나?',
    '04.5.trail':'두 방을 엿본 흔적은 어디까지 이어지나?',
    '04.6.plan':'어디를 지키고 침실을 어디로 옮겨야 안전할까?',
    '04.7.pier':'벤치에 남은 흔적으로 그날의 일을 복원할 수 있나?',
    '04.8.owner':'단추와 시체는 각각 어디서 왔나?',
    '04.9.means':'로쿠로는 이름과 필적을 어떻게 알았나?',
    '04.10.iken':'천장과 창에서 본 일을 종합하면 무슨 일이 있었나?',
    '04.11.days':'단추가 옮겨지기까지 최소 며칠이 걸렸나?',
    '04.11.map':'각 증거와 같은 수법이 쓰인 작품은 무엇인가?',
    '04.11.planted':'누가 언제 단추를 천장 위에 놓았나?',
    '04.12.accuse':'주소와 목격담이 가리키는 사람은 누구인가?',
    '04.12.excl':'방문 기록과 무관한 두 곳은 어디인가?',
    '04.12.henso':'부인의 특징은 저마다 무엇을 가렸나?',
    '04.13.last':'직접 확인한 사실과 보고서의 설명은 어떻게 다른가?',
    '08.0.note0':'화살표와 쪽지를 따라가면 무엇을 알 수 있나?',
    '08.1.sabo':'어느 판을 어떻게 젖혀야 할까?',
    '08.2.walk':'빠지는 판은 어떤 간격과 순서로 놓였나?',
    '08.3.knot3':'옹이구멍과 베개 곁 물건은 어떻게 놓였나?',
    '08.4.pack':'옷가지 네 벌을 어떤 순서로 쌓았나?',
    '08.5.gaku':'나흘 동안 옹이구멍 아래에서 무엇이 달라졌나?',
    '08.6.night6':'그 밤에 빠뜨린 일이 또 있을까?',
    '08.7.gossip':'엔도의 방에서 실제로 확인된 사실은 무엇인가?',
    '08.8.akechi8':'자명종과 병은 그날 밤의 무엇을 말해 주나?',
    '08.9.last':'아케치의 의심은 어디서 시작됐나?',
    '11.1.genkan1':'정오부터 네 시까지 누가 어디로 들어올 수 있었나?',
    '11.2.okuzashiki':'병풍과 방석에 흔적이 남을 때 무슨 일이 있었나?',
    '11.3.niwa':'발자국과 화분의 변화로 본 정원의 출입은?',
    '11.4.drawer':'어떤 세 글자를 맞추면 고리가 풀릴까?',
    '11.4.saito4':'사이토는 은닉처를 어떻게 알았고 무엇을 두려워했나?',
    '11.5.ishigaki5':'검안과 수색에서 확인된 단서는 무엇인가?',
    '11.6.shokai':'꾸러미에 처음 들어 있던 돈은 얼마였나?',
    '11.7.sosaku7':'수색 결과와 하숙집의 증언은 어떻게 맞물리나?',
    '11.8.memo8':'두 사람의 반응 시간은 어떻게 달랐나?',
    '11.9.chosho9':'후키야가 병풍을 직접 볼 수 있던 때는 언제인가?',
    '11.9.wana':'병풍이 들어온 때와 진술의 모순을 어떻게 확인할까?',
    '16.1.when':'격자가 닫힌 시각과 그때 안방 불빛은?',
    '16.2.row':'창가에서 왼쪽부터 어떤 순서인가?',
    '16.3.shoji':'격자를 닫은 뒤 누가 이 문을 지났나?',
    '16.4.report':'스위치의 지문과 평소 쓰던 사람은 일치하나?',
    '16.5.uraguchi':'뒷문과 발자국으로 어디까지 알 수 있나?',
    '16.6.routes':'여덟 시 무렵 어느 길로 빠져나갈 수 있었나?',
    '16.7.nikai':'이층 창과 지붕에서 보고 들은 것은?',
    '16.8.doors':'서쪽부터 세어 두 가게의 뒷문은 몇째인가?',
    '16.8.roji':'들어온 곳부터 떠난 곳까지 어떤 길을 거쳤나?',
    '16.9.accuse':'옷감과 지문을 함께 보면 어떤 설명이 가능한가?',
    '16.9.memory':'그 밤 고바야시가 입은 옷은 어떤 모습이었나?',
    '16.9.verdict':'처음의 고발에서 무엇을 고쳐야 하나?',
    '16.10.talk':'이유 없이 대답이 늦어진 말은 몇 번인가?',
    '16.10.final':'격자가 닫힌 그 밤 무슨 일이 있었나?'
  };
  const second=c=>/^(05|06|09|10|15|17)-/.test(c?.themeId||'');
  const inWave=c=>second(c)||/^(02|04|08|11|16)-/.test(c?.themeId||'');
  function arrangeVolume(work,paper,c,prop){
    const clean=[];
    const field=work.querySelector('.fw-field'),foot=work.querySelector('.fw-foot');
    // Re-opening a desk can restore an answer without a matching undo stack.
    // Never remove Clear when that happens, or when a model has its own state.
    const undo=foot?.querySelector('[data-undo]');
    if(undo&&work.dataset.tool!=='rebuild'){
      const state=c.st.locks?.[prop.lock.id];
      const filled=values=>Array.isArray(values)&&values.some(x=>x!=null&&x!=='');
      const sync=()=>{
        const used=filled(state?.hand)||filled(state?.draft)||
          state?.cross||state?.model186||state?.tower186||!undo.disabled;
        foot.classList.toggle('unused-actions',!used&&!work.querySelector('.i186,.f-lab,.fw-plan,.fw-links,.fw-stamp'));
      };
      const changes=new MutationObserver(sync);
      changes.observe(undo,{attributes:true,attributeFilter:['disabled']});
      const count=work.querySelector('.fw-top small');
      if(count)changes.observe(count,{childList:true});
      sync();clean.push(()=>changes.disconnect());
    }
    // The lighthouse is itself a playable instrument. Do not bury its handles
    // inside the question's scroll region on either orientation.
    const tower=paper.querySelector('.f-lab');
    if(tower){
      paper.after(tower);
      // Keep the numbered choices adjacent to the dial, then explain how
      // to retry below. Reuse the same live feedback and status elements.
      const tip=work.querySelector('.fw-tip');
      if(tip&&field)field.after(tip);
    }
    // A month redraw replaces both the arrows and the calendar. Put the
    // original, already-bound arrows on the reading leaf on a wide screen.
    if(field?.classList.contains('fw-calendar')&&field.querySelector('.w-month')){
      const landscape=matchMedia('(orientation:landscape) and (min-width:510px)');
      const controls=document.createElement('div');controls.className='case-month';
      paper.querySelector('.wb-fold').after(controls);
      const layout=()=>{
        if(!field.isConnected)return;
        const roller=field.querySelector('.fw-roller'),status=field.querySelector('.w-summary');
        const focused=document.activeElement;
        if(landscape.matches&&roller&&status){
          controls.replaceChildren(roller,status);
          G.Typeset?.apply(status);
        }else if(!landscape.matches&&controls.childElementCount){
          if(roller)controls.replaceChildren();
          else field.prepend(...controls.children);
        }
        if(focused?.isConnected&&focused!==document.activeElement)focused.focus({preventScroll:true});
      };
      const observer=new MutationObserver(layout);
      observer.observe(field,{childList:true});layout();
      if(landscape.addEventListener){
        landscape.addEventListener('change',layout);
        clean.push(()=>landscape.removeEventListener('change',layout));
      }else{
        landscape.addListener(layout);
        clean.push(()=>landscape.removeListener(layout));
      }
      clean.push(()=>observer.disconnect());
    }
    active.stopVolume=()=>clean.forEach(f=>f());
  }
  function prepareQuestion(modal,c,prop){
    if(!inWave(c)||!prop?.lock||modal.classList.contains('wave-lab'))return;
    const title=questions[c.themeId.slice(0,2)+'.'+c.n+'.'+prop.lock.id];
    if(!title)return;
    const paper=modal.querySelector('.wb-file,.dial-paper');
    if(!paper)return;
    const work=paper.closest('.wb-open'),tray=work?.querySelector('.wb-tray');
    const full=paper.querySelector('.wb-content')||paper;
    const text=full.querySelector(':scope>p');
    if(!text)return;
    modal.classList.add('reading-desk');
    if(second(c))modal.classList.add('case-volume');
    // The old short-prompt exception hides its fold when there are no pins.
    // These pages always use a question, including an empty notebook.
    paper.classList.remove('brief-question');
    const fold=paper.querySelector('.wb-fold,.dial-question')||document.createElement('button');
    const dial=!work;
    if(!fold.parentNode){fold.className='dial-question';fold.type='button';paper.prepend(fold)}
    const heading=document.createElement('span');
    heading.className='wb-summary';heading.textContent=title;
    text.id='case-question-full';text.classList.add('question-full');
    fold.setAttribute('aria-controls',text.id);
    const expand=open=>{
      paper.classList.toggle(dial?'read-full':'open',open);
      fold.setAttribute('aria-expanded',String(open));
      fold.setAttribute('aria-label',open?'원문 접기':'원문 펼치기 · '+title);
      fold.replaceChildren(open?'원문 접기':heading);
      paper.scrollTop=0;
      if(full!==paper)full.scrollTop=0;
    };
    fold.onclick=()=>expand(fold.getAttribute('aria-expanded')!=='true');
    expand(false);
    G.Typeset?.apply(heading);
    G.Typeset?.apply(text);
    if(!tray)return;
    // Keep the original controls, listeners and live error messages in the
    // same workbench. Paired models own the controls in their tray.
    if(!work.classList.contains('side-guide')&&!work.classList.contains('paired-desk')&&!work.classList.contains('wb-tower')&&
        !work.classList.contains('wb-comparison')&&work.dataset.tool!=='rebuild'){
      const top=tray.querySelector(':scope>.fw-top'),tip=tray.querySelector(':scope>.fw-tip');
      if(top&&tip){
        const side=document.createElement('div');side.className='wb-instructions';
        side.append(top,tip);tray.before(side);work.classList.add('side-guide');
      }
    }
    const tip=work.querySelector('.fw-tip');
    if(tip)G.Typeset?.apply(tip);
    if(second(c))arrangeVolume(work,paper,c,prop);
    // A sketch and its legend need a single reading surface. Separate
    // scrollers on a short phone left just a sliver of the street visible.
    const legend=work.querySelector(':scope>.wb-instructions');
    if(legend&&work.classList.contains('wb-illustrated')&&work.dataset.tool==='timeline'){
      const spread=document.createElement('div');spread.className='case-spread';
      paper.before(spread);spread.append(paper,legend);
    }
    // On low screens leave the model and controls together. Put its original
    // instructions under the question, retaining the live node (skill level,
    // wrong-answer feedback, ARIA) and restoring its place on rotation.
    const guide=work.querySelector('.r187-instruction,.i186-help');
    const model=work.querySelector('.r187,.i186');
    if(guide&&model&&!work.classList.contains('wb-comparison')&&window.matchMedia){
      G.Typeset?.apply(guide);
      const landscape=matchMedia('(orientation:landscape) and (min-width:510px)');
      const arrange=()=>{
        if(!guide.isConnected)return;
        if(landscape.matches){
          if(fold.nextElementSibling!==guide)fold.after(guide);
        }else if(!model.contains(guide))model.prepend(guide);
      };
      const trial=work.layoutTrial;
      if(trial)work.layoutTrial=()=>{trial();arrange()};
      arrange();
      if(landscape.addEventListener){
        landscape.addEventListener('change',arrange);
        active.stopGuide=()=>landscape.removeEventListener('change',arrange);
      }else{
        landscape.addListener(arrange);
        active.stopGuide=()=>landscape.removeListener(arrange);
      }
    }
  }
  function bindLocation(){
    const title=document.getElementById('play-title'),place=document.getElementById('place-name');
    if(!title||!place)return;
    const refresh=()=>{
      const c=G.Play?.cur,enabled=inWave(c)&&c.metric;
      title.parentElement.classList.toggle('case-place',!!enabled);
      place.classList.toggle('case-place',!!enabled);
      let badge=title.parentElement.querySelector('.case-name');
      if(!enabled){badge?.remove();return}
      if(!badge){badge=document.createElement('strong');badge.className='case-name';title.before(badge)}
      badge.textContent=c.stage.place||c.stage.title||title.textContent;G.Typeset?.apply(badge);
      G.Typeset?.apply(place);
    };
    const observer=new MutationObserver(refresh);
    observer.observe(title,{childList:true});
    observer.observe(place,{childList:true});
    refresh();
  }
  if(typeof document!=='undefined'&&typeof MutationObserver==='function'){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindLocation,{once:true});
    else bindLocation();
  }
  function notes(){
    const c=G.Play.cur;
    if(!c)return;
    if(G.Post.isCase(c))return G.Post.notes(c);
    if(!c.metric)return G.Memo.show();
    return G.Inquiry.open(c);
  }

  // A separate sheet keeps the active object, item actions, camera, and
  // listeners on the live puzzle. Never derive records from the lock's needs.
  let active=null, sheet=null;
  const recent=new WeakMap();
  function attach(focus,desk){
    const c=G.Play?.cur;
    if(!c?.metric||G.Post?.isCase(c)||c.themeId===G.Tutorial?.id)return;
    const prop=c.stage.props?.find(p=>p===focus || (desk&&p._id===focus._id&&p.lock===focus.lock));
    const pen=document.getElementById('modal-pen');
    if(!prop||!pen)return;
    if(desk)recent.set(c,{prop,classic:desk.classic,phase:c.st.phase});
    const button=document.createElement('button');
    button.type='button';button.className='hand-open';button.textContent='수첩';
    button.setAttribute('aria-label','추리 수첩 열기');button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>unfold();
    pen.before(button);
    active={c,prop,desk,button};
    document.getElementById('modal').classList.add('has-hand');
    // G.UI attaches the notebook before the device is mounted in after().
    if(desk&&inWave(c))Promise.resolve().then(()=>{
      if(active?.button===button&&c===G.Play.cur&&button.isConnected)prepareQuestion(document.getElementById('modal'),c,prop);
    });
  }
  function fold(resume=true){
    if(!sheet)return false;
    const {root,scrolls}=sheet;
    if(active&&resume&&inWave(active.c)){
      const tab=root.querySelector('[data-sheet]:not([hidden])');
      active.reading={tab:tab?.dataset.sheet,y:tab?.scrollTop||0,
        gallery:tab?.querySelector('.ev-gallery')?.scrollTop||0,
        opened:Array.from(tab?.querySelectorAll('details')||[]).map(el=>el.open)};
    }
    sheet=null;
    root.querySelector('.ev-detail[open]')?.close?.();
    root.close?.();root.remove();
    if(!resume||!active||active.c!==G.Play.cur)return true;
    for(const [el,x,y] of scrolls)if(el.isConnected){el.scrollLeft=x;el.scrollTop=y}
    active.button.focus({preventScroll:true});
    return true;
  }
  function detach(){
    fold(false);
    active?.stopGuide?.();
    active?.stopVolume?.();
    if(active)document.getElementById('modal')?.classList.remove('reading-desk','case-volume');
    active?.button.remove();
    active=null;
  }
  function toggleBag(){
    if(!active)return false;
    if(!fold())unfold('items');
    return true;
  }
  function priorDesk(c,prop){
    const last=recent.get(c),p=last?.prop;
    if(!p||p===prop||last.phase!==c.st.phase||!c.stage.props.includes(p))return;
    if((p.if&&!G.Play.cond(p.if))||!G.Play.lockReady(p)||!G.Space.canInspect(p))return;
    return last;
  }
  function returnAction(c,prop){
    const last=priorDesk(c,prop);
    if(!last)return;
    const p=last.prop;
    return {label:'이전 장치로 · '+G.UI.esc(G.Space.nameOf(p)),onClick:()=>{
      if(c!==G.Play.cur||priorDesk(c,prop)!==last)return;
      G.Locks.open({id:p._id,_id:p._id,model:p.model,name:G.Space.nameOf(p),lock:p.lock},last.classic);
    }};
  }
  function unfold(initial){
    if(!active||sheet||active.c!==G.Play.cur)return;
    const {c,prop,desk}=active,esc=G.UI.esc,st=c.st;
    const rows=G.Inquiry.entries(c);
    const cards=G.Inquiry.cards(c,rows);
    const root=document.createElement('dialog');
    root.className='hand-sheet';
    if(inWave(c))root.classList.add('case-pages');
    if(second(c))root.classList.add('case-volume');
    root.setAttribute('aria-label','추리 수첩');
    const scrolls=Array.from(document.querySelectorAll('#modal-body,.wb-tray,.wb-file,.fw-field,.modal-actions,.wb-instructions,.wb-content,.dial-paper,.dial-entry,.case-spread'))
      .map(el=>[el,el.scrollLeft,el.scrollTop]);
    sheet={root,scrolls};
    const tabs=[['notes','사진 보드']];
    if(cards.length)tabs.push(['cards','단서 카드']);
    if(st.inv.length)tabs.push(['items','가방']);
    if(second(c)&&!rows.length&&tabs.length>1)tabs.shift();
    const back=!desk&&returnAction(c,prop);
    root.innerHTML='<header><button type="button" data-return>'+(desk?'‹ 문제로':'‹ 돌아가기')+'</button><strong tabindex="-1" autofocus>'+esc(G.Space.nameOf(prop))+'</strong></header>'+
      (tabs.length>1?'<nav>'+tabs.map(([id,title])=>'<button type="button" data-tab="'+id+'">'+title+'</button>').join('')+'</nav>':'')+
      '<section data-sheet="notes"><div class="inq-heading" hidden></div>'+
      (rows.length?'<div class="inq-leaves"></div><div class="inq-pages" hidden><button type="button">‹ 이전</button><output aria-live="polite"></output><button type="button">다음 ›</button></div>':'<p>직접 살펴본 기록이 이곳에 남아요.</p>')+'</section>'+
      '<section data-sheet="cards" class="journal-cards" hidden>'+cards+'</section>'+
      '<section data-sheet="items" hidden><p role="status"></p>'+st.inv.map((id,i)=>{
        const it=G.Play.item(id);
        return '<details><summary>'+esc(it.name)+'</summary><div>'+(it.look||it.desc||'')+'</div>'+
          (desk?'':'<button type="button" data-try="'+i+'">여기에 대 보기</button>')+'</details>';
      }).join('')+'</section>'+
      (back?'<button type="button" data-resume>'+back.label+'</button>':'');
    if(rows.length)G.Inquiry.board(root,rows);
    G.Inquiry.bindCards(root);
    function showTab(id){
      for(const btn of root.querySelectorAll('[data-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.tab===id));
      for(const el of root.querySelectorAll('[data-sheet]'))el.hidden=el.dataset.sheet!==id;
    }
    for(const b of root.querySelectorAll('[data-tab]'))b.onclick=()=>showTab(b.dataset.tab);
    const prior=active.reading;
    const target=initial||prior?.tab;
    showTab(tabs.some(([id])=>id===target)?target:tabs[0][0]);
    const inventory=st.inv.slice();
    for(const b of root.querySelectorAll('[data-try]'))b.onclick=()=>{
      if(c!==G.Play.cur||sheet?.root!==root||desk)return;
      if(!G.Play.tryItem(prop,inventory[b.dataset.try])){
        const msg=root.querySelector('[role=status]');
        msg.textContent='이렇게는 달라지는 게 없다.';
        msg.scrollIntoView({block:'nearest'});
      }
    };
    if(back)root.querySelector('[data-resume]').onclick=()=>{
      if(c!==G.Play.cur||sheet?.root!==root)return;
      G.UI.hide();
      back.onClick();
    };
    root.querySelector('[data-return]').onclick=()=>fold();
    root.oncancel=e=>{e.preventDefault();fold()};
    root.onkeydown=e=>{
      e.stopPropagation();
      if(e.key==='Escape'||e.code==='KeyI'){e.preventDefault();fold()}
    };
    root.onclick=e=>{
      if(e.target!==root)return;
      const b=root.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)fold();
    };
    document.body.append(root);G.UI.glue(root);
    if(root.showModal)root.showModal();else root.setAttribute('open','');
    if(prior&&prior.tab===target){
      const tab=root.querySelector('[data-sheet]:not([hidden])');
      if(tab){
        tab.querySelectorAll('details').forEach((el,i)=>{if(prior.opened[i])el.open=true});
        tab.scrollTop=prior.y;
        const gallery=tab.querySelector('.ev-gallery');
        if(gallery)gallery.scrollTop=prior.gallery;
      }
    }
  }
  return {notes,attach,detach,fold,toggleBag,returnAction,get attached(){return !!active}};
})();
