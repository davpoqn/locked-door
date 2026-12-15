const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
for(const root of process.argv.slice(2)){
 const src=n=>fs.readFileSync(root+'/js/'+n+'.js','utf8');
 const lib=src('library3d'),screens=src('screens');
 const bookmark=vm.runInNewContext('('+lib.slice(lib.indexOf('function bookmarkLines('),lib.indexOf('function bookmarkCanvas('))+')');
 const x={measureText:s=>({width:[...s].length*20})};
 assert.equal(bookmark(x,'1234 소녀의 악보가 사라졌다').join(' '),'1234 소녀의 악보가 사라졌다');
 assert.equal(bookmark(x,'하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열',60).length,4);
 const t={id:'test',rooms:[{n:1,title:'마당'},{n:2,title:'현관'}],hook:'시작',title:'사건'};
 const save={at:1,states:{1:{pinned:['a'],deductions:{pair:true}}},cleared:{},journal:[
   {n:1,k:'1:a:',name:'의자',text:'남은 자국'}, {n:2,k:'2:b:',name:'비공개',text:'다른 방'}]};
 const button={isConnected:true},detail={},extra={hidden:true,querySelector:()=>detail};
 let modal,start,ready;
 const G={Themes:{chapterOf:()=>0,all:()=>[t],locked:()=>false,solved:()=>false,roomData:()=>({})},
 Save:{data:{last:{theme:t.id}},theme:()=>save},UI:{esc:String,modal:m=>{modal=m;m.after({querySelector:()=>extra})},isOpen:()=>true,hide(){}},
 Inquiry:{rules:()=>[['pair','','비공개']],canRead:()=>false},loadRooms:(id,f)=>{ready=f},Play:{start:(id,n)=>start=[id,n]}};
 const ctx={G,api:{},current:'library',show(){},$:()=>({querySelector:()=>button})};
 vm.runInNewContext(screens.slice(screens.indexOf('function lastCase()'),screens.indexOf('function resumeAt('))+';afterDoor()',ctx);
 assert.match(modal.html,/제1장/);assert.match(modal.html,/의자/);assert.doesNotMatch(modal.html,/비공개/);
 const resume=modal.actions.find(a=>a.primary);
 resume.onClick();assert(!start);ready();assert.equal(button.disabled,false);assert.doesNotMatch(detail.innerHTML||'',/비공개/);
 resume.onClick();assert.deepEqual(start,['test',1]);
 console.log('PASS',root,'resume, spoiler protection, bookmark word wrapping');
}
