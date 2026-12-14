const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const root of process.argv.length>2?process.argv.slice(2):['app']){
  const read=f=>fs.readFileSync(root+'/'+f,'utf8');
  const kinds=vm.runInNewContext(read('js/sound.js').match(/const AMB_KINDS = (\[[^;]+\]);/)[1]);
  const rooms=[],G={Sound:{KINDS:kinds},registerRoom:(id,n,r)=>{r.theme=id;rooms.push(r)}};
  const ctx=vm.createContext({G,window:{G}});
  vm.runInContext(read('js/roomtone.js'),ctx);
  const mix=G.RoomTone.forRoom;
  for(const id of fs.readdirSync(root+'/themes').filter(x=>/^\d\d-/.test(x)&&!x.startsWith('00-'))){
    for(const file of fs.readdirSync(root+'/themes/'+id).filter(x=>/^room\d+\.js$/.test(x)))vm.runInNewContext(read('themes/'+id+'/'+file),{G,window:{G}});
  }
  const combos=new Map();let missing=0,added=0;
  for(const room of rooms){
    const bed=room.ambience;
    if(!bed?.length)missing++;
    const key=[...(bed||[])].sort().join('+');combos.set(key,(combos.get(key)||0)+1);
    const actual=mix(room);assert(actual.length<=3&&actual.every(k=>kinds.includes(k)));
    for(const layer of bed||[])assert(actual.includes(layer));
    if(actual.length>bed?.length)added++;
    if(room.title==='나선계단')assert.equal(actual.join(),'clock');
  }
  const room={props:[{model:'wire-lamp'}],ambience:['drip']};
  assert.equal(mix(room).join(),'drip,hum');assert.equal(mix(room,[]).length,0);
  assert.equal(mix(room,null).length,0);assert.equal(mix(room,['fire','rain','wind']).length,3);
  G.Space={debug:{room,entries:[{p:room.props[0],visible:true,opts:{off:true}}]}};
  assert.equal(mix(room).join(),'drip');
  assert(rooms.length>0);console.log(root,{rooms:rooms.length,missing,combinations:combos.size,added,top:[...combos].sort((a,b)=>b[1]-a[1]).slice(0,3)});
}
