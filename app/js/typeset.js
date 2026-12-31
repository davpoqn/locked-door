// Keep meaningful groups together without altering the text used by puzzles or copy.
window.G=window.G||{};
G.Typeset=(()=>{
  const dynamic='#lib-bm-ch,#lib-bm-at,#lib-pg-title,#lib-last-title,#lib-caption,#lib-kick,#lib-sub,#lib-resume,#study-move,#lib-note-lines,#lib-note small,#lib-pg-text,#lib-last-text,#toast,#post-guide,#insp-body,#insp-title,#modal-title,#modal-actions,#todo>span,#study-guide';
  const prose=dynamic+',p,.say,.pcap,.cap,.paper,.lines,.return-place,blockquote,.ev-paper,.ko-sentence,.inq-msg,.bt-discovery,.modal-body,.lock-msg,.fw-guide,.hint-text,.memo-text,.hand-sheet [data-sheet="items"] details';
  const excluded='pre,code,textarea,[contenteditable],svg,canvas,.lock-row,.ko-group,.ko-strip,select,option';
  const deskCopy='#modal :is(.br-desk .br-rules,.wb-summary,.question-full,.i186-help,.r187-instruction,.r187-observed>div,.fw-tip,.fw-guide,.hint-text,.case-month .w-summary,.lock-msg,.wp-question,.wp-notice,.wp-readout,.wp-source p,.yr-question,.yr-tip)';
  const labels='button,label,li,dd,dt,summary,h1,h2,h3,h4,.menu-row,.modal-actions,.modal-title,.modal-head,.fw-guide,.fw-tip,.hud-center .case-name,#place-name,.sb-caption,.cast-role';
  // Preserve ordinary spaces, including when the text is copied or read aloud.
  // Priority matters for phrases such as "그 두 쪽의", where groups overlap.
  const units=/(?:^|[\s(「『“‘"《〈·•\[\]【:：])((?:(?:한두|두세|서너|몇|첫|마지막|스무|(?:열|스물|서른|마흔|쉰|예순|일흔|여든|아흔)?(?:한|두|세|네|다섯|여섯|일곱|여덟|아홉)|열|스물|서른|마흔|쉰|예순|일흔|여든|아흔|제?\d+(?:[.:,]\d+)*)[ \t]+(?:타래|총소리|물건|노란[ \t]+띠|겹|집|말|올|숙녀|이름|주머니|건|사리|처녀|아이|폭|닙|열쇠|무더기|약실|상자|몸|글|갈래|수첩|괄호|줌|음|편|알|탑|버스|문장|아가씨|사진|간격|행동|종이|표|판|자|갑|길|채|닢|방|모금|실링|증거|사건|투고|표지|소리|단서|바늘|가게|손가락|목숨|손|사람|단위|자리|시선|주소|군데|켤레|그루|치|해|발짝|자루|걸음|마디|더미|가락|포기|바퀴|시간|초|분|시|년|월|일|개|명|장|곳|층|쪽|칸|권|점|줄|마리|대|배|조|살|회|개비|발|벌|송이|통|병|잔|매|가지|쌍|짝|가닥|묶음|다발|끈|매듭|조각|번째|번|글자|단계|거리|발자국|구|원|달|차례|cm|mm|km|m|kg|g)[가-힣]{0,6}|(?:그|이|저|지난|어느|같은|다음)[ \t]+(?:밤|날|때|곳|쪽|사람|시각|순간|방|책|장|사건|아침|저녁)[가-힣]{0,5})(?:[)"'”’」』》〉】\]]+[가-힣]{0,4})?[,.…!?。！？:："'”’」』》〉】)\]]*)(?=$|[\s(·•…:：/“‘「『〈《【\[])/gu;
  // An action and its short auxiliary form a single reading beat. Keep the
  // source spaces intact, even in changing instructions and quoted labels.
  const shortAction=/(?:^|[\s(「『“‘"《〈·•])((?:두 시선[가-힣]{0,4}|[A-Z]\d{1,3} \d{1,4}|\d{1,3} [가-힣]{1,5}곶[가-힣]{0,3}|\d{1,3} (?:[A-Z][a-z]{1,8}|octobre)|\d{1,2}[:.]\d\d [가-힣]{1,6}|[가-힣]{1,4}(?:아|어|여|해|려|춰|겨|꿔|내|재|둬|펴|봐|워|켜|쥐|며|쳐|라|러|줘|어봐|아봐|춰봐) (?:보세요|봐요|봅시다|보자|볼까요|보시오|보십시오|보니|보면|보아야겠다|봐야겠다|보겠다|두세요|둘까요|주세요|줘요)|몇 (?:엔|분|초|걸음|시|명|번|m)[가-힣]{0,4})[,.…!?。！？"'”’」』》〉)]*)(?=$|[\s·•])/gu;
  // A quoted label and its particle stay together, including when
  // punctuation would otherwise create a line break after the quote.
  const quoted=/(?:^|[\s(·•])((?:[‘“「『〈《"'][가-힣0-9]{1,4}(?: [가-힣0-9]{1,4})?|[가-힣0-9]{1,7})[’”」』〉》"'](?:으로|에서|에게|이라|라고|라는|처럼|부터|까지|[은는이가을를의과와도로만에])[가-힣]{0,2}[,.…!?。！？]*)(?=$|[\s·•])/gu;
  // Browsers may break at a sign inside a single word, as in "수첩(3월",
  // "홍차·녹차", "하양→검정" or "쪽)에만". Keep the word whole, together with
  // any group it touches.
  const joint=/\S\(|\S[·→~](?=\S)|[)”’…][가-힣]|[□○×―—─⸺]|--/;
  // Short sense groups move together. Keep the normal space in copied text.
  const readingBeat=/(?:^|[\s(「『“‘"《〈·•:])((?:끝엔 마로가|내 이름|무슨 역할을 했나|샛길 왕복|어느 (?:문|서랍)|(?:오른쪽|왼쪽) 칸|말한 건|다시 누르면|(?:범행|출입) (?:동기|범위)|(?:무슨|같은|다른) 역할|(?:다음|이전|앞선|같은|다른|마지막|첫|이|그) (?:단어|문장|질문|장면|페이지|사람|단서|날|장소|기록|칸|지점|사진|방|사건|순서|자리)|(?:(?:더|가장|조금|훨씬) (?:빨리|늦게|멀리|가까이|느리게|먼저|천천히|높이|낮게)|반응 시간|옹이구멍 아래|범죄 관련|된소리 표|사건 기록|첫 번째|두 번째|세 번째|첫소리 [ㅇㅅ]|그날 밤|그 순간|바로 아래|바로 위|조금 더|한 걸음))(?:들)?(?:이|가|을|를|은|는|에|에는|로|으로|와|과|의|도|만|에서|까지|부터|처럼|보다|이라|이라면|이다|입니다|으로는|마다|까지는|과는|에도)?[,.!?…’”」』]?)(?=\s|$)/gu;
  function glue(value,list,start,end,cell){
    for(const w of value.matchAll(/\S{2,}/g)){
      if(!/[가-힣]/.test(w[0])||!joint.test(w[0]))continue;
      // A long word would push a table past the page; let it break at its sign.
      if(cell&&w[0].length>6)continue;
      let a=w.index,b=a+w[0].length;
      const hit=list.filter(m=>start(m)<b&&a<end(m));
      if(hit.some(m=>start(m)<=a&&end(m)>=b))continue;
      for(const m of hit){a=Math.min(a,start(m));b=Math.max(b,end(m));list.splice(list.indexOf(m),1)}
      const text=value.slice(a,b);
      // A longer phrase may still wrap at its own spaces in a narrow column.
      list.push({0:text,1:text,index:a,unit:text.length<=12,joined:true});
    }
    return list;
  }
  function matches(value,more,cell){
    const fixed=[...value.matchAll(units)];
    const start=m=>m.index+m[0].length-m[1].length;
    const end=m=>m.index+m[0].length;
    for(const m of [...value.matchAll(readingBeat),...value.matchAll(shortAction),...value.matchAll(quoted)]){
      if(!fixed.some(f=>start(m)<end(f)&&start(f)<end(m)))fixed.push(m);
    }
    const rest=[...value.matchAll(more)].filter(m=>!fixed.some(f=>start(m)<end(f)&&start(f)<end(m)));
    for(const m of fixed)m.unit=true;
    return glue(value,fixed.concat(rest),start,end,cell).sort((a,b)=>start(a)-start(b));
  }
  // A short modifier and its location, a noun followed by a bound noun or a unit,
  // and compound predicates. A group wider than the page can still wrap at spaces.
  const groups=/(?:^|[ \t])((?:[가-힣]{1,6}[을를] (?:따라|지나|향해|가로질러|통해)|(?:가장 )?(?:짧은|긴|낡은|새|굳은|젖은|가느다란|좁은|두꺼운|작은|커다란|붉은|검은|흰|낮은|얇은) [가-힣]{1,7}|(?:(?:[가-힣]{1,5}의|현관|거실|서재|침실|복도|식당|응접실|부엌|별채|계단|객실|정원|저택|마당|욕실|대문|안쪽|바깥|오른쪽|왼쪽|뒤쪽|앞쪽|열린|닫힌|깨진|작은|낡은|낮은|붉은|검은|하얀|초록|노란|푸른|흰) )?[가-힣A-Za-z0-9]{1,7} (?:아래쪽|위쪽|오른쪽|왼쪽|건너편|맞은편|가운데|한가운데|사이|안쪽|바깥쪽|뒤편|너머|아래|근처|옆|밑|위|밖|안|앞|뒤)(?:에서부터|으로부터|으로|까지|에서|부터|에는|마다|쪽|만|도|에|의|은|는|를|을|이|가|로|이다|이었다){0,2}|(?:한|두|세|네|몇|첫|다섯|여섯|일곱|여덟|아홉|열|\d+(?:[.:,]\d+)*) (?:번|초|분|시간|시|년|월|일|개|명|장|곳|층|번째|쪽|칸|권|점|줄|걸음|마리|대|cm|mm|km|m|kg)[가-힣]{0,4}|[가-힣]{1,6} (?:수 (?:있|없)|때|것|듯|동안|사이|뿐|채|처럼|때문|만큼)[가-힣]{0,4}|(?:현관|거실|서재|침실|복도|식당|부엌|별채|정원|객실) (?:창문?|문|탁자|출입구|계단)[가-힣]{0,3})(?:[,.…!?。！？]["'”’」』]?|[”’」』][,.!?]?)?)(?=\s|$)/gu;
  // [text, stop, space, text, stop, space, …]. Joined again, it is the source.
  function sentences(value){
    // A closing » or ) stays on the line of the sentence it closes.
    const parts=value.split(/([.!?。！？…]+[”’」』")]*(?: »)?)([ \t]+)(?!»)/u);
    // "Mr. Horatio" and "T. C." are not the ends of sentences.
    for(let i=0;i+3<parts.length;){
      if(parts[i+1]==='.'&&/(?:^|[\s(«“‘"'])(?:[A-Z]|Mrs?|Dr|St|No)$/.test(parts[i]))
        parts.splice(i,4,parts[i]+parts[i+1]+parts[i+2]+parts[i+3]);
      else i+=3;
    }
    return parts;
  }
  // Puzzle tips and retries are often replaced after the modal's initial
  // prose pass. Keep complete sentences together here too. The same
  // .ko-sentence as the book can wrap internally if a sentence is wider
  // than the column. Preserve every space and never rewrite rich content.
  function deskSentences(n){
    const el=n.parentElement;
    if(el.childNodes.length!==1||!el.matches(deskCopy)||el.closest('.ko-sentence,label,summary')||
       (el.closest('button')&&!el.matches('.wb-summary'))||
       /[\r\n]/.test(n.data))return [n];
    const parts=sentences(n.data);
    if(parts.length===1)return [n];
    const frag=document.createDocumentFragment(),texts=[];
    for(let i=0;i<parts.length;i+=3){
      const text=parts[i]+(parts[i+1]||'');
      if(text){
        const span=document.createElement('span');
        span.className='ko-sentence';span.textContent=text;
        frag.append(span);texts.push(span.firstChild);
      }
      if(parts[i+2])frag.append(parts[i+2]);
    }
    n.replaceWith(frag);
    return texts;
  }
  function apply(root){
    if(!root?.querySelectorAll||!document.createTreeWalker)return;
    const walk=document.createTreeWalker(root,4),nodes=[];
    for(let n=walk.nextNode();n;n=walk.nextNode()){
      const el=n.parentElement;
      if(!/[가-힣]|\d [A-Za-z]/.test(n.data)||(!n.data.includes(' ')&&!/[가-힣]{17}/.test(n.data)&&
        // A narrow table column may still need the break.
        (!joint.test(n.data)||el?.closest('td,th'))))continue;
      if(!el||el.closest(excluded)||!el.closest(prose+','+labels+','+deskCopy))continue;
      // Do not rewrite nodes used by the working model or input engine.
      if(el.closest('.fw-work')&&!el.closest(deskCopy))continue;
      nodes.push(n);
    }
    for(const n of nodes.flatMap(deskSentences)){
      const value=n.data;
      let cursor=0,frag;
      const cipher=/[가-힣]{17,}/g;
      const button=n.parentElement.closest('button:not(#todo)');
      const chunks=matches(value,groups,!!n.parentElement.closest('td,th'));
      if(!button)for(const m of value.matchAll(cipher))chunks.push({0:m[0],1:m[0],index:m.index,strip:true});
      for(const match of chunks.sort((a,b)=>a.index-b.index)){
        if(button&&!match.unit&&!match.joined&&!button.matches('.wb-fold,.dial-question'))continue;
        const start=match.index+match[0].length-match[1].length;
        if(start<cursor)continue;
        frag??=document.createDocumentFragment();
        if(start>cursor)frag.append(value.slice(cursor,start));
        const span=document.createElement('span');
        span.className=match.strip?'ko-strip':match.unit?'ko-group ko-unit':'ko-group';
        if(match.strip){
          span.tabIndex=0;span.setAttribute('role','region');span.setAttribute('aria-label','종이띠를 좌우로 밀어 읽기');
        }
        span.textContent=match[1];frag.append(span);
        cursor=start+match[1].length;
      }
      if(!frag)continue;
      if(cursor<value.length)frag.append(value.slice(cursor));
      n.replaceWith(frag);
    }
  }
  // Watch only prose updated outside the modal flow. Never touch puzzle inputs.
  if(typeof MutationObserver==='function'){
    const observe=()=>{
      const watcher=new MutationObserver(records=>{
        const changed=new Set(records.map(r=>r.target));
        for(const el of changed)if(el.isConnected)apply(el);
      });
      for(const el of document.querySelectorAll(dynamic.replace('#todo>span','#todo'))){
        apply(el);watcher.observe(el,{childList:true,subtree:true});
      }
      // A retry can replace a tip after the initial modal typesetting pass.
      // Ignore board redraws and do not rewrite controls containing input.
      const modal=document.getElementById('modal-body');
      if(modal){
        // Keep the active tray in view, including after the puzzle redraws
        // its controls. Only the three layouts with a dedicated scrollport
        // put the active tray first. Leave focus and puzzle data alone.
        modal.addEventListener('toggle',({target})=>{
          // The optional Braille chart is inserted after the paper is
          // composed. Only touch its prose, never the user's note or cells.
          if(target.matches?.('details.br-desk[open]')){
            apply(target.querySelector('.br-rules'));
            return;
          }
          if(!target.matches?.('.wp-tool > details.wp-part[open]'))return;
          const tray=target.parentElement;
          if(target.closest('.wp-sheet:is([data-model=loop],[data-model=garden],[data-model=cups])')){
            for(const other of tray.querySelectorAll(':scope > details[open]')){
              if(other!==target)other.open=false;
            }
            tray.scrollTop=0;
          }
        },true);
        const feedback=new MutationObserver(records=>{
          const targets=new Set();
          for(const {target} of records){
            if(target.isConnected&&target.matches?.(deskCopy))targets.add(target);
          }
          targets.forEach(apply);
        });
        feedback.observe(modal,{childList:true,subtree:true});
      }
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});else observe();
  }
  return {apply,matches,sentences};
})();
