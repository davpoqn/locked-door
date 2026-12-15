// Regression for a delayed transition from 15.7 to 15.8 after opening 15.11.
// Run the game's transition functions with controllable delays, without a device.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
for(const dir of process.argv.length>2?process.argv.slice(2):['app']){
  const source=fs.readFileSync(dir+'/js/screens.js','utf8');
  const begin=source.indexOf('let entryTicket = 0;');
  const state=source.indexOf('    if (metric) stage.theme',begin);
  const go=source.indexOf('  function moveOn(');
  const end=source.indexOf('  function leave()',go);
  const last=source.indexOf('\n  }',end);
  assert.ok(0<begin&&begin<state&&state<go&&go<end&&end<last);
  const calls=[],props=[],chapters=[],ads=[],rooms=[],stage={props:[]};
  let loaded=true,card;
  const G={
    Themes:{get:()=>({rooms:[{n:7},{n:8},{n:11}]}),roomData:()=>loaded?stage:null,
      chapterOf:(_,n)=>n===7?1:2,stages:()=>[{},{}]},
    ROOM_INDEX:{case:[7,8,11]},catalog:()=>true,
    Save:{persist:()=>{}},Honors:{result:()=>''},Breakthrough:{book:()=>''},
    Screen:{},Screens:{leaveTo:()=>{}},Post:{isCase:()=>false},
    UI:{modal:m=>card=m,toast:()=>{}},Storybook:{truth:(id,from,fn)=>chapters.push(fn)},
    Shop:{betweenStages:(id,from,to,fn)=>ads.push(fn)},
    Sampler:{inside:()=>false,canEnter:()=>true},
    loadRooms:(id,fn)=>rooms.push(fn),loadPropTheme:(id,fn)=>props.push(fn)
  };
  const q=vm.runInNewContext('(()=>{let cur,engine;'+source.slice(begin,state)+
    'cur={themeId,n,stage};calls.push(n);}\n'+source.slice(go,last+4)+
    '\nreturn {start,moveOn,leave}})()',{
    G,calls,isRoom:()=>true,$:()=>({}),setTimeout:()=>1,clearTimeout:()=>{}
  });
  function enter(n){q.start('case',n);props.pop()()}
  function win(){enter(7);q.moveOn('case',7,{fragment:{title:'test'}},true,{})}
  win();card.close();chapters.shift()();ads.shift()();props.shift()();
  assert.equal(calls.at(-1),8,'normal transition');
  for(const pending of ['card','story','ad','props','leave']){
    win();let delayed=card.close;
    if(pending!=='card'){delayed();delayed=chapters.shift()}
    if(['ad','props','leave'].includes(pending)){delayed();delayed=ads.shift()}
    if(pending==='props'||pending==='leave'){delayed();delayed=props.shift()}
    if(pending==='leave')q.leave();else enter(11);
    const prior=calls.slice();delayed();delayed();
    assert.deepEqual(calls,prior,pending);
  }
  loaded=false;q.start('case',8);loaded=true;enter(11);rooms.shift()();
  assert.deepEqual(props,[]);assert.equal(calls.at(-1),11);
  win();card.close();chapters.shift()();const twice=ads.shift();twice();twice();
  assert.equal(props.length,1);props.pop()();assert.equal(calls.at(-1),8);
  console.log('PASS',dir,'normal and delayed navigation, chapter, card, ad, room and prop requests, leave and duplicate completion');
}
