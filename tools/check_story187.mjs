// node tools/check_story187.mjs app dist/web
// Use the same output structures as the game. Inspect the SVG text too.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import {first11} from './edition.mjs';

const roots=process.argv.slice(2);
for(const dir of roots.length ? roots : ['app']){
  const ctx={G:{}}; ctx.window=ctx;
  const G=ctx.G;
  const run=file=>vm.runInNewContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx,{filename:file});
  for(const f of ['themes/catalog.js','js/closing-notes.js','js/afterword.js','js/storybook.js'])run(f);
  const ids=Array.from(G.CATALOG,t=>t.id.slice(0,2));
  const small=ids.length===11;
  const expected=small?[...first11].sort():Array.from({length:19},(_,i)=>String(i+1).padStart(2,'0'));
  assert.deepEqual(ids,expected);
  for(const table of [G.closingNotes,G.afterword]) assert.deepEqual(Object.keys(table).sort(),expected);
  assert.deepEqual(fs.readdirSync(path.join(dir,'themes')).filter(f=>/^(0[1-9]|1\d)-/.test(f)).map(s=>s.slice(0,2)).sort(),expected);
  // These checks are for documented leaks in a selection-safe surface, not the chapter-end evidence.
  const forbidden={
    '01':/발메예르|총성 두 발|악몽|장 루셀/,
    '02':/하웰이 자백|메리의 상속을 지키/,
    '03':/하-122|미네키치는.*살해|주식/,
    '04':/시즈코 자신이|자기에게.*협박|시즈코였다/,
    '05':/컵플스가.*쐈|비서가.*연기/,
    '06':/자고 있었소|집주인이 눈을 가/,
    '07':/히구치|HIGUCHI|1528|조고로|미도리/,
    '08':/금연|담배를 끊|자개단추/,
    '09':/몇 분 뒤 또 한 발|스스로 냈|덧신|우편함/,
    '10':/아이의 첫울음|손주|첫울음/,
    '11':/미리 연습|0\.6초|열흘 동안 연습|병풍의 입고/,
    '12':/명단|스물일곱|의안|안경|십자가|종이 한 장의 윤곽/,
    '13':/친딸|깨어난|유언장|심장이 오른쪽/,
    '14':/유불란|광대 가면을 쓴 사내|쌍둥이/,
    '15':/오사센|성묘|H시로 가는|해마다 오늘, 왜 H에|도요/,
    '16':/불 켜진 안방|자수|같은 연고/,
    '17':/거스름돈으로 받은|장난감 지폐|장난이야/,
    '18':/공범|세미마루|실내화/,
    '19':/마사키.*아버지|이름 칸이 없는|첫 줄로|두 의사는 서로 다른/
  };
  const payoffs={
    '07':['타자기','꽃병','깡통','미치오','미도리','지장보살','조고로'],
    '09':['두 줄','덧신','우편함','폰 블론','시벨라','에이다'],
    '12':['십자가','담배 봉지','의안','질베르','클라리스'],
    '13':['오렌지','레모네이드','건판','흉골','노부코','새 깃털'],
    '16':['격자','연고','전구','쪽문','자수'],
    '18':['차표','방울','수면제','샛길','세미마루'],
    '19':['열두 시 십이 분','장부','모요코','서쪽 벽','내 이름이 생각나지 않는다']
  };
  let previews=0,relations=0,people=0,rooms=0,intros=[],titles=0;
  for(const t of G.CATALOG){
    const id=t.id,k=id.slice(0,2),root='themes/'+id+'/';
    run(root+'index.js');run(root+'story.js');
    const parts=G.ROOM_INDEX[id];
    for(const n of parts)run(root+'room'+String(n).padStart(2,'0')+'.js');
    const pages=G.STORIES[id](G.StoryKit),opening=G.ROOMS[id][parts[0]].intro;
    assert.ok(pages.at(-1).last,id);
    if(!G.TRUTHS[id])assert.doesNotMatch(pages.at(-1).cap,/채워진다/);
    assert.ok(opening.length<=90,id);
    const copy=[t.era,t.caption,t.hook,t.teaser,opening];
    let castPages=0;
    for(const page of pages){
      const {svg,cast}=G.StoryKit.svgWithCast(page.svg);
      const roles=page.people||cast.map(c=>[c.name,c.line]);
      assert.ok(svg.includes('<svg')&&!svg.includes('undefined'),id);
      assert.ok(roles.length<=4);
      if(roles.length){castPages++;people+=roles.length}
      copy.push(page.cap,svg.replace(/<[^>]*>/g,' '),roles.flat().join(' '));previews++;
    }
    assert.equal(castPages,k==='07'?1:2,id);relations+=castPages;
    assert.doesNotMatch(copy.join('\n'),forbidden[k],id);
    for(const n of parts){
      const r=G.ROOMS[id][n];rooms++;
      assert(r.fragment?.title&&r.fragment?.text,id+' '+n);titles++;
      assert.doesNotMatch(r.fragment.title,/나갈 필요가 없었다|어른은 들어갈 수 없는 꽃병|범인이 안내한 현장|^자수$|^첫 줄로$/);
    }
    const last=t.ending?t:G.ROOMS[id][parts.at(-1)];
    assert(last.ending?.text,id);assert.equal(G.closingNotes[k].length,3);
    for(const term of payoffs[k]||[])assert(last.ending.text.includes(term),id+' '+term);
    if(k==='04')assert.doesNotMatch(JSON.stringify(G.ROOMS[id][4].fragment),/작은 책상/);
    if(k==='08')assert.doesNotMatch(G.ROOMS[id][8].fragment.text,/자명종|독이 쏟아|담배 상자/);
    if(k==='17')assert.doesNotMatch(G.ROOMS[id][7].fragment.text,/다이코쿠야 상점/);
    if(k==='01')assert.doesNotMatch(G.ROOMS[id][3].fragment.text,/6시 5분/);
    intros.push(opening.length);
  }
  console.log(dir,{books:ids.length,previews,relations,people,rooms,titles,openingMax:Math.max(...intros),openingMean:+(intros.reduce((a,b)=>a+b)/intros.length).toFixed(1)});
}
