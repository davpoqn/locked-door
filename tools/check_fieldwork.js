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
const persist=G.Save.persist;G.Save.persist=()=>{};
try {
for(const l of list){
let mode=G.Fieldwork.modeOf({themeId:l.t,n:l.n},l);if(!mode)continue;
const s={},ans=Array.from(l.answer),o=i=>l.slotOptions?.[i]||l.options;
const $=q=>box.querySelector(q), all=q=>[...box.querySelectorAll(q)];
const click=(q,i=0)=>{let b=all(q)[i];if(!b)throw Error('missing '+q+i);b.click()};
const choose=(q,x)=>{const b=all(q).find(t=>t.textContent.trim()===x);if(!b)throw Error('missing '+x);b.click()};
let desk;
try{
desk=G.Fieldwork.bind(box,l,s,mode);
if(desk.read())throw Error('initial');
for(let i=0;i<ans.length;i++){
const x=ans[i],idx=o(i)?.indexOf(x)
switch(mode){
case 'thread': click('[data-slot]',i);click('[data-tie]',idx);break;
case 'press': click('[data-slot]',i);click('[data-seal]',idx);break;
case 'splice': {click('[data-slot]',i);const el=$('.wb-shuttle');el.value=idx;el.oninput();click('[data-splice]');break}
case 'faceprint':case 'cloth':case 'weekday':case 'doors':case 'wheel':click('[data-slot]',i);click('[data-pick]',idx);break;
case 'tracks':click('[data-road="'+i+'"]',idx);break;
case 'switches':click('[data-bar="'+i+'"]',idx);break;
case 'strike':click('[data-slot]',i);for(let j=0;j<o(i).length;j++)if(j!==idx)click('[data-eliminate]',j);break;
case 'eclipse':{const [a,b]=all('.st-beam ~ label input');a.value=+ans.slice(0,2).join('');a.oninput();b.value=ans[2];b.oninput();click('[data-plot]');i=99;break}
case 'route':click('[data-node]',idx);break;
case 'cipher':case 'trail': click('[data-node="'+i+'"]',idx);break;
case 'file':click('[data-slot]',i);choose('[data-token]',x);break;
case 'shutter':{click('[data-slot]',i);let el=$('input');el.value=idx;el.oninput();click('[data-set]');break}
case 'stamp':click('[data-token]',idx);click('[data-slot]',i);break;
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
} finally {G.Save.persist=persist;box.remove()}
const expected=G.CATALOG.filter(t=>!t.tutorial).length===11?107:201;
if(count!==expected || fail.length) throw Error(JSON.stringify({count,expected,fail}));
console.log("Fieldwork passed",count);return [count,fail]
})()
