async (width)=>{
const box=document.createElement('div');box.className='modal-body';box.style.cssText='position:fixed;left:-2400px;top:0;width:'+width+'px;display:block;padding:0;overflow:visible;visibility:hidden';document.body.append(box)
const data=new Set();let rooms=0
for(const t of G.CATALOG.filter(t=>!t.tutorial)){
 await new Promise(ok=>G.loadRooms(t.id,ok))
 for(const r of Object.values(G.ROOMS[t.id])){rooms++
 for(const p of r.props||[])for(const x of [p.name,p.look,p.lock?.prompt,p.lock?.todo,...(p.looks||[]).map(x=>x.text)])if(typeof x==='string'&&/[가-힣]/.test(x))data.add(x)
 for(const v of r.cards||[]){data.add(v.title);data.add(v.text)}
 for(const x of r.hints||[])if(typeof x==='string')data.add(x)
 }}
const cuts=[],overflow=[];let count=0;const tmp=document.createElement('div'),range=document.createRange()
for(const x of data){if(!x)continue;tmp.innerHTML=x.replace(/<br\s*\/?>|<\/p>|<\/td>/gi,' ');const p=document.createElement('p');p.textContent=tmp.textContent;box.append(p)}
G.UI.glue(box)
for(const p of box.children){
if(p.scrollWidth>p.clientWidth+2)overflow.push(p.textContent.slice(0,55))
const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode())for(const m of n.nodeValue.matchAll(/[가-힣]{2,}/g)){
range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);count++
if(range.getClientRects().length>1)cuts.push(m[0])}}
box.remove();return [rooms,data.size,count,cuts.length,overflow.length,cuts.slice(0,4),overflow.slice(0,4)]
}
