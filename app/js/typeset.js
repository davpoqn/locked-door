// Keep meaningful groups together without altering the text used by puzzles or copy.
window.G=window.G||{};
G.Typeset=(()=>{
  const dynamic='#lib-note-lines,#lib-pg-text,#lib-last-text,#toast,#post-guide,#insp-body,#todo>span,#study-guide';
  const prose=dynamic+',p,.say,.pcap,.cap,.paper,.lines,.return-place,blockquote,.ev-paper,.ko-sentence,.inq-msg,.bt-discovery,.modal-body,.lock-msg,.fw-guide,.hint-text,.memo-text';
  const excluded='pre,code,textarea,[contenteditable],svg,canvas,.lock-row,.fw-work,.ko-group,.ko-strip,button:not(#todo),select,option';
  // A short modifier and its location, a noun followed by a bound noun or a unit,
  // and compound predicates. A group wider than the page can still wrap at spaces.
  const groups=/(?:^|[ \t])((?:[가-힣]{1,6}[을를] (?:따라|지나|향해|가로질러|통해)|(?:가장 )?(?:짧은|긴|낡은|새|굳은|젖은|가느다란|좁은|두꺼운|작은|커다란|붉은|검은|흰|낮은|얇은) [가-힣]{1,7}|(?:(?:[가-힣]{1,5}의|현관|거실|서재|침실|복도|식당|응접실|부엌|별채|계단|객실|정원|저택|마당|욕실|대문|안쪽|바깥|오른쪽|왼쪽|뒤쪽|앞쪽|열린|닫힌|깨진|작은|낡은|낮은|붉은|검은|하얀|초록|노란|푸른|흰) )?[가-힣A-Za-z0-9]{1,7} (?:아래쪽|위쪽|오른쪽|왼쪽|건너편|맞은편|가운데|한가운데|사이|안쪽|바깥쪽|뒤편|너머|아래|근처|옆|밑|위|밖|안|앞|뒤)(?:에서부터|으로부터|으로|까지|에서|부터|에는|마다|쪽|만|도|에|의|은|는|를|을|이|가|로|이다|이었다){0,2}|(?:한|두|세|네|몇|첫|다섯|여섯|일곱|여덟|아홉|열|\d+(?:[.:,]\d+)*) (?:번|초|분|시간|시|년|월|일|개|명|장|곳|층|번째|쪽|칸|권|점|줄|걸음|마리|대|cm|mm|km|m|kg)[가-힣]{0,4}|[가-힣]{1,6} (?:수 (?:있|없)|때|것|듯|동안|사이|뿐|채|처럼|때문|만큼)[가-힣]{0,4}|(?:현관|거실|서재|침실|복도|식당|부엌|별채|정원|객실) (?:창문?|문|탁자|출입구|계단)[가-힣]{0,3})(?:[,.…!?。！？]["'”’」』]?|[”’」』][,.!?]?)?)(?=\s|$)/gu;
  function apply(root){
    if(!root?.querySelectorAll||!document.createTreeWalker)return;
    const walk=document.createTreeWalker(root,4),nodes=[];
    for(let n=walk.nextNode();n;n=walk.nextNode()){
      if(!/[가-힣]/.test(n.data)||(!n.data.includes(' ')&&!/[가-힣]{17}/.test(n.data)))continue;
      const el=n.parentElement;
      if(!el?.closest(prose)||el.closest(excluded))continue;
      nodes.push(n);
    }
    for(const n of nodes){
      const value=n.data;
      let cursor=0,frag;
      const cipher=/[가-힣]{17,}/g;
      const matches=[...value.matchAll(groups)];
      for(const m of value.matchAll(cipher))matches.push({0:m[0],1:m[0],index:m.index,strip:true});
      for(const match of matches.sort((a,b)=>a.index-b.index)){
        const start=match.index+match[0].length-match[1].length;
        if(start<cursor)continue;
        frag??=document.createDocumentFragment();
        if(start>cursor)frag.append(value.slice(cursor,start));
        const span=document.createElement('span');
        span.className=match.strip?'ko-strip':'ko-group';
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
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});else observe();
  }
  return {apply};
})();
