// Local read-only comparison. Only use sanitized catalogue JSON, never key/receipt/user exports.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {first11} from './edition.mjs';
const bundle='com.detectivestudy.app';
const prefix=bundle+'.';
const tools=fileURLToPath(new URL('.',import.meta.url));
const source=()=>JSON.parse(execFileSync(process.execPath,[resolve(tools,'asc_iap.mjs'),'--dry','--json'],{
  cwd:resolve(tools,'..'),env:{SystemRoot:process.env.SystemRoot||''},encoding:'utf8'}));
const keep11=({sku})=>sku==='hint'||sku.startsWith('outfit:')||
  (/^(theme|record):/.test(sku)&&first11.has(sku.split(':')[1].slice(0,2)));
export function sample(catalogue){
  const meta={bundleId:bundle,complete:true,source:'example'};
  return [
    {...meta,territory:'KOR',currency:'KRW',products:catalogue.map(p=>({
      productId:p.productId,type:p.type,state:'APPROVED',available:true,won:p.won}))},
    {...meta,store:'APP_STORE',products:catalogue.map(p=>({
      store_identifier:p.productId,type:p.type,entitlements:p.type==='CONSUMABLE'?[]:['mock_'+p.productId.slice(prefix.length)]}))}
  ];
}
export function compare(edition,apple,rc,catalogue=source()){
  if(!['full19','first11'].includes(edition))throw Error('edition');
  const entries=edition==='first11'?catalogue.filter(keep11):catalogue;
  if(entries.length!==(edition==='full19'?54:28)||new Set(entries.map(p=>p.productId)).size!==entries.length)throw Error('plan');
  const errors=[],warnings=[],found={apple:0,rc:0};
  const ids=new Set(entries.map(p=>p.productId)),all=new Set(catalogue.map(p=>p.productId));
  const issue=(id,problem)=>errors.push({id,problem});
  function index(file,key,side){
    if(!file||!Array.isArray(file.products))throw Error('products');
    if(file.bundleId!==bundle)issue(side,'번들 ID 불일치');
    if(file.complete!==true)issue(side,'전체 페이지 수집 미확인');
    if(!['example','export'].includes(file.source))issue(side,'입력 출처 구분 누락');
    const map=new Map();let excluded=0;
    for(const row of file.products){
      const id=row?.[key];
      if(typeof id!=='string'||!id.startsWith(prefix)) {issue(side,'앱이 다르거나 ID가 없는 행');continue}
      if(map.has(id)){issue(ids.has(id)?id:side,'중복 ID');continue}
      map.set(id,row);
      if(!all.has(id)){
        if(id===prefix+'theme_all'||id===prefix+'answer'){
          if(side==='apple'&&row.available!==false)issue(id,'구형 상품의 신규 판매 중지 미확인');
        }else issue(side,'등록안에 없는 추가 상품');
      }else if(!ids.has(id))excluded++;
    }
    if(excluded)warnings.push(side+' · 공용 카탈로그 중 이 판의 판매 대상 밖 '+excluded+'개');
    return map;
  }
  const a=index(apple,'productId','apple'),r=index(rc,'store_identifier','rc');
  if(apple.territory!=='KOR'||apple.currency!=='KRW')issue('apple','한국 원화 근거 누락');
  if(rc.store!=='APP_STORE')issue('rc','iOS 앱스토어 자료가 아님');
  if(apple.source!==rc.source)issue('catalogues','예시와 실제 입력이 섞임');
  const owners=new Map();
  for(const [id,row] of r)for(const key of new Set(Array.isArray(row.entitlements)?row.entitlements:[])){
    if(typeof key!=='string'||!key.trim())continue;
    if(!owners.has(key))owners.set(key,new Set());
    owners.get(key).add(id);
  }
  let matched=0;
  for(const p of entries){
    const id=p.productId,x=a.get(id),y=r.get(id),before=errors.length;
    if(!x)issue(id,'Apple 누락');
    else{
      found.apple++;
      if(x.type!==p.type)issue(id,'Apple 상품 유형 불일치');
      if(x.won!==p.won)issue(id,'한국 가격 불일치');
      if(x.state!=='APPROVED')issue(id,'승인 미확인');
      if(x.available!==true)issue(id,'한국 판매 미확인');
    }
    if(!y)issue(id,'RevenueCat 누락');
    else{
      found.rc++;
      if(y.type!==p.type)issue(id,'RevenueCat 상품 유형 불일치');
      const keys=y.entitlements;
      if(!Array.isArray(keys)||keys.some(k=>typeof k!=='string'||!k.trim()))issue(id,'권한 자료 미확인');
      else if(p.type==='CONSUMABLE'){
        if(keys.length)issue(id,'소모성 힌트에 지속 권한이 연결됨');
      }else if(!keys.some(k=>owners.get(k)?.size===1))issue(id,'환불 대조에 쓸 상품별 고유 권한 미확인');
    }
    if(errors.length===before)matched++;
  }
  if(!r.has(prefix+'theme_all'))warnings.push('구형 theme_all 복원은 별도 확인');
  return {scope:apple.source==='example'||rc.source==='example'?'모의 자료':'제공 파일 기준',edition,expected:entries.length,
    found,matched,errors,warnings,liveVerified:false,notice:'외부 조회 없음. 입력 일치는 실제 승인·주문·환불을 증명하지 않습니다.'};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
   const [mode,left,right,...extra]=process.argv.slice(2);
   if(!['--full19','--first11'].includes(mode)||extra.length||!left)throw Error('usage');
   const catalogue=source();
   const plan=mode==='--first11'?catalogue.filter(keep11):catalogue;
   if(['--example-apple','--example-rc'].includes(left)&&!right){
     console.log(JSON.stringify(sample(plan)[left==='--example-apple'?0:1],null,2));
   }else{
     const read=file=>{
       if(!file||!/\.json$/i.test(file)||/^(?:[a-z]+:\/{2}|[\\/]{2})/i.test(file))throw Error('local');
       return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
     };
     const result=compare(mode.slice(2),read(left),read(right),catalogue);
     console.log(JSON.stringify(result,null,2));if(result.errors.length)process.exitCode=1;
   }
 }catch{
   console.error('node tools/check_registration188.mjs --full19|--first11 apple.json rc.json   (예제 출력은 파일 대신 --example-apple 또는 --example-rc)');
   process.exitCode=2;
 }
}
