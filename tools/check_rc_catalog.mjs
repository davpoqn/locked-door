// Offline only. Input: one or more exported product pages, a JSON array of IDs, or one Store ID per line.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const files=process.argv.slice(2);
if(!files.length)throw Error('node tools/check_rc_catalog.mjs products.json [page2.json ...]');
const expected=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('./asc_iap.mjs',import.meta.url)),'--json'],{encoding:'utf8'}));
const found=new Set();
for(const file of files) {
  const raw=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim();
  const data=/^[\[{]/.test(raw)?JSON.parse(raw):raw.split(/\r?\n/);
  const rows=Array.isArray(data)?data:data.items;
  if(!Array.isArray(rows))throw Error('ID 목록 또는 items 배열이 필요합니다.');
  for(const row of rows) {
    const id=typeof row==='string'?row.trim():row?.store_identifier;
    if(id?.startsWith('com.detectivestudy.app.'))found.add(id);
  }
}
if(!found.size)throw Error('이 앱에 해당하는 스토어 상품 ID가 없습니다. 앱과 내보낸 열을 확인하세요.');
const missing=expected.filter(p=>!found.has(p.productId));
const extra=[...found].filter(id=>!expected.some(p=>p.productId===id));
console.log('RevenueCat 내보낸 자료 기준 · 대상',expected.length,'개 · ID 일치',expected.length-missing.length,'개');
for(const p of missing)console.log('누락',p.productId);
for(const id of extra)console.log('판매 목록 외 · 기존 구매 확인 전 삭제 금지',id);
console.log('이 검사는 ID만 대조합니다. 가격·실결제·복원은 기기에서 확인하세요.');
if(missing.length)process.exitCode=1;
