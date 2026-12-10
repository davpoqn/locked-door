// App Store Connect 에 인앱 상품을 만든다. 이미 있는 상품은 건너뛰고 빠진 것(이름·가격·판매 나라)만 채운다.
// GitHub Actions 'IAP' 워크플로에서 ASC_* 비밀값으로 돌린다(키는 로그에 찍지 않는다).
// 내 컴퓨터에서 만들 목록만 보기: node tools/asc_iap.mjs --dry
// 상품 id 규칙은 app/js/store.js(pidOf)와 같아야 한다. 가격은 app/js/shop.js(PRICE)와 같게.
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const BUNDLE = 'com.detectivestudy.app';
const PREFIX = BUNDLE + '.';
const DRY = process.argv.includes('--dry');
const safe = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

// ── 만들 상품 ─────────────────────────────────────────
const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../app/themes/catalog.js', import.meta.url), 'utf8'), ctx);
const themes = ctx.G.CATALOG.filter((t) => !t.tutorial);

const C = 'CONSUMABLE', N = 'NON_CONSUMABLE';
const LIST = [
  { pid: 'hint', type: C, won: 1100, ref: '힌트 1회', name: '힌트 1회', desc: '막힌 곳의 힌트를 하나 더 봅니다' },
  { pid: 'answer', type: C, won: 2200, ref: '정답 보기', name: '정답 보기', desc: '막힌 자물쇠의 정답을 한 번 봅니다' },
  { pid: 'theme_all', type: N, won: 49000, ref: '사건 전부', name: `사건 ${themes.length}편 전부`, desc: `원작 추리소설 ${themes.length}편의 사건을 모두 영구히 엽니다` },
  ...themes.map((t) => ({ pid: 'theme_' + safe(t.id), type: N, won: 3300, ref: `사건 ${t.id}`, name: `사건 · ${t.title}`, desc: `〈${t.title}〉 사건을 영구히 엽니다` })),
  ...themes.map((t) => ({ pid: 'record_' + safe(t.id), type: N, won: 1100, ref: `기록 ${t.id}`, name: `탐정의 기록 · ${t.title}`, desc: `〈${t.title}〉에서 조사한 내용을 탐정 일지로 봅니다` })),
];
for (const p of LIST) {
  p.productId = PREFIX + p.pid;
  if (p.name.length > 30 || p.desc.length > 45 || p.ref.length > 64) throw new Error('글자 수 초과: ' + p.productId);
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
const territories = (await all('/v1/territories?limit=200')).map((d) => ({ type: 'territories', id: d.id }));

let made = 0, fail = 0;
for (const p of LIST) {
  const tag = p.productId.slice(PREFIX.length);
  try {
    let iap = have.get(p.productId);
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
    let best = null;
    for (const pt of points) {
      const v = Number(pt.attributes.customerPrice);
      if (!best || Math.abs(v - p.won) < Math.abs(Number(best.attributes.customerPrice) - p.won)) best = pt;
    }
    if (!best) throw new Error('한국 가격표를 못 받음');
    const got = Number(best.attributes.customerPrice);
    await api('POST', '/v1/inAppPurchasePriceSchedules', {
      data: { type: 'inAppPurchasePriceSchedules', relationships: { inAppPurchase: rel('inAppPurchases', id), baseTerritory: rel('territories', 'KOR'), manualPrices: { data: [{ type: 'inAppPurchasePrices', id: '${p0}' }] } } },
      included: [{ type: 'inAppPurchasePrices', id: '${p0}', attributes: { startDate: null }, relationships: { inAppPurchasePricePoint: rel('inAppPurchasePricePoints', best.id) } }],
    });
    console.log(`  ${tag} 가격 ${got}원${got !== p.won ? ` (원하는 ${p.won}원이 없어 가장 가까운 값)` : ''}`);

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
