// node tools/check_testimony191.mjs app dist/web
// Spoilers. Exercise the same observation text, art captions and visibility rules as the game.
import {readFileSync} from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {load,field} from './check_witness189.mjs';
import {first11} from './edition.mjs';

// key, speaker, temporal reference, visible when, response gate, facts to retain
export const samples=[
  ["01.7.cat.l","앙주누","그날 밤","@1300|@1330","","녀석,밖에서,안주인"],
  ["02.2.kate.l","케이트","그저께","@day","","엘리너,10시,한나,아침,주머니"],
  ["03.4.kogashira.l","반장","철문 틈","","","구호실,거적,12시 5분,후루이"],
  ["04.8.driver.v0","아오키","추울 때","","d.when","단추,처음부터,오늘 처음,핸들"],
  ["05.5.martin.l","마틴","일요일 밤","","","11시 반,12시 반,6시 반,걸쇠,빗장"],
  ["06.8.crowl.v0","크롤","1년 전","","talk2","작업대,톰,콘스턴트,친구,질투,휘파람"],
  ["07.5.stall.l","장수","11시 50분","","","동생이라던가,소동 뒤,부인 둘,청년들"],
  ["08.7.kita1.a0","기타무라","오늘 아침","@morn","!k1","6시 정각,그 소리,늦잠,계단"],
  ["09.6.sproot.l","스프루트","11시 조금 넘어","","","전화,몇 분 뒤,팬트리,벽난로,그을음"],
  ["10.2.mita2.l","미타무라","땅울림","top","","무전실,계단 밑,신음,풍선 피리,경적,고양이"],
  ["11.5.shonin.a0","상인","가을 들어","@night","!q_shonin","지갑,정찰대로,모전,손님 얼굴"],
  ["12.7.bush.v0","후작","사냥 날 오후","","heard","열 시,다시,Ce soir,La trappe"],
  ["13.8.guard.l","사복 형사","오전","","","11시,크리보프,0.6 m,2시 40분,문 앞"],
  ["14.13.daughter.v0","홍서방의 딸","점자 책을 보인 뒤","","$twin","다섯째,맹아학원,아버지,예쁜이,신의주"],
  ["15.9.yoshioka.a0","요시오카","3월 14일","","!got_tanmun","15일,이웃들,장지 틈,기록부"],
  ["16.8.vendor.l","장수","8시 전후","","","크레이프,카키색,골목 어귀,못 봤습니다,온 길"],
  ["17.5.agari.a1","할머니","올 적마다","","has:hakudou&!got_bat2","내가,10전,3전,2층 학생,7전,딸,차입집"],
  ["18.8.k3.l","히라노 경부","간밤","has:shisen","","5초,피카이치,아무도,야시로,서로가 증인"],
  ["19.7.hashigo.a0","센고로","채석장에서","","","도련님,어머님,빌려주신,이름은 끝내"]
];
export const previews=[
  ['01',6,'보이지 않았다','범인은 사라지고'],['02',4,'들었다는','듣지 못했다'],
  ['03',6,'점토','봉인은 손대지 않은'],['04',3,'받았다는','협박장이 왔다'],
  ['06',5,'눈에 띄지 않았다','어디에도'],['08',6,'눈이 마주치지','아무도 위를'],
  ['09',5,'두 번째 소리에','두 번째 소리는'],['10',5,'가자마는','캄캄해진 탑'],
  ['14',4,'누가 청한','아무도 초대하지'],['15',6,'몇 주째','그 뒤로 일요일 새벽마다'],
  ['16',7,'격자 안','같은 남자'],['16',8,'봤다는','연기처럼 사라지고'],
  ['18',6,'발소리','누군가 샹송을 부르며'],['19',6,'기록은 전한다','천장에서']
];
const clean=s=>s.replace(/<br\s*\/?>/g,' ').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
function audit(root){
  const G=load(root),ids=Array.from(G.CATALOG,t=>t.id.slice(0,2));
  const names=new Map(G.CATALOG.map(t=>[t.id.slice(0,2),t.id]));
  assert.deepEqual(ids,ids.length===11?[...first11]:samples.map(o=>o[0].slice(0,2)));
  const src=readFileSync(path.join(root,'js/screens.js'),'utf8');
  const st={phase:'',flags:{},inv:[]},flags={};
  const cond=vm.runInNewContext(src.slice(src.indexOf('  function cond(expr)'),src.indexOf('  const flagBox'))+'\ncond',
    {cur:{st},G:{Save:{theme:()=>({flags})}}});
  const visible=f=>(!f.vis||!!cond(f.vis))&&(!f.cond||!!cond(f.cond));
  let openers=0,facts=0,conditional=0,states=0;
  for(const [key,who,when,vis,gate,need] of samples){
    const f=field(G,key);if(!f)continue;
    const s=clean(f.s),head=s.split(/(?<=[.?!])\s+/).slice(0,2).join(' ');
    assert(head.includes(who)&&head.includes(when),key+' '+head);openers++;
    for(const fact of need.split(',')){assert(s.includes(fact),key+' '+fact);facts++}
    assert.equal(f.vis||'',vis,key);
    assert.equal(f.cond||'',gate,key);
    if(!vis&&!gate)continue;
    conditional++;
    const tokens=[...new Set([vis,gate].filter(Boolean).flatMap(c=>c.split(/[&|]/)).map(t=>t.replace(/^!/,'')))];
    const phases=['',...tokens.filter(v=>v.startsWith('@')).map(v=>v.slice(1))],bits=tokens.filter(v=>v[0]!=='@');
    const outcomes=new Set();
    for(const phase of phases)for(let mask=0;mask<(1<<bits.length);mask++){
      st.flags={};st.inv=[];st.phase=phase;
      for(const flag of Object.keys(flags))delete flags[flag];
      bits.forEach((k,j)=>{
        if(!(mask&(1<<j)))return;
        if(k.startsWith('has:'))st.inv.push(k.slice(4));
        else if(k.startsWith('$'))flags[k.slice(1)]=true;
        else st.flags[k]=true;
      });
      outcomes.add(visible(f));states++;
    }
    assert.deepEqual([...outcomes].sort(),[false,true],key);
  }
  assert.equal(openers,ids.length);
  const ctx={G:{}};ctx.window=ctx;
  const read=f=>vm.runInNewContext(readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
  read('themes/catalog.js');read('js/storybook.js');
  const cache=new Map();
  let caps=0;
  for(const [id,i,keep,avoid] of previews){
    const name=names.get(id);if(!name)continue;
    if(!cache.has(name)){
      read('themes/'+name+'/story.js');
      cache.set(name,ctx.G.STORIES[name](ctx.G.StoryKit));
    }
    const cap=cache.get(name)[i].cap;
    assert(cap.includes(keep)&&!cap.includes(avoid),id+' '+cap);caps++;
  }
  for(const [id,n,title] of [['05',5,'층계참의 집사'],['05',13,'마로가 읽은 원고'],['15',9,'소나무 숲의 새벽']]){
    const name=names.get(id);if(name)assert.equal(G.ROOMS[name][n].fragment.title,title);
  }
  const absent=(key,re)=>{const f=field(G,key);if(f)assert.doesNotMatch(f.s,re,key)};
  absent('04.8.driver.v0',/11월 28일|12월 25일/);
  absent('05.5.martin.l',/마로가|컵플스/);
  absent('14.13.daughter.l',/신의주|예쁜이|쌍둥이|다섯째/);
  absent('14.15.driver.l',/은몽|예쁜이|오상억|왼뺨/);
  absent('15.9.yoshioka.l',/오사센|장지 틈|도요/);
  absent('16.8.vendor.l',/쪽문|아사히야|자수/);
  absent('18.8.k3.l',/세미마루|공범|소나무/);
  absent('19.7.hashigo.a0',/마사키|와카바야시|이치로/);
  if(names.has('14')){
    const a=field(G,'14.13.daughter.a0'),b=field(G,'14.13.daughter.v0');
    assert.equal(a.cond,'has:braille&!$twin');
    for(const owns of [false,true])for(const seen of [false,true]){
      st.inv=owns?['braille']:[];flags.twin=seen;
      assert.equal(visible(a),owns&&!seen);assert.equal(visible(b),seen);
    }
  }
  console.log('PASS',root,{openers,facts,conditional,states,caps});
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)
  for(const root of process.argv.length>2?process.argv.slice(2):['app'])audit(root);
