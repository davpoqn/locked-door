// Run in a clean local browser console after the game loads. Use a disposable profile.
(async()=>{
const box=document.createElement('div');
box.style.cssText='width:305px;position:fixed;top:0;left:0;z-index:100000;background:white';
box.className='fw-work';document.body.appendChild(box)
const list=[];
for(const {id:t} of G.CATALOG.filter(t=>!t.tutorial)){
  await new Promise(resolve=>G.loadRooms(t,resolve));
  for(const [n,room] of Object.entries(G.ROOMS[t])){
    for(const p of room.props||[])if(p.lock)list.push({...p.lock,t,n,key:t+'.'+n+'.'+p.lock.id});
  }
}
const fail=[];let count=0;
const persist=G.Save.persist,prior=G.Play.cur;G.Save.persist=()=>{};
try {
for(const l of list){
let mode=G.Fieldwork.modeOf({themeId:l.t,n:l.n},l);if(!mode)continue;
const s={},ans=Array.from(l.answer),o=i=>l.slotOptions?.[i]||l.options;
const $=q=>box.querySelector(q), all=q=>[...box.querySelectorAll(q)];
const click=(q,i=0)=>{let b=all(q)[i];if(!b)throw Error('missing '+q+i);b.click()};
const shown=b=>!!b?.getClientRects().length;
const label=b=>[...b.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join('').trim()||b.textContent.trim();
const choose=(q,x,read=label)=>{
  const b=all(q).find(t=>shown(t)&&read(t)===x);
  if(!b||b.disabled)throw Error('missing visible '+q+' '+x);
  b.click()
};
// Read the physical gate after each tap. Neither a saved source index nor the
// first position of a shuffled strip identifies a candidate.
const seek=(q,read,x,n)=>{
  for(let j=0;j<n;j++){
    if(read()===x)return;
    const next=$(q);if(!shown(next))throw Error('missing transport '+q);
    next.click()
  }
  throw Error('unreachable value '+x)
};
let desk;
try{
G.Play.cur={themeId:l.t,n:+l.n,stage:G.ROOMS[l.t][l.n],st:{seen:{diagram:true},flags:{},inv:[]}};
if(mode==='rebuild'){
  // Fixtures are the physical quantities entered in a previous session.
  const restored=[[4,5],[10,7],[8,8,4],[2,0,0],[126,20],[5,15,7],[10,0,2],[3,2,3,1],[0,6,1,1,2],[1,0],[0,15],[66,-43,11],[10,8],[8,16],[0,1,0],[3,2,1],[15,20,0],[1,1,5],[1,2,1]];
  s.trial187={values:restored[+l.t.slice(0,2)-1],axis:0};
  G.Play.cur.st.seen={kando:true,hara:true,hyaku:true,juu:true,clock:true};
  G.Play.cur.st.inv=['stopwatch'];
}
desk=G.Fieldwork.bind(box,l,s,mode);
if(desk.read())throw Error('initial');
for(let i=0;i<ans.length;i++){
const x=ans[i],idx=o(i)?.indexOf(x)
switch(mode){
case 'rebuild':click('[data-ink]');i=99;break;
case 'study':{
 const selectors=all('.i186-controls button:not(.i186-stamp)').slice(-ans.length);
 for(let j=0;j<o(i).length&&!selectors[i].textContent.endsWith(' · '+G.Studies186.label(G.Instruments186.key(G.Play.cur,l),G.Play.cur.st.inv,x));j++)selectors[i].click();
 if(i===ans.length-1)click('.i186-stamp');
 break;
}
case 'shadow':for(let n=0;n<5;n++)click('.i186-controls button',2);click('.i186-stamp');break;
case 'rail':for(let n=0;n<24;n++)click('.i186-controls button',1);click('.i186-stamp');break;
case 'thread': click('[data-slot]',i);choose('[data-tie]',x);break;
case 'press': click('[data-slot]',i);choose('[data-seal]',x);break;
case 'splice':click('[data-slot]',i);seek('[data-next]',()=>label($('.wb-film output')),x,o(i).length);click('[data-splice]');break;
case 'faceprint':case 'cloth':case 'weekday':case 'doors':click('[data-slot]',i);choose('[data-pick]',x);break;
case 'wheel':click('[data-slot]',i);choose('[data-pick]',x,b=>label(b).replace(/^\d+\s+/,''));break;
case 'tracks':choose('[data-road="'+i+'"]',x);break;
case 'switches':
  if($('[data-station]'))click('[data-station="'+i+'"]');
  choose('[data-bar="'+i+'"]',x);break;
case 'strike':click('[data-slot]',i);for(const y of o(i))if(y!==x)choose('[data-eliminate]',y);break;
case 'eclipse':{const [a,b]=all('.st-beam ~ label input');a.value=+ans.slice(0,2).join('');a.oninput();b.value=ans[2];b.oninput();click('[data-plot]');i=99;break}
case 'route':choose('[data-node]',x,b=>b.dataset.node);break;
case 'cipher':case 'trail': {
  const drum='[data-drum="'+i+'"]';
  if($(drum)){
    // The letter sheet is closed initially. Use the neighbouring wheel face
    // when possible, otherwise open the sheet before touching its letters.
    const neighbours=drum+' [data-step]:not([data-step="0"])';
    if(all(neighbours).some(b=>label(b)===x)){choose(neighbours,x);break}
    click(drum+' [data-step="0"]')
  }
  choose('[data-node="'+i+'"]',x);break;
}
case 'file':click('[data-slot]',i);choose('[data-token]',x);break;
case 'shutter':click('[data-slot]',i);seek('.fw-port .fw-roller button:last-child',()=>label($('.fw-port strong')),x,o(i).length);click('[data-set]');break;
case 'stamp':{
  const group=all('.fw-fold').findIndex(page=>page.querySelector('[data-slot="'+i+'"]'));
  if(group>=0&&!shown(all('[data-slot]')[i]))click('[data-page]',group);
  click('[data-token]',idx);
  if(!shown(all('[data-slot]')[i]))throw Error('hidden stamp slot '+i);
  click('[data-slot]',i);break;
}
case 'link':case 'place':click('[data-slot="'+i+'"]');click('[data-token]',idx);break;
case 'timeline':choose('[data-token]',x);break;
case 'code':case 'ledger':click('[data-char="'+x+'"]');break;
case 'signal':for(let j=0;j<parseInt(x);j++)click('[data-bell]');click('[data-set]');break;
case 'scale':{let el=$('input');el.value=ans.join('');el.oninput();click('[data-set]');i=99;break}
case 'panel':click('[data-cell]',l.id==='bar'?idx+3*o(1).indexOf(ans[1]):l.type==='digits'?4*(+x-1)+(+ans[1]-1):idx);i=99;break;
case 'calendar':for(let jumps=0;jumps<12&&parseInt($('.fw-roller strong').textContent)!==+ans.slice(0,2).join('');jumps++)click('.fw-roller button',1);click('[data-day="'+Number(ans.slice(2).join(''))+'"]');i=99;break;
case 'clock':case 'compass':{
let size=1;if(l.type==='digits')size=ans.length===4||i%3!==0?2:1;
const val=mode==='compass'?x:parseInt(ans.slice(i,i+size).join(''));
let k=65;while(k--){let text=$('.fw-roller strong').textContent;if((mode==='compass'?text:parseInt(text))===val)break;click('.fw-roller button',1)}
if(k<0)throw Error('rotation '+i+' '+val);click('[data-set]');i+=size-1;break}
default:throw Error(mode)
}}
if(JSON.stringify(ans)!==JSON.stringify(desk.read()))throw Error('values '+desk.read());
desk.dispose();desk=G.Fieldwork.bind(box,l,s,mode);
if(JSON.stringify(ans)!==JSON.stringify(desk.read()))throw Error('state');
click('[data-clear]');if(desk.read())throw Error('clear');
click('[data-undo]');
if(JSON.stringify(ans)!==JSON.stringify(desk.read()))throw Error('undo');
desk.dispose();desk=G.Fieldwork.bind(box,l,s,mode);
if(JSON.stringify(ans)!==JSON.stringify(desk.read()))throw Error('undo lost on reopen');
count++;
}catch(e){fail.push([l.key,mode,e.message])}finally{desk?.dispose()}}
} finally {G.Play.cur=prior;G.Save.persist=persist;box.remove()}
const slim=G.CATALOG.filter(t=>!t.tutorial).length===11;
const expected=(slim?(G.Studies186?111:107):G.Studies186?214:G.Instruments186?203:201)+(G.Recon187?(slim?5:7):0);
if(count!==expected || fail.length) throw Error(JSON.stringify({count,expected,fail}));
console.log("Fieldwork passed",count);return [count,fail]
})()
