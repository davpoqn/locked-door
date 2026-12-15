// App Store Connect 앱 정보 채우기: 이름·부제·개인정보처리방침 URL, 카테고리, 연령 등급, 설명·키워드·홍보 문구·URL, 저작권, 심사 메모.
// 글은 mobile/store-listing.md 와 같게 둔다(그 파일이 원본, 고치면 여기도 고친다).
// 연락처(심사 담당자 이름·전화·메일), 앱 개인정보 설문, 가격·판매 나라, 콘텐츠 권리 질문은 넣지 않는다(사람이 웹에서 직접).
// GitHub Actions 'App Store Connect' 워크플로에서 task=listing 으로 돌린다. 다시 돌려도 같은 값으로 덮어쓸 뿐이다.
import { api, all, rel, appByBundle } from './asc_api.mjs';

const BUNDLE = 'com.detectivestudy.app';
const SITE = 'https://detective.whatsurthoughtindepth.fyi';
const L = {
  name: '방탈출: 탐정의 서재',
  subtitle: '고전 추리소설 속 사건 현장 탈출',
  privacyPolicyUrl: SITE + '/privacy',
  supportUrl: SITE,
  marketingUrl: SITE,
  copyright: '2026 인뎁스스튜디오',
  promotionalText: '노란 방의 밀실부터 도구라 마구라의 미궁까지. 고전 추리소설 19편의 사건 현장이 방탈출로 열립니다. 여자 탐정과 남자 탐정 중 한 명을 골라 첫 사건을 시작하세요.',
  keywords: '방탈출,추리,탐정,미스터리,퍼즐,수수께끼,추리소설,탈출,자물쇠,밀실,에도가와란포,고전,사건,두뇌,단서',
  description: `잠긴 문 너머에 사건이 있습니다.

〈탐정의 서재〉는 고전 추리소설 19편을 방탈출로 옮긴 추리 게임입니다. 가스통 르루의 「노란 방의 비밀」, 에도가와 란포의 「D언덕의 살인사건」, 모리스 르블랑의 「수정 마개」, 김내성의 「마인」까지. 원작의 사건 현장을 직접 걸어 다니며 사물과 사람을 조사하고, 단서를 맞춰 자물쇠를 엽니다.

■ 직접 조사하는 사건 현장
· 3D로 만든 방을 걸어 다니며 수상한 곳을 누르고, 들여다보고, 가방에 넣습니다.
· 조사한 내용은 탐정 수첩에 한 장씩 쌓이고, 책장을 넘기듯 다시 읽을 수 있습니다.
· 숫자 자물쇠, 글자 자물쇠, 숨은 장치. 답은 언제나 방 안에 있습니다.

■ 원작을 몰라도, 알아도 즐겁게
· 결말을 미리 알려 주지 않도록 사건마다 퍼즐을 새로 짰습니다.
· 원작을 읽은 사람은 익숙한 장면에서 숨은 단서를 먼저 알아챌 수 있습니다.

■ 나의 탐정
· 트렌치코트와 중절모의 여자 탐정, 남자 탐정 중 한 명을 골라 함께 사건을 풉니다. 설정에서 언제든 바꿀 수 있습니다.

■ 이렇게 즐깁니다
· 읽고 싶은 사건 세 편을 골라 무료로 시작합니다. 한 편을 해결할 때마다 한 편을 더 고를 수 있습니다.
· 단편과 세 편 묶음을 소장하면 해당 사건의 광고가 사라집니다. 전체 소장은 광고를 유지하며, 마스터 에디션에는 광고 제거가 포함됩니다.
· 첫 힌트는 무료입니다. 다음 힌트는 광고를 보거나 구매해서 받습니다.
· 회원가입이 없고, 진행 상황은 기기에 자동으로 저장됩니다.

수록 사건: 노란 방 · 레번워스 저택 · 봉인된 갱도 · 음수 · 화이트 게이블스 · 글로버 가 11번지 · 외딴섬의 귀신 · 천장 위의 산책자 · 그린 저택 · 등대의 귀신 · 심리시험 · 수정 마개 · 흑사관 · 마인 · 장례 기관차 · D언덕의 헌책방 · 2전 동화 · 불연속 · 도구라 마구라

문의: support@whatsurthoughtindepth.fyi`,
  reviewNotes: `로그인이 없습니다. 첫 화면의 인트로가 끝나면 탐정을 고르고, 서재에서 사건 세 편을 골라 시작합니다.
연습을 마치고 세 권을 고른 뒤 설정 › 서재 소장 안내에서 사건 소장과 광고 제거, 설정 › 구매 복원에서 복원이 가능합니다.
의상 구매는 본편 첫 장을 마치고 옷장에서 확인합니다. 두 번째 힌트부터 구매하거나 보상형 광고로 열 수 있습니다.
No login. Complete practice and choose three books. Settings › 서재 소장 안내 lists permanent purchases. Settings › 구매 복원 restores purchases. Finish one main story chapter to unlock the wardrobe. Further hints are available after the first free hint.`,
};
const CHECK = { name: 30, subtitle: 30, promotionalText: 170, keywords: 100, description: 4000, reviewNotes: 4000 };
for (const [k, n] of Object.entries(CHECK)) if (L[k].length > n) throw new Error(`${k} 가 ${L[k].length}자(최대 ${n})`);

