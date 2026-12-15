// Run with node tools/check_guidance.cjs. No network, saves or billing SDK required.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '../app');
const read = name => fs.readFileSync(path.join(app, name), 'utf8');
const ctx = { G: {}, console, matchMedia: () => ({ matches: false }) };
ctx.window = ctx.self = ctx;
vm.createContext(ctx);
const run = file => vm.runInContext(read(file), ctx, { filename: file });
['vendor/three.min.js', 'js/proplib.js', 'themes/catalog.js', 'js/guidance.js'].forEach(run);
const { G } = ctx;
G.Space = {nameOf: p => p.name};
const guide = G.Guidance;
const normalize = s => String(s).normalize('NFKC').toLowerCase().replace(/[^가-힣0-9a-z]/g, '');
let rooms = 0, multi = 0, main = 0, tutorial = 0, total = 0, neutral = 0;
const unique = new Set();

function check(c, answers) {
  const id = guide.target(c);
  const key = [c.themeId, c.n, id].join('.');
  const hs = guide.forRoom(c);
  assert.equal(hs.length, 3, key);
  assert.equal(new Set(hs).size, 3, key);
  for (const h of hs) {
    assert.match(h, /^[^<>\r\n]{8,85}$/u, key);
    assert.doesNotMatch(h, /정답|거의 답|정확한 답|=>|→|=|\d+\s*[·~:]\s*\d+/, key);
    assert(!unique.has(h), key + ' duplicate');
    unique.add(h);
  }
  // Test every answer in the room, not just the currently selected puzzle.
  // Include compact strings spread across slots and digits written with punctuation.
  const prose = normalize(hs.join(''));
  const prop = c.stage?.props?.find(p => p.lock?.id === id);
  const place = prop ? guide.place(c, prop) : '';
  if (prop && place !== prop.name) neutral++;
  for (const answer of answers) {
    const normalized = normalize(answer);
    if (normalized.length > 1 || /^\d+$/.test(normalized)) {
      assert(!prose.includes(normalized), key + ' contains an answer');
      assert(!normalize(place).includes(normalized), key + ' destination contains an answer');
    } else if (normalized) {
      assert(!hs.join(' ').split(/[^가-힣0-9a-z]+/i).some(t => normalize(t) === normalized), key + ' contains a standalone one-character answer');
    }
  }
  // Returned arrays are not a writable backdoor into the shared copy.
  hs[0] = 'changed';
  assert.notEqual(guide.forRoom(c)[0], 'changed');
  total++;
}
for (const themeId of fs.readdirSync(path.join(app, 'themes')).filter(d => /^\d\d-/.test(d)).sort()) {
  const root = 'themes/' + themeId + '/';
  run(root + 'index.js');
  for (const n of G.ROOM_INDEX[themeId]) {
    run(root + 'room' + String(n).padStart(2, '0') + '.js');
    const stage = G.ROOMS[themeId][n];
    const rows = stage.props.filter(p => p.lock);
    const c = { themeId, n, stage, st: { flags: {}, hints: 2 } };
    const flags = c.st.flags;
    // A future fallback to old prose must fail, even if the original field is present.
    for (const f of ['hints', 'hintsFor']) Object.defineProperty(stage, f, {get() { throw Error('legacy hint access'); }});
    if (!rows.length) {
      assert.equal(themeId, '00-tutorial');
      assert.equal(guide.forRoom(c).length, 0);
      continue;
    }
    if (rows.length > 1) multi++;
    if (themeId !== '00-tutorial') rooms++;
    const ids = new Set(rows.map(p => p.lock.id));
    const answers = rows.flatMap(({ lock }) => Array.isArray(lock.answer) ? [...lock.answer, lock.answer.join('')] : [lock.answer]);
    G.Play = { cur: c, cond: () => true };
    for (const id of ids) {
      guide.focus(c, id);
      assert.equal(guide.target(c), id, themeId + '.' + n);
      check(c, answers);
      if (themeId === '00-tutorial') tutorial++;
      else main++;
    }
    // Newly loaded rooms switch to the next available gate without buying hints again.
    const next = { ...c };
    while (ids.size) {
      const id = guide.target(next);
      assert(ids.delete(id), [themeId, n, id].join('.'));
      flags[id + '_open'] = true;
      assert.equal(c.st.hints, 2);
    }
    if (themeId === '12-crystal-stopper' && n === 3) {
      delete flags.maryland_open;
      G.Play.cond = () => false;
      assert.equal(guide.target(next), 'search');
      G.Play.cond = () => true;
      assert.equal(guide.target(next), 'maryland');
    }
  }
}
for (const [i, answer] of ['4213','5906','2105','9682'].entries()) {
  check({themeId: 'apartment13', n: i + 1}, [answer]);
}
assert.equal(guide.forRoom({themeId:'99-test', n:1, stage:{hints:['unsafe']}}).length, 0);
const limited=G.CATALOG.filter(t=>!t.tutorial&&!t.legacy).length===11;
assert.deepEqual({rooms,multi,main,tutorial,total}, limited?{rooms:118,multi:29,main:152,tutorial:1,total:157}:{rooms:219,multi:62,main:288,tutorial:1,total:293});
assert.match(read('index.html'), /js\/guidance\.js/);
assert.doesNotMatch(read('js/screens.js'), /stage\.hints(?:For)?\b|다음 힌트는 정답/);
assert.equal(neutral, limited?15:20);
console.log('Guidance checks passed', {rooms, multi, main, tutorial, legacy:4, lines:unique.size, neutral});
