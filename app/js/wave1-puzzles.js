// Working models for the first five Wave 1 investigations. The long-form
// testimony is still in the notebook. Only Locks can judge these experiments.
window.G=window.G||{};
G.WavePuzzles=(()=>{
  const pages={
    '04.0.note':['유리와 수첩','마주 본 얼굴은 유리 속 모습과 어떻게 달랐나요?','lookingglass',
      '한쪽 얼굴에 점을 찍고 머리와 눈, 웃을 때를 골라요.','유리에 비친 손과 내 손의 방향을 견줘요.','두 시선이 한 사람의 얼굴로 모인다.'],
    '16.4.report':['가루에 남은 엄지','누구의 지문인가요? 평소에도 손잡이를 만졌을까요?','thumb',
      '지장을 자국에 포개고, 영수증에서 전등을 쓰던 습관을 확인하세요.','발견한 사람이 남긴 지문과 평소 사용 흔적을 구별하세요.','발견할 때 손댄 자국만으로 누가 불을 껐는지는 알 수 없다.'],
    '11.2.okuzashiki':['병풍까지의 거리','노파는 어디로 가다 쓰러졌을까요?','reach',
      '손을 뻗어 병풍과 방석의 상처를 견줘요.','넘어진 자리와 찻그릇, 종이와 천이 찢긴 모양을 대조해요.','찻그릇이 일어난 까닭을 가리켰다. 병풍의 찢긴 결은 방석의 칼집과 달랐다.'],
    '08.6.night6':['옹이 아래 소리','병은 어디에 닿아 울렸나요?','timbre',
      '닿은 면과 울림을 짝지어요.','‘달각’은 얼마나 오래 울렸나요? 들은 소리와 손전등으로 본 흔적을 구별해요.','소리로 짚은 곳과 눈으로 살핀 판이 갈린다. 어둠 속에서도 내 판을 다시 찾았다.'],
    '01.10.yard':['안뜰의 20초','달아난 길과 산탄의 끝을 짚으세요. 칼을 쓴 이와 창에 나타난 이는 누구일까요?','corner',
      '위는 발길, 아래는 산탄이 닿은 곳이에요. 따로 짚거나 이어요.','망루에서 쓰러진 자리까지 보일까요?','산탄은 벽에 박혔다. 모퉁이 너머 산지기의 상처는 칼자국이었다.'],
    '01.8.route8':['에피네 시간표','어느 길과 열차로 여덟 시가 막 지나 가게에 닿을까요? 손님과 거짓말한 이를 짚으세요.','express',
      '위에서 나간 때를, 아래에서 열차를 짚어요.','역에 오기 전에 떠난 기차를 탈 수 있나요?','마차가 닿기 직전 종이 그쳤다. 손님은 다친 오른손 대신 왼손으로 돈을 셌다.'],
    '02.7.final':['수정 보고서','그라이스가 한 사람에게 돌린 여섯 가지 일은 각각 누가 했을까요?','dossier',
      '같은 사람이 한 일을 모아 그 사람에게 옮겨요.','용지와 편지가 오간 손을 따져요.','봉투를 챙긴 손과 고백서를 꾸민 손이 갈렸다. 그라이스가 보고서에서 이름 하나를 지웠다.'],
    '04.5.trail':['들보의 먼지','어디서 오래 엎드렸고 어디서 자국이 끊겼나요?','dustline',
      '거실과 침실에서 한 곳씩 짚고 끝자리를 이어요.','팔꿈치와 손바닥은 다른 자국을 남겨요.','머물렀던 자리와 발길이 끊긴 곳이 이어졌다.'],
    '04.7.pier':['둑길의 공백','다리를 지난 시각과 검안·목격담이 말해 주는 일은?','pierclock',
      '바늘로 시각을 맞추고 죽음과 옷의 행방을 짚어요.','몸에 남은 흔적과 노인이 겪은 전례를 구분해요.','시계에 다리에서 마지막 숨까지의 공백이 남았다.'],
    '04.12.henso':['변장의 겹','혼다가 본 차림으로 얼굴의 어디를 가릴 수 있나요?','disguise',
      '소품을 하나씩 얼굴에 대고 가려질 특징을 짚어요.','양쪽 눈과 한쪽 뺨의 흔적을 구별해요.','혼다가 본 차림 아래로 박물관의 인상이 겹친다.'],
    '08.0.note0':['벤치의 쪽지','어느 벤치에 무슨 말이 남았나요?','slip',
      '숫자와 이로하를 짝지어요.','반복된 숫자는 같은 소리인가요? 종이의 얼룩과 판자 모서리가 맞는지도 살펴요.','세 줄이 문장이 됐다. 이슬 자국은 판자에 딱 맞아 한 주 동안 움직이지 않은 듯하다.'],
    '11.5.ishigaki5':['노점의 정찰','칼과 장갑, 지갑의 특징과 수색의 빈틈은?','caliper',
      '날 길이와 폭을 맞춰요.','검안은 날의 치수, 손잡이는 장갑의 재질을 말해 줘요.','노점 물건은 기록과 맞았다. 장대가 바닥을 짚지 못한 곳이 하나 남았다.'],
    '16.8.roji':['장수의 시야','어느 문으로 드나들어야 노점에서 눈에 띄지 않을까요?','passage',
      '들어온 문과 나간 문을 잇고, 밖에서 향한 곳을 짚으세요.','골목이 꺾인 뒤에도 장수에게 보이나요?','부엌 문턱의 흙에서 시작한 길이 장수의 시야 밖으로 이어졌다.'],
    '02.4.chrono':['출항 명부','혼인일을 짚고 로빈스의 본명과 신부, 증인을 가리세요.','sailing',
      '쿡이 말한 요일과 출항일을 견줘요.','명부와 증언을 함께 살펴요.','출항 전날의 혼인이다. 쿡이 들은 이름은 증인의 서명이었다.'],
    '04.6.plan':['밤의 파수','누가 어디를 지키며 어느 방이 안전할까요?','watch',
      '아래 세 길에 경계를 놓고 위에서 침실을 골라요.','틈이 있는 천장 아래를 확인해요.','담 밖에 친구를 세우고 잠자리를 옮겼다.'],
    '08.2.walk':['어둠 속의 귀로','돌 셋을 놓으면 내 방은 몇째 돌 아래죠?','rafters',
      '내 돌은 아래로 끌어요.','돌 사이에 빈 판만 셌나요? 사진에 찍힌 이름과 편지 겉면의 이름을 견줘요.','북서 모서리부터 돌을 짚자 내 방이 잡힌다. 간직한 사진과 감춘 편지는 서로 다른 곳을 향했다.'],
    '11.3.niwa':['선반 아래 흙','5일 낮에 누가 뜰을 지났을까요?','imprint',
      '오래된 굽부터 찍고 화분과 시야를 짚어요.','겹쳐진 굽의 선은 어느 쪽에서 끊기나요?','아침에 찍힌 굽 위에는 경찰 구두뿐이다. 뜰에서는 벽감 안도 보이지 않았다.'],
    '16.8.doors':['담 너머의 지붕','서쪽부터 세면 책방과 과자 가게 문은 몇째인가요?','alley',
      '맞은편 셋집을 짚고, 책방 문과 빨래대가 보인 문을 표시하세요.','셋집 하나의 폭과 뒷문 하나의 폭이 같은지 보세요.','맞은편의 셋집과 지붕의 빨래대가 두 문을 가려냈다.'],
    '16.9.accuse':['격자 너머의 옷','두 증언이 다 맞다면, 어떤 옷과 지문이 한 사람을 가리키나요?','fabric',
      '두 점에 비친 색을 보며 줄 폭을 맞추고, 지문과 옷 주인을 짚으세요.','서로 다른 색이 보이는 폭이 여럿이에요. 실측한 옷과 견주세요.','두 기억이 모두 옳다는 가정 아래 한 이름이 남았다. 그 가정은 믿어도 될까?'],
    '02.3.third':['불씨와 열쇠','엘리너가 열쇠를 주운 곳과 띠가 묻힌 때를 짚으세요. 무슨 종이였고 말소리는 어디서 샜나요?','ash',
      '왼쪽은 띠가 묻힌 층, 오른쪽은 열쇠 자리예요.','묻힌 순서를 살펴요.','타다 만 편지 위로 석탄과 열쇠가 떨어졌다. 둘은 함께 버려지지 않았다.'],
    '02.5.telegram':['봉투의 귀퉁이','고백서와 가루는 어디서 왔을까요? 종이와 필체, 메리의 부탁도 확인하세요.','parcel',
      '고백서는 윗줄, 가루는 아랫줄로 옮겨요. 물건과 출처를 차례로 짚어도 돼요.','남은 종이 귀퉁이와 짐을 견줘요.','고백서와 가루는 한 봉투에 들어왔다. 메리의 부탁은 따로 부친 편지에 있었다.'],
    '08.1.sabo':['들썩이는 판','어느 판이 왜 들릴까요?','attic',
      '판을 누르고 몸을 옮겨요.','여러 번 밀어도 무게가 같았나요? 판이 젖혀지면 무엇이 어디로 굴러갈까요?','판이 기울자 위에서 돌이 굴렀다. 베개 자리에서 비키길 잘했다.'],
    '08.3.knot3':['옹이의 단면','옹이에 내린 끈은 어디에 닿나요?','knot',
      '왼쪽 단면에 옹이를 끼워요.','아래에서 더 좁아지는 구멍을 옹이 윗부분이 지날까요? 끈은 어느 쪽으로 기울었나요?','옹이는 턱에 걸려 멎었다. 구멍을 지난 끈은 잠든 얼굴 위로 곧장 드리워진다.'],
    '16.1.when':['찻집의 잔','첫 잔을 받던 때는 몇 시였고, 격자 틈은 밝았나요?','cups',
      '빈 잔 수만큼 시간을 거슬러 간 뒤, 격자에 당시의 빛을 맞추세요.','방금 받은 잔까지 비운 잔으로 셌나요?','빈 잔 셋이 사라지자 첫 잔이 놓이던 시각과 격자 틈의 불빛이 떠올랐다.'],
    '04.2.where':['가려진 시야','닫힌 침실을 어디서 봤을까요? 닮은 소설 장면도 찾아요.','sight',
      '눈을 옮긴 뒤 권말 광고의 줄거리와 맞춰요.','그 밤 방 안에서 보인 작은 물건까지 구별할 수 있나요?','빛이 통할 틈과 이야기 속 장면이 겹친다.'],
    '04.8.owner':['기슭의 흐름','누가 단추를 잃었고 시신은 어디서 떠내려왔나요?','stream',
      '잃어버릴 때의 주인을 고르고 강에서 출발점을 짚어요.','노인이 말한 교각의 어느 쪽으로 흐를까요? 장갑을 처음 낀 날과 받은 날도 구별해요.','장갑은 주인을 바꿨고 물살은 발착소로 이어졌다.'],
    '04.9.means':['사진 대조','언제 알았을까요? 본명과 필체의 출처도 찾아요.','plate',
      '경계를 밀어 같은 획에 빛을 비춰 보세요.','인쇄 때 생긴 자국이라면 같은 호의 같은 획에는 무엇이 남아야 할까요?','같은 사진 위에 서로 다른 자국이 남아 있다.'],
    '16.3.shoji':['문지방','격자를 닫은 곳은 어디며 그 뒤 문을 지났을까요?','screen',
      '사람을 손잡이 쪽에 놓고, 문을 밀 때 날개를 살펴보세요.','격자살만 움직일 때와 문짝을 밀 때 중 어느 쪽이 날개에 닿나요?','안방에서 격자만 닫으면 문지방의 나방 날개가 그대로 남는다.'],
    '16.6.routes':['퇴로','흔적을 해치지 않고 빠져나갈 수 있는 길은 어디인가요?','exits',
      '지나면 흔적이 깨질 길만 막고, 아직 가능한 길은 이으세요.','길이 열렸다는 사실과 사람이 지나갔다는 증거는 달라요.','날개와 먼지가 그대로라면 두 길은 제외된다. 남은 길은 더 살펴야 한다.'],
    '16.7.nikai':['지붕 너머','앞뒤 창에 흔적이 있나요? 어느 지붕에서 퉁소가 울렸나요?','roof',
      '앞 창의 격자와 뒤 창의 기와를 맞추고 소리가 난 지붕을 짚으세요.','창 앞에서 본 방향과 길 건너에서 본 방향을 구분하세요.','녹과 그을음이 그대로다. 소리가 난 지붕에서는 그 길이 보인다.'],
    '02.1.gryce1':['서재 약도','쏜 자리에서 출구까지 이으세요. 권총을 어떻게 처리했고, 집을 얼마나 알았을까요?','study',
      '동그라미와 네모를 차례로 짚거나 이어요.','등받이와 마지막으로 잠긴 문을 살펴요.','약실에 그을음이 있는데 탄은 가득하다. 총신을 닦고 다시 장전한 뒤 밖에서 문을 잠갔다.'],
    '04.12.excl':['이사 기록','기자들이 찾아오기 전에 살던 두 곳은 어디인가요?','pins',
      '이사 순서대로 핀을 빼요. 다시 누르면 돌아와요.','모양만 보지 말고, 편지만 오간 시기와 기자들이 드나든 시기를 대조해 보세요.','남은 주소에 붉은 실을 둘렀다.'],
    '04.11.days':['달력','장갑을 건넨 날부터 청소한 날까지 며칠이 지났나요?','calendar',
      '두 날짜를 차례로 짚어요. 첫날은 0일이에요.','출발한 날까지 하루로 셌나요? 달이 바뀌는 경계도 확인해 보세요.','두 날짜 사이에 빈 시간이 남는다.'],
    '04.11.planted':['단추의 행방','단추가 떨어진 때와 놓인 때를 따져 보면 우연일까요?','button',
      '위에 떨어진 때, 아래에 놓인 때를 짚고 이유를 골라요.','처음 떨어진 때와 물청소를 지난 때를 나눠 보세요. 그동안 단추는 어디에 있었을까요?','청소를 사이에 두고 단추의 행방이 비었다.'],
    '08.5.gaku':['나흘의 기록','구멍에 든 밤은? 빗나간 최단 거리는?','mat',
      '중심에서 점까지 끌어요.','선은 구멍 한가운데서 시작해요. 거리를 재는 원과 처음 그려진 구멍을 구별해요.','나흘을 같은 자리에 포개도 입은 매번 옮겨 갔다. 첫날의 우연을 기약할 수는 없다.'],
    '11.1.genkan1':['문의 울림','손님이 택한 문과 여는 법은?','gate',
      '문을 들어 방울 소리로 초행인지 가려요.','길에서도 방울이 보였나요? 이웃이 들은 것과 견줘요.','바퀴가 뜨자 소리가 죽었다. 손님은 안쪽 방울을 미리 알았을지 모른다.'],
    '11.8.memo8':['반응 시간','‘새’에서 늦은 까닭과 평균 차이는?','trace',
      '왼쪽 최단 시간에 선을 맞춰 ○를 견줘요.','늦은 대답은 바로 앞 질문과, 가장 빠른 대답은 다른 묶음의 최단 시간과 견줘요.','사이토의 망설임은 다음 단어까지 이어졌다. 후키야는 사건에 얽힌 말에 오히려 빨리 답했다.'],
    '11.9.chosho9':['청취서','후키야는 언제 누구와 있을 때 병풍을 봤나요?','visit',
      '병풍이 온 뒤 비는 시간을 찾아 표에 짚어요.','강의와 귀가, 봉인 사이에 비는 시간을 견줘요.','강의가 끝난 뒤부터 사이토가 돌아올 때까지다. 그 집에 남은 두 사람이 드러났다.'],
    '11.9.wana':['병풍의 행방','병풍을 본 방과 날짜로 무엇을 물을까요?','fold',
      '병풍이 온 날과 그가 말한 방문일을 짚어요.','그날 방 안을 본 사람이라면 무엇을 기억할 수 있나요?','방문했다는 날에는 병풍이 없었다. 상처를 기억하는지 묻는 것만으로도 날짜가 드러난다.']
  };
  const key=(c,L)=>(c?.themeId||'').slice(0,2)+'.'+c?.n+'.'+L.id;
  const page=(c,L)=>pages[key(c,L)];
  const esc=v=>G.UI.esc(String(v));
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink='#352b24',blue='#174d50',teal='#3d7470',copper='#984525',parchment='#fff1cf',gold='#d39743';
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const dot=(x,y,r=4,f=copper,s=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
  const rect=(x,y,w,h,f=parchment,s=ink,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
  const line=(d,s=ink,w=2,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const word=(x,y,v,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="700" fill="'+c+'">'+esc(v)+'</text>';
  const marker=(x,y,v)=>dot(x,y,13,copper,parchment)+word(x,y,v,parchment);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const nearest=(points,x,y)=>points.reduce((a,p,i)=>{
    const d=Math.hypot(x-p[0],y-p[1]);return d<a.d?{d,i}:a;
  },{d:Infinity,i:-1});
  const row=(xs,y)=>xs.map(x=>[x,y]);
  const button=(id,v,cls='',extra='')=>'<button type="button" data-wp="'+id+'" class="'+cls+'" '+extra+'>'+v+'</button>';
  const umber='#855936';
  // The counter closes at the observed arrival time. Each tick is half a
  // serving. Keep the six old presets as shortcuts, not as snap points.
  const cupTime=Array.from({length:13},(_,tick)=>{
    const t=7*60+30+tick*5;
    return Math.floor(t/60)+'시'+(t%60?' '+t%60+'분':'');
  });
  const cupX=tick=>29+tick*21.75;
  const cupCount=tick=>['여섯 잔','다섯 잔 반','다섯 잔','네 잔 반','네 잔','세 잔 반','세 잔','두 잔 반','두 잔','한 잔 반','한 잔','반 잔','빈 잔 없음'][tick]||'—';
  // A reading may be changed by touching the diagram or by operating the
  // same part here. A verbal inference stays a separate, explicit choice.
  function part(i,title,value,choices,op='move',current=-1){
    const id=op+':'+i;
    return '<details class="wp-part" data-part="'+id+'">'+
      '<summary style="padding:9px 6px;border-bottom:1px solid #af9870;cursor:pointer">'+esc(title)+' · <b>'+esc(value||'—')+'</b></summary>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,7.1rem),1fr));gap:5px;padding:5px 0">'+
      choices.map((word,j)=>button(id+':'+j,esc(word),'','aria-pressed="'+(current===j)+'"')).join('')+'</div></details>';
  }
  // Keep fine adjustments on the instrument. Rebuilding the buttons while
  // scrubbing would move focus and lose a second rapid tap on mobile.
  function gauge(out,key,top,bottom,first=false,last=false){
    if(!out.firstElementChild?.matches('.wp-gauge')){
      // The tea readout counts cups, so adding a serving moves the time
      // earlier. The clock readout, in contrast, advances the hand.
      const step=(n,label)=>button(key+':'+(key==='cupStep'?-n:n),
        '<span aria-hidden="true" class="wp-sign'+(n>0?' wp-plus':'')+'"></span>',
        'wp-nudge','aria-label="'+label+'"');
      out.innerHTML='<div class="wp-gauge">'+step(-1,key==='chime'?'이전 종':'반 잔 덜기')+
        '<span><b></b><span></span></span>'+step(1,key==='chime'?'다음 종':'반 잔 더하기')+'</div>';
    }
    const [dec,record,inc]=out.firstElementChild.children;
    dec.disabled=first;inc.disabled=last;
    [top,bottom].forEach((s,i)=>{
      const e=record.children[i];
      if(e.textContent!==s){e.textContent=s;G.Typeset?.apply(e)}
    });
  }
  // Use one coordinate system from contact to release. When a live
  // reading changes height, the scale must not slide under the finger.
  const spot=(svg,e,ptr)=>{
    const matrix=ptr?.matrix||svg.getScreenCTM();
    if(!matrix)return {x:-1,y:-1};
    const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
    const at=p.matrixTransform(matrix.inverse());
    if(ptr&&e.pointerType==='touch'&&!ptr.dragged&&at.x>=0&&at.x<=320&&at.y>=0&&at.y<=192){
      if(Math.hypot(p.x-ptr.x,p.y-ptr.y)<5)return ptr.start;
      ptr.dragged=true;
    }
    return at;
  };
  // Keep the original touch target alive while its artwork changes. The
  // inserted ink is decorative, so the stationary SVG receives the stroke.
  const artwork=(svg,ink)=>{svg.innerHTML='<g pointer-events="none">'+ink+'</g>'};
  const anchor=(svg,current)=>svg.addEventListener('touchmove',e=>{
    const p=current(),finger=e.touches[0];
    if(p&&finger&&e.touches.length===1&&e.cancelable&&Math.hypot(finger.clientX-p.x,finger.clientY-p.y)>=5)e.preventDefault();
  },{passive:false});
  const begin=(svg,e,before)=>{
    svg.setPointerCapture(e.pointerId);
    return {id:e.pointerId,x:e.clientX,y:e.clientY,before,matrix:svg.getScreenCTM(),start:spot(svg,e)};
  };
  // A preview never invokes a choice, opens a tray or persists a draft.
  function preview(tool,i,value,index){
    const part=tool.querySelector('details[data-part$=":'+i+'"]');
    if(!part)return;
    const current=part.querySelector('summary b'),caption=value||'—';
    if(current&&current.textContent!==caption){
      current.textContent=caption;
      G.Typeset?.apply(current);
    }
    part.querySelectorAll('button[data-wp]').forEach((el,n)=>{
      if(el.hasAttribute('aria-pressed')&&el.getAttribute('aria-pressed')!==String(index===n))el.setAttribute('aria-pressed',String(index===n));
    });
  }
  function present(tool,html){
    const active=tool.contains(document.activeElement)?document.activeElement:null;
    const pressed=active?.dataset.wp,head=active?.closest('details')?.dataset.part;
    const old=Array.from(tool.querySelectorAll('details[open]'),el=>el.dataset.part);
    const scroll=tool.closest('.wp-column'),y=scroll?.scrollTop;
    tool.innerHTML=html;
    for(const el of tool.querySelectorAll('details'))if(old.includes(el.dataset.part))el.open=true;
    if(pressed)tool.querySelector('[data-wp="'+pressed+'"]')?.focus({preventScroll:true});
    else if(head)tool.querySelector('[data-part="'+head+'"] summary')?.focus({preventScroll:true});
    if(scroll&&y)scroll.scrollTop=y;
  }
  function manual(id,perform,pick){
    const [op,n,arg]=id.split(':');
    if(op==='move')perform(+n,+arg);
    if(op==='set')pick(+n,+arg);
  }
  // Resolve after the gesture, never at render. Input history is the only
  // source of the point being reconsidered. It is not a correctness signal.
  function contrast(before,v,labels,question){
    const old=before?JSON.parse(before).v||[]:[];
    const i=Math.max(0,v.findIndex((x,i)=>x!==old[i]));
    const topic=(labels[i]||'기록').replace(/[.。]$/,'');
    return topic+' · '+v[i]+' · '+question;
  }
  const sentries=[41,120,200,279],rooms=[60,160,260];
  const guards=['문지기','석축','하녀'], passages=['헛간 담','정문','강가','부엌문'];
  const watchNext=m=>guards.findIndex((_,i)=>m.sealed[i]==null);
  const plank=i=>28+i*44, street=[39,99,159,219,279], upper=i=>28+44*i;
  const widths=['5푼','1치','1치 5푼','2치','2치 5푼','3치'];
  const layers=['작업화','게다','구두'];
  const orderForBoot=[[0,1,2],[1,0,2],[1,2,0]];
  const monthDay=d=>'7월 '+d+'일';
  const dayAt=s=>+(s?.match(/^7월 (\d+)일$/)?.[1]||0);
  const marked=(m,i)=>m.stones?.includes(i);
  // Measured values between the old menu entries are valid hypotheses too.
  // Source numbers use the same units as the player's documents. Drawing a
  // diagram never accesses lock.answer. An unsupported measurement is still
  // a well formed hypothesis and survives a close/reopen.
  const railDepart=[-12,12,41,80,112];
  const hhmm=m=>Math.floor((m+1080)/60)+':'+String((m+1080)%60).padStart(2,'0');
  const bridge=m=>m===65?'1시 넘어':m===60?'1시':m?'12시 '+m+'분':'12시';
  const bridgeTime=Array.from({length:14},(_,i)=>bridge(i*5));
  const pinTime=i=>[104+Math.sin(i*Math.PI/6)*49,96-Math.cos(i*Math.PI/6)*49];
  const saleLabels=[[25,5],[20,4],[15,6]];
  const lengthScale=[10,15,20,25,30],widthScale=[2,3,4,5,6,7];
  const scaleLabel=(a,b)=>a+'푼 × '+b+'푼';
  const slipNumbers=[33,15,44,44,7,12,33,2,47];
  const slipRows=['이','로','하','니','호','헤','토','치','리','누','루','오','와','카','요','타','레','소','쓰','네','나','라','무','우','이','노','오','쿠','야','마','케','후','코','에','테','아','사','키','유','메','미','시','에','히','모','세','스'];
  const looseLetters=[2,7,9,12,15,19,22,33,41,44,46,47];
  const dash=v=>v||'—';
  const attic=['t_toko','t_kyodai','t_mid_w','t_bed_nw','t_kozukue','t_cor_w','t_shed',
    't_hatch','t_tansu','t_mid_e','t_clock','t_futon','t_cor_e','t_kitchen'];
  const lookup=[[8,1,0],[4,11,10],[6,13,12]];
  const atticPoint=n=>[24+n%7*45,n<7?156:75];
  const dustIds=[['t_tansu','t_kyodai','t_toko'],['t_kozukue','t_futon','t_clock'],['t_shed','t_kitchen','t_cor_e']];
  const waypoints=[[[75,33],[245,33]],[[40,96],[120,96],[200,96],[280,96]],[[55,161],[162,161],[264,161]]];
  const destinations=[['가게','부엌'],['가게','부엌','위층','담'],['큰길','지붕','안쪽']];
  const objects=['손수건 놓침','봉투 챙김','열쇠 숨김','띠 버림','고백서 작성','총 쏨'];
  const disguises=['머리와 솜','안경','금니','고약'];
  const contours=['얼굴선','속눈썹','덧니','점'];
  const dressings=[[68,26],[68,78],[68,130],[68,175]];
  const faceSpots=[[226,25],[226,79],[226,149],[185,110]];
  const cheekPoints=[[105,120],[57,120],[81,140]],realPoints=[[215,120],[263,120],[239,140]];
  const roomEdges=[[264,88],[53,95],[162,161],[165,27]];
  const mirrorLines=(indices,x,id,view)=>{
    // The drawing keeps its eye and tooth shapes independent of the order on the sketch pad.
    const j=[indices[0],[2,1,0][indices[1]],[1,0,2][indices[2]],indices[3]];
    const top=j[0]===0?dot(0,-53,17,ink):j[0]===1?dot(-33,-32,16,ink)+dot(33,-32,16,ink):j[0]===2?line('M-42 -21Q0 -89 42 -21',umber,11):'';
    const eyes=j[1]===1?dot(-16,-5,12,'#86654144')+dot(16,-5,12,'#86654144')+line('M-5 -5H5'):
      j[1]===0?each(2,n=>each(5,q=>line('M'+(-25+n*32+4*q)+' -6l-2 -6',ink,1.4))):'';
    return word(x,14,id)+line('M'+(x-55)+' 175l12 -18 15 -5h56l13 5 16 18',blue,1,teal)+
      line('M'+(x-19)+' 152l20 20 20 -20m-12 0l-17 22',parchment,2)+
      '<g transform="translate('+x+' 104)">'+top+
        line('M-40 -19Q-38 -62 0 -48Q40 -51 41 -9L34 23Q4 76 -32 25Z',umber,2,'#efd7ad')+
        line('M-39 -6Q-47 -59 -4 -53Q42 -56 41 -7L15 -31Q-4 -15 -35 -20Z',ink,1,ink)+
        line('M-26 -5q10 6 19 0M7 -5q10 6 19 0M1 0l-3 11 6 0',umber,1.8)+eyes+
        line('M-14 22Q1 18 14 22Q2 35 -14 22Z',copper,1.5,parchment)+
        (j[2]===0||j[2]===1?rect(4,21,6,7,j[2]===0?parchment:gold,umber):'')+'</g>'+
        view.map(([u,v],n)=>dot(u,v,j[3]===n?4:7,j[3]===n?ink:'none',j[3]===n?ink:umber)).join('');
  };
  const whorl=(x,y,style,shade)=>'<g transform="translate('+x+' '+y+')">'+
    each(7,n=>{
      const r=4+n*3;
      if(style===0)return '<ellipse cx="0" cy="0" rx="'+r+'" ry="'+(r*1.23)+'" fill="none" stroke="'+shade+'" stroke-width="1.5" transform="rotate(-22)"/>';
      if(style===1)return line('M-'+r+' 20V0A'+r+' '+r+' 0 1 1 '+r+' 0V20',shade,1.8);
      return line('M-21 '+(n*5-10)+'q21 -25 42 1',shade,1.5);
    })+'</g>';
  const fingerprints=['아케치','나','미상'];
  const printOwner=a=>a===0?null:a===1?0:a===2?1:a===3?2:a===4?3:null;
  const horizon=['산지기 방','철책','테라스','어둠'];
  const contact=['푹신함','단단함'],echo=['먹먹함','짧은 울림','긴 울림'];
  const sounds=[[0,0],[1,0],[1,1],[1,2]];
  const acoustic=(a,b)=>contact[a]+' · '+echo[b];
  const stampPoints=[[62,59],[159,59],[258,59]];
  const currentCase=k=>['lookingglass','corner','thumb','reach','timbre','express','dossier','dustline','pierclock','disguise','slip','caliper','passage'].includes(k);
  const moreValue=(k,i,x)=>k==='timbre'&&!i&&contact.some((_,a)=>echo.some((_,b)=>acoustic(a,b)===x))||
    k==='express'&&i===1&&x==='7시 52분'||
    k==='pierclock'&&i===3&&bridgeTime.includes(x)||
    k==='slip'&&i>0&&i<4&&x.length===3&&Array.from(x).every(z=>slipRows.includes(z))||
    k==='caliper'&&!i&&lengthScale.some(a=>widthScale.some(b=>x===scaleLabel(a,b)));
  const extraReading=(k,i,x)=>typeof x==='string'&&(
    moreValue(k,i,x)||
    k==='cups'&&i===0&&cupTime.includes(x)||
    k==='sailing'&&i===1&&dayAt(x)>=1&&dayAt(x)<=31&&monthDay(dayAt(x))===x||
    k==='fabric'&&i===0&&widths.includes(x)||
    k==='rafters'&&i===0&&x==='간격이 다름'
  );
  const plotOrder=[2,1,0,3]; // Synopsis button → original anthology entry (04.2).
  const addresses=['이케부쿠로','우시고메 기쿠이초','네기시','야나카 하쓰네초','닛포리 가나스기','간다 스에히로초','우에노 사쿠라기초','혼조 야나기시마초','무코지마 스사키초'];
  // Same diagram as the paper map in props/04-injuu.js, in map units.
  const pins=[[60,90],[95,250],[312,111],[282,164],[370,74],[332,282],[292,214],[490,248],[480,117]].map(([x,y])=>[x*.58+3,y*.57-10]);
  const ring=[4,8,7,5,6,1,0,3,2];
  const exits=[[40,90],[166,34],[280,90],[166,152]];
  const study=[[164,58],[245,59],[95,90],[39,55]];
  const doorways=[[28,14],[242,145],[68,121],[68,161]];
  const mats=[[177,122],[177,26],[153,122],[177,178]];
  const dayNames=['첫째','둘째','셋째','넷째'];
  const traceWords=['돈','화분','범죄','훔치다'];

  const html=()=>'<div class="wp-sheet"><div class="wp-column"><section class="wp-copy"><p class="wp-question"></p><p class="wp-notice" role="status"></p><div class="wp-readout"></div></section><div class="wp-tool"></div></div><section class="wp-board"><svg viewBox="0 0 320 192" role="img" aria-label="가설을 시험하는 모형"></svg></section></div><p class="lock-msg" role="status"></p>';
  function blocked(k,st){
    const seen=id=>!!st.seen?.[id],flag=id=>!!st.flags?.[id],has=id=>st.inv?.includes(id)||flag('got_'+id);
    const observed=(id,at)=>st.flags?.['observed:'+id]??seen(at);
    switch(k){
      case 'lookingglass':return !flag('talk')&&'진열장 앞에서 그 사람과 인사를 나눠요.';
      case 'thumb':return !(flag('dusted')&&has('techou')&&has('teigaku'))&&'손잡이에 가루를 묻히고 주임의 쪽지와 영수증을 살펴요.';
      case 'reach':return !has('kenshozu')&&'검증 약도를 펼쳐 방의 방향을 맞춰요.';
      case 'timbre':return !(flag('bin_dropped')&&(flag('ck1')||flag('ck2')||flag('ck3')))&&'병의 행방과 천장에 남은 흔적을 확인해요.';
      case 'corner':return !(has('say10')&&seen('buck')&&seen('spot'))&&'모퉁이 벽돌과 쓰러진 자리를 먼저 살펴요.';
      case 'express':return !(has('carnet')&&has('lnotes')&&(has('chaix')||flag('chaix.open')))&&'수첩을 보고 여관의 시간표를 탁자에 펼쳐요.';
      case 'dossier':return !has('report')&&'가방에서 그라이스의 보고서를 살펴요.';
      case 'dustline':return !flag('lit')&&!dustIds.slice(0,2).every(row=>row.some(id=>flag('pk.'+id.slice(2))))&&'손전등을 켜고 판자 위의 먼지를 살펴요.';
      case 'pierclock':return !(flag('p.talk')&&flag('o.talk'))&&'순경과 매표소 노인의 말을 먼저 들어요.';
      case 'disguise':return !seen('henso')&&'손수건 위 물건들을 살펴요.';
      case 'slip':return !(has('ango')&&has('goraku'))&&'분필 자국을 따라 쪽지를 찾고 놀이책을 대조해요.';
      case 'caliper':return !has('memo5')?'가방에서 선생의 메모를 확인해요.':
        !flag('r_knife')?(st.phase==='day'?'벤치에서 밤을 기다려요. 노점에 칼 정찰이 있어요.':'노점에서 칼 정찰을 읽어요.'):
        !flag('q_junsa')&&'순사에게 치와 푼을 물어요.';
      case 'passage':return !(has('doro')&&seen('vendor'))&&'부엌 문턱을 살피고 장수에게 말을 걸어요.';
      case 'sailing':return !((flag('glue_open')||flag('glued'))&&has('brown')&&has('register')&&has('cook'))&&'편지를 붙인 뒤 책상 서류와 쿡의 말을 대조해요.';
      case 'watch':return !(flag('s.lock')&&flag('m.note'))&&'천장에서 적은 수첩과 시즈코의 문단속 이야기를 살펴요.';
      case 'rafters':return !(seen('b1')&&seen('b4')&&seen('b7')&&flag('pk_chiyo')&&flag('pk_sugi'))&&'돌이 놓인 판을 찾고 밤에 모퉁이와 북쪽 틈을 살펴요.';
      case 'imprint':return !flag('tana_look')?'화분 선반 아래의 자국을 들여다봐요.':
        !flag('q_mizu')?'정원에 물 주던 때를 물어요.':!flag('garasu')&&'툇마루 유리문을 열고 안을 들여다봐요.';
      case 'alley':return !(seen('nagaya4')&&seen('d5'))&&'맞은편 셋집과 담 끝까지 지붕을 살펴요.';
      case 'fabric':return !(seen('bojima')&&flag('p2'))&&'옷을 살펴요. 같은 엄지에 먹을 다시 묻혀 방향을 바꿔 찍어요.';
      case 'cups':return !(seen('clock')&&observed('when','window')&&seen('empties')&&seen('waitress'))&&'창과 벽시계, 비운 잔을 보고 점원에게 물어보세요.';
      case 'ash':return !(has('key')&&has('strips_flat')&&flag('vent.heard'))&&'화격자를 뒤져 종이 띠를 펴고 말소리를 따라가세요.';
      case 'parcel':return !(has('confession')&&has('powder')&&has('yfrag')&&has('maryletter'))&&'고백서와 가루, 대야의 귀퉁이와 편지를 먼저 대조해요.';
      case 'attic':return !(flag('pushed')&&flag('weigh')&&flag('peek'))&&'벽장에 누워 판을 밀고 틈 안을 살펴요.';
      case 'knot':return !(flag('saw')&&flag('aimed'))&&'옹이구멍으로 내려다보고 끈을 늘어뜨려요.';
      case 'calendar':
      case 'button':return !(flag('m.ask')&&flag('a.ask'))&&'장갑과 대청소 날짜를 당사자에게 물어보세요.';
      case 'visit':return !(flag('fusuma_open')||seen('chosho'))&&'청취서를 펼쳐 마지막 진술을 확인해요.';
      case 'fold':return !(has('kashikin')&&has('kyojutsu')||flag('date4'))&&'장부와 앞선 진술을 함께 살펴요.';
      case 'sight':return !flag('s.house')&&'시즈코에게 그날 밤 집의 구조를 물어보세요.';
      case 'stream':return !(flag('d.when')&&flag('d.from'))&&'운전수에게 장갑을 언제 누구에게 받았는지 물어보세요.';
      case 'plate':return !flag('sn.light')&&'책상 위 화보가 잘 보이도록 빛의 방향을 바꿔 보세요.';
      case 'screen':return !(seen('shoji')&&observed('shoji','shoji'))&&'먼저 장지문의 문지방을 살펴보세요.';
      case 'roof':return !observed('nikai','uramado')&&'뒤창에서 지붕을 살펴보세요.';
      case 'pins':return !flag('map.pins')&&'지도에 주소 핀을 먼저 꽂아 보세요.';
      case 'mat':return !(has('techo')&&seen('tatami'))&&'나흘의 기록과 방바닥의 눈금을 먼저 살펴보세요.';
      case 'trace':return !seen('hyou')&&'탁자의 반응 시간 기록을 먼저 읽어 보세요.';
      case 'study':return !(seen('arm')&&seen('pdoor'))&&'의자와 통로가 어느 쪽을 향하는지 먼저 살펴보세요.';
      case 'gate':return !flag('q_koto')&&'그날의 소리를 기억하는 이웃을 찾아보세요.';
      case 'exits':return !(seen('itabei')&&seen('uramado'))&&'마당을 둘러싼 경계와 그 위쪽을 살펴보세요.';
    }
  }
  // Read the two numeric series from the actual table, not an answer key.
  function traceData(c){
    const temp=document.createElement('template');
    temp.innerHTML=c.stage.items?.rensou?.look||c.stage.props.find(p=>p.id==='hyou')?.look||'';
    const rows=Array.from(temp.content.querySelectorAll('table:last-of-type tbody tr'),r=>{
      const a=Array.from(r.cells),time=i=>Math.round(10*parseFloat(a[i]?.querySelector('b')?.textContent));
      const raw=a[1]?.textContent||'';
      return {n:Number(a[0]?.textContent),word:raw.replace('○','').trim(),event:raw.includes('○'),f:time(2),s:time(3)};
    });
    return [...new Map(rows.map(r=>[r.n,r])).values()].sort((a,b)=>a.n-b.n);
  }
  // Coordinates describe the current reconstruction, never the verdict.
  function experimentArt(k,idx,v,m,st){
    const plate=(x,y,w,h,caption,on)=>rect(x-w/2,y-h/2,w,h,on?blue:parchment,ink,5)+word(x,y,caption,on?parchment:ink);
    const chain=(points)=>points.map((p,i)=>!p?'':(i&&points[i-1]?line('M'+points[i-1]+'L'+p,copper,4):'')+marker(p[0],p[1],i+1)).join('');
    if(k==='lookingglass'){
      return rect(7,29,146,151,'#afc4b585',umber,3)+line('M24 61l28 -28M100 177l38 -38','#fff3d2',2)+
        rect(167,29,146,151,parchment,umber,3)+mirrorLines(idx,81,'유리 속',cheekPoints)+
        mirrorLines(idx,239,'마주 보면',realPoints);
    }
    if(k==='thumb'){
      return rect(7,20,306,78,ink,umber,16)+each(3,n=>whorl(...stampPoints[n],0,'#eee5ca'))+
        each(3,n=>m.mask&(1<<n)?rect(28+n*98,23,68,72,'#eac88660',gold,6)+
          (n===2?word(258,63,'?',parchment):whorl(...stampPoints[n],n,copper)):'')+
        each(3,n=>rect(20+n*98,105,84,80,m.mask&(1<<n)?'#daba86':parchment,umber,4)+
          (n===2?word(258,132,'?',umber):whorl(62+n*98,136,n,blue))+word(62+n*98,171,fingerprints[n]));
    }
    if(k==='reach'){
      // The sketch supplied by the room has north up. Its X is on the
      // tea-room side of the brazier, its folding screen to the north.
      const p=roomEdges[idx[0]],dir=(m.arm??0)*Math.PI/2;
      const xy=p?[clamp(p[0]+43*Math.sin(dir),7,313),clamp(p[1]-43*Math.cos(dir),7,185)]:null;
      const path=p?line('M'+p+'L'+xy,copper,3)+dot(...p,9,blue)+dot(...xy,5,copper):'';
      return rect(24,16,270,158,'#e3c996',blue)+rect(28,20,92,24,parchment)+word(74,32,'벽장')+
        rect(236,53,54,75,parchment)+word(263,86,'벽감')+
        line('M25 74V145M127 18H207M84 174H235',teal,6)+
        word(69,144,'다실')+word(166,34,'복도')+word(162,158,'장지문')+
        rect(151,88,22,22,umber)+word(163,126,'화로')+
        each(3,n=>rect(124+n*27,57,18,18,parchment))+
        line('M39 47L60 54L38 62L61 71',umber,4)+
        line('M47 89L59 101M59 89L47 101',copper,3)+path;
    }
    if(k==='timbre'){
      const a=m.surface,b=m.ring;
      let pulse='M18 46';
      for(let n=0;n<140;n++){
        const vol=a==null||b==null?0:(a?24:9)*Math.exp(-n/[7,25,60][b]);
        pulse+='L'+(18+2*n)+' '+(46+vol*Math.sin(n*(1+b*.45))).toFixed(2);
      }
      return rect(6,8,308,75,'#efe2bd',umber)+line('M16 46H302',umber,1)+line(pulse,blue,2)+
        each(2,n=>plate(82+156*n,111,147,39,contact[n],a===n))+
        each(3,n=>plate(55+105*n,162,99,39,echo[n],b===n));
    }
    if(k==='corner'){
      const upper=[[44,40],[275,42],[160,20],[162,64]],targets=[[283,127],[221,169],[171,115],[76,118]];
      const p=[[44,65],[275,63],[160,44],[136,76]][idx[0]],q=targets[idx[1]];
      const stone=rect(96,4,130,30,'#ccb48a',umber)+each(12,i=>line('M'+(97+11*i)+' 4v28',umber,1))+
        line('M93 7H228M93 30H228',ink,3)+rect(111,10,99,22,parchment,'none');
      const gate=rect(5,12,77,58,'#976942',ink)+line('M12 65V19H75V65M43 19V66',parchment)+rect(5,27,79,25,parchment,umber);
      const fence=each(6,i=>line('M'+(239+i*14)+' 12V67',teal,3))+line('M233 23H316M233 60H316',blue,3)+rect(244,30,62,22,parchment,'none');
      // The interrupted line is an attempted shot past the corner. The
      // footsteps trace the player's separate hypothesis from the struggle.
      const hidden=q&&q[0]>174;
      const ray=hidden?[170,161+(q[1]-161)*112/(q[0]-58)]:q;
      const footsteps=p&&q?'<path d="M221 166Q226 103 198 94Q172 87 111 75" fill="none" stroke="'+blue+'" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>':'';
      return stone+gate+fence+line('M24 96H300',umber,2)+line('M110 101H170V170H192',umber,8)+footsteps+
        each(4,j=>word(...upper[j],horizon[j]))+
        word(38,171,'망루')+word(112,178,'산탄')+word(267,174,'산지기')+word(279,110,'추격')+
        (p?line('M111 75L'+p,blue,3)+dot(...p,5,blue):'')+
        (q?line('M58 161L'+ray,copper,3)+dot(...ray,4,copper)+
          (hidden?'<path d="M'+ray+'L'+q+'" stroke="'+umber+'" stroke-width="2" stroke-dasharray="4 4"/>'+dot(...q,5,parchment,copper):''):'')+
        word(39,118,'빗나감')+word(135,114,'벽');
    }
    if(k==='express'){
      const n=v[1]==='7시 52분'?4:idx[1];
      return word(160,16,'별채에서 나온 때')+line('M40 42H280',blue,3)+
        each(16,i=>line('M'+(40+16*i)+' 34v'+(i%5?9:16),ink,i%5?1:2))+
        each(4,i=>word(40+80*i,64,hhmm(i*5)))+
        (m.leave==null?'':dot(40+16*m.leave,42,10,copper))+
        line('M10 88H310M10 134H310',umber,2)+each(5,i=>{
          const x=36+i*62;
          return plate(x,111,58,36,hhmm(railDepart[i]),i===n)+word(x,154,hhmm(railDepart[i]+55),blue);
        })+word(160,180,'기차 출발 ↓ 파리 도착');
    }
    if(k==='pierclock'){
      const q=bridgeTime.indexOf(v[3]);
      return dot(104,96,93,'#b3965e')+dot(104,96,88,parchment)+
        each(60,j=>'<g transform="rotate('+(6*j)+' 104 96)">'+line('M104 10v'+(j%5?4:9),umber,j%5?1:2)+'</g>')+
        each(12,i=>word(104+65*Math.sin(i*Math.PI/6),96-65*Math.cos(i*Math.PI/6),i*5,blue))+
        (q<0?'':line('M104 96L'+pinTime(q%12),copper,4)+dot(104,96,5,ink))+
        word(263,24,'둑길')+line('M263 44V150',umber,3)+dot(263,44)+dot(263,150)+
        plate(263,96,102,50,'1시 넘어',q===13);
    }
    if(k==='caliper'){
      const scale=(y,values,n,name)=>word(160,y,name)+line('M32 '+(y+35)+'H288',ink,3)+
        values.map((v,i)=>{const x=32+i*256/(values.length-1);return line('M'+x+' '+(y+23)+'v24')+word(x,y+63,v+'푼')}).join('')+
        (n==null?'':line('M25 '+(y+35)+'H'+(32+values.indexOf(n)*256/(values.length-1)),copper,6)+
          rect(27+values.indexOf(n)*256/(values.length-1),y+20,10,30,blue,ink));
      return scale(17,lengthScale,m.len,'날 길이')+scale(110,widthScale,m.breadth,'날 폭');
    }
    if(k==='dustline'){
      // Rotate the actual 2 × 7 ceiling plan so that north is left. A
      // break, a board with no crack and a resting spot are not the same.
      const caps=['벽감','경대','','','책상','','헛간','','옷장','','괘종','발치','복도','부엌'];
      const cells=each(14,j=>{
        const x=3+j%7*45,y=j<7?110:29,id=attic[j];
        const visited=st.flags['pk.'+id.slice(2)]||(st.flags.lit&&st.seen[id]);
        const grain=each(9,n=>line('M'+(x+3)+' '+(y+3+n*8)+'q9 -3 19 0t18 0','#996f47',.55));
        const dust=each(35,n=>dot(x+3+(n*17+7*j)%38,y+4+((n*j+23)*17+n)%64,.8,'#fce7b5','none'));
        const crack=visited&&[1,4,8,11,12].includes(j);
        const path=visited&&[3,4,5,6,8,9,10].includes(j);
        const trace=path?line('M'+(x+5)+' '+(y+27)+'l29 12m-21 3l23 9','#976337',4):'';
        const opening=visited&&(j===6||j===7)?line('M'+(x+5)+' '+(y+50)+'l32 -13v14Z',ink,1,'#684121'):'';
        return rect(x,y,43,75,visited?'#dbbd8a':'#ceae7f',umber)+grain+dust+
          (crack?line('M'+(x+12)+' '+(y+26)+'l16 27',ink,2):'')+trace+opening+
          (caps[j]?rect(x+1,y+1,41,21,parchment,'none')+word(x+21,y+11,caps[j]):'');
      });
      const pts=idx.map((j,i)=>j<0?null:atticPoint(lookup[i][j]));
      return cells+chain(pts)+word(160,14,'북  ←　들보　→  남',blue);
    }
    if(k==='passage'){
      const p=waypoints.map((ps,i)=>ps[idx[i]]||null);
      return line('M12 188L112 126V188Z','#a97830',1,'#cea55377')+line('M0 61H320M0 122H320',umber)+
        waypoints.map((ps,i)=>ps.map(([x,y],j)=>plate(x,y-9,i===1?70:92,28,destinations[i][j],idx[i]===j)).join('')).join('')+
        chain(p.map(pt=>pt&&[pt[0],pt[1]+13]));
    }
    if(k==='dossier'){
      const selected=m.batch||[];
      return each(6,i=>{
        const x=54+(i%3)*106,y=35+Math.floor(i/3)*66;
        return plate(x,y-11,100,34,objects[i],selected.includes(i))+word(x,y+16,dash(v[i]),blue);
      })+each(4,i=>plate(41+79*i,161,76,45,['메리','엘리너','클래버링','하웰'][i],false));
    }
    if(k==='disguise'){
      const spot=(x,y)=>m.layer==null?'':dot(x,y,17,'#fdf2d92e',umber);
      const cover=(i,x,y)=>'<g transform="translate('+x+' '+y+')">'+[
        line('M-62 4Q-62 -21 -29 -16Q-8 -22 15 -17Q55 -20 62 8L54 25Q28 -1 0 3Q-39 6 -54 24Z',ink,2,ink)+
          each(6,n=>line('M-55 '+(1+n*2)+'Q-23 '+(-25+n*3)+' 46 '+(-2+n*2),umber,.9)),
        dot(-30,0,21,'#4d3726bd',ink)+dot(30,0,21,'#4d3726bd',ink)+
          line('M-54 -6l-12 -6M54 -6l12 -6M-10 0q10 -9 20 0',ink,3)+
          line('M-40 -10l7 -5m52 5l7 -5','#e0bf88',3),
        rect(-6,-6,12,12,gold,umber,2)+line('M-3 -4v7','#ffe9a1',2),
        line('M-16 -12L11 -16L16 11L-10 15Z',ink,1,'#332921')+
          each(5,n=>line('M-11 '+(n*4-8)+'l20 -2','#694b39',1))
      ][i]+'</g>';
      const portrait=line('M167 90Q143 8 219 8Q293 7 285 88L261 135H186Z',ink,1,ink)+
        line('M174 64Q174 22 226 21Q279 22 278 64L273 110Q268 145 238 167Q226 175 214 167Q181 148 177 110Z',umber,2,'#f3d7ad')+
        line('M183 66Q201 25 226 22Q259 34 277 70Q281 14 224 16Q173 17 173 75Z',ink,1,ink)+
        line('M180 68q13 -13 30 -4M242 64q17 -9 30 4M225 82l-7 32 9 2m-9 6q11 4 16 -1',umber,2)+
        each(2,n=>'<g transform="translate('+(196+n*60)+' 79)">'+
          line('M-15 1Q-2 -11 14 0Q-2 10 -15 1Z',ink,1.5,parchment)+dot(0,0,5,ink)+dot(-2,-2,1.4,parchment,'none')+
          each(6,j=>line('M'+(-13+j*5)+' -4l-3 -5',ink,1.3))+'</g>')+
        line('M205 145Q223 138 246 145Q227 165 205 145Z',copper,2,parchment)+rect(222,144,8,11,parchment,umber)+
        dot(185,110,3,ink)+each(7,j=>line('M'+(192+j*3)+' '+(136+j*3)+'l4 -5','#bf8a69',.65));
      return portrait+each(4,i=>plate(...dressings[i],128,34,disguises[i],m.layer===i))+
        each(4,i=>idx[i]<0?'':cover(i,...faceSpots[idx[i]]))+
        each(4,i=>spot(...faceSpots[i]));
    }
    if(k==='slip'){
      return each(9,i=>{
        const x=55+i%3*105,y=32+Math.floor(i/3)*64,n=slipNumbers[i];
        return plate(x-22,y,55,49,n,m.target===n)+word(x+23,y,dash(m.letters?.[n]),copper);
      });
    }
    return '';
  }
  function paint(k,idx,v,model,rows){
    const m=model,at=i=>idx[i],is=(i,s)=>v[i]===s;
    const bar=(x,y,w=50)=>rect(x,y,w,6,'#8b6540');
    const person=(x,y)=>dot(x,y-11,9,blue,parchment)+line('M'+(x-13)+' '+(y+11)+'q1 -18 13 -13q12 -5 13 13Z',blue,2,blue);
    const house=(x,y,w,h)=>rect(x,y,w,h,'#ead5a9')+line('M'+(x-4)+' '+y+'l'+(w/2+4)+' -15l'+(w/2+4)+' 15Z',ink,1,blue);
    const lattice=(x,y,w,h)=>rect(x,y,w,h,'#d7b87e')+each(8,j=>line('M'+(x+w*(j+.5)/8)+' '+y+'v'+h,blue,3));
    switch(k){
      case 'sailing':{
        // July of the year on the register begins on a Thursday. A seven-
        // column calendar can be read against Cook's weekday testimony.
        const day=dayAt(v[1]);
        return rect(4,1,312,190,'#dbc391',umber,4)+
          word(62,14,'1875. 7')+word(218,14,'입실 · 퇴실 · 출항',umber)+
          each(7,i=>word(31+43*i,36,'일월화수목금토'[i],blue))+
          each(31,i=>{
            const cell=i+4,x=31+(cell%7)*43,y=59+Math.floor(cell/7)*29,chosen=day===i+1;
            return rect(x-20,y-13,40,26,chosen?blue:parchment,'#976f46',2)+
              word(x,y-1,i+1,chosen?parchment:ink)+
              ([6,19,31].includes(i+1)?line('M'+(x-9)+' '+(y+10)+'h18',chosen?gold:copper,2):'');
          });
      }
      case 'watch':{
        const patched=m.sealed||[],roomsArt=each(3,i=>{
          const x=rooms[i],placed=at(1)===i;
          return rect(x-46,12,92,76,'#ead6ad',umber)+rect(x-46,9,92,9,i?'#8e5837':'#aaa294',ink)+
            (i?line('M'+(x-4)+' 9h8v9h-8Z',ink,1,ink)+line('M'+x+' 18l-24 40h48Z','#8144215a',1,'#8e552527'):'')+
            (placed?rect(x-21,22,42,36,blue,ink,4)+rect(x-14,26,28,11,'#ffedcb',umber,3):
              line('M'+(x-18)+' 52h36M'+(x-13)+' 47h26',umber,2))+
            word(x,73,['서양관','거실','침실'][i]);
        });
        return roomsArt+line('M12 114H308',umber,7)+each(4,i=>{
          const x=sentries[i],held=patched.indexOf(i);
          const figure=held===1?each(3,j=>rect(x-22+j*15,126,14,10,'#938d79',ink,1))+
            each(2,j=>rect(x-15+j*15,115,14,10,'#c6c1a7',ink,1)):
            held===2?person(x,133)+dot(x+6,113,4,ink)+line('M'+(x-7)+' 144l7 -13 7 13Z',parchment,1,parchment):
            held===0?person(x,133)+rect(x-11,111,22,6,ink,ink,1)+line('M'+(x-13)+' 117h26',blue,3):
            at(0)===i?person(x,133)+dot(x,117,7,gold):'';
          return rect(x-35,99,70,84,patched.includes(i)?'#d3b78a':'#f8edce',umber,3)+
            rect(x-18,106,36,45,'#c3996e',ink)+line('M'+x+' 107v43',ink,1)+
            figure+word(x,168,passages[i]);
        });
      }
      case 'rafters':{
        const stones=m.stones||[];
        return rect(6,8,308,176,'#5b412f',ink)+rect(8,12,304,25,'#ecd9ac',umber)+word(52,25,'북서쪽')+word(199,25,'오른쪽으로 한 간씩')+
          each(7,j=>{
            const x=plank(j),here=stones.includes(j);
            return rect(x-20,39,40,77,'#b08453',ink)+
              each(4,l=>line('M'+(x-15+l*10)+' 41q6 11 1 28t0 44','#70502c80',1))+
              (here?line('M'+(x-18)+' 78l4 -20 18 -9 13 6 2 22 -12 13 -20 -2Z',ink,2,'#a49d8b')+
                line('M'+(x-13)+' 61l13 -8 11 4','#f4eccb',3):'')+
              word(x,103,j+1,ink)+rect(x-20,121,40,58,m.home===j?blue:'#e4c69a',ink)+
              (m.home===j?rect(x-14,126,28,30,'#ddb67f',ink)+line('M'+(x-8)+' 134h16m-16 6h16',ink,2):'')+
              (here?word(x,167,['첫째','둘째','셋째'][stones.indexOf(j)],m.home===j?parchment:ink):'');
          });
      }
      case 'imprint':{
        const stack=m.pressed||[];
        const mark=(i,x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+') rotate('+[-12,58,11][i]+')">'+
          (i===1?rect(-34,-34,68,16,'#694429',parchment,2)+rect(-34,17,68,16,'#694429',parchment,2):
            line('M-20 -8Q-31 -54 0 -51Q27 -50 21 -10L15 22H-16Z M-15 27H15V43Q0 57 -15 43Z','#f5d2a4',2,i?'#322c26':'#735239')+
            (i===0?line('M7 -53L6 -32',parchment,4):each(5,j=>line('M-17 '+(-33+10*j)+'l17 7 17 -7','#b99166',2))))+'</g>';
        return rect(7,8,144,176,'#ac8256',ink,3)+each(57,i=>dot(10+i*37%137,13+i*53%160,1,'#5e3c21','#9c6a40'))+
          stack.map(i=>mark(i,79,95,1.44)).join('')+
          each(3,i=>rect(162,7+61*i,151,56,stack.includes(i)?'#d1bc95':parchment,umber,4)+mark(i,188,35+61*i,.48)+
          word(250,35+61*i,layers[i])+(stack.includes(i)?marker(297,35+61*i,stack.indexOf(i)+1):''));
      }
      case 'alley':{
        const x=street[at(0)],u=street[at(1)],h=upper(m.house);
        return rect(4,4,312,184,'#e4cba2',umber,4)+
          each(6,i=>{const w=upper(i);return rect(w-20,17,40,43,i===3?'#332e2a':'#fae8ab',ink)+
            each(4,j=>line('M'+(w-15+j*10)+' 19v38',umber,2))+line('M'+(w-20)+' 34h40',umber)+
            line('M'+(w-21)+' 17h42','#614636',5)+(i===m.house?dot(w,38,6,gold,blue):'')})+
          word(289,38,'셋집')+line('M50 82h220',umber,1)+
          each(5,i=>{const z=street[i];
            return rect(z-27,108,54,73,'#ad784a',ink)+
              (i===0?rect(z-17,115,34,65,'#82532f',ink):lattice(z-19,116,38,61))+
              rect(z-28,100,56,10,blue,ink)+(at(0)===i?marker(z,144,'책'):'');
          })+
          (x&&Number.isFinite(h)?line('M'+h+' 50L'+x+' 104',blue,4):'')+
          (u?line('M'+(u-20)+' 92V65M'+(u+20)+' 92V65M'+(u-20)+' 69h40',ink,3)+
            rect(u-16,69,23,22,'#f5e9cf',blue)+rect(u+8,69,11,15,copper,ink):'')+
          word(15,80,'서',ink)+word(306,80,'동',ink);
      }
      case 'fabric':{
        const j=widths.indexOf(v[0]),width=(j+1)*31;
        const eye=(x,end)=>line('M'+x+' 168L160 111 '+end+' 46',copper,2)+dot(x,169,11,'#f8f2cb',ink)+dot(x,169,5,blue);
        return rect(5,8,310,78,'#f5e8cd',ink,3)+
          (width?each(10,i=>{const x=8+i*width;
            return x<312?rect(x,10,Math.min(width,312-x),57,i%2?'#faedce':'#183842','#ad9770',0):''}):'')+
          each(10,i=>line('M'+(8+i*31)+' 66v'+(i%2?9:16),ink,2))+
          (width?line('M'+(8+width)+' 5v76',gold,4)+dot(8+width,34,8,gold,ink):'')+
          rect(5,103,149,16,'#875438',ink)+rect(166,103,149,16,'#875438',ink)+eye(55,191)+eye(265,129)+
          dot(129,46,6,copper,parchment)+dot(191,46,6,copper,parchment)+word(160,160,'5푼 간격');
      }
      case 'cups':{
        const tick=cupTime.indexOf(v[0]),start=tick<0?290:cupX(tick),on=at(1)===0;
        const cups=tick<0?0:(12-tick)/2;
        const stains=each(Math.ceil(cups),j=>{
          const x=290-(j+.5)*43.5;
          return dot(x,116,8,'none',umber)+dot(x,116,6,'none','#aa8458')+
            (cups-j<1?line('M'+x+' 108a8 8 0 0 1 0 16',teal,3):dot(x,116,4,teal));
        });
        const glass=(x,y,full)=>dot(x+13,y,5,'none',parchment)+dot(x+13,y,4,'none',umber)+
          dot(x,y,15,'#c29655')+dot(x,y,12,'#fbedd0')+dot(x,y,9,full?'#704633':'#ead9b4',umber)+
          (full?line('M'+(x-6)+' '+y+'h12',gold,2):'');
        return rect(7,6,306,98,'#4f4337')+
          rect(15,14,130,80,on?'#f6ca79':at(1)<0?'#a89778':'#253437',ink)+
          each(8,j=>rect(17+j*16,15,on?6:9,77,'#835334',ink))+
          line('M16 40H144M16 69H144','#60422d',4)+
          (on?each(4,j=>line('M'+(29+32*j)+' 75v15','#ffe6a3',3)):'')+
          each(3,j=>glass(185+j*46,29,false))+
          each(2,j=>rect(158+j*72,53,65,38,at(1)===j?blue:parchment,ink,4)+word(191+j*72,72,['빛','어둠'][j],at(1)===j?parchment:ink))+
          line('M29 143H290',umber,2)+each(13,j=>line('M'+cupX(j)+' 135v'+(j%2?8:18),umber,2))+
          line('M'+start+' 116H290M290 109V123',teal,2)+stains+
          glass(start,143,true)+
          word(42,178,'7시 반')+word(151,178,'눈금당 5분')+word(269,178,'8시 반');
      }
      case 'ash':{
        const y=[155,107,54][at(1)],u=[214,299,246,168][at(0)];
        return rect(7,5,131,181,'#5a4231')+rect(14,15,117,159,'#302b28')+
          rect(14,98,117,54,'#a49a87')+each(8,i=>dot(26+(i%4)*29,80-22*(i>>2),14,'#514b46'))+
          each(9,i=>line('M'+(19+i*13)+' 143v34',ink,6))+
          (y?each(4,j=>rect(32+j*20,y-8,12,22,'#ffe0ae',ink)):'')+
          word(71,32,'석탄',parchment)+word(73,133,'재')+
          rect(149,10,162,169,'#cdaa7e')+rect(194,16,76,97,parchment)+rect(218,27,40,23,teal)+
          rect(228,58,31,36,'#668c99')+rect(225,57,7,34,'#9dbfca')+rect(255,57,7,34,'#9dbfca')+
          word(230,130,'메리 방')+word(288,130,'복도')+word(216,159,'엘리너 방')+
          (u?dot(u,[19,84,92,156][at(0)],7,gold)+line('M'+u+' '+[19,84,92,156][at(0)]+'h12v6',ink,3):'');
      }
      case 'parcel':{
        const x=j=>[55,160,265][j];
        const paper=(u,v,w)=>rect(u-22,v-16,44,32,w,ink)+each(4,j=>line('M'+(u-17)+' '+(v-11+j*6)+'h32',teal,1));
        // The same x position means different things for the two objects.
        // Keep both rows labelled, including after placement or a restore.
        const letter=at(1)<0?[68,48]:[x(at(1)),98],powder=at(2)<0?[248,48]:[x(at(2)),146];
        const paths=[['작은 봉투','노란 봉투','직접 지님'],['벨든의 약','노란 봉투','집의 쥐약']];
        const selected=(i,j)=>at(i)===j||m.piece===i;
        return each(2,i=>each(3,j=>{
          const u=x(j),y=92+i*48;
          return rect(u-49,y,98,46,j===1?'#dfb854':parchment,selected(i+1,j)?teal:umber,4)+word(u,y+30,paths[i][j]);
        }))+word(68,15,'고백서')+word(248,15,'가루')+
          (at(1)<0?'':line('M68 28V48L'+letter[0]+' 89',teal,2))+
          (at(2)<0?'':line('M248 28V48L'+(powder[0]+48)+' 85V139H'+powder[0],umber,2))+
          '<g transform="translate('+letter.join(' ')+') scale('+(at(1)<0?1:.5)+')">'+
            paper(0,0,at(0)===1?'#b9d7df':'#fff2d2')+'</g>'+
          '<g transform="translate('+powder.join(' ')+') scale('+(at(2)<0?1:.6)+')">'+line('M-19 -5L-6 -15L18 -6L12 8L-14 8Z',ink,1,'#faf1e0')+line('M-18 -5L5 1L18 -6',umber,1)+'</g>';
      }
      case 'attic':{
        const x=at(0)<0?0:34+76*at(0),head=at(3)===1?82:260;
        return rect(3,4,314,184,'#dec6a1')+rect(4,5,312,72,'#473930')+
          each(4,j=>{
            const cx=45+76*j,right=at(0)===j&&j===3;
            return '<g transform="translate('+cx+' 63) rotate('+(right?-23:0)+')">'+
              rect(-35,-6,70,16,at(0)===j?'#d2a257':'#c8996a')+
              (j!==3?dot(-27,1,3,ink)+dot(27,1,3,ink):'')+'</g>';
          })+word(29,21,'북',parchment)+word(286,21,'남',parchment)+
          (x?line('M'+x+' 107v-25l-6 7m6 -7l6 7',copper,3):'')+
          (at(1)===2?dot(x||144,43,13,'#909393'):at(1)===0?line('M137 35q8 -21 15 0t16 0',gold,5):at(1)===1?line('M154 7v23m-9 -6v15h18V24',parchment,6):'')+
          rect(18,147,284,23,parchment)+rect(226,130,65,17,'#d3b683')+
          (at(3)<0?'':person(head,128))+
          word(61,159,'발치')+word(257,159,'베개');
      }
      case 'knot':{
        const tx=[286,208,163][at(3)],dy=at(2)===0?63:at(2)===1?28:5;
        return line('M6 29H49L64 67H6ZM112 29H84L69 67H112Z',ink,2,'#c79b60')+
          line('M51 '+dy+'h31l-10 28H61Z',ink,2,'#8f6141')+
          line('M120 20H307M120 34H307',umber,4)+dot(163,27,10,parchment)+
          rect(124,84,79,39,'#fef0d6',teal,10)+dot(163,99,17,'#dbb282')+dot(163,107,4,copper)+
          (tx?line('M'+tx+' 16V112',blue,3)+dot(tx,114,5,blue):'')+
          line('M5 128H313',umber,2)+
          each(3,j=>rect(8+104*j,136,96,49,j===at(0)?blue:parchment,ink,4))+
          dot(56,161,16,gold)+line('M47 141l-11 8m28 -8l11 8',ink,5)+
          rect(128,143,61,35,at(1)===0?ink:'#933b28',ink)+
          (at(1)===0?'':each(5,j=>line('M'+(138+j*10)+' 150v18',parchment,4)))+
          dot(263,160,17,'#ac7226')+line('M254 160h18m-9 -11v22',ink,3);
      }
      case 'screen':{
        const door=is(1,'있다')?82:0;
        const x=[39,133,274][at(0)];
        return rect(7,12,306,104,'#d6be8b')+rect(220,12,93,104,'#f9d790')+
          each(5,i=>line('M8 '+(26+i*20)+'H219','#aa8c5e',1))+rect(101,50,76,64,'#e8ce95')+
          line('M218 12V83',ink,7)+bar(225,62,22)+line('M218 21v55',gold,2)+word(53,30,'가게')+word(268,30,'안방')+
          each(3,i=>dot([39,133,274][i],85,13,parchment,teal))+
          (x?line('M'+x+' 85L'+(x<218?213:235)+' 65',copper,3)+person(x,78):'')+
          line('M18 173H302M18 181H302',ink,2)+lattice(17+door,125,114,48)+each(8,j=>line('M'+(28+door+j*14)+' 126v46',x===274?'#714d35':'#fdd67b',4))+
          '<g transform="translate(156 176) scale(1 '+(door ? .22 : 1)+')">'+line('M0 0q-18 -16 -12 -1q-6 11 12 1q18 12 12 -1q6 -15 -12 1',ink,1,gold)+'</g>'+
          line('M239 149h53m-9 -7l9 7l-9 7',teal,3);
      }
      case 'exits':{
        return rect(84,56,151,72,'#dcc499')+word(159,87,'안방')+
          exits.map(([x,y],i)=>{
            const open=is(i,'열려 있다'),horizontal=i===0||i===2;
            const lineTo='M'+(horizontal?(i===0?120:204):166)+' '+(horizontal?90:(i===1?65:116))+'L'+x+' '+y;
            return line(lineTo,'#b79563',10)+(open?line(lineTo,blue,4):'')+dot(x,y,17,parchment,ink)+
              (at(i)<0?word(x,y,'?'):open?dot(x,y,9,'none',blue):line('M'+(x-8)+' '+(y-8)+'l16 16m0 -16l-16 16',copper,3))+
              word(x+(horizontal?0:55),y+(horizontal?33:0),['장지문','마당 담','뒷문','2층'][i]);
          }).join('');
      }
      case 'roof':{
        const x=[38,100,220,282][at(2)];
        return each(5,j=>house(13+j*60,43,54,45))+each(5,j=>word(40+j*60,67,['국수','버선','책방','시계','과자'][j]))+
          (x?line('M160 140L'+(x-20)+' 27h40Z',copper,1,'#b668363d')+dot(x,27,6):'')+
          (is(0,'뜯겼다')?rect(12,112,120,65):lattice(12,112,120,65))+
          rect(186,112,122,65,'#9a9c8e')+each(7,j=>line('M'+(194+j*17)+' 113v64',ink,2))+
          (is(1,'자국 있다')?line('M201 134h34m-34 8h34m26 18h35m-35 8h35',copper,5):'')+
          line('M160 163V103l-6 10m6 -10l6 10',blue,3);
      }
      case 'study':{
        const start=study[at(0)],end=doorways[at(2)];
        return rect(7,12,144,128)+rect(151,33,60,45)+rect(211,15,100,123)+
          rect(32,36,77,39,teal)+rect(117,41,21,31,'#845431')+line('M139 39v35',ink,5)+
          line('M150 42v28m61 -28v28M17 12h26M51 139h32M227 139h32',parchment,5)+
          word(67,105,'서재')+word(258,102,'침실')+word(170,173,'복도')+
          (start?line('M128 57L'+start.join(' '),copper,3):'')+
          (end?line('M'+(start||[129,57]).join(' ')+'L'+(start?.[0]>200&&at(2)!==1?'178 57L':'')+(at(2)===1?'242 57L':'')+end.join(' '),blue,3):'')+
          study.map(([x,y],i)=>dot(x,y,7,i===at(0)?copper:parchment)).join('')+
          doorways.map(([x,y],i)=>rect(x-6,y-6,12,12,i===at(2)?blue:parchment)).join('');
      }
      case 'pins':{
        const left=ring.filter(i=>!v.includes(addresses[i]));
        return each(10,i=>line('M'+(25+i*31)+' 3v185','#bba47a',1))+each(6,i=>line('M5 '+(22+i*31)+'h310','#bba47a',1))+
          line('M135 0Q148 89 117 126T125 193','#819e9a',7)+
          line('M'+left.map(i=>pins[i].join(' ')).join('L')+'Z',copper,2,'#98452512')+
          pins.map(([x,y],i)=>v.includes(addresses[i])?dot(x,y,8,parchment,ink)+line('M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12',copper,2):marker(x,y,i+1)).join('');
      }
    }
    return secondary(k,idx,v,model,rows);
  }
  function secondary(k,idx,v,m,rows){
    const at=i=>idx[i];
    switch(k){
      case 'sight':{
        const from=[[146,32],[276,56],[138,165],[25,118]],to=[[146,104],[204,86],[141,134],[56,110]];
        const p=from[at(0)],q=to[at(0)];
        return rect(6,142,308,39,'#c4ab7b')+rect(76,65,125,68,'#efdba6')+rect(234,32,78,102,'#d8cbb1')+
          line('M59 73L134 16L216 73',blue,6)+line('M77 68H137M154 68H202M78 134H202M234 85H311',ink,4)+
          line('M235 26H312M56 70V137M201 70V131',ink,5)+word(273,111,'서양관')+word(101,86,'일본관')+
          line('M146 115v15m-8 -5h16',ink,4)+dot(146,108,6,ink)+
          (p?line('M'+p.join(' ')+'L'+q.join(' '),gold,7):'')+
          from.map(([x,y],j)=>dot(x,y,13,j===at(0)?blue:parchment)+dot(x,y,6,j===at(0)?parchment:blue)).join('');
      }
      case 'stream':{
        const sources=[[93,32],[224,32],[93,158]];
        const paths=['M93 32Q79 94 42 111','M224 32Q200 97 244 172','M93 158L90 189'];
        return rect(30,2,260,188,'#abc2b4',teal)+each(6,j=>line('M'+(44+j*44)+' 9q-14 35 1 81t3 85',teal,1))+
          line('M41 111H14V83',ink,8)+rect(148,83,31,25,'#896844')+word(162,69,'교각')+
          word(52,71,'발착소')+line('M159 136v39l-8 -9m8 9l8 -9',blue,3)+
          (at(1)<0?'':line(paths[at(1)],copper,5))+
          sources.map(([x,y],j)=>dot(x,y,12,j===at(1)?copper:parchment)+word(x,y,j+1,j===at(1)?parchment:ink)).join('');
      }
      case 'plate':{
        const x=m.light??160,copy=m.compared;
        // A diagram of pressure and ink, not a transcription of the document.
        const strokes='M36 72l47 -8m-28 -8l-2 52q30 -22 37 1m7 -35q20 -26 33 8l-18 32m31 -47l26 3m-19 14l24 4m-22 -37l5 66m31 -51l60 19m-56 30l37 -53m27 2l18 29l-31 24';
        return rect(6,8,308,176,'#e6d9b8')+each(10,j=>line('M'+(24+j*30)+' 42v92','#beaa81',1))+
          each(4,j=>line('M18 '+(43+j*30)+'H302','#beaa81',1))+
          '<defs><clipPath id="wp-lamp"><rect x="'+x+'" y="36" width="'+(313-x)+'" height="105"/></clipPath></defs>'+
          word(72,24,copy?'내 책':'정면광')+word(247,24,copy?'로쿠로의 책':'비스듬한 빛')+
          line(strokes,ink,3)+'<g clip-path="url(#wp-lamp)">'+rect(7,38,306,102,'#d5b479','none')+
          '<g transform="translate(1 4)">'+line(strokes,'#745232',6)+'</g>'+
          '<g transform="translate(0 2)">'+line(strokes,'#fff2ca',6)+'</g>'+line(strokes,ink,3)+'</g>'+
          line('M'+x+' 37v126',blue,3)+dot(x,160,13,blue)+line('M'+(x-6)+' 160h12',parchment,2);
      }
      case 'calendar':{
        const locate=d=>[18+(d%10)*31,19+Math.floor(d/10)*31];
        return rect(2,2,316,92,'#e5d7ac')+rect(2,95,316,94,'#d5dbbd')+
          each(60,j=>{
            const [x,y]=locate(j),pin=m.dates?.includes(j),between=m.dates?.length===2&&j>m.dates[0]&&j<m.dates[1];
            return (pin?dot(x,y,14,blue):between?dot(x,y,13,'#d6ac64','none'):'')+word(x,y,j%30+1,pin?parchment:ink);
          });
      }
      case 'button':
      case 'fold':{
        const buttonCase=k==='button';
        const a=buttonCase?[35,278][at(0)]:[58,160,262][at(1)],b=buttonCase?[125,278][at(1)]:[58,160,262][at(2)];
        return (buttonCase?
          word(76,20,'11월 28일')+word(219,20,'12월 25일')+line('M76 35V182M219 35V182',teal,1):
          each(3,i=>word(58+102*i,18,(i+3)+'일')+line('M'+(58+102*i)+' 33v141',teal,1)))+
          line('M15 73H305M15 149H305',ink,2)+
          (a&&b?line('M'+a+' 73L'+b+' 149',copper,3):'')+
          (a?(buttonCase?dot(a,73,17,blue)+dot(a-6,73,3,parchment)+dot(a+6,73,3,parchment):
            each(3,i=>rect(a-24+16*i,51+i%2*4,16,40,i%2?gold:'#dcc78b'))):word(160,58,buttonCase?'단추':'병풍'))+
          (b?(buttonCase?rect(b-25,140,50,16,blue)+dot(b,131,9,copper):
            line('M'+b+' 135v26m-11 -13h22',copper,6)+dot(b,131,8,copper)):word(160,134,buttonCase?'천장':'방문'));
      }
      case 'mat':{
        const r=[8,24,48,56][at(1)];
        return rect(8,6,304,180,'#e0ce9a')+each(38,j=>line('M'+(9+j*8)+' 7v178','#a39363',.7))+
          each(22,j=>line('M10 '+(10+j*8)+'h300','#b8a57a',.65))+
          line('M177 16V186M14 122H306',ink,1)+dot(177,122,8,blue,ink)+
        each(8,j=>line('M'+(177+j*8)+' 118v8',ink,1))+
          (r?dot(177,122,r,'none',copper)+line('M177 122h'+r,copper,3)+dot(177+r,122,5,gold):'')+
          mats.map(([x,y],i)=>dot(x,y,5,m.mark&(1<<i)?copper:parchment,ink)+word(x+(i===2?-18:21),y+(i===0?-22:0),i+1)+(m.mark&(1<<i)?line('M'+(x-6)+' '+(y-1)+'l5 6 10 -12',ink,3):'')).join('')+
          word(45,28,'북쪽')+line('M44 66V43l-5 6m5 -6l5 6',teal,2)+word(261,27,'한 눈 5푼')+word(261,48,'한 치 10푼');
      }
      case 'gate':{
        const x=[56,160,264][at(0)],lift=at(1)===1?10:0,shift=at(1)<0?0:70;
        return each(3,j=>rect(12+j*104,8,88,50,j===at(0)?blue:parchment)+word(56+j*104,33,['현관','부엌','툇마루'][j],j===at(0)?parchment:ink))+
          (x?line('M160 80L'+x+' 58',copper,3):'')+line('M12 174H308M12 180H308')+
          rect(29+shift,91-lift,125,70,'#dbbb83')+each(9,i=>line('M'+(38+shift+i*13)+' '+(92-lift)+'v67',blue,3))+
          dot(50+shift,167-lift,7,ink)+dot(131+shift,167-lift,7,ink)+
          line('M253 81v11l-14 24h28l-14 -24',ink,2,gold)+dot(253,119,3)+
          (at(1)===0?line('M230 95q-9 12 0 22m46 0q9 -10 0 -22m8 -7q15 20 0 36',copper,3):'');
      }
      case 'visit':{
        const i=at(0),j=at(1);
        return each(4,c=>word(68+70*c,22,['3일','4일 밤','5일','7일 뒤'][c]))+
          each(3,r=>word(19,62+48*r,['전','중','후'][r])+each(4,c=>{
            const x=68+70*c,y=62+48*r;
            return rect(x-32,y-21,64,42,c===i||j===r?'#b9cbb8':'#f6e9c6','#a88d5a')+
              (c===i&&r===j?dot(x,y,12,copper):'');
          }));
      }
      case 'trace':{
        const y=n=>173-(n-6)*12;
        const h=at(2)<0?null:y(6+at(2));
        const series=rows.filter(r=>!r.event);
        const related=rows.filter(r=>r.event);
        return rect(3,4,314,183,'#f5eacc')+
          each(6,j=>line('M34 '+y(6+2*j)+'H310','#b8985f',.7)+
            (j%2?'':word(17,y(6+2*j),((6+2*j)/10).toFixed(1))))+
          series.map((r,i)=>line('M'+(40+5*i)+' 177V'+y(r.f),teal,4)).join('')+
          related.map((r,i)=>{
            const x=164+20*i,j=traceWords.indexOf(r.word);
            return line('M'+x+' 177V'+y(r.f),j>=0&&at(3)===j?copper:blue,10)+dot(x,y(r.f),4,parchment,ink)+
              (j<0?'':word(x,44,j+1)+(at(3)===j?dot(x,44,10,'none',copper):''));
          }).join('')+
          word(84,21,'일반 낱말')+word(227,21,'○ 표시')+word(17,56,'초')+
          (h===null?'':line('M33 '+h+'H312',copper,2)+dot(308,h,5,gold));
      }
    }
  }
  function bind(root,c,L,state,action){
    const [title,question,k,tip,retry,finish]=page(c,L);
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const options=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    let initial=state.hand||state.draft;
    if(k==='cups'&&!initial?.some(Boolean)&&Array.isArray(state.trial187?.values)){
      const [count,period,light]=state.trial187.values;
      const interval=[60,45,30,20,15,10].indexOf(count*period*5);
      initial=[options(0)[interval],options(1)[1-light]];
    }
    const clean=a=>L.labels.map((_,i)=>options(i).includes(a?.[i])||extraReading(k,i,a?.[i])?a[i]:null);
    let v=clean(initial),m=state.wpTrial||{},pointer=null,inactive=false;
    // Older records store the measurement, not the positions. Restore what
    // the player specified and leave missing measurements unresolved.
    if(k==='watch'&&!Array.isArray(m.sealed)){
      const pos=options(0).indexOf(v[0]);
      m={...m,sealed:pos<0?[]:[0,1,2,3].filter(j=>j!==pos)};
    }
    if(k==='rafters'&&!Array.isArray(m.stones)){
      const stride=options(0).indexOf(v[0])+1,place=options(1).indexOf(v[1]);
      const stones=stride>0&&stride<=3?[0,stride,stride*2]:[];
      m={...m,stones,home:stones[place]??null};
    }
    if(k==='imprint'&&!Array.isArray(m.pressed))m={...m,pressed:orderForBoot[options(1).indexOf(v[1])]?.slice()||[]};
    if(k==='alley'&&m.house==null&&v[0])m={...m,legacy:true};
    if(k==='thumb'&&v[0]&&!m.mask)m={...m,mask:[1,2,3,4][options(0).indexOf(v[0])]};
    if(k==='timbre'&&v[0]&&m.surface==null){
      const pair=sounds[options(0).indexOf(v[0])];
      if(pair)m={...m,surface:pair[0],ring:pair[1]};
    }
    if(k==='express'&&v[1]&&m.leave==null)m={...m,legacy:true};
    if(k==='caliper'&&v[0]&&!m.len){
      const pair=saleLabels[options(0).indexOf(v[0])]||v[0].match(/\d+/g)?.map(Number);
      if(pair)m={...m,len:pair[0],breadth:pair[1]};
    }
    if(k==='slip'&&!m.letters){
      const letters={};
      for(let j=0;j<9;j++){
        const word=v[1+Math.floor(j/3)]?.split('(')[0],n=slipNumbers[j];
        if(word?.[j%3])letters[n]=word[j%3];
      }
      m={...m,letters};
    }
    const history=[],snapshot=()=>JSON.stringify({v,m});
    if(k==='plate')m={...m,compared:!!c.st.flags?.['sn.cmp']};
    const restore=s=>{const a=JSON.parse(s);v=clean(a.v);m=a.m||{}};
    if(state.wpPrevious?.to===snapshot())history.push(state.wpPrevious.from);
    // An existing routes draft may predate the upstairs-window requirement.
    let block=k==='exits' && v.some(Boolean) ? false : blocked(k,c.st);
    const rows=k==='trace'&&!block?traceData(c):[];
    if(k==='trace'&&(rows.length!==30||rows.some(r=>!Number.isFinite(r.f))||!traceWords.every(w=>rows.some(r=>r.word===w))))block='진단 기록표가 온전히 펼쳐지지 않았어요. 기록표를 다시 확인해 주세요.';
    q('.wp-question').textContent=question;
    const undo=document.createElement('button');
    undo.type='button';undo.className='btn wp-undo';undo.textContent='되돌리기';action.before(undo);
    action.textContent='추리 확인';
    const canEdit=()=>!block&&!inactive&&G.Play.cur===c&&root.isConnected;
    const index=()=>v.map((x,i)=>options(i).indexOf(x));
    function pick(i,j){v[i]=options(i)[j]??null}
    function pin(i){
      const x=addresses[i],a=v.filter(Boolean);
      if(a.includes(x))a.splice(a.indexOf(x),1);
      else if(a.length<2)a.push(x);
      else a[1]=x;
      v=clean(a);
    }
    function mark(i){
      m={...m,mark:(m.mark||0)^(1<<i)};
      pick(0,dayNames.filter((_,j)=>m.mark&(1<<j)).length-1);
    }
    function calendar(i){
      const prev=m.dates||[];
      m={...m,dates:prev.length!==1?[i]:[prev[0],i]};
      v=m.dates.length===2?[...String(Math.abs(m.dates[1]-m.dates[0])).padStart(2,'0')]:[null,null];
    }
    function alter(id){
      const [type,j]=id.split(':'),i=Number(j);
      if(k==='cups'&&type==='cupStep'){
        const tick=cupTime.indexOf(v[0]);
        v[0]=cupTime[clamp((tick<0?12:tick)+i,0,12)];return;
      }
      if(currentCase(k)){
        // Dispatch the same operation for diagram, voice-control tap and
        // keyboard. A stale dial action cannot overwrite a measurement.
        const a=+id.split(':')[2];
        const free={lookingglass:[0,1,2],reach:[1,2,3],timbre:[1,2,3],thumb:[1],corner:[2,3],express:[0,2,3],pierclock:[0,1,2],slip:[0,4],caliper:[1,2,3]};
        if(type==='set'&&free[k]?.includes(i)&&options(i)?.[a])pick(i,a);
        if(type==='cheek'&&k==='lookingglass')pick(3,i);
        if(type==='thumb'&&k==='thumb'){
          const mask=i===2?4:(m.mask&3)^(1<<i);
          m={...m,mask};const owner=printOwner(mask);
          if(owner==null)v[0]=null;else pick(0,owner);
        }
        if(k==='reach'){
          if(type==='place')pick(0,i);
          if(type==='arm')m={...m,arm:i};
        }
        if(k==='timbre'&&(type==='surface'||type==='ring')){
          if(type==='surface')m={...m,surface:i};
          else m={...m,ring:i};
          const j=sounds.findIndex(pair=>pair[0]===m.surface&&pair[1]===m.ring);
          v[0]=j>=0?options(0)[j]:m.surface!=null&&m.ring!=null?acoustic(m.surface,m.ring):null;
        }
        if(k==='corner'&&type==='path')pick(i,a);
        if(k==='express'){
          if(type==='leave'&&i>=0&&i<=15)m={...m,leave:i,legacy:false};
          if(type==='train'&&railDepart[i]!=null)v[1]=i===4?'7시 52분':options(1)[i];
        }
        if(k==='pierclock'&&type==='minute'&&bridgeTime[i])v[3]=bridgeTime[i];
        if(k==='caliper'&&(type==='length'||type==='breadth')){
          if(type==='length')m={...m,len:lengthScale[i]};
          else m={...m,breadth:widthScale[i]};
          const j=saleLabels.findIndex(([a,b])=>a===m.len&&b===m.breadth);
          v[0]=j>=0?options(0)[j]:m.len&&m.breadth?scaleLabel(m.len,m.breadth):null;
        }
        if(k==='dossier'){
          if(type==='bundle'&&objects[i]){
            const batch=m.batch||[];
            m={...m,batch:batch.includes(i)?batch.filter(j=>j!==i):[...batch,i]};
          }
          if(type==='assign'&&options(0)[i]&&m.batch?.length){
            for(const j of m.batch)pick(j,i);
            m={...m,batch:[]};
          }
        }
        if(k==='disguise'){
          if(type==='layer'&&disguises[i])m={...m,layer:i};
          if(type==='spot'&&contours[i]&&m.layer!=null){
            pick(m.layer,i);
            m={...m,layer:null};
          }
        }
        if(k==='slip'){
          if(type==='number'){m={...m,target:[...new Set(slipNumbers)][i]};return}
          if(type==='tile'&&slipNumbers.includes(i))m={...m,target:i};
          if(type==='letter'&&looseLetters.includes(i)&&m.target){
            const letters={...m.letters,[m.target]:slipRows[i-1]};
            m={...m,letters,target:null};
            for(let r=0;r<3;r++){
              const chars=slipNumbers.slice(3*r,3*r+3).map(n=>letters[n]);
              const t=chars.join('');
              v[r+1]=chars.some(x=>!x)?null:options(r+1).find(s=>s.split('(')[0]===t)||t;
            }
          }
        }
        if(type==='point'&&(k==='dustline'||k==='passage')&&i>=0&&i<3&&options(i)[a])pick(i,a);
        return;
      }
      if(type==='lamp')project((m.light??160)>100?30:290,89,{x:160,y:89});
      if(type==='july'&&i>=1&&i<=31)v[1]=monthDay(i);
      if(type==='close'){
        const next=m.sealed.slice(),old=next.indexOf(i),pending=watchNext(m);
        if(old>=0)next[old]=null;
        else if(pending>=0)next[pending]=i;
        else return;
        m={...m,sealed:next};
        pick(0,watchNext(m)<0?[0,1,2,3].find(x=>!next.includes(x)):-1);
      }
      if(type==='stone'||type==='room'){
        let {stones,home}=m;
        if(type==='room')home=home===i?null:i;
        else{
          // Moving a mark replaces the nearest stone. Leave the room marker where it was put.
        if(stones.includes(i))stones=stones.filter(x=>x!==i);
        else{
          const near=stones.reduce((u,p)=>Math.abs(p-i)<Math.abs(u-i)?p:u,Infinity);
          stones=[...(stones.length===3?stones.filter(x=>x!==near):stones),i].sort((a,b)=>a-b);
        }

        }
        m={...m,stones,home};
        const [p,q,r]=stones;
        if(stones.length!==3)v[0]=null;
        else if(q-p!==r-q)v[0]='간격이 다름';
        else pick(0,q-p-1);
        pick(1,stones.indexOf(home));
      }
      if(type==='layer'){
        const pressed=m.pressed.includes(i)?m.pressed.filter(x=>x!==i):[...m.pressed,i];
        m={...m,pressed};
        const at=pressed.indexOf(0);
        pick(1,pressed.length===3?at:-1);
      }
      if(type==='house')m={...m,house:i,legacy:false};
      if(type==='end'){pick(0,i);if(m.legacy)m={...m,legacy:false}}
      if(type==='rope')pick(1,i);
      if(type==='weave')v[0]=widths[i];
      if(type==='pin')pin(i);
      if(type==='mark')mark(i);
      if(type==='day')calendar(i);
      manual(id,perform,pick);
      if(type==='word')pick(3,i);
    }
    // Locate a physical part once, on contact. A pass over another track
    // cannot rewrite that track; crossing the rim cancels the entire preview.
    function project(x,y,start){
      const {x:s,y:t}=start,pt=(i,ps)=>pick(i,nearest(ps,x,y).i);
      switch(k){
        case 'lookingglass':alter('cheek:'+nearest(x<160?cheekPoints:realPoints,x,y).i);break;
        case 'thumb':alter('thumb:'+clamp(Math.floor(s/107),0,2));break;
        case 'reach':{
          const n=nearest(roomEdges,s,t).i;
          alter('place:'+n);
          if(Math.hypot(x-s,y-t)>15)alter('arm:'+((Math.round(Math.atan2(x-s,t-y)*2/Math.PI)+4)%4));
          break;
        }
        case 'timbre':
          if(t>=88&&t<138)alter('surface:'+(x>160?1:0));
          if(t>=138)alter('ring:'+clamp(Math.floor(x/106),0,2));
          break;
        case 'corner':{
          const n=t<96?0:1;
          const ends=[[[44,40],[275,42],[160,20],[162,64]],[[283,127],[221,169],[171,115],[76,118]]];
          const from=nearest(ends[n],s,t),to=nearest(ends[1-n],x,y);
          if((y<96)!==(t<96)&&from.d<32&&to.d<32){
            alter('path:'+n+':'+from.i);alter('path:'+(1-n)+':'+to.i);
          }else alter('path:'+n+':'+nearest(ends[n],x,y).i);
          break;
        }
        case 'express':
          if(t<=80)alter('leave:'+clamp(Math.round(((y>88?s:x)-40)/16),0,15));
          if(t>80||y>88)alter('train:'+clamp(Math.round((x-36)/62),0,4));
          break;
        case 'pierclock':{
          if(x>206){if(y>55&&y<137)alter('minute:13');break}
          const a=Math.atan2(x-104,96-y);
          if(Math.hypot(x-104,y-96)<13)break;
          const n=(Math.round(a*6/Math.PI)+12)%12;
          alter('minute:'+(n===0&&s<78?12:n));break;
        }
        case 'caliper':
          if(t<92)alter('length:'+clamp(Math.round((x-32)/64),0,4));
          else alter('breadth:'+clamp(Math.round((x-32)/51.2),0,5));
          break;
        case 'dustline':{
          const tile=(u,w)=>{
            const n=clamp(Math.floor((u-2)/45),0,6)+(w<107?7:0);
            const i=lookup.findIndex(row=>row.includes(n));
            return [i,lookup[i]?.indexOf(n)];
          };
          const f=tile(s,t),z=tile(x,y);
          if(f[0]!==z[0]&&f[0]>=0)alter('point:'+f.join(':'));
          if(z[0]>=0)alter('point:'+z.join(':'));
          break;
        }
        case 'passage':{
          const a=Math.floor(Math.min(y,t)/64),b=Math.min(2,Math.floor(Math.max(y,t)/64));
          for(let r=a;r<=b;r++){
            const px=a===b?x:r===Math.floor(t/64)?s:r===Math.floor(y/64)?x:s+(x-s)*(r*64+32-t)/(y-t);
            const col=nearest(waypoints[r],px,r*64+32).i;
            alter('point:'+r+':'+col);
          }
          break;
        }
        case 'disguise':{
          if(s<136)alter('layer:'+nearest(dressings,s,t).i);
          if(x>=136)alter('spot:'+nearest(faceSpots,x,y).i);
          break;
        }
        case 'dossier':{
          const item=clamp(Math.floor(s/106),0,2)+(t<66?0:3);
          if(t<130&&(y<130||!m.batch?.includes(item)))alter('bundle:'+item);
          if(y>=130)alter('assign:'+clamp(Math.floor(x/80),0,3));
          break;
        }
        case 'slip':alter('tile:'+slipNumbers[3*clamp(Math.floor(y/64),0,2)+clamp(Math.floor(x/106),0,2)]);break;
        case 'sailing':{
          const col=Math.round((x-31)/43),r=Math.round((y-59)/29),day=r*7+col-3;
          if(col>=0&&col<7&&r>=0&&r<5&&day>=1&&day<=31)alter('july:'+day);
          break;
        }
        case 'watch':{
          if(t<95)pt(1,row(rooms,y));
          else alter('close:'+nearest(row(sentries,y),x,y).i);
          break;
        }
        case 'rafters':{
          const j=clamp(Math.round((x-28)/44),0,6);
          if(t<120&&y>=120){
          if(!m.stones.includes(j))alter('stone:'+j);
          if(m.home!==j)alter('room:'+j);
        }
          else alter((t<120?'stone:':'room:')+j);
          break;
        }
        case 'imprint':if(s>=146)alter('layer:'+clamp(Math.round((t-35)/61),0,2));break;
        case 'alley':{
          const plot=u=>clamp(Math.round((u-28)/44),0,5),door=u=>nearest(row(street,y),u,y).i;
          if(t<60){
            alter('house:'+plot(y<60?x:s));
            if(y>106)alter('end:'+door(x));
          }else if(t<108)alter('rope:'+door(x));
          else alter('end:'+door(x));
          break;
        }
        case 'fabric':if(t<=103)alter('weave:'+clamp(Math.round((x-8)/31)-1,0,5));break;
        case 'cups':
          if(t>99)v[0]=cupTime[clamp(Math.round((x-29)/21.75),0,12)];
          else if(s<151)pick(1,Math.abs(s-x)>14?(x>s?0:1):v[1]===options(1)[0]?1:0);
          else if(t<50)pick(0,[5,3,2][nearest([[185,29],[231,29],[277,29]],x,y).i]);
          else pick(1,x>=230?1:0);
          break;
        case 'ash':
          if(s<143)pt(1,[[x,155],[x,107],[x,54]]);
          else pt(0,[[214,19],[299,84],[246,92],[168,156]]);
          break;
        case 'parcel':{
          let which=t<91?(s<160?1:2):m.piece;
          if(t>=91&&!which){
            const i=clamp(Math.floor(s/106),0,2);
            if(t<140&&index()[1]===i)which=1;
            if(t>=140&&index()[2]===i)which=2;
          }
          if(y>=91&&which){
            const j=clamp(Math.floor(x/106),0,2);
            if(j===1||(y<140)===(which===1)){pick(which,j);delete m.piece}
            else m.piece=which;
          }
          else if(which)m.piece=which;
          break;
        }
        case 'attic':
          if(t<105)pick(0,clamp(Math.floor(x/80),0,3));
          else pick(3,x<160?1:0);
          break;
        case 'knot':
          if(t>126)pick(0,clamp(Math.floor(x/106),0,2));
          else if(s<114)pick(2,y>61?0:1);
          else pt(3,row([286,208,163],90));
          break;
        case 'sight':pt(0,[[146,32],[276,56],[138,165],[25,118]]);break;
        case 'stream':pt(1,[[93,32],[224,32],[93,158]]);break;
        case 'plate':m={...m,light:clamp(Math.round(x),22,298)};break;
        case 'screen':if(t<117)pt(0,row([39,133,274],85));else pick(1,x>138?0:1);break;
        case 'roof':if(t<100)pt(2,row([38,100,220,282],52));else{const i=s<160?0:1;pick(i,index()[i]===0?1:0)}break;
        case 'exits':{
          const i=nearest(exits,s,t).i;
          if(Math.hypot(x-s,y-t)<12)pick(i,index()[i]===0?1:0);
          else pick(i,Math.hypot(x-165,y-94)>62?0:1);
          break;
        }
        case 'study':{
          const dest=nearest(doorways,s,t),source=nearest(study,s,t);
          const a=nearest(study,x,y),b=nearest(doorways,x,y);
          // The same route can be drawn in one stroke or set with two taps.
          if(source.d<dest.d&&source.d<=24&&b.d<a.d&&b.d<=24){
            pick(0,source.i);pick(2,b.i);
          }else if(dest.d<source.d&&dest.d<=24&&a.d<b.d&&a.d<=24){
            pick(2,dest.i);pick(0,a.i);
          }else if(dest.d<source.d)pt(2,doorways);else pt(0,study);
          break;
        }
        case 'pins':{const p=nearest(pins,s,t);if(p.d<26)pin(p.i);break}
        case 'mat':{
          const p=nearest(mats,s,t),label=nearest(mats.map(([x,y],i)=>[x+(i===2?-18:21),y+(i===0?-22:0)]),s,t);
          if(Math.min(p.d,label.d)<13&&Math.hypot(x-s,y-t)<12)mark(p.d<=label.d?p.i:label.i);
          else pick(1,nearest(row([8,24,48,56],0),Math.hypot(x-177,y-122),0).i);
          break;
        }
        case 'calendar':{
          const date=(u,w)=>clamp(Math.floor((w-4)/31),0,5)*10+clamp(Math.floor((u-3)/31),0,9);
          if(date(s,t)!==date(x,y)){m={};calendar(date(s,t))}
          calendar(date(x,y));break;
        }
        case 'button':if(t<110)pick(0,x<165?0:1);else pick(1,x<215?1:0);break;
        case 'fold':pt(t<110?1:2,row([58,160,262],t));break;
        case 'gate':if(t<70)pt(0,row([56,160,264],32));else pick(1,y<124?1:0);break;
        case 'visit':
          if(x>=36)pt(0,row([68,138,208,278],y));
          if(y>=40)pt(1,[[x,62],[x,110],[x,158]]);
          break;
        case 'trace':
          if(s>=153){
            const marks=row(traceWords.map(w=>164+20*rows.filter(r=>r.event).findIndex(r=>r.word===w)),44);
            const mark=nearest(marks,x,y);
            if(Math.abs(marks[mark.i][0]-x)<=(t<70?18:10))pick(3,mark.i);
          }
          else pick(2,clamp(Math.round((173-y)/12),0,3));break;
      }
    }
    const captions={
      imprint:{0:'낮에 온 사람',2:'소나무를 둔 때',3:'뜰에서 본 벽감'},
      caliper:{1:'보풀과 맞는 장갑',2:'습득한 지갑',3:'수색이 닿지 않은 곳'},
      fabric:{1:'스위치의 지문',2:'옷의 주인'},
      cups:['격자가 닫힌 때','안방 불'],ash:['엘리너가 주운 곳','띠를 버린 때','원래 종이','목소리가 들린 곳'],
      parcel:['고백서 종이','고백서의 출처','가루의 출처','한나의 글씨','없앨 대상'],attic:['천장판','누르는 물체','못이 없는 까닭','몸의 위치'],
      knot:['머리맡 물건','뚜껑','옹이','끈의 위치'],sight:['시선의 출발점','권말 광고의 장면'],stream:['당시 장갑 주인','시신의 출발점'],plate:['알게 된 때','본명의 출처','필체의 출처'],
      screen:['사람의 위치','지나간 사람'],roof:['앞 창 격자','기와 자국','퉁소 소리'],
      study:['쏜 자리','쏜 뒤 권총','퇴로','집과의 관계'],button:['장갑에서 떨어짐','천장에 놓임','놓인 까닭'],
      mat:['구멍 안','가장 짧은 거리','다음 밤'],gate:['출입구','격자문','방문한 이'],
      trace:['사이토가 ‘새’에서 늦은 까닭','○ 평균과 일반 평균','일반 낱말의 최단 시간','그보다 빠른 ○'],
      visit:['방문한 날','방문 시간','함께 있던 이'],fold:['병풍의 장소','병풍이 온 때','진술한 방문일','물어볼 내용']
    };
    const handles={
      watch:{1:['서양관','거실','그대로']},
      cups:{0:['여섯 잔','네 잔 반','세 잔','두 잔','한 잔 반','한 잔'],1:['빛을 비추기','빛을 가리기']},
      attic:{0:['북쪽 판','둘째 판','셋째 판','남쪽 판'],3:['베개 쪽','발치 쪽']},
      ash:{0:['아래층 탁자','복도','파란 의자','옆방'],1:['재 아래','재 위','석탄 위']},
      parcel:{1:['작은 봉투','노란 봉투','직접 지님'],2:['벨든의 약','노란 봉투','집의 쥐약']},
      knot:{0:['아치','검은 네모','호박색 원'],2:['밑으로 밀기','턱에 걸기'],3:['멀리','가까이','바로 아래']},
      sight:{0:['일본관 지붕 밑','서양관 창가','마루 아래','담장 밖'],1:['생채기를 읽은 탐정','필적을 꾸민 아내','남의 방을 엿보는 하숙인','두 사람으로 사는 남자']},stream:{1:['물길 1','물길 2','물길 3']},plate:{2:['획 위에 겹치기','인쇄면 겹치기','다른 글씨 대기']},
      screen:{0:['왼쪽','가운데','오른쪽'],1:['문 밀기','문 닫아 두기']},
      roof:{0:['격자 유지','격자 빼기'],1:['금 긋기','금 지우기'],2:['왼쪽 끝','왼쪽 옆','오른쪽 옆','오른쪽 끝']},
      study:{0:['통로 문턱','침실 안','의자 옆','탁자 앞'],2:['창','침실 문','안에서 잠금','밖에서 잠금']},
      button:{0:['건네기 전','청소 뒤'],1:['청소 뒤','청소 전']},mat:{1:['한 눈','세 눈','여섯 눈','일곱 눈']},
      gate:{0:['현관','부엌','툇마루'],1:['레일 위로','들어서']},trace:{2:['0.6초','0.7초','0.8초','0.9초']},
      visit:{0:['3일','4일 밤','5일','7일 뒤'],1:['오전','정오~4시','4시 뒤']},fold:{1:['3일','4일','5일'],2:['3일','4일','5일']}
    };
    const heading=i=>captions[k]?.[i]||L.labels[i];
    function slot(i){
      const action=k==='exits'?['길 잇기','길 막기']:handles[k]?.[i];
      return part(i,heading(i),v[i],action||options(i),action?'move':'set',index()[i]);
    }
    function perform(i,j){
      const touch=(x,y,s=x,t=y)=>project(x,y,{x:s,y:t});
      switch(k){
        case 'watch':return touch(rooms[j],46);
        case 'cups':return i?touch(191+j*72,72):touch(cupX(cupTime.indexOf(options(0)[j])),143);
        case 'attic':return i?touch(j?82:260,145):touch(45+76*j,62);
        case 'ash':return i?touch(50,[155,107,54][j]):touch([214,299,246,168][j],[19,84,92,156][j]);
        case 'parcel':return touch(55+j*105,i===1?120:162,i===1?68:248,45);
        case 'knot':return i===0?touch(56+j*104,161):i===2?touch(65,j?38:86):touch([286,208,163][j],98);
        case 'plate':project([30,143,290][j],89,{x:160,y:89});pick(i,j);return;
        case 'sight':return i===1?pick(1,plotOrder[j]):touch(...[[146,32],[276,56],[138,165],[25,118]][j]);
        case 'stream':return touch(...[[93,32],[224,32],[93,158]][j]);
        case 'screen':return i?touch(j?53:208,151):touch([39,133,274][j],85);
        case 'study':return touch(...(i?doorways:study)[j]);
        case 'roof':if(i===2)return touch([38,100,220,282][j],52);break;
        case 'exits':return touch(...(j?[165,94]:[exits[i][0],exits[i][1]+16]),...exits[i]);
        case 'button':return touch(i?(j?125:278):j?278:35,i?145:73);
        case 'mat':return touch(177+[8,24,48,56][j],122,74,60);
        case 'gate':return i?touch(92,j?100:145):touch([56,160,264][j],33);
        case 'trace':return touch(102,173-j*12);
        case 'fold':return touch(58+j*102,i===1?70:145);
      }
      pick(i,j);
    }
    const date=d=>(d<30?'11월 ':'12월 ')+(d%30+1)+'일';
    const read=(a,b)=>'<div><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>';
    function controls(){
      const idx=index();
      let info='',buttons='';
      const group=(name,title,words,which)=>{
        const selected=words.filter((_,i)=>which(i));
        const summary=name==='close'?selected.length+'곳':name==='layer'?selected.length+'개':selected.join(' · ');
        return '<details class="wp-part" data-part="'+name+'"><summary>'+esc(title)+' · <b>'+
          esc(selected.length?summary:'—')+'</b></summary><div class="wp-pieces">'+
          words.map((label,i)=>button(name+':'+i,esc(label),'','aria-pressed="'+!!which(i)+'"')).join('')+'</div></details>';
      };
      if(currentCase(k)){
        const verb=(op,head,words,on)=>group(op,head,words,on);
        if(k==='lookingglass'){
          buttons=verb('cheek','유리 속 점',['보는 쪽 오른편','보는 쪽 왼편','턱'],i=>idx[3]===i)+slot(0)+slot(1)+slot(2);
          info=read('마주 본 얼굴',idx[3]<0?'—':['왼편','오른편','턱'][idx[3]]);
        }
        if(k==='thumb'){
          buttons=verb('thumb','포갠 지장',fingerprints,i=>!!(m.mask&(1<<i)))+slot(1);
          info=read('겹친 손',dash(v[0]));
        }
        if(k==='reach'){
          buttons=verb('place','쓰러진 자리',['동쪽','서쪽','남쪽','북쪽'],i=>idx[0]===i)+
            verb('arm','손끝 시험',['북쪽','동쪽','남쪽','서쪽'],i=>(m.arm??0)===i)+slot(1)+slot(2)+slot(3);
          info=read('자리',dash(v[0]))+read('손끝',v[0]?['북쪽','동쪽','남쪽','서쪽'][m.arm??0]:'—');
        }
        if(k==='timbre'){
          buttons=verb('surface','닿는 면',contact,i=>m.surface===i)+verb('ring','울림',echo,i=>m.ring===i)+slot(1)+slot(2)+slot(3);
          info=read('소리로 짚은 자리',dash(v[0]));
        }
        if(k==='corner'){
          buttons=part(0,'사라진 길',v[0],horizon,'path',idx[0])+part(1,'산탄이 멎은 곳',v[1],options(1),'path',idx[1])+slot(2)+slot(3);
          info=read('발길',dash(v[0]))+read('산탄',dash(v[1]));
        }
        if(k==='express'){
          const j=v[1]==='7시 52분'?4:idx[1];
          buttons=verb('leave','별채에서 출발',Array.from({length:16},(_,i)=>hhmm(i)),i=>i===m.leave)+
            verb('train','기차 출발',railDepart.map(hhmm),i=>i===j)+slot(0)+slot(2)+slot(3);
          info=read('역까지','6분 ＋ 4분 ＋ 7분 ＋ 11분')+
            read('역 도착',m.leave!=null?hhmm(m.leave+28):'—')+read('가게 도착',j<0?'—':hhmm(railDepart[j]+80));
          if(j>=0&&m.leave!=null){
            const gap=railDepart[j]-28-m.leave;
            info+=read(gap<0?'먼저 떠남':'역에서 대기',Math.abs(gap)+'분');
          }
        }
        if(k==='pierclock'){
          buttons=verb('minute','다리를 지난 때',bridgeTime,i=>bridgeTime[i]===v[3])+slot(0)+slot(1)+slot(2);
          const n=bridgeTime.indexOf(v[3]);
          info=read('출발','밤 12시')+read('새벽 1시까지',n===13?'이미 지남':n<0?'—':(60-5*n)+'분');
        }
        if(k==='caliper'){
          buttons=verb('length','날 길이',lengthScale.map(i=>i+'푼'),i=>m.len===lengthScale[i])+
            verb('breadth','폭',widthScale.map(i=>i+'푼'),i=>m.breadth===widthScale[i])+slot(1)+slot(2)+slot(3);
          const cm=n=>n?(n*0.303).toFixed(1)+' cm':'—';
          info=read('검안 폭','1.5 cm')+read('검안 깊이','7.5 cm 초과')+
            read('환산값',cm(m.len)+' × '+cm(m.breadth))+read('정찰',dash(v[0]));
        }
        if(k==='dossier'){
          buttons=verb('bundle','묶을 일',L.labels,i=>m.batch?.includes(i))+verb('assign','맡은 사람',options(0),()=>false);
          info=m.batch?.length?read('묶은 일',m.batch.map(i=>objects[i]).join(' · ')):
            read('보고서',v.filter(Boolean).length+' / '+v.length);
        }
        if(k==='disguise'){
          buttons=verb('layer','올릴 물건',disguises,i=>m.layer===i)+verb('spot','가릴 위치',contours,()=>false);
          info=v.map((x,i)=>read(disguises[i],dash(contours[idx[i]]))).join('');
        }
        if(k==='slip'){
          const list=[...new Set(slipNumbers)];
          buttons=verb('number','쪽지 번호',list.map(String),i=>m.target===list[i])+
            '<div class="wp-pieces">'+looseLetters.map(n=>button('letter:'+n,n+' · '+slipRows[n-1],'',m.target?'':'disabled')).join('')+'</div>'+slot(0)+slot(4);
          info=read(m.target?m.target+'번':'쪽지',slipNumbers.filter(n=>m.letters?.[n]).length+' / 9칸');
        }
        if(k==='dustline'||k==='passage'){
          const heads=k==='dustline'?['거실','침실','끝']:['들어온 문','나간 문','그 뒤'];
          buttons=heads.map((head,i)=>part(i,head,v[i],options(i),'point',idx[i])).join('');
          if(k==='passage')info=read('골목 어귀',v[2]?(idx[2]===0?'지나감':idx[2]===2?'지나지 않음':'지붕으로 이동'):'—');
          else info=read('거실 → 침실 → 끝',v.map(x=>x?x.replace(/ 위$/,''):'—').join(' → '));
        }
        present(tool,buttons);readout.innerHTML=info;return;
      }
      if(k==='sailing'){
        const d=dayAt(v[1]);
        info=read('출항',monthDay(31))+read('혼인일',d?d+'일 '+ '일월화수목금토'[(d+3)%7]+'요일':'—')+read('날짜 차이',d?(31-d)+'일':'—');
        buttons='<details class="wp-part" data-part="july"><summary>혼인일 · <b>'+esc(v[1]||'—')+'</b></summary><div class="wp-month">'+
          each(31,i=>button('july:'+(i+1),i+1,'','aria-pressed="'+(d===i+1)+'" aria-label="'+monthDay(i+1)+'"'))+'</div></details>'+
          slot(0)+slot(2)+slot(3);
      }else if(k==='watch'){
        const next=watchNext(m);
        info=read(next<0?'친구':'놓을 대상',next<0?v[0]:guards[next]);
        buttons=group('close','경계 배치',passages.map((p,i)=>{
          const at=m.sealed.indexOf(i);return at<0?p:p+' · '+guards[at];
        }),i=>m.sealed.includes(i))+slot(1);
      }else if(k==='rafters'){
        const names=Array.from({length:7},(_,i)=>(i+1)+'번');
        info=read(v[0]||('돌 '+m.stones.length+' / 3'),m.home==null?'내 판 미정':(m.home+1)+'번 판'+(v[1]?' · '+v[1]:''));
        buttons=group('stone','돌이 있던 판',names,i=>marked(m,i))+group('room','내 방의 위치',names,i=>m.home===i)+slot(2)+slot(3);
      }else if(k==='imprint'){
        info=read('아래부터',m.pressed.map(j=>layers[j]).join(' → ')||'—')+read('작업화',v[1]||'—');
        buttons=group('layer','밑창 찍기',layers,j=>m.pressed.includes(j))+slot(0)+slot(2)+slot(3);
      }else if(k==='alley'){
        const tags=Array.from({length:6},(_,j)=>(j+1)+'번');
        info=read('서쪽 셋집',m.house==null?'—':m.house+'채')+read('책방',v[0]||'—')+read('과자 가게',v[1]||'—');
        buttons=group('house','맞은편 셋집',tags,i=>i===m.house)+group('end','책방 문',options(0),i=>i===idx[0])+group('rope','빨래줄',options(1),i=>i===idx[1]);
      }else if(k==='fabric'){
        info=read('두 시선',v[0]?(Math.floor(121/((widths.indexOf(v[0])+1)*31))%2===Math.floor(183/((widths.indexOf(v[0])+1)*31))%2?'같은 색':'다른 색'):'—');
        buttons=group('weave','줄 폭',widths,i=>v[0]===widths[i])+slot(1)+slot(2);
      }else if(k==='sight'){
        // The story title contains the location. Compare actions first and retain the title only as the save value.
        const plots=handles.sight[1],selected=plotOrder.indexOf(idx[1]);
        buttons=slot(0)+(idx[0]<0?'':part(1,heading(1),plots[selected],plots,'move',selected));
        if(idx[0]>=0)info=read('시선이 닿는 곳',['방 안','덧문','마룻장','담장'][idx[0]]);
      }else if(k==='pins'){
        info=read('먼저 뺀 핀',v[0]||'—')+read('다음 핀',v[1]||'—');
        buttons=addresses.map((x,i)=>button('pin:'+i,'<b>'+(i+1)+'</b> '+esc(x),'wp-address','aria-pressed="'+v.includes(x)+'"')).join('');
      }else if(k==='mat'){
        info=read(v[0]||'구멍 안',v[1]?['한 눈','세 눈','여섯 눈','일곱 눈'][idx[1]]+' · '+v[1]:'거리 미정');
        buttons='<div class="wp-four">'+dayNames.map((x,i)=>button('mark:'+i,x,'','aria-pressed="'+!!(m.mark&(1<<i))+'"')).join('')+'</div>'+slot(1)+slot(2);
      }else if(k==='calendar'){
        info=read('위 · 아래','11월 · 12월')+read('처음',m.dates?.length?date(m.dates[0]):'—')+read('끝',m.dates?.length===2?date(m.dates[1]):'—')+
          read('경과',v.includes(null)?'—':Number(v.join(''))+'일');
        buttons='<details><summary>날짜를 크게 보기</summary>'+[11,12].map((month,i)=>'<b>'+month+'월</b><div class="wp-month">'+each(30,j=>button('day:'+(30*i+j),j+1,'','aria-label="'+date(30*i+j)+'" aria-pressed="'+!!m.dates?.includes(30*i+j)+'"'))+'</div>').join('')+'</details>';
      }else if(k==='trace'){
        const series=rows.filter(r=>!r.event),marked=rows.filter(r=>r.event);
        const selected=rows.findIndex(r=>r.word===v[3]);
        const total=group=>(group.reduce((sum,row)=>sum+row.f,0)/10).toFixed(1)+'초 ÷ '+group.length;
        info=read('후키야 일반',total(series))+read('후키야 ○',total(marked));
        if(selected>=0){
          const event=rows[selected],next=rows[selected+1];
          info+=read('후키야',event.word+' '+(event.f/10).toFixed(1)+'초');
          info+=read('사이토 순서',rows.slice(selected,next?selected+2:selected+1).map(r=>r.word+' '+(r.s/10).toFixed(1)+'초').join(' → '));
        }
        buttons='<div class="wp-four">'+traceWords.map((word,i)=>button('word:'+i,(i+1)+' '+word,'','aria-pressed="'+(idx[3]===i)+'"')).join('')+'</div>'+slot(2)+slot(1)+slot(0);
      }else{
        buttons=v.map((_,i)=>slot(i)).join('');
        if(k==='plate'){
          buttons=button('lamp:0',m.compared?'두 책 번갈아 보기':'빛의 방향 바꾸기','wp-lamp')+buttons;
          if(!m.compared)info=read('대조','같은 호가 더 있으면 두 책을 포개 볼 수 있어요.');
        }

        if(k==='ash')info=read('쌓인 순서',idx[1]<0?'아래부터':['띠 → 재 → 석탄','재 → 띠 → 석탄','재 → 석탄 → 띠'][idx[1]]);
        if(k==='parcel')info=read('옮길 물건',m.piece===1?'고백서':m.piece===2?'가루':'위에서 아래로')+
          (idx[1]<0||idx[2]<0?'':read('가설',idx[1]===1&&idx[2]===1?'한 봉투':'별개 경로'));
        if(k==='attic')info=read('밀어 본 판',idx[0]<0?'—':idx[0]===3?'한쪽이 들림':'못이 버팀');
        if(k==='knot')info=read('윗면 · 밑면','2치 · 1치');
        if(k==='screen')info=read('손잡이',v[0]?(idx[0]===2?'앞에 있음':'종이 너머'):'—')+read('홈의 나방',v[1]?(idx[1]===0?'날개가 눌림':'날개가 펼쳐짐'):'—');
        if(k==='gate')info=v[1]?read('쇠바퀴',idx[1]===0?'레일과 맞닿음':'레일에서 뜸')+read('방울',idx[1]===0?'울림':'고요함'):read('아래 격자문','위로 들거나 레일을 따라 밀어요.');
        if(k==='exits')info=read('남은 길',v.filter(x=>x==='열려 있다').length+'곳');
        if(k==='visit')info=read('전 · 중 · 후','오전 · 정오~4시 · 4시 뒤');
        if(k==='study'){
          info=read('의자에서 본 자리',idx[0]<0?'—':['등 뒤','통로 너머','옆','정면'][idx[0]]);
          if(idx[1]>=0){
            const theory=['사라진 총','깨끗한 약실','빈 약실 한 칸','빈 약실 없음'];
            info+=read('이 가설대로라면',theory[idx[1]]);
          }
        }
        if(k==='fold'&&v[1]&&v[2])info=read('두 기록',idx[1]===idx[2]?'같은 날':idx[1]>idx[2]?'방문 뒤에 도착':'도착 뒤에 방문');
        if(k==='button'&&v[0]&&v[1])info=read('두 사건',idx[0]===1&&idx[1]===1?'놓임이 먼저':idx[0]===0&&idx[1]===0?'사이에 청소':'같은 시기');
      }
      present(tool,buttons);
      if(k!=='cups')readout.innerHTML=info;
    }
    function draw(){
      artwork(svg,currentCase(k)?experimentArt(k,index(),v,m,c.st):paint(k,index(),v,m,rows));
      if(k==='cups'){
        const idx=index(),t=cupTime.indexOf(v[0]);
        gauge(readout,'cupStep',t<0?'빈 잔 수':cupCount(t),t<0?'한 잔에 10분':cupTime[t],t<0||t===12,t===0);
        v.forEach((value,i)=>preview(tool,i,value,idx[i]));
      }
      svg.setAttribute('aria-label',title+' · '+v.map(x=>x||'미정').join(' · '));
    }
    const missKey=()=>JSON.stringify([v,k==='watch'?m.sealed:k==='calendar'?m.dates:k==='imprint'?m.pressed:
      k==='mat'?m.mark:k==='alley'?[m.house,m.legacy]:k==='express'?[m.leave,m.legacy]:null]);
    function render(){
      undo.disabled=!!block||!history.length;
      action.disabled=!!block||v.includes(null)||k==='express'&&m.leave==null&&!m.legacy||k==='dossier'&&!!m.batch?.length||k==='disguise'&&m.layer!=null||k==='alley'&&m.house==null&&!m.legacy||k==='mat'&&!m.mark||k==='calendar'&&m.dates?.length!==2||k==='plate'&&m.light==null;
      notice.classList.remove('wp-miss');
      notice.textContent=block||(k==='watch'&&watchNext(m)<0?'다시 짚어 옮기거나 위에서 침대를 놓아요.':k==='rafters'&&m.home!=null&&!m.stones.includes(m.home)?'내 방도 돌이 있던 자리예요. 위 칸을 짚어 돌을 옮겨요.':k==='plate'&&!v.includes(null)&&m.light==null?'경계를 한 번 옮겨 두 표면을 비교해 보세요.':tip);
      board.hidden=!!block;
      if(!block){
        if(!action.disabled&&state.wpMiss===missKey()){
          action.disabled=true;notice.textContent=rethink();notice.classList.add('wp-miss');
        }
        draw();controls();
      }
      G.Typeset?.apply(root);
    }
    function commit(prev,revert=false){
      const now=snapshot();
      if(now===prev){draw();return}
      if(!revert){history.push(prev);if(history.length>30)history.shift()}
      state.hand=v.slice();state.draft=v.slice();
      state.wpTrial=JSON.parse(JSON.stringify(m));
      if(history.length)state.wpPrevious={to:now,from:history[history.length-1]};
      else delete state.wpPrevious;
      delete state.cross;
      G.Save.persist();G.FX?.tick?.();render();
    }
    undo.onclick=()=>{
      if(!canEdit()||pointer||!history.length)return;
      const prev=snapshot();restore(history.pop());commit(prev,true);
    };
    tool.onclick=e=>{
      const id=e.target.closest('[data-wp]')?.dataset.wp;
      if(!id||!canEdit()||pointer)return;
      const prev=snapshot();alter(id);commit(prev);
    };
    if(k==='cups')readout.onclick=tool.onclick;
    anchor(svg,()=>pointer);
    const xy=e=>spot(svg,e,pointer);
    function cancel(e){
      if(!pointer||e?.pointerId!=null&&e.pointerId!==pointer.id)return;
      restore(pointer.before);pointer=null;draw();
    }
    svg.onpointerdown=e=>{
      if(!canEdit()||pointer||e.button!==0||e.isPrimary===false)return;
      pointer=begin(svg,e,snapshot());
    };
    function drag(e,stop=false){
      if(pointer?.id!==e.pointerId||!canEdit())return;
      const {start,before}=pointer,{x,y}=xy(e);
      restore(before);
      if(x<0||x>320||y<0||y>192){if(stop)cancel();else draw();return}
      project(x,y,start);
      if(stop){pointer=null;commit(before)}else draw();
    }
    svg.onpointermove=e=>drag(e);
    svg.onpointerup=e=>drag(e,true);
    svg.onpointercancel=svg.onlostpointercapture=cancel;
    const keyboard=e=>{if(e.key==='Escape'&&pointer){e.preventDefault();e.stopImmediatePropagation();cancel()}};
    window.addEventListener('keydown',keyboard,true);
    window.addEventListener('resize',cancel);
    window.addEventListener('blur',cancel);
    function dispose(){
      cancel();inactive=true;
      window.removeEventListener('keydown',keyboard,true);
      window.removeEventListener('resize',cancel);
      window.removeEventListener('blur',cancel);
    }
    function rethink(){
      const [a,b,d,e]=index();
      const last=history.length?JSON.parse(history[history.length-1]):null;
      const touched=v.findIndex((value,j)=>value!==last?.v?.[j]);
      let line;
      switch(k){
        case 'lookingglass':line=touched===0?'유리 너머에서 머리의 윤곽은 어디까지 보였나요?':touched===1?'눈의 모양과 눈가에 드리운 그림자를 구별해요.':touched===2?'웃기 전과 웃은 뒤에 보인 이의 줄이 같았나요?':e===2?'손수건을 들었을 때도 턱이 가려졌나요?':'마주 서면 점이 보는 사람의 '+(e?'오른편':'왼편')+'에 와요. 유리 속 방향과 견줘요.';break;
        case 'thumb':line=m.mask===3?'서로 다른 두 엄지를 골랐어요. 자국마다 무늬가 달랐나요?':m.mask===4?'처음 보는 지문이라면 두 지장과 다른 결이 있어야 해요.':'한 사람의 자국만 있어도 평소 스위치를 만지던 사람이 같을까요?';break;
        case 'reach':line=m.arm===2?'손을 남쪽으로 뻗으면 장지문과 병풍 중 어느 쪽에 가까워질까요?':'그 자리에서 맨손과 뾰족한 끝이 낼 상처는 같은 모양일까요?';break;
        case 'timbre':line=m.surface===0?'부드러운 곳에 닿아도 울림이 같은 길이로 남나요?':m.ring===2?'길게 울리는 유리 소리와 들었던 소리를 비교해요.':'달각 소리가 난 자리와 손전등으로 본 판을 따로 짚어요.';break;
        case 'corner':line=touched===2?'그 사람이 산지기의 손에 소매를 잡혔다면 앞뒤 목격담에 맞나요?':
          touched===3?'그 사람이 창에 나타나려면 모퉁이에서 몇 초가 걸릴까요?':
          b===1||b===0?'망루와 그 자리를 이은 선이 벽돌을 지나지 않나요?':a===1?'도랑을 지났다면 젖은 둑에 어떤 흔적이 남을까요?':'망루와 랜턴이 각각 비추지 못한 곳을 견줘요.';break;
        case 'express':{
          const wait=railDepart[v[1]==='7시 52분'?4:b]-28-(m.leave??0);
          line=wait<0?'역에 닿기 '+(-wait)+'분 전에 기차가 떠나요.':
            touched===0?'역으로 떠난 길과 별채에 들어올 때 묻은 가루를 구별해요.':
            touched===2?'손님이 어느 손으로 돈을 셌는지와 창턱에 남은 자국을 견줘요.':
            touched===3?'그 사람이 말한 날짜에 지팡이는 어느 도시에 있었을까요?':
            '마차에서 내리면 '+hhmm(railDepart[v[1]==='7시 52분'?4:b]+80)+' 도착. 종소리와 맞나요?';
          break;
        }
        case 'dossier':{
          line=['이니셜과 향기는 같은 사람을 가리키나요?','아침에 주머니에 넣은 것을 누가 봤나요?',
            '실신 직후 두 손은 어디에 닿아 있었나요?','석탄을 쏟기 전 객실을 잠시 비운 사람이 있나요?',
            '고백서에 쓰인 수염 색을 누가 직접 볼 수 있었을까요?','그 밤에 통로와 권총을 다 알던 사람인가요?'][Math.max(0,touched)];
          break;
        }
        case 'dustline':
          line=d===2?'복도에 손바닥이 닿으면 발길도 거기서 끊길까요?':b===2?'소리가 들리는 판자마다 아래가 보일까요?':
            a===1?'경대의 거울덮개가 보이는 것과 거기서 오래 엎드린 것은 같은 증거일까요?':'거실에서 침실로 가며 꺾이는 자국과 두 팔꿈치 자국을 구별해요.';break;
        case 'pierclock':{
          const n=bridgeTime.indexOf(v[3]);
          line=n>12?'다리에서 이미 새벽 1시를 넘긴 셈이에요.':b===1?'그 무렵에도 기선이 다녔는지 시간표를 살펴요.':
            '다리에서 새벽 1시까지 '+(60-5*n)+'분이 남아요. 검안으로 알 수 있는 것과 목격을 구별해요.';break;
        }
        case 'disguise':line=new Set(v).size<4?'두 물건이 같은 특징을 가려요. 남는 자리는 어디인가요?':
          '고약을 '+contours[e]+' 위에 대면 혼다가 본 치통의 위치와 맞나요?';break;
        case 'slip':line='첫 글자가 '+v[1][0]+'인 쪽지예요. 같은 숫자가 나온 두 자리를 함께 대조해요.';break;
        case 'caliper':line=touched===3?(c.st.flags?.probed?'장대로 끝까지 짚었나요?':'장대가 어디까지 닿을까요?'):
          touched===1?'손잡이에 남은 보풀과 장갑의 재질을 견줘요.':
          touched===2?'접힌 자국과 잠금쇠도 서장 보고와 같나요?':
          '날의 폭과 길이를 따로 재서 한 자루의 정찰에 맞춰 봐요.';break;
        case 'passage':line=d===0?'골목을 나갈 때 노점에서 보이는 구간을 지나게 돼요.':b===2||d===1?'위로 오르면 어느 기와와 창에 흔적을 남길까요?':
          a===1&&b===1?'두 번 문턱을 지날 때 흙이 쓸리는 방향은 같을까요?':'앞뒤 문 중 어느 쪽으로 진흙이 안까지 이어지나요?';break;
        case 'sailing':line=touched===0?'비슷한 체격만으로 같은 사람일까요? 명함의 획도 견줘요.':v[2]===v[3]?'혼인한 사람이 자기 혼인 기록에 증인으로도 서명했나요?':
          touched>=2?'쿡이 머리 빛을 본 사람과 이름을 들은 사람은 같을까요?':dayAt(v[1])===31?'식이 끝난 뒤 배를 언제 탄 셈인가요?':
          '식과 출항 사이가 '+(31-dayAt(v[1]))+'일이에요. 쿡이 들은 시간과 이름을 구별해요.';break;
        case 'watch':line=m.sealed[0]===3?'문지기가 부엌에 서면 그 옆방에서 잠들었다는 사람은 누굴까요?':
          m.sealed[2]===1?'정문에서 잠자는 사람이 있던 방의 이름을 떠올려요.':
          m.sealed[1]!==2?'거기에 석축이 있다면 배로 다가갈 수 있는 방향인가요?':
          touched===1&&b===1?'거실 옷장 위의 틈에서 잠자리가 보이지 않을까요?':
          touched===1&&b===2?'어제와 같은 자리에 누우면 작은 책상 위에서 무엇이 보일까요?':
          ['담을 넘으면 침실까지 어떤 틈이 이어질까요?','정문에 선 두 사람의 시야는 얼마나 겹칠까요?','강에서 석축 끝에 닿을 길이 있나요?','걸쇠를 풀면 누가 소리를 먼저 들을까요?'][a];break;
        case 'rafters':line=touched===2?'남겨 둔 사진과 버린 편지가 같은 사람에게서 왔나요?':touched===3?'분홍 편지를 쓴 사람과 봉투에 적힌 사람을 구별해요.':a<0?'돌과 돌 사이의 두 거리가 달라요. 북서쪽부터 빈 판도 세어 봐요.':
          '내 방은 '+(m.home+1)+'번 칸에 놓였어요. 빈 칸도 간격에는 넣되 돌의 차례를 셀 때는 건너뛰어요.';break;
        case 'imprint':line=touched===3?
          (e?'그 자리에서 벽감 기둥 너머까지 시선이 이어질까요?':'유리문 다음에 무엇이 시야를 가로막나요?'):
          touched===0&&a?(a===1?'정원사가 다녀갔다면 물을 준 뒤에 찍힌 밑창은 어디 있나요?':'온전한 꽃잎과 겹친 발자국 사이로 어느 길이 남나요?'):
          touched===2?'화분 위에 이끼가 자라는 시간과 대나무 꼬리표를 견줘요.':
          m.pressed.indexOf(2)<m.pressed.indexOf(1)?'구두가 먼저라면 물을 줄 때 누가 와 있었나요?':
          '지금은 '+layers[m.pressed[2]]+' 자국이 위에 있어요. 작업화를 가로지른 굽은 누구 것일까요?';break;
        case 'alley':if(m.house!==last?.m?.house&&m.house!=null)return '왼쪽으로 셋집 '+m.house+'채가 남아요. 부엌에서 보이던 창의 밝기와 맞나요?';
          line=a===b?'같은 문에서 책방 부엌과 과자 가게 양쪽으로 나갈 수 있을까요?':
          m.house==null?'부엌에서 본 셋집을 표시하고 담 너머를 살펴봐요.':touched===1?'퉁소가 들리던 집 위에 걸린 물건과 빨래줄의 위치가 맞나요?':'시선 왼쪽에 셋집이 '+m.house+'채예요. 셋집과 뒷문은 폭이 같은가요?';break;
        case 'fabric':line=touched===2?'보았던 옷과 방에 걸린 옷의 줄 폭이 같나요?':b?'나중에 찍힌 엄지가 먼저 묻은 자국을 전부 지울 수 있나요?':
          '두 색이 보이기만 하면 될까요? 자로 잰 줄 폭과 두 시선의 간격을 견줘요.';break;
        case 'cups':{
          const t=cupTime.indexOf(v[0]);
          return t===12?'한 잔도 비우지 않았나요?':
            t%2?'반 잔이 남아도 갈아 줬나요?':
            touched===1?'창가에서 처음 잔을 받은 순간에 격자 틈으로 무엇이 보였나요?':
            '얼음이 남은 잔도 셌나요?';
        }
        case 'ash':line=['불길 아래에 놓인 종이라면 글씨 면이 얼마나 남을까요?','그 층에 묻힌 종이는 어느 불길을 겪었을까요? 열쇠는 언제 석탄과 함께 떨어졌나요?','쏟아진 석탄 위라면 손으로 걷어 낼 때 무엇이 먼저 보일까요?'][b];break;
        case 'parcel':line=touched===0?'선이 맨 위까지 닿나요? 잘린 변과 본래 변을 구별해요.':
          touched===3?'최근 습자와 고백서가 같은 손의 평소 글씨인가요?':
          touched===4?'메리의 편지에서 부탁을 실행할 사람과 보관 중인 것을 짚어요.':
          b===1&&d===1?'두 물건을 함께 보내려면 어떤 봉투가 필요할까요? 남은 귀퉁이를 보세요.':
          '두 물건의 출처를 나눴어요. 한나가 왔을 때 들고 있던 짐과 대조해요.';break;
        case 'attic':line=a<3?'그 판을 들면 가장자리에 박힌 못은 어떻게 움직일까요?':e===0?'무게가 빠져나오면 머리 아래와 위에 무엇이 있나요?':'판을 여러 번 밀어도 같은 무게로 돌아온 이유를 짚어 봐요.';break;
        case 'knot':line=d===0?'윗둘레가 밑 구멍을 지나갈 수 있을까요?':b===0?'닫힌 뚜껑 위에서 안쪽의 무늬가 어떻게 보일까요?':'끈이 기울어진 선인지 똑바로 내린 선인지 다시 봐요.';break;
        case 'sight':line=touched===1?'그 줄거리에서 비밀을 알아낸 방법도 직접 보는 일이었나요?':['천장의 틈으로 보이는 방과 서양관의 방향을 대조해요.','창을 닫으면 두 건물 사이의 시야는 어디서 끊길까요?','마룻장이 사람과 방 사이에 남지 않나요?','담 바깥에서 덧문을 뚫고 방 안까지 보일까요?'][a];break;
        case 'stream':line=['발착소에 걸린 물건과 장갑을 넘긴 시각은 같은 증거일까요?','교각을 건너오려면 어느 쪽으로 물이 흘러야 할까요?','그쪽에서 오려면 물살을 거슬러야 하지 않나요?'][b];break;
        case 'plate':line=d===1?'인쇄 자국이라면 종이를 비스듬히 보아도 눌린 홈이 생길까요?':a===2?'혼례 전후의 일기를 나눠 보세요. 이름을 접한 것과 필적을 본 것은 달라요.':'필체를 배운 자리에서 본명까지 읽을 수 있었을까요?';break;
        case 'calendar':line=m.dates[1]<m.dates[0]?'두 표시가 시간을 거슬러요. 장갑을 받았던 날부터 짚어요.':'같은 간격인 날은 많아요. 두 표시가 장갑과 청소 날짜에 닿나요?';break;
        case 'button':line=a&&b?'이 순서라면 천장에 놓인 뒤에 장갑에서 떨어졌어요.':b?'먼저 천장에 놓았다면 청소가 끝나고도 같은 자리에 남을까요?':a?'장갑을 처음 낀 날에도 단추가 있었나요?':d===2?'먼지 위에 끌려간 자국도 남았나요?':'겨울옷으로 갈아입고도 같은 주머니를 썼을까요?';break;
        case 'pins':line='두 곳을 뺀 순서를 이사 기록과 대조해요. 실의 모양만으로는 편지가 오간 때를 알기 어려워요.';break;
        case 'mat':line=touched===2?'이불은 그대로인데 입이 옮겨 간 순서에 규칙이 있나요?':m.mark&(m.mark-1)?'구멍은 파란 원이에요. 거리를 재는 원까지 포함해 세었나요?':'구멍 밖의 점들만 견줘요. 중심에서 가장 짧은 선은 어느 쪽인가요?';break;
        case 'gate':line=b?'소리를 죽이려면 보이지 않는 방울을 미리 알아야 할까요?':'바퀴가 레일을 구르는 소리가 어디까지 닿을까요?';break;
        case 'trace':line='선을 걸친 막대와 선보다 짧은 막대를 구별해요. 사이토가 ‘새’ 직전에 들은 말은 무엇이죠?';break;
        case 'visit':line='그때 병풍은 어디 있었을까요? 강의가 끝난 때와 두 사람의 귀가 시각을 시간표에 겹쳐 봐요.';break;
        case 'fold':line=b>d?'방문이 먼저라면 그때 본 적 없는 물건에 어떻게 답하게 할까요?':'방문한 날과 물건이 들어온 날을 누구의 말로 정했나요?';break;
        case 'screen':line=b?'문짝이 움직이지 않았다면 손을 뻗어 안쪽 손잡이에 닿나요?':'문짝을 보내면 문지방에 걸친 날개가 어떻게 될까요?';break;
        case 'exits':line='남긴 길은 '+v.filter(x=>x==='열려 있다').length+'곳이에요. 지나면 날개나 거미줄에 닿는 길이 섞였나요?';break;
        case 'roof':line=b===0?'기와를 건넜다면 그을음이 어느 방향으로 끊겨야 할까요?':'등을 기댄 방향에 따라 퉁소가 들리는 쪽이 달라져요.';break;
        case 'study':line=touched===1?['총을 가져갔다면 서랍을 열었을 때 무엇이 남아야 할까요?',
          '총신과 실린더를 똑같이 닦으면 두 곳의 그을음은 어떻게 될까요?',
          '한 발을 쏘고 닦기만 했다면 빈 약실은 몇 개일까요?',
          '다시 채운 만큼 상자에서 탄이 더 빠졌나요?'][b]:
          touched===2?['뛰어내렸다면 창턱과 안쪽 걸쇠가 어떻게 남나요?','복도로 나선 손이 그 문의 빗장에 닿을까요?',
            '문을 안에서 잠그면 열쇠를 쥔 사람은 어디에 남나요?','나간 뒤에도 서재 열쇠가 꽂혀 있었나요?'][d]:
          touched===3?'두 방의 구조나 서랍 위치를 모르고도 그 길로 움직일 수 있나요?':
          '그 자리가 고개 숙인 사람의 어느 쪽인가요? 검시 기록과 견줘요.';break;
      }
      if(k==='calendar')return date(m.dates[0])+' → '+date(m.dates[1])+' · '+line;
      if(k==='pins')return v.join(' → ')+' · '+line;
      return contrast(history[history.length-1],v,v.map((_,i)=>heading(i)),line||retry);
    }
    root.dataset.model=board.dataset.model=k;
    render();
    return {
      dispose,
      read:()=>v.includes(null)?null:v.slice(),
      check:()=>canEdit()&&!pointer&&!action.disabled,
      // A chosen set must support its numeric summary: a count alone cannot
      // certify a different night or an unrelated pair of dates.
      consistent(){
        // The post left over for the friend is not enough. Preserve who
        // could see the gate and the kitchen, and where a boat was needed.
        if(k==='express')return m.legacy||Number.isInteger(m.leave)&&m.leave>=0&&m.leave<=15&&m.leave+28<=railDepart[index()[1]];
        if(k==='watch')return m.sealed[0]===1&&m.sealed[1]===2&&m.sealed[2]===3;
        if(k==='imprint')return m.pressed.indexOf(1)<m.pressed.indexOf(2);
        if(k==='alley')return m.legacy||m.house===3;
        if(k==='mat')return mats.every(([x,y],j)=>!!(m.mark&(1<<j))===(Math.hypot(x-177,y-122)<=8));
        if(k==='calendar')return m.dates?.[0]===27&&m.dates?.[1]===54;
        return true;
      },
      reject(){
        state.wpMiss=missKey();action.disabled=true;
        notice.textContent=rethink();notice.classList.add('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:1},{opacity:.62},{opacity:1}],{duration:360});
        notice.scrollIntoView({block:'nearest'});
      },
      win(){
        dispose();delete state.wpTrial;delete state.wpPrevious;delete state.wpMiss;
        if(k==='cups'){delete state.trial187;delete state.priorHand190}
        board.inert=true;undo.disabled=true;
        notice.textContent=finish;notice.classList.remove('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:.6},{opacity:1}],{duration:380});
        return still()?0:720;
      }
    };
  }
  // Reference the edited proposition, not a mismatching index. A previous
  // attempt is local to this page and is never an answer key.
  function objection(c,L,hand,before,bare=false,tier=1){
    if(!Array.isArray(hand)||!hand.length)return '';
    const [a,b,d,e]=hand,i=Math.max(0,hand.findIndex((x,j)=>x!==before?.[j]));
    let test;
    switch(key(c,L)){
      case '04.1.concl':test=[a==='오에 슌데이'?'표지의 이름도 판권면과 같은 이름일까요?':'누가 썼는지와 어떤 이름으로 팔렸는지 구별해요.',
        b==='하녀'?'밤새 같은 방을 떠나지 않았나요?':'시선을 가로막는 벽이 없는지 짚어 봐요.','이사 기록의 발행일과 편지 날짜를 견줘요.'][i];break;
      case '04.10.iken':test=[a==='오에 슌데이'?'그 사람을 직접 만난 이는 누구일까요?':'천장에 떨어진 물건을 마지막으로 지닌 사람도 같았나요?',
        '창밖을 본 사람은 머리 모양까지 구별할 수 있었나요?',d==='기선 스크루'?'그 시각에 배가 다녔나요?':'날이 스친 높이와 등의 상처를 대 봐요.',
        '거기서 떨어지면 상처를 먼저 입을 수 있나요?','초고를 쓸 때까지 들은 일로도 설명되나요?'][i];break;
      case '04.12.accuse':test=i===0?'핀을 빼기 전의 원과 뺀 뒤의 원을 견줘요.':b===d?'한 사람이 여러 역할을 했다는 근거가 있나요?':
        i===1?'그 이름을 쓴 사람이 아내 차림으로도 보였을까요?':'그 사람이 로쿠로에게 닿으려면 어디에 서야 할까요?';break;
      case '04.13.last':test=i<3?['소리가 들렸다는 말과 소리를 들은 일을 구별해요.','같은 순간 창을 본 사람이 또 있었나요?',
        '조사 결과에 적힌 마지막 행적은 무엇인가요?'][i]:['편지에 적힌 장면을 밖에서도 알 수 있었나요?',
        '그날 밤의 일과 나중에 꾸민 이야기를 나눠요.','잃어버린 날과 먼지 위에 놓인 날이 같은가요?','일기를 쓴 손을 짐작하기 전에 소리와 얼굴을 직접 확인한 사람이 몇인지 세어 봐요.'][i-3];break;
      case '08.9.last':test=['처음 의심했을 때도 이 물건을 봤나요?','발견한 사람이 본 자리와 형사가 말한 자리가 같았나요?',
        '그 버릇을 언제부터 알았나요?','단추를 놓기 전에 셔츠를 볼 수 있었나요?',
        '판자 틈의 방향과 몸이 보인 각도를 대 봐요.','담배를 찾던 순간 아케치도 같은 것을 보았나요?'][i];break;
      case '11.4.saito4':test=['일기에 적힌 달과 화분을 바꾼 달을 견줘요.','비밀을 안 때와 말한 때 사이에 그 사람이 왔나요?','일기에는 병을 앓은 날을 적었나요, 두려워한 날을 적었나요?'][i];break;
      case '16.10.final':test=['그 사람은 격자에 손이 닿을 때 어디 있었나요?','보이던 문턱과 보이지 않는 길을 구별해요.','문을 빌려 줬다면 그 뒤 어느 문이 다시 움직였을까요?','전해 들은 이야기와 직접 본 장면을 나눠요.'][i];break;
      case '01.9.gal':test=['그 사람과 사내를 한눈에 본 목격자가 있나요?',
        '거기서 모습을 바꾸는 동안 어느 쪽 시선이 가려지나요?',
        '찾던 것이 무엇이기에 촛불을 마루까지 내렸나요?',
        e==='징 장화'?'단단한 징이 카펫에 남길 자국을 떠올려요.':'굽 바깥과 앞코가 찍힌 모양을 따로 견줘요.'][i];break;
        i===3?'그 사람이 창에 나타나려면 몇 초가 필요할까요?':'쫓는 사람의 시선과 총구의 높이를 겹쳐요.';break;
      case '04.4.peep':test=['틈 아래 네 물건이 다 보여도 불이 꺼진 뒤에는 어떤 감각이 남나요?','괘종 바늘과 편지의 시각은 얼마나 어긋났나요?','불이 꺼진 뒤에도 남는 감각은 무엇일까요?'][i];break;
      case '04.3.up':test=i===1?'그 일이 있기 전에도 천장에 틈이 있었나요?':a==='땅벌레'?'그 벌레가 3월에도 쇳소리로 초를 셀까요?':a==='괘종시계'?'방 안에서 울린 소리가 옷장 위로 움직일까요?':'소리만 새는 틈에 몸도 들어갈까요?';break;
      case '04.11.map':test=i===0?'높은 데서 내려다본 장면을 권말 광고와 대조해요.':i===1?'누가 쓴 것처럼 보이도록 획을 흉내 냈나요?':'강가의 장소와 몸에 남은 흔적 중 책과 닮은 것은 뭔가요?';break;
      case '08.7.gossip':test=i===4?'시계 소리를 들었다고 직접 말한 사람이 있나요?':i===3?'누가 그렇게 짐작했는지 확인해요.':'닫힌 방 안에서 확인한 사실과 전해 들은 말을 구별해요.';break;
      case '11.4.drawer':test=i===0?'사진의 이름과 조서의 이름을 나란히 놓아요.':'소리 내어 읽으면 일기의 이름과 이어지나요?';break;
      case '11.7.sosaku7':test=i>=2&&i<4?'그때 병풍을 옮긴 방에 갈 수 있었나요?':i===4?'닳은 자리가 몇 쪽에 몰려 있나요?':'보지 못한 물건과 오지 않은 방문객을 구분해요.';break;
      case '16.5.uraguchi':test=i===2?'자국 하나로 드나든 사람까지 가릴 수 있나요?':'문을 미는 손이 안에 있어야 하나요, 밖에 있어야 하나요?';break;
      case '16.9.memory':test=a===b?'위아래 색이 하나였나요? 두 부분을 따로 떠올려요.':i===1?'무릎 아래로 보이던 색도 같았나요?':'어깨에 빛이 닿던 모습을 떠올려요.';break;
      case '16.9.verdict':test=i<2?'불빛이 변한 순간과 손잡이에 닿은 순간은 같나요?':'확인한 사실과 사람의 기억을 구별해요.';break;
      default:return '';
    }
    if(bare)return test;
    const topic=L.id==='drawer'?hand.join(''):hand[i];
    return '‘'+topic+'’ · '+(tier>=4?'이대로는 기록과 어긋나요.':tier===3?'이 선택이 다른 기록과도 맞나요?':test);
  }
  return {page,html,bind,part,present,manual,contrast,objection,artwork,anchor,spot,begin,preview,gauge};
})();
