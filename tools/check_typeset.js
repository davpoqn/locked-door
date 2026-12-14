async (width)=>{
  const box=document.createElement('div');
  box.className='modal-body';
  box.style.cssText='position:fixed;left:-2400px;top:0;width:'+width+'px;display:block;padding:0;overflow:visible;visibility:hidden';
  document.body.append(box);
  try{
    const data=new Set(),visited=new WeakSet();
    function scan(v){
      if(typeof v==='string'){if(/[가-힣]/.test(v))data.add(v);return}
      if(!v||typeof v!=='object'||visited.has(v))return;
      visited.add(v);
      for(const item of Object.values(v))scan(item);
    }
    let rooms=0;
    for(const t of G.CATALOG.filter(t=>!t.tutorial)){
      await new Promise(ok=>G.loadRooms(t.id,ok));
      for(const r of Object.values(G.ROOMS[t.id])){rooms++;scan(r)}
      scan(t);
    }
    scan(G.fieldNotes);
    const cuts=[],overflow=[],splits=[],tmp=document.createElement('div'),range=document.createRange();
    let count=0,groups=0,windowPhrase=0;
    const batch=Array.from(data);
    for(let i=0;i<batch.length;i+=512){
      box.replaceChildren();
      for(const x of batch.slice(i,i+512)){
        tmp.innerHTML=x.replace(/<br\s*\/?>|<\/p>|<\/td>/gi,' ');
        const p=document.createElement('p');p.textContent=tmp.textContent;box.append(p)
      }
      const original=box.textContent;
      G.UI.glue(box);
      if(box.textContent!==original)throw Error('typeset changed original text');
      for(const p of box.children){
        if(p.scrollWidth>p.clientWidth+2)overflow.push(p.textContent.slice(0,55));
        for(const chunk of p.querySelectorAll('.ko-group')){
          groups++;
          if(chunk.textContent==='현관 창 밑까지')windowPhrase++;
          range.selectNodeContents(chunk);
          if(range.getClientRects().length>1)splits.push(chunk.textContent);
        }
        const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
        for(let n=w.nextNode();n;n=w.nextNode())for(const m of n.nodeValue.matchAll(/[가-힣]{2,}/g)){
          range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);count++;
          if(range.getClientRects().length>1)cuts.push(m[0]);
        }
      }
    }
    if(!windowPhrase||splits.includes('현관 창 밑까지'))throw Error('회귀: 현관 창 밑까지');
    return [rooms,data.size,count,cuts.length,overflow.length,cuts.slice(0,4),overflow.slice(0,4),{groups,windowPhrase,splits:splits.length,sample:splits.slice(0,4)}];
  }finally{box.remove()}
}
