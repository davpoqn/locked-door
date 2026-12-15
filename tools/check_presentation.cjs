const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=process.argv[2]||'app', G={},ctx={G};ctx.window=ctx;
for(const f of ['vendor/three.min','themes/catalog','js/case-data','js/presentation','js/casebook'])vm.runInNewContext(fs.readFileSync(root+'/'+f+'.js','utf8'),ctx);
let modal,rows,photos;
G.UI={esc:String,modal(m){modal?.close?.();modal=m}};
G.Space={evidencePhoto(id){photos.push(id);return ''}};
G.Save={theme(){return {}},persist(){}};
G.Inquiry={entries:()=>rows};
G.FX={tick(){},noted(){}};
let ghost=false;
ctx.document={body:{append(){ghost=true}}};
const target={isConnected:true,getBoundingClientRect:()=>({left:5,right:190,top:15,bottom:80}),classList:{toggle(){},remove(){}}};
function button(proof){
  return {dataset:{proof},addEventListener(_,fn){this.before=fn},click(){this.onclick()},querySelector:()=>({cloneNode:()=>({classList:{add(){}},style:{},remove(){ghost=false}})})};
}
let count=0;
for(const t of G.CATALOG){
 const [key,d]=Object.entries(G.caseData).find(([k,d])=>k.startsWith(t.id.slice(0,2)+'.')&&d.voice);
 const [who,proof,name,ask,reply,fact]=d.voice;
 const c={themeId:t.id,n:+key.split('.')[1],stage:{props:[]},st:{seen:{[who]:true}}};
 G.Play={cur:c};rows=[[who,{name:'speaker'}],[proof,{name:'unearned'}]];photos=[];
 G.Casebook.interview(c);assert(!modal.html.includes('unearned'));assert(!modal.html.includes(reply));
 c.st.seen.wrong=true;c.st.seen[proof]=true;
 rows.unshift(['wrong',{name:'wrong'}]);rows[2][1].name='found';
 G.Casebook.interview(c);
 const btn=[button(0),button(1)],list={querySelectorAll:()=>btn};
 modal.after({querySelectorAll:()=>btn,querySelector:s=>s==='.offer-to'?target:s==='.offer-row'?list:{scrollIntoView(){}}});
 assert.deepEqual(photos,[who,'wrong',proof]);
 btn[0].click();assert(!c.st.interview);
 const b=btn[1],p={pointerId:2,clientX:90,clientY:180,isPrimary:true,button:0},q={...p,clientY:55};
 b.onpointerdown(p);b.onpointermove(q);assert(ghost);b.onpointercancel(q);assert(!ghost&&!c.st.interview);
 b.onpointerdown(p);b.onpointermove(q);b.onpointerup({...q,clientX:230});assert(!c.st.interview);
 b.onpointerdown(p);b.onpointermove(q);b.onpointerup(q);
 assert(c.st.interview&&!ghost);assert(modal.html.includes(fact));count++;
}
assert.equal(count,G.CATALOG.length);console.log('PASS interviews',count,'hidden proof, wrong photo, cancel, miss, correct drag');
