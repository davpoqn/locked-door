// node tools/check_visual_evidence.cjs [app] [dist/web] [mobile/www]
// No browser or disk writes. Exercise only the books shipped in each catalogue.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const items = keys => Object.fromEntries(keys.map(key => [key,true]));
const words = html => Array.from(html.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g),m=>m[1]);
const alt = html => Array.from(html.matchAll(/aria-label="([^"]+)"/g),m=>m[1]).join(' ');
function validate(html,key) {
  assert.match(html,/<svg\b[^>]*viewBox=/,key);
  assert.doesNotMatch(html,/NaN|undefined|Infinity|\[object Object\]|<script\b|\bon\w+=|data-answer|정답/,key);
  assert.equal(html.match(/<svg\b/g).length,html.match(/<\/svg>/g)?.length,key);
  assert.equal(html.match(/<g\b/g)?.length,html.match(/<\/g>/g)?.length,key);
}
function verify(dir) {
  let modal;
  const G = {UI:{esc:String,modal:opts=>{modal=opts;}},Play:{}};
  const context = vm.createContext({G,setTimeout(){}});
  context.window=context;
  const read = file=>fs.readFileSync(path.join(dir,file),'utf8');
  const run = file=>vm.runInContext(read(file),context,{filename:file});
  const index=read('index.html');
  for(const file of ['js/visual-evidence.js','css/visual-evidence.css']){
    assert(index.includes(file),dir+' must load '+file);
    assert(read(file).length);
  }
  assert.match(read('js/screens.js'),/VisualEvidence\??\.clue/);
  for(const file of ['themes/catalog.js','js/visual-evidence.js','js/fieldwork.js'])run(file);
  const art=G.VisualEvidence, books=new Set(), rooms=new Map();
  let props=0,desks=0,decorated=0;
  const forbidden=()=>assert.fail('Visual evidence read a solution or saved guess');
  const roomState=(themeId,n,{flags=[],seen=[],inv=[]}={})=>({
    themeId,n,get stage(){return rooms.get(themeId.slice(0,2)+'.'+n)?.room;},
    st:{flags:items(flags),seen:items(seen),inv,get locks(){return forbidden();}}
  });
  for(const {id} of G.CATALOG.filter(t=>!t.tutorial)){
    const prefix='themes/'+id+'/';
    run(prefix+'index.js');
    for(const n of G.ROOM_INDEX[id]){
      run(prefix+'room'+String(n).padStart(2,'0')+'.js');
      const room=G.ROOMS[id][n], key=id.slice(0,2)+'.'+n;
      rooms.set(key,{id,n,room});
      // Cover the reference plates before any puzzle is solved.
      const c=roomState(id,n,{
        flags:['bush.open','hand.cmp','cal.mark','ask.fire','bell','count','out','sun','tap','payrollRead'],
        seen:room.props.map(p=>p.id).filter(Boolean),inv:Object.keys(room.items||{})
      });
      for(const p of room.props){
        const ref=key+'.'+p.id;
        const plate=art.clue(c,{id:p.id,get lock(){return forbidden();}});
        if(plate){
          validate(plate,ref);
          assert(alt(plate),ref+' missing accessible description');
          books.add(id);props++;
        }
        if(!p.lock)continue;
        const desk=art.desk(c,p.lock.id);
        if(desk){
          validate(desk,ref);
          assert(alt(desk),ref+' missing accessible description');
          assert(G.Fieldwork.modeOf(c,p.lock),ref+' has no workbench');
          desks++;
        }
        if(['01.1.route','08.4.pack','16.2.row','19.5.genko'].includes(key+'.'+p.lock.id)){
          const icons=cards(art,c,p.lock);
          assert.equal(icons.size,p.lock.options.length,ref);
          for(const [label,icon] of icons)validate(icon,ref+' '+label);
          decorated+=icons.size;
        }
      }
    }
  }
  assert([11,19].includes(books.size),'unexpected edition or missing art');
  assert.equal(books.size,G.CATALOG.filter(t=>!t.tutorial).length);
  assert(desks>=books.size,'incomplete workbench coverage');
  const ctx=(key,options)=>{
    const entry=rooms.get(key);
    assert(entry,'missing '+key);
    return roomState(entry.id,entry.n,options);
  };
  const puzzle=(key,id)=>{
    const p=rooms.get(key).room.props.find(p=>p.lock?.id===id);
    assert(p,'missing puzzle '+key+'.'+id);
    return p.lock;
  };
  const show=(key,id,options)=>art.desk(ctx(key,options),id);

  // Check both the alternate text and visible numbers. A gate on the drawing alone
  // must not leave a future clue accessible to a screen reader.
  for(const [key,id] of [
    ['01.4','height'],['02.4','glue'],['03.3','lastSample'],['04.11','days'],
    ['05.10','depart'],['06.1','rise'],['07.0','books'],['08.4','pack'],['09.6','panel'],
    ['10.0','log'],['11.6','shokai'],['12.1','panel'],['13.7','compass'],
    ['14.3','sec'],['16.2','row'],['17.1','amount'],['18.7','route']
  ]){
    if(rooms.has(key))assert.equal(show(key,id),'',key+' unlocked too early');
  }
  assert.equal(art.clue(ctx('01.1'),{id:'bush'}),'');
  assert(art.clue(ctx('01.1',{flags:['bush.open']}),{id:'bush'}));
  assert.equal(show('01.1','route',{flags:['bootPair']}),'','route must be inferred');
  verifyHeel(G,()=>modal,ctx('01.1'));

  // The two observations each eliminate four panels. Only the player combines them.
  const panel=puzzle('12.1','panel');
  const observe=(...flags)=>show('12.1','panel',{flags});
  const candidates=html=>Array.from(panel.options).filter(x=>alt(html).includes(x));
  const light=candidates(observe('sun')), sound=candidates(observe('tap'));
  assert.equal(light.length,2);assert.equal(sound.length,2);
  assert.deepEqual(light.filter(x=>sound.includes(x)),Array.from(panel.answer));
  const both=observe('sun','tap');
  assert.equal(candidates(both).length,3);
  assert.doesNotMatch(both,/ve-active|aria-selected|정답|공통된 패널/);
  assert.equal(observe('sun','tap','panel_open'),'');

  // Recalculate two numeric locks from the displayed evidence, not from logs.
  const height=show('01.4','height',{flags:['hand.cmp']});
  const [stature,own,unknown,other]=words(height);
  assert.equal(unknown,'?');
  assert.equal(String(stature*other/own),puzzle('01.4','height').answer);
  assert(!words(height).includes(puzzle('01.4','height').answer));
  const table=rooms.get('17.1').room.props.find(p=>p.id==='table');
  const payroll=table.actions.find(a=>a.label.includes('장부'));
  assert(payroll?.set,'the ledger action must record that the player opened it');
  const amounts=show('17.1','amount',{inv:['denpyo'],flags:[payroll.set],seen:['kaban']});
  const counts=words(amounts).slice(4).map(x=>Number(x.replace(/[¥× ]/g,'')));
  assert.equal(counts.length,12);
  let missing=0;
  for(let i=0;i<counts.length;i+=4)missing+=counts[i]*(counts[i+1]-counts[i+2]-counts[i+3])*100;
  const paid=Array.from(payroll.say.matchAll(/(\d+)엔\s+(\d+)다발/g),m=>Number(m[2]));
  assert.deepEqual(counts.filter((_,i)=>i%4===2),paid,'ledger and plate must agree');
  assert.equal(String(missing),puzzle('17.1','amount').answer);
  assert(!words(show('17.1','amount',{inv:['denpyo'],seen:['table','kaban']})).includes('× 3'));
  assert(!words(show('17.1','amount',{seen:['kaban']})).includes('× 18'));
  assert(!words(show('17.1','amount',{inv:['denpyo']})).includes('× 10'));
  const abacus=show('07.0','books',{seen:['soro']});
  assert(!abacus.includes(puzzle('07.0','books').answer));
  assert.equal(abacus,art.clue(ctx('07.0',{seen:['soro']}),{id:'soro'}));

  if(books.size===19) {
    const early=show('10.0','log',{flags:['count']});
    assert.equal(words(early).length,3);
    assert.doesNotMatch(alt(early),/32초|34초/);
    const late=show('10.0','log',{flags:['count','out']});
    const times=words(late).map(x=>{
      const [,m,s]=x.match(/^(\d+)′(\d+)″$/);
      return Number(m)*60+Number(s);
    });
    assert.equal(times.length,5);
    const [a,b,c,d,e]=times;
    assert.equal(b-a,c-b);assert.equal(c-b,d-c);
    assert.equal(String(b-a).padStart(2,'0')+(e-d),puzzle('10.0','log').answer);
    const pathOnly=show('18.7','route',{inv:['stopwatch']});
    assert(!words(pathOnly).includes('8')&&!alt(pathOnly).includes('샛길'));
    assert(words(show('18.7','route',{inv:['stopwatch'],seen:['kando']})).includes('8'));
    const rose=show('13.6','rose',{inv:rooms.get('13.6').room.startItems});
    const cipher=puzzle('13.6','rose');
    assert.equal(rose.match(/data-pane=/g).length,cipher.labels.length);
    assert(words(rose).length>0,'missing key from starting bag');
    assert.equal(words(show('13.6','rose')).length,0);
    assert(!rose.includes(cipher.answer));
    verifyBooks(cards(art,ctx('19.5'),puzzle('19.5','genko')),puzzle('19.5','genko'));
    // The miner waiting below the lift must use contrasting ink on light paper.
    const signal=show('03.9','signal');
    const heads=Array.from(signal.matchAll(/<circle cx="0" cy="-9" r="4" fill="([^"]+)"/g),m=>m[1]);
    assert.equal(heads.length,4);
    assert.notEqual(heads[1],heads[2],'waiting figure invisible on paper');
    assert.equal(heads[2],heads[3]);
  }
  console.log('PASS',dir,books.size,'books',props,'clue plates',desks,'workbenches',decorated,'illustrated controls');
}

