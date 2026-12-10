// App Store Connect API 공용 도구: ASC_* 비밀값으로 토큰을 만들고 부른다(키는 로그에 찍지 않는다).
import crypto from 'node:crypto';

const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8_BASE64 } = process.env;
const HOST = 'https://api.appstoreconnect.apple.com';
let tok = null, tokAt = 0;

function token() {
  if (!ASC_KEY_ID || !ASC_ISSUER_ID || !ASC_KEY_P8_BASE64) throw new Error('ASC_KEY_ID · ASC_ISSUER_ID · ASC_KEY_P8_BASE64 비밀값이 없습니다');
  const now = Math.floor(Date.now() / 1000);
  if (tok && now - tokAt < 600) return tok;
  const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const data = b({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' }) + '.' + b({ iss: ASC_ISSUER_ID, iat: now, exp: now + 1200, aud: 'appstoreconnect-v1' });
  const key = Buffer.from(ASC_KEY_P8_BASE64, 'base64').toString('utf8');
  tok = data + '.' + crypto.sign('sha256', Buffer.from(data), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  tokAt = now;
  return tok;
}

export async function api(method, path, body) {
  const url = path.startsWith('http') ? path : HOST + path;
  for (let i = 0; ; i++) {
    const r = await fetch(url, { method, headers: { Authorization: 'Bearer ' + token(), 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const t = await r.text();
    if (r.status === 429 && i < 5) { await new Promise((ok) => setTimeout(ok, 3000 * (i + 1))); continue; }
    if (!r.ok) { const e = new Error(`${method} ${url.replace(HOST, '').split('?')[0]} → ${r.status} ${t.slice(0, 900)}`); e.status = r.status; throw e; }
    return t ? JSON.parse(t) : {};
  }
}

export async function all(path) {
  const out = [];
  for (let next = path; next; ) { const j = await api('GET', next); out.push(...(j.data || [])); next = j.links && j.links.next; }
  return out;
}

export const rel = (type, id) => ({ data: { type, id } });

export async function appByBundle(bundle) {
  const j = await api('GET', `/v1/apps?filter[bundleId]=${bundle}`);
  const app = j.data && j.data[0];
  if (!app) throw new Error('App Store Connect 에 ' + bundle + ' 앱이 없습니다');
  return app;
}
