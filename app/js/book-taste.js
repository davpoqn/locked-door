// A recommendation is only a reading suggestion. The picker owns the draft;
// only its existing confirmation screen can change the shelf.
window.G=window.G||{};
G.BookTaste=(()=>{
  const questions=[
    ['어떤 수수께끼에|끌리나요?',[
      ['room','잠긴 방의 비밀'],['mind','사람의 속마음'],
      ['odd','기묘한 사건'],['alibi','엇갈린 증언']]],
    ['무엇부터|살펴볼까요?',[
      ['path','발자국과 동선'],['paper','편지와 기록'],
      ['device','시계와 장치'],['voice','말투와 대답']]],
    ['어디를|수사하고 싶나요?',[
      ['house','저택과 별장'],['street','도시의 골목'],
      ['wild','산과 바다'],['inside','낯선 건물 안']]]
  ];
  // Primary matches carry more weight than secondary ones. The number is
  // the stable catalogue prefix, never the index in an edition or a shelf.
  const books={
    '01':['room path house','device','닫힌 방 밖에|남은 발자국을|따라가요.'],
    '02':['alibi paper house','room mind','저택에 남은|편지와 증언을|맞춰 봐요.'],
    '03':['room device inside','odd wild','철문이 닫힌|갱도에서|권양기의 움직임을|살펴요.'],
    '04':['mind paper street','house','협박장에 적힌|시각을 따라|시즈코의 밤을|되짚어요.'],
    '05':['alibi path house','mind voice','집사의 증언과|정원에 남은|흔적을 대조해요.'],
    '06':['room voice street','inside alibi','잠긴 하숙방을|처음 본 사람들의|말을 비교해요.'],
    '07':['odd paper wild','mind room','낡은 계보를 들고|섬에 얽힌|비밀을 좇아요.'],
    '08':['mind path inside','odd street','천장 위를 걸으며|옹이구멍 너머|시야를 살펴요.'],
    '09':['room path inside','house alibi','눈 내린 저택의|두 방 사이를|오간 길을 짚어요.'],
    '10':['odd device wild','inside','바닷가 등대에서|불빛의 간격을|직접 맞춰 봐요.'],
    '11':['mind voice street','paper','낱말을 들은 뒤|대답까지 걸린|시간을 비교해요.'],
    '12':['odd path house','wild','호숫가 별장에서|사라진 마개의|행방을 좇아요.'],
    '13':['room device house','odd inside','잠긴 방을 나와|종루와 시계실의|장치를 살펴요.'],
    '14':['alibi voice house','odd street','무도회에 나타난|광대를 두고|증언을 맞춰 봐요.'],
    '15':['odd path wild','device','새벽마다 되풀이되는|기관차의 사고를|길 위에서 되짚어요.'],
    '16':['alibi path street','room','찻집과 헌책방|사이에서|목격자의 시선을|따라가요.'],
    '17':['odd paper street','device','동전 속 쪽지의|점자 묶음을|직접 풀어요.'],
    '18':['alibi voice wild','path house','산골 저택에서|초대받지 않은|손님들의 말을|맞춰 봐요.'],
    '19':['mind device inside','odd paper','낯선 병실에서|들려오는 종소리와|기억을 대조해요.']
  };
  const labels=Object.fromEntries(questions.flatMap(q=>q[1]));
  function rank(list,answers) {
    const rows=list.map((book,index)=>{
      const row=books[book.id.slice(0,2)];
      if(!row||book.tutorial||book.legacy)return null;
      const [main,more,reason]=row;
      const points=answers.map(k=>main.split(' ').includes(k)?2:more.split(' ').includes(k)?1:0);
      const score=points.reduce((n,x)=>n+x,0);
      // On ties prefer how the reader likes to investigate, then the premise.
      return {book,reason,score,points,index,clue:points[1],motive:points[0]};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||b.clue-a.clue||b.motive-a.motive||a.index-b.index).slice(0,3);
    // Prefer a distinct reason on each slip among equally strong matches.
    const used=new Set();
    return rows.map(({book,reason,score,points})=>{
      const best=[0,1,2].filter(i=>points[i]===Math.max(...points));
      const pick=best.find(i=>!used.has(i))??best[0];
      used.add(pick);
      return {book,reason,match:score?labels[answers[pick]]:'다른 매력'};
    });
  }
  const esc=s=>G.UI.esc(s);
  const phrase=s=>s.split('|').map(t=>'<span class="taste-phrase">'+esc(t)+'</span>').join(' ');
  function create({list,sel,limit,mark,detail,leave}) {
    // Avoid offering a test with no choice. Filter again if access changed
    // while a preview was open, without ever spending an additional slot.
    const eligible=()=>list.filter(t=>books[t.id.slice(0,2)]&&G.Themes.locked(t.id));
    if(eligible().length<2)return null;
    const answers=[];
    let offset=0;
    function entry(){
      const done=answers.length===questions.length;
      return '<button type="button" class="taste-start" data-taste>'+
        '<svg width="20" height="23" viewBox="0 0 20 23" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 2h14v19l-7-5-7 5Z"/><path d="m10 5 1.3 3.1L14 9.5l-2.7 1.1-1.3 3-1.3-3L6 9.5l2.7-1.4Z"/></svg>'+
        (done?'추천 도서 다시 보기':'취향 테스트로 추천받기')+'</button>';
    }
    function focus(node) {if(node)node.focus({preventScroll:true});}
    function question(step){
      const [title,choices]=questions[step];
      const prev=()=>question(step-1);
      G.UI.modal({title:'취향 테스트',cls:'book-choice taste-quiz',back:leave,
        html:'<section class="taste-page" aria-labelledby="taste-q">'+
          '<h4 id="taste-q" tabindex="-1">'+phrase(title)+'</h4>'+
          '<div class="taste-options">'+choices.map(([key,label])=>
            '<button type="button" data-answer="'+key+'" aria-pressed="'+(answers[step]===key)+'">'+label+'</button>'
          ).join('')+'</div></section>',
        actions:[...(step?[{label:'‹ 이전 질문',onClick:prev}]:[]),{label:step?'목록으로':'목록으로 건너뛰기',onClick:leave}],
        after:body=>{
          const count=document.createElement('span');
          count.className='taste-number';count.textContent=(step+1)+' / '+questions.length;
          document.getElementById('modal-title').append(count);
          const prompt=body.querySelector('#taste-q');
          prompt.setAttribute('aria-label',(step+1)+' / '+questions.length+'　'+prompt.textContent);
          focus(prompt);
          body.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
            if(!b.isConnected)return;
            G.FX?.tick();
            answers[step]=b.dataset.answer;
            if(step+1<questions.length)question(step+1);
            else {offset=0;results();}
          });
        }
      });
    }
    function results(from){
      const rows=rank(eligible(),answers);
      if(!rows.length){leave();return;}
      const tally=()=> '고른 책　'+sel.size+' / '+limit;
      G.UI.modal({title:'추천 도서',cls:'book-choice taste-result',back:leave,
        html:'<div class="taste-caption"><b aria-live="polite">'+tally()+'</b><span>목록에서 확정해요.</span></div>'+
          '<ol class="taste-list">'+rows.map(({book:t,match,reason},i)=>{
            const title=esc(t.title);
            const lead=i===0;
            const label=lead?'가장 잘 맞는 책':'함께 볼 책';
            return '<li class="'+(lead?'taste-lead':'taste-also')+'"><button type="button" data-volume="'+i+'" aria-label="'+label+', '+title+' 줄거리 읽기" aria-describedby="taste-why-'+i+'">'+
             '<img src="'+esc(G.Bindings.image(t))+'" alt="" width="60" height="84">'+
             '<span class="taste-info"><b>'+(lead?'<span class="taste-ribbon">'+label+'</span>':'')+title+'</b>'+
             '<span id="taste-why-'+i+'"><span class="taste-match">'+esc(match)+'</span>'+(lead?' '+phrase(reason):'')+'</span></span></button>'+
             '<button type="button" class="book-tick" data-check="'+i+'" aria-label="'+title+' 선택" aria-pressed="'+sel.has(t.id)+'"></button></li>';
          }).join('')+'</ol>',
        actions:[{label:'다시 하기',onClick:()=>{answers.length=0;question(0);}},{label:'목록으로',primary:true,onClick:leave}],
        after:body=>{
          const badge=body.querySelector('.taste-caption b');
          badge.tabIndex=-1;
          body.querySelectorAll('[data-volume]').forEach((b,i)=>{
            const book=rows[i].book;
            b.onclick=()=>{offset=body.scrollTop;detail(book,()=>results(book.id));};
          });
          body.querySelectorAll('[data-check]').forEach((b,i)=>{
            const book=rows[i].book;
            b.onclick=()=>{
              if(!b.isConnected||!mark(book))return;
              b.setAttribute('aria-pressed',String(sel.has(book.id)));
              badge.textContent=tally();
            };
          });
          const idx=rows.findIndex(r=>r.book.id===from);
          if(idx<0){focus(badge);return;}
          body.scrollTop=offset;
          const opened=body.querySelector('[data-volume="'+idx+'"]');
          opened.scrollIntoView({block:'nearest'});focus(opened);
        }
      });
    }
    return {entry,open:()=>{if(answers.length===questions.length)results();else{answers.length=0;question(0);}}};
  }
  return {create,rank};
})();
