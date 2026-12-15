// node tools/check_reading188.mjs app dist/web
// Narrow regression scope: changed mid-story passages. The counts exclude
// formatting, preserving punctuation, digits and spacing within words.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {first11} from './edition.mjs';
import {pathToFileURL} from 'node:url';

// [theme.room.object.field.index, original displayed length, key observations]
export const readings=[
  ["01.6.boot.look",170,["나란히 깊다","오른발 바깥","길쭉하게"]],
  ["01.6.bike.look",96,["얕은","비에 젖은","뾰족 구두","나란히"]],
  ["01.8.cat.look",145,["네 시쯤","에피네","다르작","징 장화","파란 손수건"]],
  ["02.3.molly.look",196,["정오","심리","아무도","엘리너","박엽지"]],
  ["02.5.q.looks.0",152,["두 분","지붕창","구석","흰 가루","약인 줄"]],
  ["02.5.chest.looks.0",85,["A. Belden","작다"]],
  ["03.4.banin.look",187,["10시 20분","10시 반","두 사람","11시 35분","순사"]],
  ["03.5.lamp.looks.0",127,["반 넘게","올라가","한쪽 면","검댕"]],
  ["03.5.kogashira.look",368,["대기실 넷","오시나","납작돌","변소나 움","하-121"]],
  ["03.7.z3.looks.0",255,["뼛가루는 없다","갱목 못","레일","새 반달 자국","바깥으로 휘었다"]],
  ["04.7.oldman.looks.0",315,["한 자","부랑자","게다","이쪽 기슭","동쪽 교각"]],
  ["04.7.police.looks.0",343,["왼쪽 등","새벽 1시","물을 먹은 흔적이 없소","가발","12시 정각","20분"]],
  ["05.7.shoes.looks.0",198,["두 짝","1/8인치","앞코와 바깥쪽","붉은 자갈"]],
  ["05.7.maid.look",278,["8시쯤","문밖","구두골","늘 세면대 위","턱시도","서재 찬장"]],
  ["05.11.neg.looks.0",240,["서랍","왼손 둘","오른손 셋","삼각주","staple core","15","분기","흉터","의치 그릇"]],
  ["06.5.door.look",325,["안으로","옷장","잠금쇠","먼지가 없다","나사 둘","꽂힌 채"]],
  ["06.6.wchair.looks.0",97,["경찰","이모","내 곁을","옷장"]],
  ["06.6.wchair.say.0",141,["성경","문간","이모","제 곁을","안으로","옷장"]],
  ["06.7.jane.looks.0",152,["화요일","덴질","월요일","밤 10시 조금 전"]],
  ["07.5.pit.looks.0",128,["나무 삽","양철","손잡이","매끈"]],
  ["07.6.vase.looks.0",286,["한 발","엉덩이","검은 머리","어깨","절반"]],
  ["07.6.moroto.looks.0",149,["다른 짝","소동 뒤","네 아이","도쿄","하룻밤"]],
  ["08.2.corner.say.0",284,["분홍","오키미 님께","감춘다","스기모토 투수 완봉","빨간 동그라미"]],
  ["08.2.bayN.say.0",376,["다섯 통","마루산 상회","화로","법과 아무개","회색 두 통","어머니가","서랍","스기모토 투수 완봉"]],
  ["08.3.kn2.looks.0",402,["입을 벌리고","윗면만","금빛 국화","흰 막대","사발 둘","별 모양 골","직각"]],
  ["09.6.sproot.look",271,["11시","검사님","몇 분 뒤","리셉션룸","쇠살대","그을음","에이다"]],
  ["09.6.heath.look",327,["욕실","폰 블론","아무도 못","파란 봉투","은 우편함","11시 15분","5분이 안 되어"]],
  ["10.3.glass.look",299,["리놀륨","아래에","묻어나지","위에","비릿","일곱","놋쇠","마닐라","밖으로"]],
  ["10.5.mita.look",195,["30미터","감치고","양 끝을 묶죠","저 상자","사나흘","몇 달"]],
  ["11.6.kakari.say.0",165,["네 시 십 분","제모","망토","주소와 이름","수령증","친구"]],
  ["11.7.otoyo.say.3",172,["6일","신문","경찰서","8일부터","열흘","사전","첫 장부터"]],
  ["12.4.win.say.1",139,["검은 레이스","도브레크","돌아보지도","거울","달아난다"]],
  ["12.4.chair0.look",137,["계단 카펫 봉","회색 털실","마티뇽","연결문 쇠못","나란히"]],
  ["12.7.bush.say.0",144,["세바스티아니","Ce soir… à dix heures, je reviendrai…","La trappe est là…","절벽 길","사냥개"]],
  ["13.5.moegi.look",227,["뿔 다섯","망토","하나 걸러","턱끈 매듭","에키스케","1시 반","폐를"]],
  ["13.5.shojuro.look",148,["1시 5분","2시 10분","남쪽","문 쪽","연두 끈","숨소리","얼음"]],
  ["13.6.kumashiro.look",90,["노부코","이름","카리용","세 번"]],
  ["14.6.ceil.say.0",142,["11시 10분","여인군상","금도 틈도 없다","남수","옹이"]],
  ["14.7.bed.say.0",111,["베개","십 전짜리","위층","들창과 중문"]],
  ["14.10.oh.look",114,["금테안경","맞은편","한 걸음 반","유 선생","×천읍","처녀 사진"]],
  ["15.4.ando.say.1",84,["장례","H에서","전화"]],
  ["15.5.farmer.say.0",44,["요크셔 대백종","암퇘지","60관","장정 넷"]],
  ["15.5.farmer.say.1",59,["과자 부스러기","졸졸","세 집"]],
  ["15.6.candy.look",41,["레일 사이","꽃 모양 과자"]],
  ["15.7.ledger.say.0",67,["짓포샤","2월 11일","18일","25일","3월 4일","3월 11일"]],
  ["16.4.lamp3.look",62,["흔들리며","스위치"]],
  ["16.5.door.say.0",108,["맞은편","서쪽","동쪽","공동 변소","게다 자국","수십 겹"]],
  ["16.7.uramado.say.0",98,["그을음","게다 자국","북쪽","오른쪽 한 집 건너","빨래대"]],
  ["17.4.watashi.look",58,["친구","젖은 수건","목욕탕","소매"]],
  ["17.6.futon.say.1",84,["아홉 시","10엔","전당포","전 재산의 반"]],
  ["17.6.anma.say.0",116,["여섯 점","세로 셋 가로 둘","왼줄은 ①②③","오른줄은 ④⑤⑥","ㄱ은 ④","ㄴ은 ①④"]],
  ["18.4.tsubohei.say.0",122,["2시부터 4시","곤로","반죽","다마오","샘물 받이","플라스크"]],
  ["18.4.tsubohei.say.1",134,["3시 10분","피카이치","구렁이","다들 창","몇 분 뒤","주전자"]],
  ["18.4.yomisugi.say.0",133,["플라스크","찌꺼기","똑같은 약","다마오","아키코","깨워도"]],
  ["18.9.hitomi.say.0",115,["홀","가즈마","가미야마","단고","미야케","야시로","전날 밤","식당 문","바깥"]],
  ["19.4.door.look",115,["사촌 누이","정혼자","4월 26일","6개월","이 병원"]],
  ["19.5.oisu.looks.0",135,["마사키","10월 20일","11월 20일","어제 일력","파란 잉크","엽궐련"]],
  ["19.6.une.look",123,["서쪽 담","괭이","기와 조각","대나무","흰 무명 띠","남창"]]
];
const avoid={
 '01.6.boot.look':/걸터앉았다|오른손에서|코에서 흐른/,
 '01.6.bike.look':/사람이 올라탔다면/,
 '02.5.chest.looks.0':/한나에게 맞춰|의심받지 않으려/,
 '03.5.lamp.looks.0':/누가 심지를|그을다 꺼진/,
 '03.7.z3.looks.0':/폭발에 날아간/,
 '04.7.police.looks.0':/물살이 띠를/,
 '05.11.neg.looks.0':/같은 사람의 손/,
 '06.5.door.look':/미리 빼 두었다면/,
 '07.6.vase.looks.0':/마루 밑의 그 좁은/,
 '08.2.bayN.say.0':/그녀의 진심/,
 '13.5.moegi.look':/제 손으로 맨 것이 아니다/,
 '14.6.ceil.say.0':/내려다본 눈은 없다/,
 '15.6.candy.look':/범인이/,
 '15.7.ledger.say.0':/모두 돼지가 죽은/,
 '16.4.lamp3.look':/저절로 끊겼다가/,
 '18.4.yomisugi.say.0':/이미|잎과 함께 주전자 속/,
};
const plain=s=>s.replace(/<br\s*\/?\s*>|<\/?(?:div|p)\b[^>]*>/gi,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
function check(root){
  const ctx={G:{}};ctx.window=ctx;
  const read=file=>vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
  read('themes/catalog.js');
  const {G}=ctx, ids=new Map(G.CATALOG.map(t=>[t.id.slice(0,2),t.id]));
  const expected=ids.size===11?[...first11]:Array.from({length:19},(_,i)=>String(i+1).padStart(2,'0'));
  assert.deepEqual([...ids.keys()].sort(),expected.sort());
  for(const id of ids.values())read('themes/'+id+'/index.js');
  let count=0,observations=0,before=0,after=0;
  const rooms=new Set(),seen=new Set();
  assert.equal(new Set(readings.map(([k])=>k)).size,58);
  for(const [key,len,marks] of readings){
    const [id,num,obj,kind,index]=key.split('.');
    if(!ids.has(id))continue;
    const theme=ids.get(id), code=id+'.'+num;
    assert.ok(G.ROOM_INDEX[theme].includes(+num),code);
    if(!rooms.has(code)) read('themes/'+theme+'/room'+num.padStart(2,'0')+'.js');
    const prop=G.ROOMS[theme][num].props.find(p=>p.id===obj);
    const text=kind==='look'?prop.look:kind==='looks'?prop.looks[index].text:(prop.actions||prop.acts)[index].say;
    if(key==='08.3.kn2.looks.0')assert.equal(text,prop.actions[0].say);
    const current=plain(text);
    assert.ok(current.length<len,key+' longer than in 187');
    if(avoid[key])assert.doesNotMatch(current,avoid[key],key);
    for(const mark of marks)assert.ok(current.includes(mark),key+' missing '+mark);
    count++;observations+=marks.length;before+=len;after+=current.length;
    rooms.add(code);seen.add(id);
  }
  assert.equal(seen.size,ids.size);
  assert.equal(rooms.size,ids.size===11?22:43);
  assert.equal(count,ids.size===11?31:58);
  console.log('PASS',root,{books:ids.size,rooms:rooms.size,count,observations,before,after});
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  for(const root of process.argv.length>2?process.argv.slice(2):['app'])check(root);
}
