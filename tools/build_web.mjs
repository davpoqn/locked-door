// 웹 시험판 묶음 만들기: app/ 를 dist/<대상>/ 으로 복사한다.
//   node tools/build_web.mjs            → dist/web       (일반 정적 호스팅용. GitHub Pages·Netlify 등)
//   node tools/build_web.mjs --artifact → dist/artifact  (claude.ai 아티팩트용. 문서 뼈대 태그와 ?v= 쿼리를 뺀다)
//   node tools/build_web.mjs --app      → mobile/www     (안드로이드 시험 앱. Capacitor 가 이 폴더를 앱에 넣는다)
//   node tools/build_web.mjs --app --release → mobile/www (출시판. G.RELEASE = true, 흉내 창 없음)
// 출시판이 아니면 index.html 에 G.WEBTEST = true 를 넣어, 결제를 흉내 창으로 연다(shop.js).
// 앱(--app)에서는 광고 플러그인이 있으면 흉내 창 대신 진짜(시험) 광고가 나온다(store.js).
// 개발용 파일(props.html, js/gallery.js)은 넣지 않는다.
import fs from 'node:fs';
import { keep, trimEdition } from './edition.mjs';
// A release-candidate branch can default to the smaller catalogue without changing signing or upload.
const edition = process.argv.includes('--first11') ? 'first11' : process.argv.includes('--full19') ? 'full19'
  : (process.env.LOCKED_DOOR_EDITION || 'first11');
if(!['first11','full19'].includes(edition))throw Error('Unknown edition');
const first11=edition==='first11';
console.log('Locked Door edition',edition);
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'app');
const artifact = process.argv.includes('--artifact');
const appBuild = process.argv.includes('--app');
const out = appBuild ? path.join(root, 'mobile', 'www') : path.join(root, 'dist', artifact ? 'artifact' : 'web');
const SKIP = new Set(['props.html', 'js/gallery.js']);
// 고운 글꼴 원본(TTF, 약 24MB)은 앱에만 넣는다. 웹은 Google Fonts 에서 필요한 글자 조각만 받는다.
const APP_ONLY = (rel) => rel === 'vendor/fonts-gowun.css' || /^vendor\/fonts\/.*\.ttf$/.test(rel);

fs.rmSync(out, { recursive: true, force: true });
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name);
    const rel = path.relative(src, abs).split(path.sep).join('/');
    if ((first11 && !keep(rel)) || SKIP.has(rel)) continue;
    if (!appBuild && APP_ONLY(rel)) continue;
    if (e.isDirectory()) walk(abs);
    else files.push(rel);
  }
})(src);

// 설정 화면 맨 아래 버전 줄(G.BUILD): 앱 버전(iOS 프로젝트의 MARKETING_VERSION), 빌드 번호(GitHub Actions 의 실행 번호), 만든 날(한국 시각)
const pbx = path.join(root, 'mobile', 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');
const buildInfo = JSON.stringify({
  edition,
  ver: appBuild && fs.existsSync(pbx) ? ((fs.readFileSync(pbx, 'utf8').match(/MARKETING_VERSION = ([^;]+);/) || [])[1] || '').trim() : '',
  run: process.env.GITHUB_RUN_NUMBER || '',
  date: new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10),
});

