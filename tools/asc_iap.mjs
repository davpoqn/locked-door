// App Store Connect 에 빠진 인앱 상품을 만든다. 기존 판매 가격과 판매 국가는 자동으로 덮어쓰지 않는다.
// GitHub Actions 'IAP' 워크플로에서 ASC_* 비밀값으로 돌린다(키는 로그에 찍지 않는다).
// 내 컴퓨터에서 만들 목록만 보기: node tools/asc_iap.mjs --dry
// --audit 은 읽기 전용으로 상품 ID와 유형, 심사 상태만 확인한다.
// --json 은 키 없이 스토어 간 대조용 목록만 출력한다.
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const BUNDLE = 'com.detectivestudy.app';
const PREFIX = BUNDLE + '.';
const args = process.argv.slice(2);
if (args.some(s=>!['--dry','--json','--audit'].includes(s))) throw new Error('지원하지 않는 인자');
const DRY = args.includes('--dry');

// ── 만들 상품 ─────────────────────────────────────────
const ctx = { document: { readyState:'loading', addEventListener(){} } };
ctx.window = ctx;
vm.createContext(ctx);
for (const script of ['themes/catalog','js/store','js/pricing-kr','js/shop']) {
  vm.runInContext(fs.readFileSync(new URL('../app/'+script+'.js', import.meta.url), 'utf8'), ctx);
}
const themes = ctx.G.CATALOG.filter((t) => !t.tutorial);
if (themes.length !== 19) throw new Error('19편판에만 사용하세요.');

const C = 'CONSUMABLE', N = 'NON_CONSUMABLE';
const LIST = [
  { sku: 'hint', type: C, ref: '힌트 1회', name: '힌트 1회', desc: '막힌 곳의 힌트를 하나 더 봅니다' },
  { sku: 'all19', ref: '사건 19편 소장', name: '전체 소장', desc: '사건 19편을 영구히 엽니다. 광고 제거는 별도입니다.' },
  { sku: 'adfree', ref: '광고 제거', name: '광고 제거', desc: '장 사이와 보상형 광고를 없앱니다. 사건 소장은 별도입니다.' },
  { sku: 'master', ref: '마스터 에디션', name: '마스터 에디션', desc: '사건 19편을 영구 소장하고 광고를 제거합니다.' },
  ...ctx.G.KR19.packs.map(sku => {
    const ids = ctx.G.Store.packBooks(sku);
    const name = '세 편 소장 · ' + ctx.G.KR19.sets[sku.slice(7)];
    return { sku, ref:name, name, desc:ids.map(id=>ctx.G.catalog(id).title).join(' · ')+' 영구 소장' };
  }),
  ...['경성의 밤','파리의 추적자','런던의 안개','비밀 서기관','황금시대'].map((title,i) => ({
    sku:'outfit:'+(i+1),ref:'탐정 의상 '+(i+1),name:'탐정 의상 · '+title,desc:'두 탐정의 '+title+' 의상을 영구 소장합니다.'
  })),
  ...themes.map((t) => ({ sku:'theme:'+t.id, ref: `사건 ${t.id}`, name: `사건 · ${t.title}`, desc: `〈${t.title}〉 사건을 영구히 엽니다` })),
  ...themes.map((t) => ({ sku:'record:'+t.id, ref: `기록 ${t.id}`, name: `탐정의 기록 · ${t.title}`, desc: `〈${t.title}〉에서 조사한 내용을 탐정 일지로 봅니다` })),
];
const seen = new Set();
for (const p of LIST) {
  p.productId = ctx.G.Store.pidOf(p.sku);
  p.won = ctx.G.Shop.price(p.sku);
  p.type ||= N;
  if (!p.productId?.startsWith(PREFIX) || seen.has(p.productId) || !Number.isInteger(p.won) ||
    (p.type === N && ctx.G.Store.skuOf(p.productId) !== p.sku)) throw new Error('잘못된 상품: '+p.sku);
  seen.add(p.productId);
  if (p.name.length > 30 || p.desc.length > 45 || p.ref.length > 64) throw new Error('글자 수 초과: ' + p.productId);
}
if (args.includes('--json')) {
  console.log(JSON.stringify(LIST,null,2));
  process.exit(0);
}
if (DRY) {
  LIST.forEach((p) => console.log(`${p.type === C ? '소모' : '영구'}\t${p.won}원\t${p.productId}\t${p.name}\t${p.desc}`));
  console.log(`\n${LIST.length}개`);
  process.exit(0);
}