function cards(art,c,lock){
  const icons=new Map();
  const buttons=lock.options.map(label=>({
    textContent:label,dataset:{node:label},
    insertAdjacentHTML(_,html){icons.set(label,html);}
  }));
  art.decorate({classList:{add(){}},querySelectorAll:()=>buttons},c,lock.id,[]);
  return icons;
}

function verifyBooks(icons,lock){
  const remaining=new Map();
  for(const [label,icon] of icons){
    const [,first,last]=alt(icon).match(/^(.+)에서 (.+)까지$/);
    assert(!remaining.has(first),'ambiguous scene '+first);
    remaining.set(first,{label,last});
  }
  let scene='종소리';
  const order=[];
  while(remaining.size){
    assert(remaining.has(scene),'missing scene '+scene);
    const {label,last}=remaining.get(scene);
    remaining.delete(scene);order.push(label);scene=last;
  }
  assert.equal(scene,'종소리');
  assert.deepEqual(order,Array.from(lock.answer));
  assert.notDeepEqual(Array.from(icons.keys()),order,'pieces already in order');
}

// Align the real trace using a simulated pointer. Neither the initial view nor
// a misplaced trace should reveal the missing stud. A decoy never gets a lens.
function verifyHeel(G,getModal,c){
  G.Play.cur=c;
  for(const id of ['pin','pmess']){
    const p=c.stage.props.find(o=>o.id===id);
    G.Fieldwork.comparePrint(p,()=>{});
    const modal=getModal();
    assert.match(modal.html,/class="heel-zoom" visibility="hidden"/);
    let visibility='hidden';
    const lens={setAttribute(name,value){if(name==='visibility')visibility=value;}};
    const status={};
    const svg={
      querySelector:q=>q==='.heel-zoom'?lens:{setAttribute(){}},
      getBoundingClientRect:()=>({left:0,top:0,width:290,height:202}),
      setPointerCapture(){}
    };
    modal.after({querySelector:q=>q==='.fw-print svg'?svg:status});
    const finger={clientX:201,clientY:98,pointerId:1,isPrimary:true,button:0,target:{closest:()=>null}};
    svg.onpointerdown(finger);svg.onpointerup(finger);
    assert.equal(visibility,'hidden');
    assert.doesNotMatch(status.textContent,/빈 징|포개진다/);
    modal.actions[1].onClick();
    assert.equal(visibility,id==='pin'?'visible':'hidden');
  }
}

for(const dir of process.argv.length>2?process.argv.slice(2):['app'])verify(dir);
