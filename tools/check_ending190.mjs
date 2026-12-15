// node tools/check_ending190.mjs app dist/web
// SPOILERS. The strings are deliberately kept outside the app bundle.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {load} from './check_witness189.mjs';
import {first11} from './edition.mjs';

export const echoes=[
  ["01",9,"교차점에 닿은 사람은 넷","교차점에 모인 네 사람"],
  ["02",6,"열째 묶음","서재 서랍의 열째 묶음"],
  ["03",5,"하-121","남편의 등 하-121"],
  ["04",11,"12월 25일","12월 25일"],
  ["05",7,"열여덟 켤레","열여덟 켤레"],
  ["06",3,"다섯 번 문 앞에","다섯 번이나 문 앞에"],
  ["07",10,"두 칸 비켜났다","두 칸 비껴났다"],
  ["08",8,"이렇게 맑을 리 없다","담배 연기 한 줄기"],
  ["09",3,"마지막 칸은 비워","조서 끝에 비워"],
  ["10",1,"미도리 — 가자마의 말","미도리 — 가자마의 말"],
  ["11",2,"상처 하나 없이","그때 병풍 속 고마치의 얼굴에는 상처가 없었다"],
  ["12",11,"이 종이가 진짜일 때","이 종이가 진짜일 때"],
  ["13",6,"후리야기 노부코","후리야기 노부코"],
  ["14",15,"40초 동안","신호가 멎은 40초"],
  ["15",7,"화환을 사 왔다","화환을 사러 왔다"],
  ["16",8,"지붕은 퉁소가 지켰다","지붕은 퉁소 부는 이가 지켰다"],
  ["17",5,"동전의 여행","동전의 여행"],
  ["18",8,"가미야마가 수첩에","가미야마의 수첩엔"],
  ["19",1,"이름 칸은 비어 있다","내 이름을 적을 칸만 비어 있었다"]
];

function audit(root) {
  const G=load(root), ids=Array.from(G.CATALOG,t=>t.id.slice(0,2));
  assert.deepEqual(ids,ids.length===11?[...first11]:echoes.map(e=>e[0]));
  vm.runInNewContext(readFileSync(path.join(root,'js/closing-notes.js'),'utf8'),{G});
  assert.deepEqual(Object.keys(G.closingNotes).sort(),ids);
  const expected={
    '03':['갇혔다고 했다','하-121'],'04':['11월 28일','12월 25일','내 수첩에는','히라타 이치로'],
    '05':['첫 줄은 맞았다','바짓단','컵플스'],'06':['1초','전보','이미 유예'],
    '07':['두 칸','이튿날','귀면와'],'08':['담배 연기','가게에서 사 온'],
    '09':['문 여닫는 소리','덧신'],'10':['짐작','끝내 알 수 없었다'],
    '11':['3일','상처가 없었다','4일 저녁','5일'],'12':['로렌 십자가','특사'],
    '13':['서명은 그날과 같았다','건판'],'14':['첫 택시','둘째 택시','잡고 있던 손'],
    '15':['3월 11일','다섯째 화환'],'16':['짐작은 이랬다','자수'],
    '17':['7전','20단'],'18':['문 안을 본 사람은 없었다','세미마루'],
    '19':['기록대로라면','장부를 고친','내 이름이 생각나지 않는다']
  };
  let count=0, longest=0;
  for(const [id,n,from,to] of echoes){
    const t=G.CATALOG.find(t=>t.id.startsWith(id+'-'));
    if(!t){assert(!ids.includes(id));continue}
    const ns=G.ROOM_INDEX[t.id], rooms=G.ROOMS[t.id], source=rooms[n].fragment.text;
    assert(ns.includes(n)&&ns.indexOf(n)<ns.length-1,id);
    const ending=(t.ending||rooms[ns.at(-1)].ending).text;
    assert(source.includes(from),id+' source');
    for(const key of [to,...(expected[id]||[])])assert(ending.includes(key),id+' ending '+key);
    assert.equal(G.closingNotes[id].length,3);
    if(id==='07')assert(!G.closingNotes[id].join('').includes('두 그림자가 만나는 때'));
    if(id==='11')assert(G.closingNotes[id][1].includes('상처가 없었다'));
    if(['03','04','12','17','18'].includes(id)){
      const check={'03':'믿었다','04':'한 달 가까이','12':'믿었다','17':'그려 보았다','18':'수첩에 굵게 적었다. “'};
      assert(source.includes(check[id]),id+' attribution');
    }
    const paras=ending.split(/<br><br>|\n\n/);
    assert(paras.every(p=>p.length>0&&p.trim()===p&&!p.includes('undefined')),id+' paragraphs');
    longest=Math.max(longest,...paras.map(p=>p.length));
    count++;
  }
  assert.equal(count,ids.length);
  console.log('PASS',root,{paired:count,notes:Object.keys(G.closingNotes).length,longest});
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)
  for(const root of process.argv.slice(2).length?process.argv.slice(2):['app'])audit(root);