// 출시판(--release): G.RELEASE = true 만 넣고 G.WEBTEST(흉내 창)는 넣지 않는다. 앱 빌드에만 쓴다.
const release = appBuild && process.argv.includes('--release');
// 앱 빌드: 광고 단위 id 와 결제 키를 환경 변수에서 읽어 G.KEYS 로 넣는다(app/js/store.js).
//   저장소에는 적지 않는다. GitHub Actions 는 저장소 Secrets 에서, 이 컴퓨터는 그때그때 환경 변수로.
//   REVENUECAT_IOS_KEY · REVENUECAT_ANDROID_KEY        RevenueCat 공개 SDK 키(appl_… · goog_…)
//   ADMOB_IOS_STAGE · ADMOB_IOS_HINT                    AdMob 광고 단위 id(장 사이 전면 · 힌트 보상형)
//   ADMOB_ANDROID_STAGE · ADMOB_ANDROID_HINT
//   광고 id 가 비면 store.js 가 구글 시험 광고를 쓰고, 결제 키가 비면 결제가 꺼진다.
const env = (k) => (process.env[k] || '').trim();
const keys = !appBuild ? null : {
  rc: { ios: env('REVENUECAT_IOS_KEY'), android: env('REVENUECAT_ANDROID_KEY') },
  ad: {
    ios: { stage: env('ADMOB_IOS_STAGE'), hint: env('ADMOB_IOS_HINT') },
    android: { stage: env('ADMOB_ANDROID_STAGE'), hint: env('ADMOB_ANDROID_HINT') },
  },
};
if (release) {
  const missing = ['REVENUECAT_IOS_KEY', 'ADMOB_IOS_STAGE', 'ADMOB_IOS_HINT'].filter((k) => !env(k));
  if (missing.length) console.warn(`[출시판 경고] 비어 있음: ${missing.join(', ')} (아이폰 기준. 광고는 시험 광고, 결제는 꺼진 채로 나간다)`);
}

const noQuery = (s) => s.replace(/(\.(?:js|css))\?(?:v=\d+|t=\$\{Date\.now\(\)\})/g, '$1');

for (const rel of files) {
  const from = path.join(src, rel);
  const to = path.join(out, rel);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (rel === 'index.html') {
    let html = fs.readFileSync(from, 'utf8');
    const mode = release ? 'G.RELEASE = true;' : 'G.WEBTEST = true;';
    const flag = `<script>window.G = window.G || {}; ${mode} G.BUILD = ${buildInfo};${keys ? ` G.KEYS = ${JSON.stringify(keys)};` : ''}${artifact ? " G.MUSIC_EXT = 'mp4';" : ''}</script>\n`;
    html = html.replace('<script src="vendor/three.min.js', flag + '<script src="vendor/three.min.js');
    // 앱: 고운 글꼴은 앱 안 파일, 일본어 표지 글꼴만 인터넷이 있을 때 Google Fonts
    if (appBuild) html = html.replace(/<link id="font-web" href="[^"]*" rel="stylesheet">/, '<link href="https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&family=Noto+Serif+JP:wght@700&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="vendor/fonts-gowun.css">');
    if (artifact) {
      // 아티팩트는 올릴 때 doctype·html·head·body 뼈대를 씌운다. 우리 것은 빼고 내용만 둔다.
      html = html.replace(/<!doctype html>\s*/i, '').replace(/<html[^>]*>\s*/i, '').replace(/<\/html>\s*/i, '')
        .replace(/<head>\s*/i, '').replace(/<\/head>\s*/i, '').replace(/<body>\s*/i, '').replace(/<\/body>\s*/i, '');
      // <title> 을 맨 위로, 어두운 화면이므로 color-scheme 도 어둡게.
      const title = html.match(/<title>[^<]*<\/title>\n?/)[0];
      html = title + '<style>:root { color-scheme: dark; }</style>\n' + html.replace(title, '');
      html = noQuery(html);
    }
    fs.writeFileSync(to, html);
  } else if (artifact && rel.endsWith('.m4a')) {
    // 아티팩트는 .m4a 확장자를 싣지 못한다 → 같은 MPEG-4 오디오 파일을 .mp4 이름으로(music.js 가 G.MUSIC_EXT 를 본다)
    fs.copyFileSync(from, to.replace(/.m4a$/, '.mp4'));
  } else if (artifact && rel.endsWith('.vrm')) {
    // 아티팩트는 .vrm 을 싣지 못한다 → 같은 이름의 base64 글자로(G.Hero3D 가 .vrm 이 없으면 이것을 읽는다)
    fs.writeFileSync(to.replace(/\.vrm$/, '.b64.txt'), fs.readFileSync(from).toString('base64'));
  } else if (artifact && (rel === 'themes/catalog.js' || rel === 'js/proplib.js' || rel === 'js/storybook.js')) {
    fs.writeFileSync(to, noQuery(fs.readFileSync(from, 'utf8')));
  } else {
    fs.copyFileSync(from, to);
  }
}
if(first11) trimEdition(out);
console.log(`${files.length}개 파일 → ${path.relative(root, out)}`);
