// node tools/check_witness189.mjs app dist/web
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {first11} from './edition.mjs';

export const pairs=[
  ["01.2.sabots.l","01.9.j12.l"],
  ["02.1.gryce.l","02.6.gryce.l"],
  ["03.3.kakari.l","03.8.kakari.l"],
  ["04.3.maid.l","04.11.maid.v0"],
  ["05.6.mabel.l","05.12.mabel.l"],
  ["06.8.tom.l","06.11.tom.l"],
  ["07.6.moroto.l","07.11.moroto.l"],
  ["08.7.kita1.l","08.8.kita.l"],
  ["09.0.sproot.l","09.9.sproot.v0"],
  ["10.1.mitamura.l","10.8.mita.l"],
  ["11.2.g3jochu.l","11.7.otoyo.l"],
  ["12.5.piece","12.11.intro"],
  ["13.3.chizuko.l","13.9.chizuko.l"],
  ["14.1.oh.l","14.16.oh0.l"],
  ["15.3.yoshioka.l","15.9.yoshioka.a0"],
  ["16.2.vendor.l","16.8.vendor.l"],
  ["17.4.watashi.l","17.9.satsu.l"],
  ["18.0.kamiyama.l","18.10.kamiyama.l"],
  ["19.1.westwall.l","19.10.westwall.l"]
];
// Room field keys use l for look, v for conditional looks, a for action results.
export const targets=[
  ["01.9.intro",["10월 30일","새벽 1시","네 사람"],[],"",""],
  ["01.9.j12.l",["창 2","나였다","교수도","자크를 보았다"],[],"@p12|@t8",""],
  ["01.9.j0.l",["자크가","숨결"],[],"@t0",""],
  ["02.6.gryce.l",["그라이스 형사","한나","고백서","스탬프","가위"],["어느 서랍"],"",""],
  ["02.7.intro",["이튿날","세 시","국장"],[],"",""],
  ["03.8.kakari.l",["기쿠치","미네키치","계장","거적 더미","내가 갔을 땐","7번 막장 쪽"],[],"",""],
  ["03.8.shina.l",["오시나","기쿠치","아침"],[],"",""],
  ["04.11.maid.v0",["12월 25일","모든 방","그냥 물","아저씨 말씀","못 하나"],[],"","m.ask"],
  ["04.11.aoki.v0",["매달 28일","장갑","조수 놈","11월 28일 아오키 다미조 급료 수령"],[],"","a.ask"],
  ["05.12.intro",["1년 남짓","햄스테드","메이블 맨더슨","당신이 생각한"],[],"",""],
  ["05.12.mabel.l",["맨더슨 부인","상복","자줏빛","목소리"],[],"",""],
  ["05.11.cupples.l",["컵플스","회색 가루","남편","Perhaps"],[],"",""],
  ["06.11.tom.l",["1월 21일","사건 아침","2주","데본포트","미국","리버풀","5시 15분","5시 25분","7시 15분","열쇠"],[],"",""],
  ["06.11.aunt.l",["드랩덤프","그 아침","시신"],[],"",""],
  ["07.10.moroto.v0",["한 해에 두 번","지장보살","해의 높이","내일 같은 시각","그 각만큼"],["하루도 같은"],"@t1700|@t1715|@t1725|@t1735","@t1725|@t1735"],
  ["07.11.moroto.l",["모로토","두 자","어제 에보시바위","같은 쪽","비율"],[],"",""],
  ["08.8.kita.l",["엔도","옆방","기타무라","아케치","월요일","회사"],["담배 상자","6시"],"",""],
  ["08.8.kita.a0",["매일 밤","6시","옆방","월요일 아침","경찰","기타무라"],[],"","!q1"],
  ["08.8.kita.v0",["기타무라","월요일","6시","직접 들었다","경찰"],["화요일","담배 상자"],"","q1"],
  ["08.8.kita.v1",["기타무라","월요일","화요일","태엽"],["6시","담배 상자"],"","q2"],
  ["08.8.kita.v2",["형사에게 들은","담배 상자 속","궐련","사진","병만"],["6시","화요일"],"","q3"],
  ["09.9.sproot.v0",["11월","에이다","발코니 계단","여덟아홉 치","침대로","곧 닫았지요"],["차로"],"","s.win"],
  ["09.9.sproot.v1",["오늘","15분","20분","폰 블론","시벨라","에이다","리글랜더","저녁 뒤","먼저 타셨습니다"],["발코니"],"","s.drv"],
  ["10.7.mita.l",["사기 애자","무전실","관사","탑 입구","촛불","계단","도모다"],[],"",""],
  ["10.8.mita.l",["계단","아즈마야","미타무라","오른손","윗도리","소사","미도리","스물여덟","작년","요코하마","반년 전","가을"],[],"",""],
  ["11.3.otake.l",["노파 댁","오타케","열아홉","시골 말씨","보따리"],[],"",""],
  ["11.7.otoyo.l",["후키야","하숙집","오토요","앞치마","경찰"],["오타케"],"",""],
  ["11.7.intro",["12월 12일","영장","후키야","넉 장 반","가사모리 판사"],[],"",""],
  ["11.9.fukiya.l",["후키야","망토","3일 오후","사이토"],["덫","반투명"],"@dusk",""],
  ["12.6.piece",["목요일 저녁","질베르와 보슈레","대낮","서재 앞 보도","모르트피에르"],["같은 시각"],"",""],
  ["12.11.intro",["3월 10일 정오","129호","클라리스가 아침","내가"],[],"",""],
  ["13.3.chizuko.l",["밤 11시","노부코","에키스케","세 번","자정","베개 밑","밤새","세 배"],[],"",""],
  ["13.9.chizuko.l",["발코니","뒷계단 벽장","나왔다지요","장화는 에키스케","덧신은 레베즈","가죽신"],[],"",""],
  ["14.16.oh0.l",["고문변호사","오상억","증거가 있소","물증","화장실"],["은몽이 해월","도화복","명수대에서 한 발짝"],"!$dohwa",""],
  ["14.16.intro",["어젯밤","아래층","문학수","오상억","해월은 죽었습니다","호외"],["도화복"],"",""],
  ["15.9.yoshioka.l",["기관고 직원","B역","이웃들"],["14일","오사센","딸"],"",""],
  ["15.9.yoshioka.a0",["14일","15일","짓포샤 이웃","장지 틈","화환","기관고 사무실 기록부"],["오사센"],"","!got_tanmun"],
  ["16.8.vendor.l",["크레이프","카키색","8시","골목 어귀","못 봤습니다","온 길"],["담에 가려","꺾인 안쪽"],"",""],
  ["16.8.kobayashi2.l",["고바야시 형사","진흙","안으로 들어온"],[],"has:doro",""],
  ["17.9.intro",["아침","나는 점원 차림","친구의 머리맡","당초무늬"],[],"",""],
  ["17.9.satsu.l",["어젯밤","친구에게 남은","10엔"],["가짜"],"",""],
  ["18.10.kamiyama.l",["변호사","가미야마","8시 14분","손목시계","Movado"],["안채","푸딩","다몬"],"",""],
  ["18.10.yae.a0",["딱 둘","큰 이 하나","작은 이 하나","일주일 전","피카이치","가요코","주방","홀 탁자"],[],"!cup_open",""],
  ["19.10.westwall.l",["서쪽 벽","오라버니의 누이동생","정혼자","와카바야시","이마 높이"],[],"",""],
  ["19.9.oisu.l",["아침","큰 회전의자","빈 의자","엽궐련"],["마사키","10월","11월"],"",""]
];
export function field(G,key){
  const [prefix,n,pid,k]=key.split('.');
  const id=G.CATALOG.find(t=>t.id.startsWith(prefix+'-'))?.id;
  if(!id)return null;
  const r=G.ROOMS[id][n];
  if(pid==='piece')return {name:r.fragment.title,s:r.fragment.text,n,id};
  if(pid==='intro')return {name:r.title,s:r.intro,n,id};
  const p=r.props.find(o=>o.id===pid);
  const e=k==='l'?null:k.startsWith('v')?p.looks[+k.slice(1)]:(p.actions||p.acts)[+k.slice(1)];
  return {name:p.name,s:e?(e.text||e.say):p.look,n,id,vis:p.if,cond:e?.if,label:e?.label};
}
export function load(root){
  const c={G:{}};c.window=c;
  const read=f=>vm.runInNewContext(readFileSync(path.join(root,f),'utf8'),c,{filename:f});
  read('themes/catalog.js');
  const {G}=c;
  for(const {id} of G.CATALOG){
    read('themes/'+id+'/index.js');
    for(const n of G.ROOM_INDEX[id])read('themes/'+id+'/room'+String(n).padStart(2,'0')+'.js');
  }
  return G;
}
function audit(root){
  const G=load(root), ids=Array.from(G.CATALOG,t=>t.id.slice(0,2));
  assert.deepEqual(ids,G.CATALOG.length===11?[...first11]:Array.from({length:19},(_,i)=>String(i+1).padStart(2,'0')));
  assert.deepEqual(pairs.filter(([k])=>ids.includes(k.slice(0,2))).map(([k])=>k.slice(0,2)),ids);
  for(const [first,later] of pairs){
    const a=field(G,first),b=field(G,later);
    if(!a){assert.equal(b,null);continue}
    assert.ok(a.s&&b.s&&a.id===b.id&&+a.n<+b.n,later);
  }
  const src=readFileSync(path.join(root,'js/screens.js'),'utf8');
  const body=src.slice(src.indexOf('  function cond(expr)'),src.indexOf('  const flagBox'));
  assert.ok(body.includes('G.Save.theme'));
  const st={flags:{},phase:'',inv:[]},flags={};
  const box={cur:{st},G:{Save:{theme:()=>({flags})}}};
  const cond=vm.runInNewContext(body+'\ncond',box);
  let changes=0,gated=0,tests=0;
  for(const [key,markers,avoid,vis,gate] of targets){
    const a=field(G,key);if(!a)continue;
    changes++;
    assert.equal(a.vis||'',vis,key);assert.equal(a.cond||'',gate,key);
    for(const x of markers)assert.ok(a.s.includes(x),key+' missing '+x);
    for(const x of avoid)assert.ok(!a.s.includes(x),key+' leaks '+x);
    if(!vis&&!gate)continue;
    gated++;
    const atoms=[...new Set([vis,gate].filter(Boolean).flatMap(s=>s.split(/[&|]/)).map(v=>v.replace(/^!/,'')))];
    const phases=['',...atoms.filter(k=>k.startsWith('@')).map(k=>k.slice(1))];
    const bits=atoms.filter(k=>!k.startsWith('@'));
    const outcomes=new Set();
    for(const phase of phases)for(let mask=0;mask<2**bits.length;mask++){
      st.phase=phase;st.flags={};st.inv=[];
      for(const name in flags)delete flags[name];
      bits.forEach((k,i)=>{
        if(!(mask&(1<<i)))return;
        if(k.startsWith('has:'))st.inv.push(k.slice(4));
        else if(k[0]==='$')flags[k.slice(1)]=true;
        else st.flags[k]=true;
      });
      const visible=!!((!a.vis||cond(a.vis))&&(!a.cond||cond(a.cond)));
      outcomes.add(visible);tests++;
    }
    assert.ok(outcomes.has(true)&&outcomes.has(false),key);
  }
  // Each response and its persistent note are complementary. Enumerate all
  // possible subsets, including re-entry after asking only the second question.
  const cases=[['04',11,'maid',['m.ask']],['04',11,'aoki',['a.ask']],['08',8,'kita',['q1','q2','q3']],['09',9,'sproot',['s.win','s.drv']]];
  let subsets=0;
  for(const [no,n,id,keys] of cases){
    const tid=G.CATALOG.find(t=>t.id.startsWith(no+'-')).id;
    const p=G.ROOMS[tid][n].props.find(o=>o.id===id);
    for(let m=0;m<2**keys.length;m++){
      subsets++;
      st.flags={};
      keys.forEach((k,i)=>{if(m&(1<<i))st.flags[k]=true});
      for(const k of keys){
        const act=p.actions.find(a=>a.set===k);
        const look=p.looks.find(a=>a.if===k);
        assert.ok(act&&look,k);
        assert.equal(cond(look.if),!!st.flags[k],k);
        assert.equal(cond(act.if),!st.flags[k],k);
      }
    }
  }
  const before=field(G,'14.16.oh0.l');
  if(before){
    const after=field(G,'14.16.oh.l');
    assert.ok(after.s.includes('도화복'));
    for(const got of [false,true]){
      flags.dohwa=got;
      assert.equal(cond(before.vis),!got);
      assert.equal(cond(after.vis),got);
    }
  }
  console.log('PASS',root,{books:ids.length,changes,gated,tests,subsets});
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  for(const root of process.argv.length>2?process.argv.slice(2):['app'])audit(root);
}
