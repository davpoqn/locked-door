// App Store Connect 스크린샷 올리기: mobile/store-shots/ 의 그림을 iOS 1.0(제출 준비 중) 버전의 한국어(ko) 설명에 넣는다.
//   iphone/01..06.png → 6.9" 칸(APP_IPHONE_67), ipad/01..06.png → 13" 칸(APP_IPAD_PRO_3GEN_129).
//   이미 같은 그림(같은 md5)이 같은 순서로 다 올라가 있으면 건너뛰고, 아니면 그 칸의 옛 그림을 지우고 순서대로 새로 올린다.
//   iap-review.png 가 있으면 인앱 상품 전부의 '심사용 스크린샷'으로도 올린다(같은 md5 면 건너뜀).
// GitHub Actions 'App Store Connect' 워크플로에서 task=shots 로 돌린다(키는 로그에 찍지 않는다). 그림은 tools/store_shots.mjs 로 만든다.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { api, all, rel, appByBundle } from './asc_api.mjs';

const BUNDLE = 'com.detectivestudy.app';
const LOCALE = 'ko';
const DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'mobile', 'store-shots');
const SETS = [
  { dir: 'iphone', types: ['APP_IPHONE_67'] },
  { dir: 'ipad', types: ['APP_IPAD_PRO_3GEN_129'] },
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');
let bad = 0;

// 예약(POST) → 조각 올리기(PUT) → 다 올렸다고 알림(PATCH) → 처리 끝날 때까지 기다림
async function upload(kind, relName, relType, relId, file) {
  const bytes = fs.readFileSync(file), sum = md5(bytes), fileName = path.basename(file);
  const made = (await api('POST', `/v1/${kind}`, { data: { type: kind, attributes: { fileName, fileSize: bytes.length }, relationships: { [relName]: rel(relType, relId) } } })).data;
  for (const op of made.attributes.uploadOperations || []) {
    const headers = {};
    (op.requestHeaders || []).forEach((h) => { headers[h.name] = h.value; });
    const r = await fetch(op.url, { method: op.method, headers, body: bytes.subarray(op.offset, op.offset + op.length) });
    if (!r.ok) throw new Error(`${fileName} 조각 올리기 실패 ${r.status} ${(await r.text()).slice(0, 300)}`);
  }
  await api('PATCH', `/v1/${kind}/${made.id}`, { data: { type: kind, id: made.id, attributes: { uploaded: true, sourceFileChecksum: sum } } });
  for (let i = 0; i < 60; i++) {
    const a = (await api('GET', `/v1/${kind}/${made.id}`)).data.attributes, s = a.assetDeliveryState || {};
    if (s.state === 'COMPLETE') return made.id;
    if (s.state === 'FAILED') throw new Error(`${fileName} 처리 실패: ${JSON.stringify(s.errors || [])}`);
    await sleep(3000);
  }
  console.log(`  (${fileName}: 아직 처리 중 — 올리기는 끝났고 애플 쪽 처리를 기다리는 중)`);
  return made.id;
}

const app = await appByBundle(BUNDLE);
console.log(`앱: ${app.attributes.name}`);
const versions = await all(`/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=20`);
const ver = versions.find((v) => /PREPARE_FOR_SUBMISSION|DEVELOPER_REJECTED|REJECTED|METADATA_REJECTED/.test(v.attributes.appVersionState || v.attributes.appStoreState || ''));
if (!ver) throw new Error('제출 준비 중인 iOS 버전이 없습니다(먼저 task=listing)');
console.log(`버전: ${ver.attributes.versionString} (${ver.attributes.appVersionState || ver.attributes.appStoreState})`);
const locs = await all(`/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`);
const loc = locs.find((l) => l.attributes.locale === LOCALE);
if (!loc) throw new Error(`${LOCALE} 설명이 없습니다(먼저 task=listing). 있는 언어: ${locs.map((l) => l.attributes.locale).join(', ')}`);
const sets = await all(`/v1/appStoreVersionLocalizations/${loc.id}/appScreenshotSets`);
console.log(`있는 스크린샷 칸: ${sets.map((s) => s.attributes.screenshotDisplayType).join(', ') || '없음'}`);

for (const S of SETS) {
  const files = fs.readdirSync(path.join(DIR, S.dir)).filter((f) => /^\d\d\.(png|jpe?g)$/i.test(f)).sort().map((f) => path.join(DIR, S.dir, f));
  if (!files.length) { console.log(`! ${S.dir}: 그림이 없습니다`); bad++; continue; }
  let done = false;
  for (const type of S.types) {
    try {
      let set = sets.find((s) => s.attributes.screenshotDisplayType === type);
      if (!set) {
        set = (await api('POST', '/v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: type }, relationships: { appStoreVersionLocalization: rel('appStoreVersionLocalizations', loc.id) } } })).data;
        console.log(`+ ${type} 칸 만듦`);
      }
      const old = await all(`/v1/appScreenshotSets/${set.id}/appScreenshots`);
      const want = files.map((f) => md5(fs.readFileSync(f)));
      if (old.length === want.length && old.every((o, i) => o.attributes.sourceFileChecksum === want[i] && (o.attributes.assetDeliveryState || {}).state === 'COMPLETE')) {
        console.log(`= ${S.dir} → ${type}: 같은 그림 ${old.length}장이 이미 있음(건너뜀)`);
        done = true; break;
      }
      for (const o of old) await api('DELETE', `/v1/appScreenshots/${o.id}`);
      if (old.length) console.log(`  ${type}: 옛 그림 ${old.length}장 지움`);
      const ids = [];
      for (const f of files) {
        const id = await upload('appScreenshots', 'appScreenshotSet', 'appScreenshotSets', set.id, f);
        ids.push(id);
        console.log(`  ✓ ${S.dir}/${path.basename(f)} → ${type}`);
      }
      // 순서 01..06 으로 맞춤
      await api('PATCH', `/v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, { data: ids.map((id) => ({ type: 'appScreenshots', id })) });
      console.log(`✓ ${S.dir} → ${type}: ${ids.length}장 올림`);
      done = true; break;
    } catch (e) {
      console.log(`! ${S.dir} → ${type} 실패: ${e.message}`);
    }
  }
  if (!done) bad++;
}

// 인앱 상품 심사용 스크린샷(한 장을 모든 상품에)
const review = path.join(DIR, 'iap-review.png');
if (fs.existsSync(review)) {
  const sum = md5(fs.readFileSync(review));
  const iaps = await all(`/v1/apps/${app.id}/inAppPurchasesV2?limit=200`);
  let up = 0, same = 0, fail = 0;
  for (const p of iaps) {
    const tag = p.attributes.productId;
    try {
      let cur = null;
      try { cur = (await api('GET', `/v2/inAppPurchases/${p.id}/appStoreReviewScreenshot`)).data; } catch (e) { if (e.status !== 404) throw e; }
      if (cur && cur.attributes && cur.attributes.sourceFileChecksum === sum && (cur.attributes.assetDeliveryState || {}).state === 'COMPLETE') { same++; continue; }
      if (cur) await api('DELETE', `/v1/inAppPurchaseAppStoreReviewScreenshots/${cur.id}`);
      await upload('inAppPurchaseAppStoreReviewScreenshots', 'inAppPurchaseV2', 'inAppPurchases', p.id, review);
      up++;
    } catch (e) { fail++; console.log(`! 심사용 스크린샷 ${tag} 실패: ${e.message}`); }
  }
  console.log(`인앱 상품 심사용 스크린샷: 새로 ${up}개, 이미 같음 ${same}개, 실패 ${fail}개 (상품 ${iaps.length}개)`);
  if (fail) bad++;
}

console.log(bad ? `\n끝: ${bad}개 실패` : '\n끝: 모두 올림');
if (bad) process.exit(1);
