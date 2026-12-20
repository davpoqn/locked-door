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
  // In the Yellow Room, difficulty belongs to reading evidence. Both notebook
  // entry points use the same card tab. Keep the draft inside that tab and
  // leave the independent photo board, hints and the live mechanism alone.
  const yellow='01-yellow-room';
  // These stories use the photo journal, not the Yellow Room's collected
  // cards. Each prompt is anchored to text already on ONE open page. There
  // is no list of useful props or preferred partners, even for beginners.
  const photoBooks=new Set(['02-leavenworth','04-injuu','08-yaneura','11-shinri-shiken','16-d-zaka']);
  const observations={
    '02':{
      1:[/문턱|문설주|통로|복도|안락의자/,'출입 방향','이 자리에 서면 어느 쪽의 움직임이 보이나요?'],
      2:[/진술|증언|어젯밤|사진|캐비닛 카드/,'확인한 범위','기록에서 직접 확인할 수 있는 특징은 무엇인가요?'],
      3:[/종이|글자|뭉치|조각|화격자/,'남은 모양','원래 모습에 관해 남은 부분만으로 무엇을 알 수 있나요?'],
      4:[/편지|종이|글씨|풀칠|조각/,'글의 앞뒤','한 줄의 끝과 다음 줄의 시작이 자연스럽게 이어지나요?'],
      5:[/습자|종이|글씨|필체|전보/,'획의 모양','같은 글자가 나올 때 획의 끝을 살펴볼까요?'],
      6:[/용지|원고|봉투|편지지|필기함/,'종이의 특징','크기와 재질 중 실제로 확인한 것은 무엇인가요?'],
      7:[/보고서|사본|형사|증언|기록/,'기록과 판단','쓴 사람의 판단을 빼면 어떤 사실이 남나요?']
    },
    '04':{
      0:[/진열장|얼굴|머리|바라보|여인/,'마주 본 방향','반대편에서 바라보면 좌우가 어떻게 달라지나요?'],
      1:[/협박|소설|편지|봉투|\d+월/,'날짜의 기준','글을 쓴 날과 글 속에 나온 날을 구별해 볼까요?'],
      2:[/눈에|보이|보였|내다|들여다/,'시선이 닿는 곳','이 자리에서 눈으로 확인할 수 있는 범위는 어디까지인가요?'],
      3:[/천장판|천장|사이로|틈|휘어/,'틈의 폭','어느 쪽이 움직일 때 틈이 벌어질까요?'],
      4:[/괘종|시계|바늘|시 \d+분/,'시각의 기준','시계가 가리킨 때와 실제 시각을 구별해 볼까요?'],
      5:[/먼지|자국|판자|마룻|발자국/,'표면의 변화','어느 부분에서 표면의 모양이 달라지나요?'],
      6:[/부러|찢어|꺾였|조각|천장판/,'힘을 받은 곳','어느 방향으로 힘이 가해질 때 이 모양이 될까요?'],
      7:[/매표|표를|배가|발착|기선/,'본 사람의 자리','여기서 누군가를 알아보려면 어느 쪽을 보고 있어야 할까요?'],
      8:[/운전|거울|차창|뒷좌석|핸들/,'보는 각도','앉은 자리가 달라지면 보이는 모습도 달라질까요?'],
      9:[/일기|편지|책장|서류|글씨/,'기록의 출처','쓴 사람과 가지고 있던 사람을 구별할 근거가 있나요?'],
      10:[/창대|처마|블라인드|층|높이/,'높이와 거리','거리는 어디부터 어디까지 재야 하나요?'],
      11:[/달력|요일|월|일자|휴일/,'날짜의 간격','어느 날을 기준으로 앞뒤 날짜를 셌나요?'],
      12:[/머리|빗|비녀|거울|차림/,'겉모습의 변화','잠깐 사이에도 바뀔 수 있는 특징은 무엇인가요?'],
      13:[/전화|신문|일기|편지|보고|글씨/,'그때의 기록','당시에 알던 내용과 나중에 덧붙인 판단을 나눠 볼까요?']
    },
    '08':{
      0:[/골목|함석|벽|뒤쪽|사이로/,'가려진 방향','몸을 조금 옮기면 가려지는 곳이 어디인가요?'],
      1:[/선반|벽장|이불|윗칸|위 칸/,'손이 닿는 높이','발을 어디에 두느냐에 따라 손이 닿는 곳이 달라지나요?'],
      2:[/모서리|구간|마룻대|간격/,'방향과 간격','몸을 돌리기 전과 후에 진행 방향이 어떻게 달라지나요?'],
      3:[/구멍|옹이|틈|천장판/,'시야의 폭','보는 위치를 살짝 옮겨도 같은 범위가 보일까요?'],
      4:[/고리짝|얹|포개|위 칸|아래 칸/,'위아래 순서','다른 것을 건드리지 않고 먼저 움직일 수 있는 것은 무엇인가요?'],
      5:[/다다미|폭|치수|간격|한 눈/,'길이의 단위','어디까지를 한 단위로 세고 있나요?'],
      6:[/어둠|어긋|구간|돌 판|모서리/,'자리의 기준','방향을 잃지 않으려면 어떤 지점을 기준으로 삼을까요?'],
      7:[/아침|시계|소리|시 \d+분|일어나/,'알게 된 순서','일이 벌어진 때와 알게 된 때를 구별해 볼까요?'],
      8:[/잠그|자물쇠|미닫이|나사|천장|이음매/,'안팎의 차이','반대편에서 손을 뻗어도 같은 동작을 할 수 있나요?'],
      9:[/이제는|이후|그 밤|평소|버릇|예전/,'습관과 변화','예전에도 그랬던 일과 새로 달라진 일을 나눠 볼까요?']
    },
    '11':{
      1:[/발자국|길바닥|봉당|마루|격자문|쪽문/,'바닥과 출입','이곳을 지나면 흔적이 어디까지 이어질 수 있나요?'],
      2:[/병풍|금박|폭에|그림/,'보이는 면','서 있는 위치가 바뀌면 같은 면을 볼 수 있나요?'],
      3:[/굽|게다|댓돌|자국/,'디딘 모양','무엇을 디뎠는지 짐작할 수 있는 모양이 남았나요?'],
      4:[/서랍|책상|쪽지|책장|글자/,'놓인 순서','순서를 셀 때 어느 쪽을 처음으로 보았나요?'],
      5:[/돌담|틈|그늘|깊이/,'보이는 깊이','겉에서 본 크기와 안쪽의 깊이를 따로 생각해 볼까요?'],
      6:[/대장|지갑|엔권|금액|수령/,'수량과 합계','개수와 금액을 섞지 않고 각각 셀 수 있나요?'],
      7:[/사전|사림|단어|심리|양서/,'읽은 흔적','책이 있다는 사실과 실제로 읽은 흔적을 구별할 수 있나요?'],
      8:[/스톱워치|크로노|반응|기록계|자극어|단어|초에/,'측정 구간','어느 순간부터 어느 순간까지 잰 시간인가요?'],
      9:[/진술|물었|대답|받아 적|청취|질문/,'질문과 대답','질문에 이미 들어 있던 말과 새로 나온 말을 나눠 볼까요?']
    },
    '16':{
      1:[/커피\s*잔|잔에|잔을|잔이|잔만/,'잔을 센 기준','누가 마신 잔인지 구분해서 셀 수 있나요?'],
      2:[/맞은편|건너편|가게|가로등|큰길|노점/,'바라본 방향','서 있는 쪽을 바꾸면 왼쪽에 보이던 것이 어디에 보일까요?'],
      3:[/격자|장지|들여다|비치는/,'시야와 가림','가만히 볼 때와 움직이면서 볼 때 무엇이 달라질까요?'],
      4:[/전등|전구|소켓|스위치|불빛/,'빛의 상태','불이 켜졌을 때와 꺼졌을 때 각각 무엇을 볼 수 있나요?'],
      5:[/문|출입|마루방/,'지나갈 수 있는 폭','문이 움직이는 범위와 사람이 설 자리를 따로 살펴볼까요?'],
      6:[/마당|게다|댓돌|흙|담장/,'지나간 흔적','그쪽으로 오갔다면 발밑에 무엇이 닿았을까요?'],
      7:[/창|격자|지붕/,'시야의 끝','창 안과 창 밖에서 보이는 범위가 같을까요?'],
      8:[/장지문|쪽문|판자 담|골목/,'문 안팎','문을 열지 않고도 알 수 있는 차이가 있나요?'],
      9:[/지문|찍힌|겹친/,'겹치는 방향','위치를 조금 바꾸면 겹치는 부분은 어떻게 달라질까요?'],
      10:[/잡담|순서|대화|수첩|화제/,'이야기의 순서','화제가 바뀐 지점을 기준으로 앞뒤를 나눠 볼까요?']
    }
  };
  const neutral=[
    [/시계|바늘|시각|[0-9]시/,'시간의 기준','어느 순간을 기준으로 시간을 세었나요?'],
    [/소리|들렸다|들린다|울렸/,'들리는 범위','어느 자리에서 들은 소리인가요?'],
    [/자국|흔적|흠집|긁힌/,'남은 모양','어떤 움직임이 이 모양을 남길 수 있을까요?'],
    [/시야|비친|보인|가려|어두|깜깜/,'보이는 범위','이 자리에서 어디까지 확인할 수 있나요?'],
    [/“|말했|했다며|증언|진술/,'말의 출처','이 사람이 직접 확인한 부분은 어디까지일까요?'],
    [/아래|왼쪽|오른쪽|앞쪽|뒤쪽|옆에|안쪽|위에/,'위치의 기준','무엇을 기준으로 위치를 설명하고 있나요?'],
    [/종이|편지|기록|문서|신문/,'기록의 출처','기록한 사람과 기록한 때를 확인할 수 있나요?'],
    [/모양|재질|빛깔|색깔|무늬/,'구별되는 특징','비슷한 물건과 구별할 만한 특징은 무엇인가요?']
  ];
  // Only use the title the player has read, never a prop name from the
  // scene. In particular, not every entry about a person is testimony.
  const subjects=[
    [/문턱|장지|미닫이|여닫이|격자문|판자문|연결문|쪽문|(?:쪽|방|계단) 문/,'문의 양쪽','문 양쪽에서 확인할 수 있는 부분이 어떻게 다른가요?'],
    [/창문|[쪽북남서동]창|창틀|커튼|유리문|장지 창/,'시야의 차이','보는 쪽에 따라 가려지는 범위가 어떻게 달라지나요?'],
    [/지도|골목|모서리|출입구|방 입구/,'방향의 기준','어느 쪽을 바라보고 방향을 정했나요?'],
    [/전구|전등|램프|양초|선풍기|가스등/,'작동 상태','작동 중인지 구별할 수 있는 표시는 무엇인가요?'],
    [/책장|서랍|벽장|장식장|양복장|옷장|궤짝|문서 상자|선반|찬장|책상/,'정돈된 상태','어느 부분까지 직접 살펴보았나요?'],
    [/사진|그림|화장 거울|진열장|체경/,'보는 각도','같은 모습을 다른 각도에서 보면 달라지는 게 있을까요?'],
    [/의견서|보고서|명함|속기록|차림표|수첩|쪽지|화선지|메모|원고|신문/,'기록의 단위','무엇을 한 항목으로 묶어 적었나요?'],
    [/베개|담요|시트|이부자리|찻그릇|탁자|방석|벤치|뒷좌석|안락의자/,'쓰인 자리','이 자리가 어떻게 쓰였는지 보여 주는 흔적이 있나요?'],
    [/천장|옹이|돌 판|판자|판 위|다다미|뜰|마루/,'표면의 상태','주변과 표면이 다른 부분이 있나요?'],
    [/형사|주인|하녀|의사|기자|노인|판사|주임|검시관|순사|장수|서기|운전수|부인/,'관찰의 근거','직접 관찰한 모습과 다른 사람의 말을 구별할 수 있나요?']
  ];
  // Methods of observation shared across stories. Match only the open
  // journal entry. The edition-filtered device table chooses which methods
  // to try first in each room. A match is never a test for a correct pair.
  // Extra cues are opt-in by room. Choose a way of observing something
  // already mentioned in the player's own note, never a second object.
  const localMethods={
    strand:[/삼끈|토막|잘린 끝|실타래/,'줄 끝의 모양','줄 끝의 모양을 말로 그려 볼까요?'],
    smoke:[/라이터|꽁초|재떨이|담배를/,'사용한 흔적','놓여 있다는 사실과 사용한 흔적을 구별할 수 있나요?'],
    personal:[/소지품|담배를|들고 있|주머니에/,'소유와 사용','갖고 있는 사람이 썼다고 볼 근거가 있나요?'],
    doorway:[/부부의 방|의 방|연결문|돌림쇠/,'드나드는 방향','문을 나서기 전과 후에 어느 쪽을 향하게 되나요?'],
    foliage:[/잎을|잎이|가지뿐/,'눈에 남는 차이','멀리서도 구별되는 특징이 있나요?'],
    fallen:[/잎이 하나씩|모래 위|마른 잎/,'떨어지는 자리','떨어진 자리가 달라질 만한 이유가 있나요?'],
    flank:[/호실|복도 쪽/,'내가 걸어온 쪽','걸어오던 쪽에서 가장 먼저 보인 부분은 무엇인가요?'],
    handle:[/손잡이|돌림쇠|빗장/,'조작하는 쪽','어느 쪽에서 손을 댈 수 있나요?'],
    across:[/호실|표찰|복도 쪽/,'마주 보는 위치','등을 대고 서면 정면에는 무엇이 보일까요?'],
    folds:[/경첩|섬유|감긴/,'접힌 부분','접혀 있을 때 가려지는 부분은 어디인가요?'],
    rack:[/걸이대|번호판|번호표/,'표시와 실제 자리','적힌 번호와 물건이 놓인 자리를 따로 짚어 볼까요?'],
    signals:[/신호판|신호종|신호를/,'신호의 단위','어디까지를 한 신호로 읽어야 할까요?'],
    roster:[/장부|명부|입갱부|일지|대장|출납장/,'기록이 남는 순간','어떤 일이 있어야 여기에 한 줄이 더해지나요?'],
    fork:[/갈림|갈라지|갈래|샛길|모퉁이|막다른/,'갈림길의 기준','돌아오는 길에도 같은 쪽으로 꺾게 되나요?'],
    cart:[/탄차|바퀴|수레/,'움직인 방향','밀기 전과 멈춘 뒤의 자리를 가려 볼까요?'],
    shut:[/철문|방화문|닫힌 문/,'닫힌 뒤의 시야','문이 닫힌 뒤에도 확인할 수 있는 부분은 어디인가요?'],
    seal:[/봉인|봉한|뜯지 않은|밀봉/,'겉에서 보이는 흔적','열어 보지 않고도 손을 댔는지 알 수 있나요?'],
    clay:[/점토|진흙/,'흙이 닿은 곳','붙은 부분과 떨어져 나간 부분을 구별할 수 있나요?'],
    water:[/홈통|물항아리|분수|배수로|샘물|주전자|수면/,'물이 흐르는 방향','물이 흐른다면 어디에 먼저 닿을까요?'],
    spill:[/쓰러져|기울어|기울인|넘어진/,'기울어진 방향','다시 세워 본다면 어느 쪽이 바닥에 닿았을까요?'],
    rota:[/반장|작업 명부|번인/,'확인한 사람과 때','이 사람이 직접 확인할 수 있었던 때는 언제인가요?'],
    stop:[/멈춘|멈춰|정지한|세워 둔/,'멈춰 있던 시점','처음부터 여기에 있었는지 알 수 있나요?'],
    track:[/레일|갱도|탄벽|갱목/,'길의 양옆','한쪽 벽을 따라 짚어 보면 어디까지 이어지나요?'],
    tool:[/단도|칼날|곡괭이|쇠망치/,'닿는 면','손으로 잡는 쪽과 물체에 닿는 쪽을 나눠 볼까요?'],
    burn:[/그을|불탄|타 버린|새까맣게|타지 않/,'불길이 닿은 범위','그을린 정도가 달라지는 경계가 있나요?'],
    scrape:[/긁어|긁힌|쓸린|쓸려/,'스친 자국','자국을 따라가면 어디서 모양이 달라지나요?'],
    spacing:[/번째|째 탄차|간격/,'세기 시작한 자리','반대쪽 끝부터 셌을 때도 같은 순서인가요?'],
    dark:[/어둠|컴컴|어둡|캄캄|어두운|불이 꺼/,'어두울 때의 관찰','눈에 들어온 모습과 다른 감각으로 안 것을 나눠 볼까요?'],
    pump:[/펌프|터빈|배수/,'작동 전후','작동 중인지 눈이나 귀로 알아볼 수 있나요?'],
    type:[/타자기|타자한|활자/,'찍힌 자리','같은 글자를 거듭 찍었을 때 위치가 고른가요?'],
    ledger:[/출납장|장부|대금|판매 기록|주판/,'수량과 거래','적힌 수와 실제로 오간 수를 구별할 수 있나요?'],
    writing:[/편지|용전|협박장|펜과|붓글씨|필체|글쓰기/,'글을 남긴 순서','처음 쓴 부분과 덧쓴 부분을 구별할 수 있나요?'],
    ceiling:[/천장|채광창|천장판/,'머리 위의 높이','바닥에 서서 손이 닿을 수 있는 범위인가요?'],
    shade:[/덧문|그늘|커튼|가리개|가려진/,'가림의 경계','어느 쪽으로 움직이면 가려진 부분이 달라지나요?'],
    delivery:[/배달|전달|심부름/,'전달 과정','떠난 때와 도착한 때 가운데 직접 본 것은 어느 쪽인가요?'],
    foot:[/모래|잔디|발자국|발자취/,'지나간 자리','밟은 자리가 남기 쉬운 곳과 지워지기 쉬운 곳이 있나요?'],
    pane:[/들창|유리창|열어 둔 창|창가|창문|창밖/,'내다본 각도','같은 창이라도 어느 쪽에 서느냐에 따라 무엇이 달라지나요?'],
    hanger:[/인방|옷걸이|못이|걸어 둔/,'매달 수 있는 높이','손이 닿는 높이와 물건이 걸린 높이를 가늠할 수 있나요?'],
    dictionary:[/사전|낱말|옛말/,'말의 쓰임','앞뒤 말에 따라 다르게 읽힐 수 있나요?'],
    wall:[/담 밖|표문|창고|벽감|회칠|벽면/,'경계의 안팎','이쪽에서 확인한 사실만으로 반대편도 설명되나요?'],
    shore:[/바닷가|물가|해안|파도|바다/,'물가의 경계','물이 닿는 자리와 닿지 않는 자리를 가려 볼까요?'],
    bearing:[/그림자 끝|용마루|방위|동서남북/,'방향을 재는 자리','어디에 서서 어느 쪽을 바라본 기록인가요?'],
    tide:[/밀물|썰물|조수|만조|간조/,'물이 드나든 때','물이 들고 난 뒤에도 같은 모습일까요?'],
    depth:[/우물|물속|아래로 내려/,'깊이의 기준','깊이를 어느 지점부터 가늠할 수 있나요?'],
    fray:[/잘린 끝|끊긴 토막|올이|섬유/,'끝에 남은 결','끝부분의 올은 어떤 모양인가요?'],
    loop:[/고리 굴|굴방|주머니 굴|삼끈|실타래/,'되짚을 표식','같은 자리를 다시 지나면 무엇으로 알아볼까요?'],
    tumble:[/넘어진|떨어진|쓰러진/,'처음 놓인 자리','지금 모양만으로 처음 자리를 알 수 있나요?'],
    panel:[/연결문|패널|가로대/,'칸의 경계','어느 쪽을 기준으로 칸을 구분했나요?'],
    lockside:[/빗장|열쇠|금고|잠금쇠|자물쇠/,'손이 닿는 쪽','여닫는 손이 어느 쪽에 있어야 하나요?'],
    glass:[/술병|유리|투명|병마개/,'겉과 안의 구별','겉면에 있는 것과 안에 든 것을 구별할 수 있나요?'],
    fabric:[/천에|옷감|의자|담요|베개|옷을/,'닿은 흔적','눌리거나 접힌 자리가 보이나요?'],
    lightRange:[/가스등|발코니 창|창으로|불빛이/,'빛이 드는 쪽','빛을 등졌을 때와 마주 봤을 때 무엇이 다르나요?'],
    rest:[/침대|침상|침대보/,'누운 자리의 시야','누운 채로 볼 수 있는 범위는 어디까지인가요?'],
    perimeter:[/성채|망루|저수조|정문/,'둘레의 기준점','같은 곳에서 출발해 둘레를 따라갈 수 있나요?'],
    height:[/절벽|벼랑|채광창|관목|저수조/,'위와 아래','바라보는 높이가 달라지면 어디가 가려지나요?'],
    reach:[/걸상|침상|침대|손이 닿/,'팔이 닿는 거리','몸을 옮기지 않고 손이 닿는 범위는 어디까지인가요?'],
    clip:[/가위|오린|자른|잘라 낸/,'오려 낸 부분','남은 가장자리를 따라 원래 모양을 짐작할 수 있나요?'],
    case:[/상자|가방|금고|트렁크/,'들어갈 크기','입구로 들어갈 수 있는 크기와 안쪽의 크기가 같나요?'],
    emblem:[/황도|문장[이을 ]|잎 벽|장미창|갑옷|왕관/,'되풀이되는 무늬','같은 무늬가 방향만 바뀌어 나타나나요?'],
    statue:[/석상|불상|좌상|갑옷|로댕|석고상/,'마주 본 방향','어느 면을 정면으로 보고 있나요?'],
    spring:[/용수철|시연판|탄력|자동인형/,'힘을 놓은 뒤','손을 놓으면 어느 부분이 제자리로 돌아가나요?'],
    gait:[/발자국|보폭|발 모양|실내화|구두 자국/,'걸음 사이의 간격','기준점을 맞춰 보면 걸음 사이의 간격이 고른가요?'],
    dust:[/먼지|가루가|발자국/,'흔적의 경계','덮인 부분과 드러난 부분이 어디서 갈리나요?'],
    circle:[/원형 회랑|회랑|둘레|둥근 고리/,'둘레를 도는 순서','방향을 바꿔도 같은 순서로 지나나요?'],
    resonate:[/카리용|큰 종|건반|가운데 큰|울림/,'울림의 시작','소리가 시작되는 때와 멎는 때를 구별할 수 있나요?'],
    gear:[/나침반|인형 시계|톱니바퀴/,'움직이는 기준점','같이 움직이는 부분과 제자리에 있는 부분은 무엇인가요?'],
    angleOf:[/박힌|구멍|창살|탄흔/,'지나간 각도','한쪽에서 반대쪽으로 곧게 이으면 어느 방향인가요?'],
    entry:[/창살|창문|문틈/,'통과할 수 있는 폭','보이는 틈과 실제로 통과할 수 있는 폭은 같나요?'],
    volume:[/서고|표지|책장|도서|책등/,'책을 구별하는 표시','겉을 보고 알 수 있는 것과 읽어야 아는 것을 나눠 볼까요?'],
    script:[/활자|필적|서체|메모|원고|쪽지/,'글의 앞뒤','앞뒤 문장이 자연스럽게 이어지나요?'],
    switching:[/개폐기|스위치|전기난/,'작동 범위','상태를 바꾸면 어디까지 영향을 줄 수 있나요?'],
    lid:[/뚜껑|석관|관 위|관의 /,'열기 전과 후','닫혀 있을 때도 확인할 수 있는 모습인가요?'],
    music:[/악단|연주|악보|밴드|피아노/,'소리가 이어진 구간','음악이 시작한 때와 끝난 때를 무엇으로 구별하나요?'],
    mirror:[/삼면경|거울|경대/,'비친 방향','마주 선 모습과 비친 모습의 좌우를 나눠 볼까요?'],
    dress:[/분갑|화장|가면|가장품|차림/,'바꿀 수 있는 모습','짧은 시간에도 바꿀 수 있는 특징은 무엇인가요?'],
    corner:[/모퉁이|막다른|골목/,'시야가 꺾이는 곳','어디까지 보이고 어디부터 가려지나요?'],
    disguise:[/가장품|분장|가발|안경|보자기/,'겉모습의 구성','따로 떼어 낼 수 있는 부분은 무엇인가요?'],
    signing:[/서명|방명|명부/,'적힌 차례','적힌 순서가 곧 도착한 순서인지 알 수 있나요?'],
    beam:[/작업등|천장등|갓을 씌운/,'빛이 오는 방향','어느 쪽에서 빛이 오고 어디까지 닿을까요?'],
    silhouette:[/그림자|윤곽|실루엣|커튼/,'윤곽과 실제 모습','윤곽만으로 구별할 수 있는 특징은 무엇인가요?'],
    hole:[/옹이|구멍|창살/,'들여다보는 각도','눈을 조금 옮겨도 같은 곳이 보이나요?'],
    tree:[/나무|나뭇가지|잎이|잎을|나무뿌리/,'가지의 모양','같은 나무를 다른 방향에서도 알아볼 수 있나요?'],
    press:[/압지|도장|서명|찍힌/,'남겨진 자취','원래 있던 자국과 새로 생긴 자국을 가려 볼까요?'],
    traffic:[/고오·스톱|정류장|교통순경|택시/,'움직이던 구간','멈춘 동안과 움직인 동안을 따로 짚어 볼까요?'],
    drift:[/풍선|광고지|떠가는/,'움직인 방향','처음 보인 곳과 마지막으로 보인 곳을 짚을 수 있나요?'],
    scatter:[/흩날|흩어|날아|뿌려/,'흩어진 범위','한곳에서 퍼졌는지 가늠할 수 있나요?'],
    schedule:[/정류장|버스|여관|도착|출발/,'도착과 출발','이곳에 머문 시간은 어디까지 확인되나요?'],
    residue:[/향 그릇|모기향|재떨이|다 타/,'쓰고 남은 부분','남은 부분에서 사용한 정도를 알 수 있나요?'],
    game:[/바둑|흑돌|백돌/,'놓인 차례','현재 자리만으로 놓인 순서를 알 수 있나요?'],
    air:[/모기향|환기|바람|냄새/,'공기가 통하는 곳','어느 쪽이 열려 있어야 공기가 통할까요?'],
    melt:[/냉장고|얼음|녹았|녹아/,'시간에 따른 변화','시간이 흐르면서 크기나 모양이 달라질 수 있나요?'],
    heat:[/다리미|열기|뜨거|행등/,'열이 남은 때','지금 상태만으로 마지막으로 쓴 때를 알 수 있나요?'],
    rim:[/입술 쪽|빠진 잔|자리의 잔|잔의 가장자리/,'테두리의 기준점','테두리를 어디부터 한 바퀴 살펴볼까요?'],
    cup:[/잔에|잔이|자리의 잔|빠진 잔/,'놓인 자리와 생김새','자리를 옮겨도 남는 특징은 무엇인가요?'],
    place:[/식탁|의자|자리의/,'앉은 방향','마주 앉은 사람이 보면 순서가 어떻게 달라지나요?'],
    opacity:[/젖빛유리|철망|철창|판문/,'보이는 정도','빛이 들어오는 것과 건너편이 보이는 것을 구별해 볼까요?'],
    bed:[/침대|침상|이불/,'자리에서의 관찰','일어나지 않고 확인할 수 있는 부분은 어디까지인가요?'],
    ward:[/호실|표찰/,'문이 이어지는 순서','한쪽 벽을 따라가며 문을 어떤 순서로 만났나요?'],
    placard:[/표찰|호실/,'글자와 자리','표시를 빼고도 자리를 구별할 수 있나요?'],
    sequence:[/호실|복도 쪽/,'지나온 방향','오던 길을 되짚으면 어느 쪽에 있는 문인가요?'],
    clockFace:[/손목시계|시계|분침/,'시각을 읽은 순간','시계가 가리킨 때에 실제로 본 것은 무엇인가요?'],
    partition:[/칸막이|간병|가리개/,'가려진 쪽','이쪽에서 보이지 않아도 들리는 것이 있나요?'],
    binding:[/원고|두루마리|서류철/,'묶인 순서','겉에서 보이는 순서와 읽는 순서가 같나요?'],
    sand:[/모래|이랑|괭이/,'표면을 가르는 선','어느 쪽에서 어느 쪽으로 자국이 이어지나요?'],
    colour:[/그림물감|염료|팔레|물감/,'색이 남은 곳','색을 묻힌 곳과 옮아간 곳을 구별할 수 있나요?'],
    candle:[/촛대|양초|새 초와/,'쓰고 남은 길이','처음 모양을 모른 채 사용한 시간을 알 수 있나요?'],
    imprint:[/먼지 위|눌린|자국/,'겹쳐진 흔적','겹친 자리가 있다면 어느 쪽이 먼저였나요?']
  };
  const readingMethods={
    timetable:[/시간표|시각표|Bradshaw|운행 도표/,'시각표의 기준','출발할 때와 도착할 때를 어느 칸에서 찾을까요?'],
    dial:[/시계|시침|분침|초침/,'바늘의 위치','바늘이 가리키는 때와 알아내려는 때가 같나요?'],
    route:[/약도|평면도|진입로|오솔길|골목|(?:^|\s)지도|도로 안내서/,'길의 기준점','같은 길을 거꾸로 짚으면 무엇을 먼저 지나나요?'],
    travel:[/[0-9]마일|(?:^|\s)마차|자동차|운전대|승용차|거리표/,'이동 구간','출발한 곳과 멈춘 곳을 따로 짚을 수 있나요?'],
    train:[/상행|하행|선로|철로|레일|기관차/,'진행 방향','어느 쪽에서 와서 어느 쪽으로 가는 길인가요?'],
    station:[/매표|개찰|차표|승차권|선실표/,'표와 실제 이동','표만으로 어디까지 갔다고 말할 수 있나요?'],
    rotate:[/전차대|회전|방향을 바/,'돌기 전과 후','제자리에서 돌렸을 때 어느 쪽이 앞이 되나요?'],
    sight:[/난간|바라보|내려다|마주 보|내다보|눈높이|가려져|시야/,'시선의 높이','그 자리에서 고개만 돌려도 볼 수 있나요?'],
    posture:[/등을 (?:대|지|보|돌)|옆모습|몸을|웅크|고개를|마주 앉/,'몸의 방향','그 자리에서 상대방에게 어느 쪽이 보일까요?'],
    gap:[/문틈|창틈|틈새|문 사이로|한 뼘|조금 열/,'틈의 너비','틈새로 직접 확인한 부분은 어디까지인가요?'],
    doorstep:[/출입구|문턱|정문|문간|현관문|입구|뒷문|복도 문/,'출입 순서','여기로 들어서면 가장 먼저 무엇이 보이나요?'],
    swing:[/경첩|미닫이|여닫이|문을 밀|안으로 열린/,'움직이는 자리','열고 닫을 때 비워 둬야 하는 자리는 어디인가요?'],
    latch:[/걸쇠|빗장|잠금쇠|자물쇠|잠금 장치|열쇠/,'고정되는 부분','잠글 때 어느 부분이 움직이고 어디에 걸리나요?'],
    window:[/커튼|창틀|창턱|발코니|창문|창 밖|(?:^|\s)창[이을에으 ]/,'안팎의 시야','안에서 내다볼 때와 밖에서 볼 때 무엇이 달라지나요?'],
    moisture:[/물기|안개가 들러|젖었|젖어|맺혔|말라 있/,'물기가 남은 면','표면 전체가 같은 상태인지 나눠 살펴볼까요?'],
    lamp:[/스위치|전등|전기 스탠드|스탠드 등|독서등|불빛|샹들리에/,'빛이 닿는 범위','불을 켰을 때 빛이 닿는 곳을 짚어 볼까요?'],
    bell:[/호출종|벨 단추|벨 누름|벨 표시|종 줄|전기종/,'신호가 닿는 곳','어디서 신호를 보내면 어디에서 알 수 있나요?'],
    stairs:[/계단|층계|사다리|나선형/,'높낮이','오를 때 보이는 쪽과 내려갈 때 보이는 쪽이 같나요?'],
    corridor:[/복도 (?:쪽 )?문|문패|벽의 \S+ 문|방 쪽 문/,'문을 본 방향','문을 마주 볼 때 어느 쪽을 등지고 있나요?'],
    walls:[/맞닿|칸막이|사이벽|사잇문|벽 너머|연결문/,'경계의 양쪽','이 경계를 사이에 두고 무엇과 무엇이 맞닿나요?'],
    label:[/문패|번지|표지판|이정표|팻말|간판/,'위치를 가르는 표식','이 자리를 다시 찾을 때 무엇으로 구별할까요?'],
    sound:[/말소리|발소리|들렸|울렸|경적|소리가|소리[를는도]/,'소리의 출처','귀로 들은 것과 그 소리로 짐작한 일을 나눠 볼까요?'],
    quiet:[/조용하|고요하|조용했|들리지 않|인기척/,'조용했던 때','소리가 없던 때가 얼마나 길었는지 알 수 있나요?'],
    smell:[/냄새|향기|향수|구린내|향이/,'냄새를 맡은 자리','냄새를 맡은 지점과 그 근원을 구별할 수 있나요?'],
    dim:[/안개|캄캄|어두워|어두운|해무/,'보이지 않는 범위','눈에 보이지 않았다는 사실로 어디까지 판단할 수 있나요?'],
    grass:[/눌린|눌렸다|짓밟|풀밭|풀잎|흙바닥/,'눌린 범위','주변과 달리 눌리거나 흐트러진 부분이 있나요?'],
    steps:[/덧신|발자국|발굽|발자취|밑창|뒤축|발뒤꿈치/,'발이 닿은 방향','흔적만 보고 어느 쪽으로 움직였는지 알 수 있나요?'],
    ground:[/자갈|보도(?!된|에 실린)|(?:^|\s)바닥|판석|포석|흙길|잔디/,'바닥의 성질','이 바닥을 지나면 어떤 흔적이 남을 수 있나요?'],
    clothing:[/칼라|커프스|셔츠|넥타이|조끼(?! 주머니)|외투(?! 안?주머니)|상복|제복|차림|입었/,'입은 모양','무슨 차림이었는지 짐작할 근거가 있나요?'],
    pair:[/켤레|한 쌍|구두|장화|게다/,'짝을 가르는 특징','닮은 것끼리 구별할 만한 차이가 있나요?'],
    angle:[/안락의자|회전 의자|골풀 의자|식탁|자리에서|연단/,'앉거나 선 자리','여기서 정면을 보면 양옆에 무엇이 놓이나요?'],
    use:[/시트(?!로카)|베개|담요|이불|침대(?! (?:옆|밑|아래))|이부자리|잠자리/,'마지막으로 쓴 흔적','놓인 모양에서 사용한 흔적을 가려낼 수 있나요?'],
    storage:[/서랍|벽장|옷장|찬장|가방|금고|상자(?! 화로)|보따리/,'보관 상태','겉에서 확인한 것과 열어 보고 알게 된 것을 나눠 볼까요?'],
    document:[/유언장|조항|계약서|증명서/,'문서의 조건','적힌 내용이 성립하려면 어떤 조건이 먼저 맞아야 하나요?'],
    mail:[/소인|전보|(?:해저|^|\s)전신(?!주| 거울|기)|회신|편지|우편/,'전달된 시점','쓴 때와 받은 때 중 어느 쪽을 확인할 수 있나요?'],
    print:[/음화|사진(?! 번호)|건판|그림(?!자| 형제)|초상화/,'화면에 남은 범위','화면 안에 담긴 부분과 밖에 있는 부분을 구별해 볼까요?'],
    portrait:[/얼굴|수염(?!을 깎)|눈썹|인상|뺨|머리칼/,'인상의 근거','직접 본 생김새와 인상으로 짐작한 것을 나눠 볼까요?'],
    news:[/석간|조간|신문(?! 여백|기자|지)|기사에|오늘 아침자/,'보도된 시점','보도된 때와 일어난 때를 구별해 볼까요?'],
    witness:[/증언|증인|진술|검시|진술서|답변/,'직접 겪은 범위','말한 사람이 그 자리에 있었다고 알 수 있는 부분은 어디인가요?'],
    theory:[/이론|추측|추리|가설|재구성|짐작/,'가정과 사실','가정을 하나 빼도 그대로 남는 사실은 무엇인가요?'],
    number:[/셈을|계산(?!대)|주판|수량|합계|몇 개|한꺼번에/,'세는 단위','한 묶음과 낱개를 구분해서 셌나요?'],
    count:[/급료|봉급|지급|출근 카드|지불/,'셈에 넣은 범위','전체에서 실제로 셈에 들어간 몫은 어디까지인가요?'],
    money:[/금화|가격|영수증|값표|대금|현상금|전당표|원금|지폐|[0-9]엔/,'금액의 기준','무엇을 기준으로 매긴 금액인가요?'],
    coin:[/동전|백동화|[0-9]전 동화|[0-9]전 한 닢/,'확인한 순서','언제 어디서 직접 확인한 물건인가요?'],
    time:[/시각(?!으로)|[0-9]시|[0-9]분|[0-9][:：][0-9]|정각/,'확인한 시점','직접 확인한 시각과 어림한 시각을 나눠 볼까요?'],
    change:[/아침엔 없|전에는|늘 쓰|평소|예전과|전날|어제까지/,'이전과 달라진 점','달라진 때를 어디까지 좁힐 수 있나요?'],
    date:[/달력|요일(?! 옷)|정일표|[0-9]월|매달|매주/,'달력의 기준','요일과 날짜 중 직접 확인한 것은 어느 쪽인가요?'],
    intervals:[/점멸|등질|섬광|빛다발|되풀이|간격|반복/,'되풀이의 경계','어디서 시작해 어디까지를 한 차례로 셌나요?'],
    order:[/승무 일지|당직일지|연표|기록부|기록표|관측 기록/,'기록의 순서','한 줄이 끝나고 다음 줄까지 무엇을 알 수 있나요?'],
    force:[/손상|휘고|휘어|휜 |짓뭉|움푹|부서|찢어|찌그러|갈라지/,'힘이 닿은 곳','어느 쪽에서 힘을 받으면 이런 모양이 될까요?'],
    cut:[/단면|끊어진|끊긴|잘린|절단|끊겨|토막/,'끝의 생김새','끝부분만 들여다보면 모양이 고른가요?'],
    rope:[/끄트머리|밧줄|철사|새끼줄|팽팽한 새끼|로프/,'끝이 남은 자리','끝이 남은 자리에서 어느 방향으로 뻗을 수 있나요?'],
    turn:[/톱니|회전|렌즈|윈치|태엽/,'움직임의 전달','움직이는 부분 하나를 멈추면 어디까지 영향을 줄까요?'],
    rise:[/무게표|두레박|추 원통|감아올|끌어올|무게추/,'오르내리는 범위','높이를 잴 때 출발점과 끝점은 어디인가요?'],
    length:[/줄자|미터|길이|폭이|높이가|야드|\d\s*(?:cm|m)\b/,'재는 기준','잰 길이가 어느 부분부터 어느 부분까지인가요?'],
    surface:[/바위|돌무더기|돌멩이|돌조각|돌덩이|둥근 돌/,'겉면의 차이','둘레와 달라 보이는 면이 있나요?'],
    chips:[/조각들|조각이|파편|유리 조각|깨진|깨져|흩어/,'흩어진 방향','흩어진 자리를 보고 원래 위치를 짐작할 수 있나요?'],
    stain:[/그을음|때가 |얼룩|녹이|녹슨|먼지|마모|닳은/,'오래된 흔적','최근에 생긴 자국과 오래된 흔적을 구별할 수 있나요?'],
    food:[/먹이통|남은 음식|먹고|먹이|쓰다 남|식은 음식/,'남아 있는 양','지금 남은 양으로 처음 양까지 알 수 있나요?'],
    flowers:[/화환|꽃잎|카네이션|꽃다발|잎을|나뭇잎|열매/,'생김새의 차이','색을 빼고 모양만 본다면 무엇으로 구별할까요?'],
    packet:[/포장|보자기|꾸러미|봉지|한 다발|종이쪽/,'겉과 속','겉을 보고 짐작한 것과 실제로 확인한 것을 가려 볼까요?'],
    shelf:[/맨 아래 칸|칸마다|위 칸|아래 칸|선반|차례로 놓|나란히/,'자리의 순서','한쪽 끝부터 짚으면 어느 자리에 무엇이 놓였나요?'],
    pages:[/책갈피|책장|도감|서가|책 둘|책이 |원서|쪽을 펴|펼친 면/,'읽은 범위','펼친 대목에서 직접 읽을 수 있는 부분은 어디까지인가요?'],
    pattern:[/줄로|글자|점을 |점자|칠한 칸|찍은 쪽지/,'줄과 칸','줄이 바뀌어도 같은 자리에 남는 특징이 있나요?'],
    ink:[/인쇄기|활자|조판|인쇄지|도장/,'찍힌 모양','찍힌 면과 찍는 쪽을 마주 놓으면 방향이 어떻게 되나요?'],
    boundary:[/버팀목|끄트머리/,'닿았던 자리','끝이 닿은 곳과 묶인 곳을 구별할 수 있나요?'],
    pause:[/밀어 넣|끼워 넣|옮겨|꺼내|내려놓|챙겨/,'물건을 옮긴 순서','옮기기 전의 자리와 지금 자리를 구별할 수 있나요?'],
    model:[/두레박|모형|단면도/,'표현된 범위','실제 모습과 어디까지 같다고 볼 수 있나요?'],
    gauge:[/줄자|눈금|시곗바늘/,'눈금을 읽는 방향','어디서부터 어떤 방향으로 눈금을 읽었나요?'],
    rows:[/표의|세 단|숨은 글|글자|해독 중|배열/,'읽는 순서','읽기 시작하는 자리를 바꾸면 무엇이 달라지나요?'],
    notes:[/신문 여백|지운 자국|연필[로 ]|고친 자국/,'덧붙인 내용','원래 있던 부분과 나중에 덧붙인 내용을 나눠 볼까요?'],
    state:[/스위치|개폐기|꼭지/,'장치의 상태','지금 상태만으로 이전 상태까지 알 수 있나요?'],
    side:[/쌍|켤레|다른 쪽|나란히|왼쪽 창|오른쪽 창/,'서로 다른 부분','모양이 비슷해도 서로 다른 부분은 어디인가요?'],
    shadow:[/그늘|어스름|달빛|그림자/,'그늘진 자리','밝은 곳과 어두운 곳을 나눠 볼까요?'],
    finding:[/오늘 줄|적혀|기록|적었|장부/,'적힌 사실','적힌 부분과 확인할 수 없는 부분을 구별해 볼까요?'],
    record:[/서명|수표책|일정 수첩|일지|영수증|일기|필적|손글씨/,'기록한 때','실제로 있었던 때와 기록한 때를 구별할 수 있나요?'],
    worn:[/칼라|커프스|넥타이|단추|장갑/,'옷의 세부','같은 옷차림에서도 달라질 만한 부분은 무엇인가요?'],
    part:[/마개|뚜껑|약병|라벨|손잡이/,'물건의 특징','비슷한 물건 사이에서 무엇을 보고 알아볼 수 있나요?'],
    ash:[/화로|숯|재받이|재가 /,'쓴 흔적','마지막으로 쓴 때를 알 만한 흔적이 있나요?'],
    edge:[/모난|모서리|돌출|둥근 돌|비뚤|둥글게 깎/,'모서리의 모양','끝이 닳은 정도가 둘레에서 고르게 보이나요?'],
    knot:[/감겼|매듭|매어|묶은|묶여/,'묶인 모양','어느 방향으로 잡아당기면 느슨해질까요?'],
    halves:[/갈라 둔|나뉘|갈라진|맞물리/,'맞닿는 면','맞닿은 면을 따라 모양이 어떻게 이어지나요?'],
    mark:[/각인|새겨|표시|표식|연필 자국/,'표시의 의미','표시 자체와 그 뜻에 대한 짐작을 구별할 수 있나요?'],
    map:[/정면|동쪽|서쪽|남쪽|북쪽|오른쪽|왼쪽|반대편/,'방향의 기준','바라보는 쪽이 바뀌면 좌우는 어떻게 달라지나요?'],
    inside:[/문 너머|문 안쪽|문 바깥|문 밖|문밖|문 앞/,'문을 경계로 한 위치','문 안과 밖에서 따로 확인할 수 있는 것은 무엇인가요?'],
    age:[/오래된|오래되어|굳고|굳은|묵은|낡은/,'세월의 흔적','눈에 보이는 것만으로 얼마나 오래됐는지 알 수 있나요?'],
    daily:[/아침|밤새|어젯밤|어젯저녁|밤늦|새벽|어제 /,'하루 중의 때','이 일이 언제쯤이었다고 좁힐 수 있나요?'],
    distance:[/발치|저만치|조금 떨어|몇 걸음|걸음쯤|얼마쯤 떨어/,'상대적인 거리','어느 지점을 기준으로 가깝고 먼지 가늠했나요?'],
    shape:[/자수|줄무늬|무늬|색깔|빛깔|재질|상감/,'눈에 띄는 특징','색과 모양 가운데 가장 쉽게 구별되는 점은 무엇인가요?'],
    pile:[/남짓|쯤|가량|얼추|정도[가지로]/,'어림한 정도','실제로 잰 것과 대강 가늠한 것을 구별할 수 있나요?'],
    source:[/라고 한다|말했다|이야기|전해|말로는|말로 |(?:^|\s)[“"]/,'들은 이야기','옮겨 전한 말과 직접 보고 한 말을 가려 볼까요?'],
    work:[/작업대|손질|재단기|작업판|조립|만들다 만/,'일의 순서','여기까지 하려면 어떤 일을 먼저 해야 할까요?'],
    call:[/(?:^|\s)전화|통화|수화기|송수신|무전기|수신기/,'주고받은 말','어느 쪽에서 보낸 말인지 구별할 수 있나요?']
  };
  // For records without a useful local cue, wait until the reader
  // chooses to compare. Do not imply a relationship between the pages.
  const reflections=[
    ['근거의 범위','각각 직접 확인한 부분은 어디까지인가요?'],
    ['빠진 정보','각 기록에서 아직 알 수 없는 점은 무엇인가요?'],
    ['다른 가능성','짐작을 빼고도 그대로 남는 사실이 있나요?'],
    ['비교할 기준','두 기록을 같은 기준으로 읽을 수 있나요?'],
    ['관찰과 판단','직접 살핀 내용과 내 판단을 나눠 볼까요?'],
    ['서로 다른 특징','각 기록에서 유독 눈에 띄는 점은 무엇인가요?'],
    ['확인한 순서와 시점','처음 알게 된 때와 직접 확인한 때를 구별할 수 있나요?'],
    ['별개의 사실','두 내용을 따로 설명해도 어색한 부분이 있나요?'],
    ['각각의 한계','각각의 기록만 놓고 보면 어디까지 설명되나요?']
  ];
  const methods=Object.values(readingMethods);
  function readNote(preferred,c,id,entry,tier){
    // Earlier notes can retire a repeated question. They cannot contribute
    // observations to another page. Stop at the open page, before any later
    // findings. Never look at the partner selected for a comparison.
    const used=new Set();
    function choose(page){
      const title=page.name||'',text=page.text||'';
      const start=text.slice(0,100);
      const match=(rows,value)=>rows?.find(r=>r&&!used.has(r)&&r[0].test(value));
      const rule=match(preferred,title)||match(preferred,start)||
        match(methods,title)||match(subjects,title)||match(methods,start);
      if(rule)return rule;
      return reflections.find(r=>!used.has(r));
    }
    for(const [key,page] of G.Inquiry?.entries?.(c)||[]){
      if(key===id)break;
      if(page.n!==c.n||!page.text||!(c.st.seen?.[key]||c.st.astra?.[key]?.seen))continue;
      used.add(choose(page));
    }
    const rule=choose(entry);
    if(!rule)return {tier};
    if(rule.length===2)return tier===1?{tier,defer:true,question:rule[1]}:{tier,axis:rule[0]};
    return tier===1?{tier,question:rule[2]}:{tier,axis:rule[1]};
  }
  function observe(c,id,entry){
    if(!photoBooks.has(c?.themeId)||!entry?.text||entry.n!==c.n||
       !(c.st?.seen?.[id]||c.st?.astra?.[id]?.seen))return null;
    const tier=level(c);
    if(!tier||tier===4)return null;
    if(tier===3)return {tier};
    const focus=photoFocus.get(c.themeId);
    if(focus)return readNote(focus[c.n],c,id,entry,tier);
    const theme=observations[c.themeId.slice(0,2)]?.[c.n];
    const text=entry.text;
    const rule=theme?.[0].test(text)?theme:neutral.find(r=>r[0].test(text))||
      subjects.find(r=>r[0].test(entry.name||''));
    // A neutral observation shouldn't prompt a search for a hidden clue.
    // Offer a reading method only after the user deliberately compares two.
    if(!rule)return tier===1?{tier,defer:true,question:'두 기록에서 직접 확인한 사실은 각각 무엇인가요?'}:
      {tier,axis:'관찰과 추측'};
    const [,axis,question]=rule;
    return tier===1?{tier,question}:{tier,axis};
  }
  // Choose a reading question using only the FIRST card the reader picked.
  // Changing the other card must never act as a test for a correct pairing.
  // No card IDs, titles, answers, witness names, numbers or locations in cues.
  const questions={
    1:[
      [/나란한|나란히 깊게/,'자국의 깊이','어느 부분의 흙이 유독 깊이 눌렸나요?'],
      [/다져|발자국도 남지/,'바닥 상태','이 바닥에는 발을 디딜 때마다 자국이 남을까요?'],
      [/발끝|뒤축/,'발에 실린 힘','발의 어느 쪽에 힘이 실렸을까요?'],
      [/끊|이어|미끄러/,'흔적의 경계','자국을 눈으로 따라갈 수 있는 구간은 어디까지인가요?'],
      [/자국|흙/,'흔적의 모양','찍힌 모양만으로 움직임을 어디까지 알 수 있나요?']
    ],
    2:[
      [/열어|열자|닫힌|닫혀|닫았|열었/,'목격한 순간','직접 본 순간과 그 사이의 시간을 구분해 볼까요?'],
      [/장화|밑창/,'자국의 겹침','먼저 생긴 흔적을 바꿔 봐도 이 모양이 나올까요?'],
      [/걸쇠|창턱/,'닿은 자리','손이 닿았다고 볼 근거는 어디까지인가요?'],
      [/바닥|발자국|타일/,'발밑의 흔적','이 바닥에서 확인할 수 있는 사실은 무엇인가요?']
    ],
    3:[
      [/동안|부터|까지|곁을/,'함께 있던 시간','함께 있었다고 한 구간은 언제 시작하고 언제 끝나나요?'],
      [/시|분|먼저/,'증언의 기준점','이 사람이 직접 확인한 순간은 언제인가요?']
    ],
    4:[
      [/손바닥|높이|키가/,'측정 기준','어디서부터 어디까지 잰 길이인가요?'],
      [/격발|터지/,'작동 조건','어떤 충격을 받으면 작동할까요?'],
      [/빗장|열쇠/,'잠금 상태','어느 쪽에서 확인한 상태인가요?'],
      [/부딪히|소리/,'소리가 난 조건','어떤 움직임으로 이 소리를 낼 수 있나요?'],
      [/피 |깨끗|옷깃/,'보이는 범위','눈으로 살핀 부분과 보지 못한 부분을 나눠 볼까요?']
    ],
    5:[
      [/서랍|실내화|레일/,'흔적이 남은 곳','그 자리에 흔적이 남으려면 어떤 움직임이 필요했을까요?'],
      [/혼자|동안|배웅/,'서로의 시야','어느 순간까지 서로 볼 수 있었나요?'],
      [/서명|꾸러미/,'기록의 순서','각 줄에는 그날 무슨 일이 적혀 있나요?']
    ],
    6:[
      [/굽|앞코|치수/,'겹친 부분','모양이 같다는 사실만으로 어디까지 알 수 있나요?'],
      [/자국|진흙/,'움직인 방향','움직인 방향은 무엇으로 짐작할 수 있나요?'],
      [/고리|글씨|적혀/,'출처','물건에 적힌 내용과 말로 들은 내용은 각각 무엇인가요?'],
      [/묶여|묶은/,'묶인 상태','풀기 전에는 무엇이 함께 묶여 있었나요?'],
      [/상처|핏방울|손바닥/,'관찰과 추측','눈으로 본 것과 짐작한 것을 나눠 볼까요?']
    ],
    7:[
      [/울음|소리|총성/,'들은 소리','직접 들은 소리와 그 소리에 붙인 해석은 어떻게 다른가요?'],
      [/발\s*\d|착\s*\d/,'구간별 시간','이 시각은 어느 구간의 시작이나 끝을 가리키나요?'],
      [/새벽|\d일/,'날짜별 기록','날짜를 따라가며 실제로 적힌 일만 짚어 볼까요?']
    ],
    8:[
      [/걸어서|걸린다|\d분|분 뒤/,'시각과 소요 시간','시계로 읽은 때와 걸린 시간을 구분해 볼까요?'],
      [/가루|묻었/,'흔적의 출처','이 흔적이 옮겨 갈 수 있는 경우는 몇 가지일까요?'],
      [/같았|얼굴|손/,'목격한 동작','사람에 대한 짐작을 빼면 어떤 행동이 남나요?']
    ],
    9:[
      [/보이|보인|봤다는|눈에|목격/,'시야의 경계','어느 순간까지 직접 눈으로 좇을 수 있었나요?'],
      [/흙|굽|앞코/,'발의 방향','발이 향했던 쪽은 무엇으로 알 수 있나요?'],
      [/가까|멀리|렌즈/,'보는 거리','어느 거리에서 볼 때의 기록인가요?'],
      [/마루|카펫|책상/,'자리와 움직임','물건이 있던 자리에서 어떤 동작이 가능했을까요?']
    ],
    10:[
      [/발\s*\d|기차|열차|시간/,'시간의 기준','어느 순간부터 시간을 세고 있나요?'],
      [/맞혔|총상|자국|산탄/,'남은 흔적','흔적이 실제로 남은 자리는 어디인가요?'],
      [/초|난간/,'시간의 기준','어디서부터 어디까지 잰 시간인가요?'],
      [/창|머리 위/,'바라본 방향','어디에 서서 어느 쪽을 올려다본 기록인가요?']
    ]
  };
  function lens(n,first){
    return questions[n].find(([test])=>test.test(first.text))||
      [null,'기록의 근거','이 기록만으로 확실히 말할 수 있는 것은 무엇인가요?'];
  }
  // A room can be restarted without deleting the book's old collection.
  // Only use the current run's earned cards. Phase changes do not undo a
  // discovery. An action or tool with its own proof must have been used.
  function acquired(c,card){
    if(card.n!==c.n||!card.text)return false;
    const source=c.stage?.cards?.find(x=>x.id===card.id),s=c.st;
    if(!source||!s)return false;
    if(source.item)return !!(s.flags?.['got_'+source.item]||s.inv?.includes(source.item));
    if(!s.seen?.[source.at])return false;
    if(source.if&&!source.if.includes('@')&&!s.flags?.[source.if])return false;
    if(!source.act&&!source.use)return true;
    const prop=c.stage.props?.find(p=>(p._id||p.id)===source.at);
    const action=source.use?prop?.use?.[source.use]:prop?.actions?.find(a=>a.label===source.act);
    return !!(action?.set&&s.flags?.[action.set]);
  }
  function attachComparison(sheet,c){
    if(c?.themeId!==yellow||!questions[c.n]||!sheet||sheet.querySelector('.xp-compare,.xp-question'))return;
    const tier=level(c);
    if(!tier||tier===4)return;
    const originals=[...sheet.querySelectorAll('.journal-card')];
    const visible=new Map(originals.map(node=>[node.querySelector('.journal-leaf p')?.textContent,node]));
    const cards=(G.Cards?.list?.(c.themeId)||[]).filter(card=>visible.has(card.text)&&acquired(c,card)).reverse();
    if(!cards.length)return;
    const el=(tag,cls,text)=>{
      const node=document.createElement(tag);node.className=cls;
      if(text)node.textContent=text;
      if(tag==='button')node.type='button';
      return node;
    };
    const question=first=>el('p','xp-question',lens(c.n,first)[tier===1?2:1]);
    // With just one discovery there is no disabled target, placeholder or
    // count of the evidence still to collect. Only an opened leaf has a cue.
    if(cards.length===1){
      if(tier===1){
        const leaf=visible.get(cards[0].text).querySelector('.journal-leaf p');
        leaf.after(question(cards[0]));
        G.UI.glue?.(leaf.parentElement);
      }
      return;
    }
    const box=el('div','xp-compare'),toggle=el('button','xp-toggle','두 장 비교');
    const panel=el('div','xp-pair'),list=el('div','xp-pick');
    const status=el('p','xp-status');
    status.setAttribute('role','status');
    toggle.setAttribute('aria-expanded','false');
    panel.hidden=true;
    sheet.prepend(box);box.append(toggle,panel);
    let chosen=[];
    const count=()=>chosen.filter(Boolean).length;
    const current=()=>G.Play.cur===c&&level(c)===tier&&sheet.isConnected;
    const top=btn=>{
      sheet.scrollTop=0;
      btn.focus({preventScroll:true});
    };
    const buttons=cards.map(card=>{
      const btn=el('button','',card.title);
      btn.onclick=()=>{
        if(!current())return;
        if(chosen.includes(card))chosen=[];
        else if(count()<2)chosen[chosen[0]?1:0]=card;
        render();
      };
      list.append(btn);
      return btn;
    });
    function render(){
      if(count()<2){
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(chosen.includes(cards[i]))));
        status.textContent=count()?'한 장 더 고르세요.':'비교할 두 장을 고르세요.';
        if(!list.isConnected)panel.replaceChildren(status,list);
      }else{
        const pair=el('div','xp-spread');
        panel.replaceChildren();
        if(tier<3)panel.append(question(chosen[0]));
        panel.append(pair);
        for(const card of chosen){
          const note=el('div','xp-note'),swap=el('button','xp-swap','바꾸기');
          swap.setAttribute('aria-label',card.title+' 바꾸기');
          swap.onclick=()=>{
            if(!current())return;
            chosen[chosen.indexOf(card)]=null;
            render();top(buttons[cards.indexOf(card)]);
          };
          const copy=el('p','');
          // Keep the original line breaks of schedules and daybooks even
          // inside a notebook skin that collapses whitespace in prose.
          const lines=card.text.split('\n');
          if(lines.length===1)copy.textContent=card.text;
          else lines.forEach((line,i)=>{
            if(i)copy.append('\n');
            copy.append(el('span','xp-line',line));
          });
          note.append(el('h4','',card.title),copy,swap);
          pair.append(note);
        }
        panel.setAttribute('tabindex','-1');
        top(panel);
      }
      G.UI.glue?.(panel);
    }
    toggle.onclick=()=>{
      if(!current())return;
      const open=panel.hidden;
      panel.hidden=!open;
      box.classList.toggle('xp-reading',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent=open?'비교 닫기':'두 장 비교';
      // Only carry an unambiguous leaf the beginner opened personally. Keep
      // it in the same slot when replacing its neighbour. Never pick a pair.
      const opened=open&&tier===1?cards.filter(card=>visible.get(card.text).open):[];
      chosen=opened.length===1?opened:[];
      if(open)render();else panel.replaceChildren();
      top(toggle);
    };
  }
  // The card tab is lazy in both the notebook and the in-puzzle overlay.
  // Use their existing activation, including keyboard activation. No observers
  // of unrelated game updates or changes to the notebook's navigation.
  if(typeof document!=='undefined')document.addEventListener?.('click',e=>{
    const tab=e.target?.closest?.('.inq-nav [data-page="cards"],.hand-sheet [data-tab="cards"]');
    if(tab)attachComparison(tab.closest('.inq-sheet,.hand-sheet')?.querySelector('.journal-cards'),G.Play?.cur);
  },true);
  // Each entry describes an operation and a way to compare observations.
  // No solution, option label, location, or unrevealed evidence is consulted.
  const devices={
    '01.1.route':['지점을 눌러 잇고 눈금을 미세요.','수첩의 자국과 직접 그린 길을 한 걸음씩 대조하세요.','보폭 대조',["위는 시작, 아래는 끝이에요. 따로 밀어 보세요.","두 증언 사이에 혼자 있던 때가 남나요?"]],
    '02.4.glue':['띠를 골라 자리를 짚고 붙이세요.','앞서 붙인 띠와 끊긴 획이 이어지는지 보세요.','한 띠씩 붙이기',["묶음을 바꿔 가며 고백서의 줄을 포개세요.","한 줄이 맞을 때 다른 줄도 겹치나요?"]],
    '03.5.lamp121':['등을 기울이고 명부를 넘기세요.','기울이기 전후의 흔적을 수첩과 대조하세요.','기울기 조절',["첫 병을 밀고 받침을 벌려 간격을 바꿔요.","마지막 병이 놓인 때도 기록과 맞나요?"],'03-koki','|rack signals roster|fork cart shut|seal clay change|roster dial record|water spill rota|stop track tool|burn track scrape|cart spacing dark|pump signals dial'],
    '04.3.up':['탐침을 옮겨 틈을 재세요.','위치를 바꿔 두 틈의 폭을 비교하세요.','탐침 이동',["천장의 틈을 고르고 두 시계를 맞춰요.","같은 자리에서 보고 들은 일이 모두 성립하나요?"]],
    '05.0.wire':['열차를 바꿔 본 뒤 시각을 찍으세요.','출발과 도착을 수첩의 시간과 대조하세요.','열차별 시각 기록',["거리 숫자를 밀고 속도계 바늘을 돌려요.","도착한 때부터 거꾸로 세면 언제 떠났을까요?"],'05-trent','timetable dial|sight route|worn clothing pair|grass route ground|posture angle|bell latch stairs|number lamp|pair use|swing state lamp|print ink|route travel|print mail|document change|station packet|distance ground shadow|bell dial|angle posture'],
    '06.3.shut':['누르는 높이와 걸쇠를 바꾸세요.','한 번에 하나만 바꿔 휘는 모양을 비교하세요.','빗장 조절',["두 열차의 시각을 맞추고 마차를 밀어 봐요.","마차가 다녀올 시간이 남나요?"],'06-big-bow','|dial time|latch doorstep|walls latch stairs|dim ground|moisture latch side|news witness|mail pair|smell print|timetable pair|lamp angle|theory witness|mail document'],
    '07.11.third':['그림자 끝을 짚고 눈금을 맞추세요.','하나의 눈금을 고정하고 다른 눈금만 바꿔 보세요.','방위와 거리 조절',["실을 감은 뒤 끝을 쓸어 가닥을 벌리세요.","남은 길이와 끊긴 모양이 모두 맞나요?"],'07-kotou-no-oni','type ledger|writing latch|ceiling shade swing|surface ledger|writing delivery|foot shade|pane sight|hanger dictionary|wall route|shore wall|bearing shadow tide|bearing depth rope|fray strand loop knot'],
    '08.3.knot3':['끈을 옮겨 두 곳을 겹치세요.','겹치기 전후의 간격을 비교하세요.','간격 대조',["태엽을 감은 때를 바꿔 벨이 울릴 때를 봐요.","벨이 울린 뒤 시계는 얼마나 더 갔나요?"]],
    '09.0.plan':['문패를 놓고 복도의 자를 미세요.','수첩의 기록과 양쪽 문패를 한 줄씩 대조하세요.','문패 배치',["뒤축을 짚고 앞코를 늘려 두 자국을 포개요.","겹친 곳과 따로 남은 곳은 어디인가요?"],'09-greene','quiet smell gap latch sound corridor|state lamp sight|bell gap|steps date|state lamp angle|sound walls|theory time|pages shelf|inside corridor|order document'],
    '10.6.tsurube':['번호를 고르고 레버를 바꿔 재생하세요.','앞뒤 순간을 짚어 빛과 울림을 대조하세요.','레버 설정 · 재생',["돌을 옮겨 놓고 지나온 길을 따라가요.","그 길로 옮기면 어떤 면에 자국이 남을까요?"],'10-toudaiki','intervals dial dim|bell sound|rise stairs|cut turn order|chips edge surface|gauge length cut|model rise turn|force rope|change use'],
    '11.4.drawer':['바퀴를 밀어 가운데 줄을 맞추세요.','탁본을 남기고 바퀴 하나만 바꿔 대조하세요.','가운데 줄 맞춤',["띠지 번호를 보고 셀 묶음만 쟁반에 옮겨요.","같은 번호를 두 번 센 적은 없나요?"]],
    '12.1.panel':['판자를 짚고 관찰 방식을 바꾸세요.','같은 판자를 두 방식으로 살펴보세요.','판자 대조',["평지를 먼저 옮긴 뒤 방과 창을 움직여요.","각 높이는 어디서부터 잰 값인가요?"],'12-crystal-stopper','tumble latch|panel lockside|swing sight|glass mail part|fabric lightRange|rest dial|lightRange writing|perimeter route|height gap|bell reach|timetable clip|seal mail packet|case glass'],
    '13.9.holbein':['낱말을 넘겨 암호 행을 미세요.','수첩에서 본 자리를 같은 열의 글자와 대조하세요.','활자 치환',["보폭을 정하고 마루를 짚어 한 걸음씩 옮겨요.","문턱에 닿는 발이 달라지나요?"],'13-kokushikan','|emblem water|statue pattern stairs|gait spring latch|dust spring|circle emblem|resonate folds spring|gear gauge|angleOf entry|volume script|switching record|lid emblem'],
    '14.6.shadow':['사람을 옮기고 불을 켜 보세요.','두 자리에서 그림자가 향하는 쪽을 비교하세요.','위치와 조명 조절',["왼쪽은 정지, 오른쪽은 출발이에요. 당겨 봐요.","멈춰 있던 동안 건널 수 있는 거리는 얼마인가요?"],'14-main','|music shade|mirror dress|fork corner|mirror disguise|music signing|beam silhouette|dial wall|hole statue|foot tree|sight pane|press mail|writing dial|dark pane storage|edge height|traffic travel|angleOf news|hole corridor|drift turn|scatter packet'],
    '15.7.train':['눈금을 밀어 열차를 움직이세요.','앞뒤 시각의 선로와 수첩의 시간을 대조하세요.','운행 시각 조절',["지나간 자리와 움직인 방식을 바꿔 봐요.","같은 길을 지나도 남은 흔적이 같나요?"],'15-tomurai','station dial|timetable order|rotate stain|knot boundary rope train|intervals date|steps food|sound rope|timetable flowers order|flowers packet|order date|use stain|station timetable|train sight'],
    '16.3.shoji':['격자를 옮겨 문을 움직이세요.','움직이는 부분을 바꿔 남는 자국을 비교하세요.','격자 이동',["잔을 짚고 시계 둘레를 돌린 뒤 격자를 밀어요.","잔 수가 같아도 시각이 바뀌는 이유는 뭘까요?"]],
    '17.5.route':['동전을 골라 접시에 올리세요.','내가 적은 금액과 접시의 잔액을 대조하세요.','동전과 잔액',["한 번 누르면 한 다발, 길게 밀면 다섯 다발이에요.","옮긴 돈과 남은 돈을 합치면 얼마인가요?"],'17-nisen-douka','call posture|count money|ash doorstep|dial packet|change coin|money shelf|rows pattern notes pages|clothing route|shelf ink|halves coin pattern notes'],
    '18.10.cup':['잔을 돌리고 자리를 바꾸세요.','두 잔의 테두리를 같은 방향에서 보세요.','잔 위치 교환',["두 끈을 걸고 시계를 밀어 머문 시간을 더해요.","오가는 시간에서 빠진 구간이 있나요?"],'18-furenzoku','schedule travel|residue window|dial game|doorway corridor walls air smoke personal witness turn|melt water|heat use|game lockside|fork grass|inside steps|gait steps|rim cup place|schedule route|call chips'],
    '19.5.genko':['원고를 쌓고 책등의 이음새를 짚으세요.','앞 장의 끝과 다음 장의 시작을 짝지어 보세요.','이음새 대조',["종을 울려 본 뒤 빛과 이름표를 옮겨요.","기억한 박자와 창이 밝아진 때가 함께 맞나요?"],'19-dogura-magura','|opacity bed|ward placard sequence flank handle across corridor|packet clockFace|partition roster|binding script dial|tree foliage fallen sand|colour candle|colour roster|binding imprint|opacity sound']
  };
  // The optional final two fields share the build's existing per-book
  // filter. A row contains room priorities in numerical order. Big Bow
  // opens in room 1 and keeps an empty slot for room 0.
  const photoFocus=new Map();
  for(const [, , , ,book,priorities] of Object.values(devices)){
    if(!book)continue;
    photoBooks.add(book);
    photoFocus.set(book,priorities.split('|').map(keys=>keys?keys.split(' ').map(key=>localMethods[key]||readingMethods[key]):[]));
  }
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
    // Keep the mechanism's own gesture and constraints at every level.
    // Yellow's new sheets already have their own controls and instruction.
    if(c.themeId===yellow||photoBooks.has(c.themeId))return {tier,plain:true,direct:first,model:null};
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
    if(!pair||!tier||tier>2||!c.themeId.startsWith(k.slice(0,2)+'-')||photoBooks.has(c.themeId))return null;
    // The clock's built-in instruction stays identical at every level.
    if(c.themeId===yellow){
      if(!c.st?.inv?.includes('record')&&!c.st?.flags?.got_record)return null;
      return {first:'',compare:tier===1?'직접 본 순간과 함께 있던 구간을 나눠 보세요.':'시각과 구간을 구분하세요.'};
    }
    return {first:tier===1?pair[0]:'',compare:pair[1]};
  }
  function field(work,g,mode){
    if(!g||g.plain)return;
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
  return {ask,asking:()=>!!survey,detach,seal,complete,level,guide,field,dial,retry,rehearsal,observe};
})();
