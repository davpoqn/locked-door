// Exercise the read-only registration comparator without accounts or exported files.
// No real receipts. A catalogue error cannot prove or disprove a customer's payment.
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {compare,sample} from './check_registration188.mjs';
import {first11} from './edition.mjs';
import assert from 'node:assert/strict';
const plan=JSON.parse(execFileSync(process.execPath,['tools/asc_iap.mjs','--dry','--json'],{
 cwd:fileURLToPath(new URL('../',import.meta.url)),env:{SystemRoot:process.env.SystemRoot||''},encoding:'utf8'}));
const target='com.detectivestudy.app.outfit_1';
const apple=a=>a.products.find(p=>p.productId===target),rc=r=>r.products.find(p=>p.store_identifier===target);
const checks=[
 ['Apple 누락',a=>a.products=a.products.filter(p=>p.productId!==target)],
 ['RevenueCat 누락',(a,r)=>r.products=r.products.filter(p=>p.store_identifier!==target)],
 ['한국 가격 불일치',a=>apple(a).won+=100],
 ['승인 미확인',a=>apple(a).state='PENDING'],
 ['한국 판매 미확인',a=>apple(a).available=false],
 ['Apple 상품 유형 불일치',a=>apple(a).type='CONSUMABLE'],
 ['환불 대조에 쓸 상품별 고유 권한 미확인',(a,r)=>rc(r).entitlements=[]],
 ['환불 대조에 쓸 상품별 고유 권한 미확인',(a,r)=>rc(r).entitlements=r.products.find(p=>p.store_identifier.endsWith('outfit_2')).entitlements],
 ['중복 ID',(a,r)=>r.products.push(rc(r))],
 ['번들 ID 불일치',a=>a.bundleId='offline.invalid'],
 ['전체 페이지 수집 미확인',(a,r)=>r.complete=false]
];
for(const edition of ['full19','first11']){
 const rows=edition==='full19'?plan:plan.filter(({sku})=>sku==='hint'||sku.startsWith('outfit:')||
    (/^(theme|record):/.test(sku)&&first11.has(sku.split(':')[1].slice(0,2))));
 const clean=compare(edition,...sample(rows),plan);
 assert.equal(clean.liveVerified,false);assert.equal(clean.errors.length,0);assert.equal(clean.matched,rows.length);
 console.log('PASS',edition,'모의 기준 상품',clean.matched,'개');
 for(const [reason,change] of checks){
   const [a,r]=sample(rows);change(a,r);
   const res=compare(edition,a,r,plan);
   assert(res.errors.some(e=>e.problem===reason),reason);
   assert.equal(res.liveVerified,false);
   console.log('PASS',edition,'탐지',reason);
 }
}
console.log('모의 기준 2건, 변형 22건. 상품 등록과 개별 주문 결과는 별도 확인이 필요합니다.');
