// Used by the 187 Node and Edge harnesses, invoked with --188.
// Deliberately do not duplicate the edition builder, browser or user profile.
import assert from 'node:assert/strict';
export function fairness({G,rows,clean,lesson}){
  const peers=new Map(), hits=[],numbers=[],probe=[];
  let turns=0,boards=0,models=0;
  for(const t of rows){
    if(!peers.has(t.r))peers.set(t.r,[]);
    peers.get(t.r).push(t);
  }
  for(const {k,c,l,r,ans,h,why,mode,opt} of rows){
    G.Play.cur=c;
    // Switch the solution to an unreadable property while asking for all
    // three forms of assistance. This includes the default practice SVG.
    const desc=Object.getOwnPropertyDescriptor(l,'answer');
    let svg;
    try{
      Object.defineProperty(l,'answer',{configurable:true,get(){throw Error(k+' consulted verdict')}});
      svg=clean(lesson(c,l));
      assert.deepEqual(G.Guidance.forRoom(c),h,k);
      for(const visited of [false,true]){
        const seen=visited?Object.fromEntries(r.props.filter(o=>o.id).map(o=>[o.id,true])):{};
        const copy={...c,st:{...c.st,seen}};
        // Identical layout and words except for the player's own picks.
        const mask=(s,values)=>values.slice().sort((a,b)=>b.length-a.length)
          .reduce((a,w)=>a.replaceAll(w,'·'),s);
        const varying=new Set();
        for(let j=0;j<8;j++){
          const values=l.labels.map((_,i)=>String.fromCharCode(0xe000+j*32+i));
          const value=G.RetryLines[k](copy,values);
          varying.add(mask(value,values));
          turns++;
        }
        assert.equal(varying.size,1,k+' inferred a value');
      }
    }finally{Object.defineProperty(l,'answer',desc)}
    if(mode==='rebuild'){
      models++;
      assert.doesNotMatch(svg,/일요일|일행입구|휴식0분|10시30분|신사뒷문|침구쪽지/,k);
    }else if(mode!=='classic'&&!['shadow','study','rail'].includes(mode))boards++;
    for(const other of peers.get(r)){
      const input=[other.l.prompt,...other.l.labels,...other.h,other.why];
      for(const a of new Set(ans)){
        const x=clean(a);
        if(l.type==='digits'&&input.some(s=>clean(s).replace(/\D/g,'').includes(x)))numbers.push([k,other.k]);
        if(x.length<2)continue;
        if(other.k!==k&&input.some(s=>clean(s).includes(x))){
          // A following challenge may refer to a *solved* prerequisite.
          const required={ '16.9.memory':'accused','16.9.verdict':'memory_open','18.3.bell':'hide_open',
            '18.10.ch5a':'cup_open','18.12.final':'bellmean_open' }[other.k];
          if(other.k==='16.9.verdict')assert.equal(peers.get(r).find(x=>x.k==='16.9.memory').p.if,'accused');
          if(!required||!(other.p.if||'').split('&').includes(required))hits.push([k,other.k,a]);
        }
      }
    }
    if(k==='02.2.night'){
      const glossary=l.prompt.split('<br>').filter(s=>s.includes(' — ')).map(s=>s.split(' — ')[0]);
      assert.deepEqual(glossary,Array.from(opt(0)).sort((a,b)=>a.localeCompare(b,'ko')));
      assert.notDeepEqual(glossary,ans);
      assert.match(l.prompt,/다시 걸린/);
    }
    if(k==='05.2.habits'){
      assert.match(l.prompt,/손보기 전/);
      assert(!ans.some(x=>l.prompt.includes(x)));
    }
    if(k==='01.1.route'){
      const seen={oaks:true,pmess:true,pout:true,pin:true};
      const hands=['떡갈나무','현관문','연못 쪽','덤불'];
      for(const at of hands){
        const msg=G.RetryLines[k]({...c,st:{seen}},[at,'현관 창','산울타리']);
        probe.push(msg.replace(at,'표식'));
      }
      assert.equal(new Set(probe).size,1,'route discloses a decoy');
    }
  }
  assert.deepEqual(hits,[],'cross-lock text: '+JSON.stringify(hits));
  assert.deepEqual(numbers,[],'digits: '+JSON.stringify(numbers));
  console.log('PASS 188',rows.length,'blind guidance and demo reads,',models,'model plates,',turns,'masked submissions,',boards,'editable boards');
}

