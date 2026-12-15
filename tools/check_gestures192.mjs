// node tools/check_gestures192.mjs [app|mobile/www|dist/web]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=path.resolve(process.argv[2]||'app');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const file of ['js/input.js','js/gestures192.js','js/scenery192.js','css/field192.css','js/space.js']){
  assert.ok(html.includes(file),file);
  assert.ok(fs.existsSync(path.join(root,file)),file);
}
const G={};
const ctx=vm.createContext({G,window:{G},performance});
const read=file=>vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
read('js/gestures192.js');
const styles=new Map();
let rooms=0,props=0;
G.registerRoom=(key,n,room)=>{
  if(!key||key.startsWith('00-'))return;
  rooms++;
  G.attachFieldNotes(key,n,room);
  for(const p of room.props||[]){
    if(p.deco||!p.model||!(p.name||p.look||p.looks||p.actions||p.take||p.lock||p.use))continue;
    const k=G.FieldHands.kind(p);
    assert.ok(k,[key,n,p.id].join('.'));
    styles.set(k,(styles.get(k)||0)+1);props++;
  }
};
read('js/field-notes.js');
for(const theme of fs.readdirSync(path.join(root,'themes')).filter(d=>/^\d\d-/.test(d))){
  for(const file of fs.readdirSync(path.join(root,'themes',theme)).filter(f=>/^room\d+\.js$/.test(f)))
    read(path.join('themes',theme,file));
}
assert.ok([219,118].includes(rooms),rooms);
assert.ok(styles.size>=16,styles.size);
let frames=0;
for(const style of [...styles.keys(),'shake','knock','push','rub']){
  for(const aspect of [320/568,390/844,568/320,844/390]){
    for(const x of [0,.5,1])for(const y of [0,.5,1]){
      let last;
      for(let i=0;i<=60;i++){
        const pose=G.FieldHands.pose({style,x,y},i/60,aspect,'night');
        frames++;
        const {aim}=pose;
        assert.ok(aim.weight>=0&&aim.weight<=1);
        assert.ok(aim.x>=.17&&aim.x<=.83&&aim.y>=.39&&aim.y<=.76);
        assert.equal(aim.side,x<.43?'l':'r');
        assert.ok(pose[aim.side==='l'?'r':'l'].y<-.6,'inactive arm must rest');
        if(i===0||i===60)assert.equal(aim.weight,0);
        if(i===30)assert.equal(aim.weight,1);
        for(const side of ['l','r']){
          const a=pose[side];
          assert.equal(a.curl.length,4);
          const coords=[a.out,a.y,a.z,a.roll,a.lift,a.inward,a.thumb,...a.curl];
          assert.ok(coords.every(Number.isFinite),style);
          assert.ok(a.curl.every(c=>c>=0&&c<=1));
          if(last){
            const b=last[side];
            assert.ok(Math.hypot(a.out-b.out,a.y-b.y,a.z-b.z)<.12,style);
          }
        }
        last=pose;
      }
    }
  }
}
assert.equal(G.FieldHands.render(null,{style:'speak'},.5,1,'day'),true,'no arm when talking');
console.log({root,rooms,props,styles:Object.fromEntries(styles),frames});