// 연령 등급: 살인 사건을 다루는 추리물(음수·도구라 마구라 등 원작 주제가 어둡다) → 사실적 폭력·공포·성인/선정적 주제 '드물게/약하게', 나머지 없음. 광고 있음.
// 사용자 판단(12-10): 12세 정도. 애플 13+ / 한국 12세가 나와야 맞다.
const AGE_ENUM = ['alcoholTobaccoOrDrugUseOrReferences', 'contests', 'gamblingSimulated', 'gunsOrOtherWeapons', 'horrorOrFearThemes', 'matureOrSuggestiveThemes', 'medicalOrTreatmentInformation', 'profanityOrCrudeHumor', 'sexualContentGraphicAndNudity', 'sexualContentOrNudity', 'violenceCartoonOrFantasy', 'violenceRealistic', 'violenceRealisticProlongedGraphicOrSadistic'];
const AGE_BOOL = ['gambling', 'unrestrictedWebAccess', 'lootBox', 'messagingAndChat', 'parentalControls', 'ageAssurance', 'userGeneratedContent', 'healthOrWellnessTopics', 'advertising'];
const AGE_SET = { violenceRealistic: 'INFREQUENT_OR_MILD', horrorOrFearThemes: 'INFREQUENT_OR_MILD', matureOrSuggestiveThemes: 'INFREQUENT_OR_MILD', advertising: true };

let bad = 0;
async function step(label, fn) {
  try { await fn(); console.log('✓ ' + label); } catch (e) { bad++; console.log('! ' + label + ' 실패: ' + e.message); }
}

const app = await appByBundle(BUNDLE);
console.log(`앱: ${app.attributes.name} · 기본 언어 ${app.attributes.primaryLocale}`);

const infos = await all(`/v1/apps/${app.id}/appInfos`);
const info = infos.find((i) => !/READY_FOR_DISTRIBUTION|REPLACED_WITH_NEW_INFO/.test(i.attributes.state || i.attributes.appStoreState || '')) || infos[0];

await step('이름·부제·개인정보처리방침 URL', async () => {
  const locs = await all(`/v1/appInfos/${info.id}/appInfoLocalizations`);
  const want = new Set(['ko', app.attributes.primaryLocale]);
  for (const locale of want) {
    const attrs = { name: L.name, subtitle: L.subtitle, privacyPolicyUrl: L.privacyPolicyUrl };
    const have = locs.find((l) => l.attributes.locale === locale);
    if (have) await api('PATCH', `/v1/appInfoLocalizations/${have.id}`, { data: { type: 'appInfoLocalizations', id: have.id, attributes: attrs } });
    else await api('POST', '/v1/appInfoLocalizations', { data: { type: 'appInfoLocalizations', attributes: { locale, ...attrs }, relationships: { appInfo: rel('appInfos', info.id) } } });
  }
});

await step('카테고리(게임 › 퍼즐·어드벤처)', () => api('PATCH', `/v1/appInfos/${info.id}`, { data: { type: 'appInfos', id: info.id, relationships: {
  primaryCategory: rel('appCategories', 'GAMES'), primarySubcategoryOne: rel('appCategories', 'GAMES_PUZZLE'), primarySubcategoryTwo: rel('appCategories', 'GAMES_ADVENTURE'),
} } }));