// Real lock and desk with a restored completed draft. Replaying the onComplete
// handoff here isolates the lock-side contract. The stamp test below additionally
// fires actual DOM input events; check_fieldwork.js tests operations separately.
async function resume188(){
  let complete;
  const bind=G.Fieldwork.bind,valid=G.Breakthrough.valid,old=G.Play.cur;
  const button=()=>q186('#modal-actions .primary');
  G.Fieldwork.bind=(...args)=>{complete=args[4];return bind(...args)};
  G.Breakthrough.valid=()=>false;
  let total=0;
  try{
    for(const {id} of G.CATALOG.filter(t=>!t.tutorial&&!t.legacy)){
      for(const [n,stage] of Object.entries(G.ROOMS[id]))for(const obj of stage.props){
        const l=obj.lock;if(!l)continue;
        const c={themeId:id,n:+n,stage,st:{wrong:0,locks:{},seen:{},flags:{},inv:[]}};
        const mode=G.Fieldwork.modeOf(c,l);
        if(!mode||['study','shadow','rail','rebuild'].includes(mode))continue;
        const key=id+'.'+n+'.'+l.id;
        const must=(ok,msg)=>{if(!ok)throw Error(key+' '+msg)};
        const real=Array.from(l.answer),other=real.slice();
        if(l.distinct&&real.length>1)[other[0],other[1]]=[other[1],other[0]];
        else if(l.type==='choice')other[0]=(l.slotOptions?.[0]||l.options).find(v=>v!==real[0]);
        else if(mode==='calendar')other[3]=String(+real[3]-1);
        else other[real.length-1]=l.type==='text'?(real.at(-1)==='A'?'B':'A'):(real.at(-1)==='0'?'1':'0');
        let view;
        for(const hand of [other,real]){
          G.UI.hide();
          G.Play.cur=c;
          const s=c.st.locks[l.id]={hand:hand.slice(),sectionOrder:true,wrong:0,total:0,rechecks:1};
          G.Locks.open(obj);
          const before=JSON.stringify(s);
          const descriptor=Object.getOwnPropertyDescriptor(l,'answer');
          try{
            Object.defineProperty(l,'answer',{configurable:true,get(){throw Error(key+' graded during edit')}});
            complete();
            must(before===JSON.stringify(s),'mutated draft');
            must(!button().hidden&&!q186('.lock-msg.ok'),'lost confirmation');
            const now=q186('.fw-tip').textContent;
            must(now.includes('추리 확인')&&(!view||view===now),'verdict in tip');
            view=now;
          }finally{Object.defineProperty(l,'answer',descriptor)}
          if(hand===other){
            button().click();
            must(s.rechecks===2&&!s.total&&!c.st.wrong&&!q186('.lock-msg.ok'),'retry failed '+JSON.stringify(s)+' '+q186('.lock-msg').textContent);
          }
        }
        total++;
      }
    }
  }finally{
    G.UI.hide();G.Play.cur=old;
    G.Fieldwork.bind=bind;G.Breakthrough.valid=valid;
  }
  return total;
}
export async function boards188(run,limit){
  const result=await run('('+resume188.toString()+')()');
  assert.equal(result,limit===19?182:99);
  console.log('PASS 188',limit,result,'paired draft callbacks and explicit misses');
}
export async function screens188(run,size,capture){
  await size(390,844);
  for(const k of ['02.2.night','05.2.habits']){
    await capture(k);
    await run('q186(".wb-fold").click();true');
    await capture(k,'-full',true);
  }
  for(const k of ['14.15.swap','19.7.dozo'])await capture(k);
  await run('open187("08.8.akechi8")');
  await run('q186(".lesson-open").click();true');
  assert.doesNotMatch(await run('q186(".lesson-sheet").textContent'),/일요일/);
  await capture('08.8.akechi8','-practice',true);
  await run('q186(".lesson-back").click();true');
  await run(`(()=>{
    const id=G.CATALOG.find(t=>t.id.startsWith('05-')).id;
    G.Themes={all:()=>G.CATALOG,chosen:()=>[id]};
    G.Save.data={experience186:{level:1,ids:[id],completed:[],shelf:G.CATALOG.map(t=>t.id).sort().join('|')}};
    return open187("05.2.habits");
  })()`);
  assert.equal(await run('G.Experience.level(G.Play.cur)'),1);
  await run('window.stamp188=(i,j)=>{q186("[data-token=\\""+j+"\\"]").click();q186("[data-slot=\\""+i+"\\"]").click()};'+
    'window.state188=()=>G.Play.cur.st.locks.habits;for(let j=0;j<7;j++)stamp188(j,0);true');
  assert.equal(await run('state188().rechecks===1&&!G.Play.cur.st.wrong'),true);
  assert.match(await run('q186("#modal-body").textContent'),/드로잉과 비교한 모습/);
  await capture('05.2.habits','-miss',true);
  await run('stamp188(0,2);true');
  const tip=await run('q186(".fw-tip").textContent');
  assert.match(tip,/추리 확인/);
  await capture('05.2.habits','-edit',true);
  await run('stamp188(0,2);true');
  assert.equal(await run('q186("#modal-actions .primary").hidden'),true);
  await run('q186("[data-undo]").click();true');
  await run('for(let j=1;j<4;j++)stamp188(j,2);stamp188(6,1);true');
  assert.equal(await run('q186(".fw-tip").textContent'),tip);
  assert.equal(await run('state188().rechecks===1&&!q186(".lock-msg.ok")'),true);
  // The restored draft must not auto-solve until its owner confirms.
  await run('G.UI.hide();G.Locks.open(G.Play.cur.stage.props.find(p=>p.lock?.id==="habits"));true');
  assert.equal(await run('!q186("#modal-actions .primary").hidden&&!q186(".lock-msg.ok")'),true);
  await run('q186("#modal-actions .primary").click();true');
  assert.equal(await run('!!q186(".lock-msg.ok")&&!G.Play.cur.st.wrong'),true);
  await run('G.Save.data={};true');
  await size(844,390);await capture('14.15.swap','-wide');
  await size(390,844);
  console.log('PASS 188 actual stamps, retry, edit, undo, restored correct draft, submit');
}