// ── App Store Connect API ─────────────────────────────
const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8_BASE64 } = process.env;
if (!ASC_KEY_ID || !ASC_ISSUER_ID || !ASC_KEY_P8_BASE64) throw new Error('ASC_KEY_ID · ASC_ISSUER_ID · ASC_KEY_P8_BASE64 비밀값이 없습니다');
const KEY = Buffer.from(ASC_KEY_P8_BASE64, 'base64').toString('utf8');
let tok = null, tokAt = 0;
function token() {
  const now = Math.floor(Date.now() / 1000);
  if (tok && now - tokAt < 600) return tok;
  const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const data = b({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' }) + '.' + b({ iss: ASC_ISSUER_ID, iat: now, exp: now + 1200, aud: 'appstoreconnect-v1' });
  const sig = crypto.sign('sha256', Buffer.from(data), { key: KEY, dsaEncoding: 'ieee-p1363' });
  tok = data + '.' + sig.toString('base64url');
  tokAt = now;
  return tok;
}
const HOST = 'https://api.appstoreconnect.apple.com';
async function api(method, path, body) {
  const url = path.startsWith('http') ? path : HOST + path;
  for (let i = 0; ; i++) {
    const r = await fetch(url, { method, headers: { Authorization: 'Bearer ' + token(), 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const t = await r.text();
    if (r.status === 429 && i < 5) { await new Promise((ok) => setTimeout(ok, 3000 * (i + 1))); continue; }
    if (!r.ok) { const e = new Error(`${method} ${url.replace(HOST, '').split('?')[0]} → ${r.status} ${t.slice(0, 700)}`); e.status = r.status; throw e; }
    return t ? JSON.parse(t) : {};
  }
}
async function all(path) {
  const out = [];
  for (let next = path; next; ) { const j = await api('GET', next); out.push(...(j.data || [])); next = j.links && j.links.next; }
  return out;
}
const rel = (type, id) => ({ data: { type, id } });

const apps = await api('GET', `/v1/apps?filter[bundleId]=${BUNDLE}`);
const app = apps.data && apps.data[0];
if (!app) throw new Error('App Store Connect 에 ' + BUNDLE + ' 앱이 없습니다');
console.log('앱:', app.attributes.name);

const have = new Map((await all(`/v1/apps/${app.id}/inAppPurchasesV2?limit=200`)).map((d) => [d.attributes.productId, d]));
console.log(`이미 있는 상품 ${have.size}개`);
if (args.includes('--audit')) {
  let issues = 0;
  for (const p of LIST) {
    const existing = have.get(p.productId)?.attributes;
    const same = existing?.inAppPurchaseType === p.type;
    if (!same) issues++;
    console.log(p.productId, existing ? (same ? '유형 일치' : '유형 불일치') : '없음', existing?.state || '', '목표', p.won);
  }
  for (const pid of have.keys()) if (!seen.has(pid)) console.log('목록 외 · 삭제 금지', pid);
  console.log('ID·유형 불일치', issues, '실제 가격과 판매 지역은 콘솔에서 별도 확인');
  process.exit(issues ? 1 : 0);
}
const territories = (await all('/v1/territories?limit=200')).map((d) => ({ type: 'territories', id: d.id }));

let made = 0, fail = 0;
for (const p of LIST) {
  const tag = p.productId.slice(PREFIX.length);
  try {
    let iap = have.get(p.productId);
    if (iap) {
      if (iap.attributes.inAppPurchaseType !== p.type) throw new Error('기존 상품 유형이 다름');
      console.log(`  ${tag} 이미 등록됨 · 설정 유지 · 목표 가격 ${p.won}원 별도 확인`);
      continue;
    }
    if (!iap) {
      iap = (await api('POST', '/v2/inAppPurchases', { data: { type: 'inAppPurchases', attributes: { name: p.ref, productId: p.productId, inAppPurchaseType: p.type, familySharable: false }, relationships: { app: rel('apps', app.id) } } })).data;
      made++;
      console.log(`+ ${tag} 만듦`);
    }
    const id = iap.id;

    const locs = await all(`/v2/inAppPurchases/${id}/inAppPurchaseLocalizations?limit=50`);
    if (!locs.some((l) => l.attributes.locale === 'ko')) {
      await api('POST', '/v1/inAppPurchaseLocalizations', { data: { type: 'inAppPurchaseLocalizations', attributes: { locale: 'ko', name: p.name, description: p.desc }, relationships: { inAppPurchaseV2: rel('inAppPurchases', id) } } });
      console.log(`  ${tag} 한국어 이름`);
    }

    const points = await all(`/v2/inAppPurchases/${id}/pricePoints?filter[territory]=KOR&limit=8000`);
    const best = points.find(pt=>Number(pt.attributes.customerPrice) === p.won);
    if (!best) throw new Error(`한국 가격표에 ${p.won}원이 없음. 가격과 판매 국가를 수동으로 확인하세요.`);
    const got = Number(best.attributes.customerPrice);
    await api('POST', '/v1/inAppPurchasePriceSchedules', {
      data: { type: 'inAppPurchasePriceSchedules', relationships: { inAppPurchase: rel('inAppPurchases', id), baseTerritory: rel('territories', 'KOR'), manualPrices: { data: [{ type: 'inAppPurchasePrices', id: '${p0}' }] } } },
      included: [{ type: 'inAppPurchasePrices', id: '${p0}', attributes: { startDate: null }, relationships: { inAppPurchasePricePoint: rel('inAppPurchasePricePoints', best.id) } }],
    });
    console.log(`  ${tag} 가격 ${got}원`);

    try {
      await api('POST', '/v1/inAppPurchaseAvailabilities', { data: { type: 'inAppPurchaseAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { inAppPurchase: rel('inAppPurchases', id), availableTerritories: { data: territories } } } });
      console.log(`  ${tag} 판매 나라 ${territories.length}곳`);
    } catch (e) {
      if (e.status === 409) console.log(`  ${tag} 판매 나라 이미 정함`); else throw e;
    }
  } catch (e) {
    fail++;
    console.log(`! ${tag} 실패: ${e.message}`);
  }
}
console.log(`\n끝: 새로 만든 상품 ${made}개, 실패 ${fail}개 (전체 ${LIST.length}개)`);
if (fail) process.exit(1);
