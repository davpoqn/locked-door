// Guidance is a property of one confirmed reading list. It never changes
// book availability, lock validation, discovery, hint counters or ratings.
window.G=window.G||{};
G.Experience=(()=>{
  const choices=['초보','중수','고수','마니아'];
  const profile=()=>G.Save?.data?.experience186;
  const valid=p=>Number.isInteger(p?.level)&&p.level>=1&&p.level<=4;
  const edition=()=>G.Themes.all().map(t=>t.id).sort().join('|');
  let survey=null;
  function detach(){
    if(!survey)return;
    const {dialog,library,wasInert}=survey;
    survey=null;
    dialog.close?.();dialog.remove();library.inert=wasInert;
  }
  function ask(next){
    const d=G.Save.data,p=profile();
    if(survey&&survey.owner===d){survey.next=next;return true}
    detach();
    if(p?.pending!==true||valid(p))return false;
    // An imported legacy save or a restored library takes precedence over
    // this install's still unanswered question. Empty cached themes do not.
    if(d.studyEntered||d.studyHints||d.last||d.postLesson||d.shelfVisited||
       Object.values(d.shelvesV2||{}).some(x=>x?.length)||Object.keys(d.purchases||{}).length||
       Object.values(d.themes||{}).some(t=>t?.solved||Object.keys(t?.states||{}).length||Object.keys(t?.cleared||{}).length)){
      delete d.experience186;G.Save.persist();return false;
    }
    const library=document.getElementById('screen-library'),dialog=document.createElement('dialog');
    dialog.id='experience186';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');
    dialog.setAttribute('aria-labelledby','xp186-title');
    dialog.setAttribute('aria-describedby','xp186-notice');
    dialog.innerHTML='<section tabindex="-1" autofocus>'+
      '<h2 id="xp186-title">본인의 수준을 선택해주세요</h2>'+
      '<p id="xp186-notice">한 번 선택하시면 되돌릴 수 없습니다</p>'+
      '<div class="xp-options">'+choices.map((name,i)=>'<button type="button" data-level="'+(i+1)+'">'+name+'</button>').join('')+'</div></section>';
    const panel=dialog.querySelector('section');
    const session=survey={owner:d,next,dialog,library,wasInert:!!library.inert};
    const options=dialog.querySelectorAll('button');
    dialog.onpointerdown=e=>{if(!e.target.closest('button'))e.preventDefault()};
    dialog.oncancel=e=>e.preventDefault();
    dialog.onkeydown=e=>{
      e.stopPropagation();
      if(e.key==='Escape'){e.preventDefault();return}
      if(e.key==='Tab'){
        const first=options[0],last=options[options.length-1];
        if(e.shiftKey&&(e.target===first||e.target===panel)){e.preventDefault();last.focus()}
        else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
      }
    };
    dialog.onclick=e=>{
      e.stopPropagation();
      const button=e.target.closest('button[data-level]');
      if(!button){panel.focus({preventScroll:true});return}
      if(survey!==session||d!==G.Save.data||p!==profile()||p.pending!==true)return;
      d.experience186={level:Number(button.dataset.level)};
      G.Save.persist();
      detach();
      session.next();
    };
    library.inert=true;document.body.append(dialog);
    if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');
    panel.focus({preventScroll:true});
    return true;
  }
  function seal(shelf,ids){
    const p=profile();
    if(!valid(p)||p.ids||!ids.length||ids.length>3)return;
    p.shelf=shelf;p.ids=ids.slice();p.completed=[];
  }
  // Remember each distinct finish even if the player restarts an earlier
  // book before finishing the third. Persist together with the room result.
  function complete(id){
    const p=profile();
    if(!valid(p)||p.retired||!Array.isArray(p.ids)||!p.ids.includes(id)||!Array.isArray(p.completed)||
       p.shelf!==edition()||p.completed.includes(id)||!G.Themes.solved(id))return;
    p.completed.push(id);
    if(p.ids.every(k=>p.completed.includes(k)))p.retired=true;
  }
  function level(c){
    const id=c?.themeId,p=profile();
    if(!id||!valid(p)||p.retired||!Array.isArray(p.ids)||!p.ids.includes(id)||
       !p.ids.length||p.ids.length>3||!Array.isArray(p.completed)||p.shelf!==edition())return 0;
    const picked=G.Themes.chosen();
    if(!p.ids.every((k,i)=>picked[i]===k)||G.Sampler?.inside?.(id,c.n))return 0;
    return p.level;
  }
  // Each entry describes an operation and a way to compare observations.
  // No solution, option label, location, or unrevealed evidence is consulted.
  const devices={
    '01.1.route':['지점을 눌러 잇고 눈금을 미세요.','수첩의 자국과 직접 그린 길을 한 걸음씩 대조하세요.','보폭 대조',["위는 시작, 아래는 끝이에요. 따로 밀어 보세요.","두 증언 사이에 혼자 있던 때가 남나요?"]],
    '02.4.glue':['띠를 골라 자리를 짚고 붙이세요.','앞서 붙인 띠와 끊긴 획이 이어지는지 보세요.','한 띠씩 붙이기',["묶음을 바꿔 가며 고백서의 줄을 포개세요.","한 줄이 맞을 때 다른 줄도 겹치나요?"]],
    '03.5.lamp121':['등을 기울이고 명부를 넘기세요.','기울이기 전후의 흔적을 수첩과 대조하세요.','기울기 조절',["첫 병을 밀고 받침을 벌려 간격을 바꿔요.","마지막 병이 놓인 때도 기록과 맞나요?"]],
    '04.3.up':['탐침을 옮겨 틈을 재세요.','위치를 바꿔 두 틈의 폭을 비교하세요.','탐침 이동',["천장의 틈을 고르고 두 시계를 맞춰요.","같은 자리에서 보고 들은 일이 모두 성립하나요?"]],
    '05.0.wire':['열차를 바꿔 본 뒤 시각을 찍으세요.','출발과 도착을 수첩의 시간과 대조하세요.','열차별 시각 기록',["거리 숫자를 밀고 속도계 바늘을 돌려요.","도착한 때부터 거꾸로 세면 언제 떠났을까요?"]],
    '06.3.shut':['누르는 높이와 걸쇠를 바꾸세요.','한 번에 하나만 바꿔 휘는 모양을 비교하세요.','빗장 조절',["두 열차의 시각을 맞추고 마차를 밀어 봐요.","마차가 다녀올 시간이 남나요?"]],
    '07.11.third':['그림자 끝을 짚고 눈금을 맞추세요.','하나의 눈금을 고정하고 다른 눈금만 바꿔 보세요.','방위와 거리 조절',["실을 감은 뒤 끝을 쓸어 가닥을 벌리세요.","남은 길이와 끊긴 모양이 모두 맞나요?"]],
    '08.3.knot3':['끈을 옮겨 두 곳을 겹치세요.','겹치기 전후의 간격을 비교하세요.','간격 대조',["태엽을 감은 때를 바꿔 벨이 울릴 때를 봐요.","벨이 울린 뒤 시계는 얼마나 더 갔나요?"]],
    '09.0.plan':['문패를 놓고 복도의 자를 미세요.','수첩의 기록과 양쪽 문패를 한 줄씩 대조하세요.','문패 배치',["뒤축을 짚고 앞코를 늘려 두 자국을 포개요.","겹친 곳과 따로 남은 곳은 어디인가요?"]],
    '10.6.tsurube':['번호를 고르고 레버를 바꿔 재생하세요.','앞뒤 순간을 짚어 빛과 울림을 대조하세요.','레버 설정 · 재생',["돌을 옮겨 놓고 지나온 길을 따라가요.","그 길로 옮기면 어떤 면에 자국이 남을까요?"]],
    '11.4.drawer':['바퀴를 밀어 가운데 줄을 맞추세요.','탁본을 남기고 바퀴 하나만 바꿔 대조하세요.','가운데 줄 맞춤',["띠지 번호를 보고 셀 묶음만 쟁반에 옮겨요.","같은 번호를 두 번 센 적은 없나요?"]],
    '12.1.panel':['판자를 짚고 관찰 방식을 바꾸세요.','같은 판자를 두 방식으로 살펴보세요.','판자 대조',["평지를 먼저 옮긴 뒤 방과 창을 움직여요.","각 높이는 어디서부터 잰 값인가요?"]],
    '13.9.holbein':['낱말을 넘겨 암호 행을 미세요.','수첩에서 본 자리를 같은 열의 글자와 대조하세요.','활자 치환',["보폭을 정하고 마루를 짚어 한 걸음씩 옮겨요.","문턱에 닿는 발이 달라지나요?"]],
    '14.6.shadow':['사람을 옮기고 불을 켜 보세요.','두 자리에서 그림자가 향하는 쪽을 비교하세요.','위치와 조명 조절',["왼쪽은 정지, 오른쪽은 출발이에요. 당겨 봐요.","멈춰 있던 동안 건널 수 있는 거리는 얼마인가요?"]],
    '15.7.train':['눈금을 밀어 열차를 움직이세요.','앞뒤 시각의 선로와 수첩의 시간을 대조하세요.','운행 시각 조절',["지나간 자리와 움직인 방식을 바꿔 봐요.","같은 길을 지나도 남은 흔적이 같나요?"]],
    '16.3.shoji':['격자를 옮겨 문을 움직이세요.','움직이는 부분을 바꿔 남는 자국을 비교하세요.','격자 이동',["잔을 짚고 시계 둘레를 돌린 뒤 격자를 밀어요.","잔 수가 같아도 시각이 바뀌는 이유는 뭘까요?"]],
    '17.5.route':['동전을 골라 접시에 올리세요.','내가 적은 금액과 접시의 잔액을 대조하세요.','동전과 잔액',["한 번 누르면 한 다발, 길게 밀면 다섯 다발이에요.","옮긴 돈과 남은 돈을 합치면 얼마인가요?"]],
    '18.10.cup':['잔을 돌리고 자리를 바꾸세요.','두 잔의 테두리를 같은 방향에서 보세요.','잔 위치 교환',["두 끈을 걸고 시계를 밀어 머문 시간을 더해요.","오가는 시간에서 빠진 구간이 있나요?"]],
    '19.5.genko':['원고를 쌓고 책등의 이음새를 짚으세요.','앞 장의 끝과 다음 장의 시작을 짝지어 보세요.','이음새 대조',["종을 울려 본 뒤 빛과 이름표를 옮겨요.","기억한 박자와 창이 밝아진 때가 함께 맞나요?"]]
  };
  // [gesture, concise cue, indispensable rule]. A missing rule means the
  // prompt and the labelled controls already state the constraint.
  const modes={
    route:['지점을 차례로 눌러 길을 이으세요.','지점 연결','다섯 곳을 이어요. 누른 곳부터 지워져요.'],
    timeline:['조각을 순서대로 누르거나 빈칸으로 끌어 놓으세요.','조각 배치'],
    stamp:['도장을 고른 뒤 기록을 찍으세요.','도장 선택','같은 도장을 다시 찍으면 지워져요.'],
    link:['왼쪽과 오른쪽에서 한 개씩 눌러 이으세요.','짝 연결'],
    place:['쪽지와 자리를 차례로 누르세요.','한 쌍씩 배치'],
    cipher:['소리를 누르거나 선을 그으세요.','소리 연결','위에서 아래로 한 줄에 하나씩 이어요.'],
    trail:['누르거나 선을 그어 보세요.','단서 연결','한 줄에 하나씩 이어요.'],
    file:['빈칸과 맞는 조각을 차례로 누르세요.','문서 배치'],
    shutter:['관찰창을 밀고 고정하세요.','관찰창 고정'],
    panel:['판에서 해당하는 위치를 짚으세요.','위치 표시'],
    clock:['시침과 분침을 돌려 고정하세요.','시침 · 분침 고정'],
    compass:['나침반을 돌려 방위를 기록하세요.','방위 기록'],
    calendar:['달을 넘기고 날짜를 짚으세요.','날짜 선택','표시된 날이 첫날이에요.'],
    scale:['자를 밀고 눈금을 기록하세요.','눈금 기록'],
    signal:['종을 친 뒤 한 묶음씩 기록하세요.','종소리 기록','다섯 번부터는 연타예요.'],
    ledger:['빈칸을 고르고 숫자를 누르세요.','숫자 기록'],
    code:['빈칸을 고르고 활자를 찍으세요.','활자 조판'],
    faceprint:['부위와 특징을 차례로 누르세요.','부위 선택','인물과 마주 본 그림이에요.'],
    cloth:['옷의 부위와 특징을 차례로 고르세요.','의복 선택','인물과 마주 본 그림이에요.'],
    switches:['번호를 고르고 손잡이를 밀거나 보기를 누르세요.','레버 조절'],
    eclipse:['두 눈금을 밀어 기록하세요.','파형 설정','위는 100초, 아래는 10초 동안의 파형이에요.'],
    weekday:['기록을 고른 뒤 요일을 누르세요.','요일 기록','두 사건을 따로 표시해요.'],
    doors:['가게와 문을 차례로 고르세요.','문패 선택','서쪽부터 세어 두 곳을 정해요.'],
    strike:['모순된 진술을 눌러 지우세요.','진술 소거','하나만 남으면 채택돼요.'],
    wheel:['원판을 돌려 금빛 눈금에 맞추고 새기세요.','눈금 정렬'],
    tracks:['출발점부터 갈림길을 고르세요.','갈림길 선택','이전 갈림길을 누르면 뒤 경로가 지워져요.'],
    splice:['필름을 밀어 장면을 고르고 이어 붙이세요.','장면 연결'],
    press:['기록을 고르고 도장을 찍으세요.','분류 기록'],
    thread:['기록을 누르고 쪽지를 누르거나 핀에서 실을 이으세요.','실 연결'],
    choice:['다이얼을 밀어 가운데 줄에 맞추세요.','가운데 줄 맞춤'],
    digits:['다이얼을 위아래로 밀어 숫자를 맞추세요.','가운데 줄 맞춤'],
    text:['첫 칸부터 한 글자씩 적으세요.','한 칸에 한 글자']
  };
  const generic='수첩에서 직접 살핀 기록을 한 줄씩 대조하세요.';
  function guide(c,L,mode){
    const tier=level(c);
    if(!tier)return null;
    const key=c.themeId.slice(0,2)+'.'+c.n+'.'+L.id;
    const study=G.Studies186?.info(key);
    const device=devices[key]||(study&&[study[1],generic,'관찰 후 기록']);
    const base=modes[mode]||modes[L.type];
    const compact=key==='11.4.drawer'&&mode==='cipher'?'가운데 줄을 읽어요.':
      mode==='timeline'&&L.id==='row'?'카페에서 마주 본 헌책방 양옆을 왼쪽부터 놓아요.':
      mode==='panel'&&L.id==='bar'?'창살의 위쪽과 아래쪽을 구분해요.':
      mode==='panel'&&L.type!=='choice'?'맨틀을 마주 보고 읽어요.':base?.[2]||'';
    const first=base?.[0]||'';
    const line=(action,short,rule,compare)=>{
      if(tier===4)return rule;
      if(tier===3)return rule||short;
      return [action,rule,tier===1?compare:''].filter(Boolean).join(' ');
    };
    const main=['01.1.route','10.6.tsurube','11.4.drawer','09.0.plan','19.5.genko'].includes(key)&&device;
    const compare=device?.[1]||generic;
    return {
      tier,auxiliary:!!main,
      record:mode==='trail'&&tier===1?'수첩과 대조해 한 줄에 하나씩 누르거나 이어요.':line(main?device[0]:first,main?device[2]:base?.[1],compact,compare),
      model:device?line(device[0],device[2],'',compare):null,
      direct:line(first,base?.[1],compact,generic)
    };
  }
  // Each book uses one reconstruction. Keep its coaching with the
  // edition-filtered instrument copy. Use a question only on earned notes.
  const modelCues=Object.fromEntries(Object.entries(devices).map(([key,d])=>[key.slice(0,2),d[3]]));
  function rehearsal(c,k){
    const tier=level(c),pair=modelCues[k.slice(0,2)];
    if(!pair||!tier||tier>2||!c.themeId.startsWith(k.slice(0,2)+'-'))return null;
    return {first:tier===1?pair[0]:'',compare:pair[1]};
  }
  function field(work,g,mode){
    if(!g)return;
    const tip=work.querySelector('.fw-tip'),lab=work.querySelector('.i186-help');
    if(lab&&g.model!==null){
      // The second tool is used AFTER the current input, not in its place.
      if(!g.auxiliary)lab.textContent=g.model;
      else if(g.tier===4)lab.textContent='';
    }
    // Preserve the status of hypotheses and live two-step selections.
    if(['study','rail','shadow'].includes(mode)){
      if(!tip.textContent.startsWith('기록한 가설'))tip.textContent='';
    }else if(mode!=='place'||!tip.textContent.startsWith('이 칸에')&&!tip.textContent.startsWith('선택한 쪽지')){
      const clock=mode==='clock'&&tip.textContent.includes('24시간제');
      tip.textContent=[g.record,clock?'24시간제는 오전과 오후를 구분해요.':''].filter(Boolean).join(' ');
    }
  }
  function dial(body,g){
    if(!g||!g.direct)return;
    const paper=body.querySelector('.dial-paper');
    if(!paper)return;
    const cue=document.createElement('p');cue.className='xp-dial';
    cue.textContent=g.direct;
    paper.append(cue);
  }
  function retry(g,normal){
    if(!g)return normal;
    if(g.tier===4)return '기록과 맞지 않아요.';
    if(g.tier===3)return '가설을 다시 점검하세요.';
    if(g.tier===2)return normal;
    return g.model?'한 가지만 바꿔 다시 기록해 보세요. 두 가설의 차이를 짚어 드릴게요.':
      '수첩과 다른 점을 찾아 한 칸만 바꿔 보세요.';
  }
  return {ask,asking:()=>!!survey,detach,seal,complete,level,guide,field,dial,retry,rehearsal};
})();