await step('연령 등급 설문', async () => {
  const d = (await api('GET', `/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
  const attrs = {};
  for (const [k, v] of Object.entries(d.attributes || {})) {
    if (k in AGE_SET) attrs[k] = AGE_SET[k];
    else if (AGE_ENUM.includes(k)) attrs[k] = 'NONE';
    else if (AGE_BOOL.includes(k)) attrs[k] = false;
    else if (v === null) console.log(`  (연령 등급 '${k}' 은 모르는 질문이라 비워 둠 → 웹에서 확인)`);
  }
  // 애플이 질문을 새로 넣으면 '필수 칸 빠짐'으로 돌아온다 → 그 칸을 '아니요(false)', 안 되면 '없음(NONE)'으로 채워 다시 보낸다.
  for (let i = 0; ; i++) {
    try { await api('PATCH', `/v1/ageRatingDeclarations/${d.id}`, { data: { type: 'ageRatingDeclarations', id: d.id, attributes: attrs } }); break; }
    catch (e) {
      const m = /attributes\/(\w+)/.exec(e.message);
      if (!m || i >= 8 || e.status !== 409) throw e;
      const k = m[1];
      attrs[k] = /REQUIRED/.test(e.message) && !(k in attrs) ? false : attrs[k] === false ? 'NONE' : false;
      console.log(`  연령 등급 '${k}' → ${attrs[k]} 로 다시 보냄`);
    }
  }
  const a = (await api('GET', `/v1/appInfos/${info.id}`)).data.attributes;
  console.log('  나온 등급: ' + Object.entries(a).filter(([k]) => /AgeRating/i.test(k)).map(([k, v]) => `${k}=${v}`).join(', '));
});

const versions = await all(`/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=20`);
let ver = versions.find((v) => /PREPARE_FOR_SUBMISSION|DEVELOPER_REJECTED|REJECTED|METADATA_REJECTED/.test(v.attributes.appVersionState || v.attributes.appStoreState || ''));
if (!ver) ver = (await api('POST', '/v1/appStoreVersions', { data: { type: 'appStoreVersions', attributes: { platform: 'IOS', versionString: '1.0' }, relationships: { app: rel('apps', app.id) } } })).data;
console.log(`버전: ${ver.attributes.versionString}`);

await step('저작권', () => api('PATCH', `/v1/appStoreVersions/${ver.id}`, { data: { type: 'appStoreVersions', id: ver.id, attributes: { copyright: L.copyright } } }));

await step('설명·키워드·홍보 문구·지원/마케팅 URL', async () => {
  const locs = await all(`/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`);
  const want = new Set(['ko', app.attributes.primaryLocale]);
  for (const locale of want) {
    const attrs = { description: L.description, keywords: L.keywords, promotionalText: L.promotionalText, supportUrl: L.supportUrl, marketingUrl: L.marketingUrl };
    const have = locs.find((l) => l.attributes.locale === locale);
    if (have) await api('PATCH', `/v1/appStoreVersionLocalizations/${have.id}`, { data: { type: 'appStoreVersionLocalizations', id: have.id, attributes: attrs } });
    else await api('POST', '/v1/appStoreVersionLocalizations', { data: { type: 'appStoreVersionLocalizations', attributes: { locale, ...attrs }, relationships: { appStoreVersion: rel('appStoreVersions', ver.id) } } });
  }
});

await step('심사 메모', async () => {
  let rd = null;
  try { rd = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreReviewDetail`)).data; } catch (e) { if (e.status !== 404) throw e; }
  const attrs = { notes: L.reviewNotes, demoAccountRequired: false };
  // 이미 같은 메모면 건드리지 않는다(고치려면 애플이 심사 연락처 이름까지 함께 요구한다. 연락처는 사람이 웹에서 넣는다).
  if (rd && rd.attributes.notes === attrs.notes) return;
  if (rd) await api('PATCH', `/v1/appStoreReviewDetails/${rd.id}`, { data: { type: 'appStoreReviewDetails', id: rd.id, attributes: attrs } });
  else await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: attrs, relationships: { appStoreVersion: rel('appStoreVersions', ver.id) } } });
});

console.log(bad ? `\n끝: ${bad}개 실패` : '\n끝: 모두 넣음');
if (bad) process.exit(1);
