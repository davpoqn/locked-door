// Run in a disposable local game session with one active case. Uses the real modal and save slots.
(async()=>{
const c=G.Play.cur;G.UI.hide();G.Save.persist=()=>{};G.Direction.clear();
const p=s=>document.querySelector('#modal '+s),all=s=>Array.from(document.querySelectorAll('#modal '+s))
const number=G.CATALOG.filter(t=>!t.tutorial).length
const res={count:0,notes:new Set(),empty:0,wrongs:0,partial:0,transfer:0,errors:[]}
for(const {id:t} of G.CATALOG.filter(t=>!t.tutorial)){
 await new Promise(resolve=>G.loadRooms(t,resolve))
 for(const [n,r] of Object.entries(G.ROOMS[t])){
  Object.assign(c,{stage:r,n:+n,themeId:t});c.st.seen={};c.st.inv=r.startItems||[];c.st.flags={}
  for(const obj of r.props||[])if(obj.lock){
   const L=obj.lock,key=t.slice(0,2)+'.'+n+'.'+L.id
   const must=(value,msg)=>{if(!value)throw Error(msg)}
   const reopen=(classic=false)=>{G.UI.hide();G.Locks.open(obj,classic)}
   const turn=d=>{
     if(d.hidden)p('[data-dial-index="'+d.dataset.i+'"]')?.click()
     must(!d.hidden,'hidden dial '+d.dataset.i)
     d.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown'}))
   }
   const opts=i=>L.type==='choice'?L.slotOptions?.[i]||L.options:[...'0123456789']
   try{
    res.count++
    const note=G.RetryLines[key]
    must(note,'missing retry')
    const phrase=typeof note==='string'?note:note(c,[])
    must(typeof phrase==='string'&&phrase.length>=8,'empty note')
    res.notes.add(phrase)
    c.st.locks={};reopen(true)
    const d=all('.dial'),inputs=all('.lock-slot input')
    const state=c.st.locks[L.id]
    const submit=()=>p('#modal-actions .primary').click()
    if(d.length){
      must(d.every(b=>b.classList.contains('dial-empty')&&b.getAttribute('aria-valuetext')==='선택 전'),'preselected')
      submit();must(!state.total&&!p('.lock-msg.ok'),'blank accepted')
      res.empty++
      turn(d[0])
      const x=d[0].getAttribute('aria-valuetext')
      reopen(true)
      must(p('.dial').getAttribute('aria-valuetext')===x&&all('.dial-empty').length===d.length-1,'partial draft')
      res.partial++
    }
    const ans=Array.from(L.answer)
    const wrong=ans.slice()
    if(L.distinct&&wrong.length>1)[wrong[1],wrong[0]]=[wrong[0],wrong[1]]
    else wrong[0]=inputs.length?(ans[0]==='A'?'B':'A'):opts(0).find(x=>x!==ans[0])
    if(!inputs.length){
      const reels=all('.dial')
      for(let i=0;i<reels.length;i++){
       const dial=reels[i]
       let k=opts(i).length+2
       const shown=G.Studies186?.label(key,c.st.inv,wrong[i])??wrong[i];
       while(k-->0&&dial.getAttribute('aria-valuetext')!==shown)turn(dial)
       must(k>=0,'wrong selection unavailable '+i)
       if(shown!==wrong[i])must(state.draft[i]===wrong[i],'display name changed the saved value')
      }
    }else for(let i=0;i<inputs.length;i++)inputs[i].value=wrong[i]
    submit()
    must(!p('.lock-msg.ok')&&p('.lock-msg')?.textContent?.length>2,'no error message')
    if(!L.feedback&&L.id!=='route')must(p('.lock-msg').textContent.includes(phrase)||typeof note==='function','retry not shown')
    res.wrongs++
    if(G.Fieldwork.modeOf(c,L)){
      c.st.locks[L.id]={hand:ans.map((x,i)=>i?null:x),sectionOrder:true,total:0,wrong:0}
      reopen(false);p('[data-classic]').click()
      if(L.type==='text'){
        const field=p('.lock-slot input')
        must(field.value===ans[0],'workbench to letters')
        field.value='B';field.dispatchEvent(new Event('input'))
      }else{
        const dial=p('.dial')
        must(dial.getAttribute('aria-valuetext')===ans[0],'workbench to dial')
        turn(dial)
      }
      const edit=L.type==='text'?'B':p('.dial').getAttribute('aria-valuetext')
      reopen()
      const small=p('.fw-top small')
      must(small?.textContent.startsWith('1 / '),'classic to workbench '+small?.textContent)
      p('[data-classic]').click()
      must((L.type==='text'?p('.lock-slot input').value:p('.dial').getAttribute('aria-valuetext'))===edit,'lost edit')
      res.transfer++
    }
   }catch(e){res.errors.push([key,e.message])}finally{G.UI.hide()}
  }
 }
}
return {...res,notes:res.notes.size}
})()
