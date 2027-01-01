// Writes app/android/app/src/main/assets/content.json from the same data files as the web app (app/mock). Run after tools/app/course.py and after any change to questions or cards.
//   node tools/app/android_content.js
// The app also fetches this file from main, so a new class reaches installed phones without a new version.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..'), dir = R + '/app/mock/';
const D = new Function(['questions.js', 'paper.js', 'links.js', 'course.js', 'cards.js'].map(f => fs.readFileSync(dir + f, 'utf8').replace(/if \(typeof module.*/, '')).join('\n') + '\nreturn {WARM,PAPERS,AT:typeof AT=="undefined"?{}:AT,CLASSES,CARDS}')();
const n = {}, has = v => v !== undefined && v !== null, clean = o => Object.fromEntries(Object.entries(o).filter(e => has(e[1])));
const out = {
  v: 1, modules: { A: 'International banking', B: 'Risk management', C: 'Treasury', D: 'Balance sheet' }, warm: D.WARM,
  classes: D.CLASSES.map(c => clean({ ...c, ch: c.ch?.map(([at, t]) => ({ at, t })) })),
  cards: D.CARDS.map(([c, q, a]) => ({ id: `${c}-${n[c] = (n[c] || 0) + 1}`, c, q, a })),
  questions: D.PAPERS.full.map(q => clean({ id: q.id, topic: q.topic, c: q.src.split(' ')[0], q: q.q, story: q.story, list: q.list, ask: q.ask, case: q.group ? true : undefined, board: q.board, why: q.why,
    opts: q.opts?.map(o => clean({ t: o[0], why: o[1] })), a: q.a, ans: q.ans, tol: q.tol, show: q.show && String(q.show), unit: q.unit, slips: q.slips?.map(s => ({ v: s[0], tol: s[1], why: s[2] })), keys: q.keys, note: q.keyNote, at: q.at ?? D.AT[q.id] })),
  ten: D.PAPERS.ten.map(q => q.id),
  courses: JSON.parse(fs.readFileSync(dir + 'catalog.json', 'utf8')),  // the other subjects (tools/app/catalog.py); older versions of the app pass over this
  setup: JSON.parse(fs.readFileSync(dir + 'app.json', 'utf8'))  // notices, kinds of tests, pages to read, the line about the rules, the oldest version allowed, changed words (Setup.kt)
};
<<<<<<< Updated upstream
=======
// the marks of the captions and notes that lie ready in our own store (tools/app/captions.py, notes.py): they stand for the newest copy, so a phone fetches a mended one by itself
const X = JSON.parse(fs.readFileSync(R + '/app/stream/extras.json', 'utf8')); for (const k of [...out.classes, ...out.courses.flatMap(c => c.classes)]) Object.assign(k, X[k.id.includes('.') ? k.id.replace('.', '/') : 'bfm/' + k.id]);
// a BFM class that lies in our own store (tools/app/to_store.py) plays from there, with no YouTube link (owner, 1 Jan 2027); until then from YouTube
const OWN = JSON.parse(fs.readFileSync(R + '/app/stream/ready.json', 'utf8')); for (const k of out.classes) if (OWN['bfm/' + k.id] && k.on) { k.s = 'bfm/' + k.id; k.r = OWN['bfm/' + k.id].r; delete k.v; }
>>>>>>> Stashed changes
check(out);
const f = R + '/app/android/app/src/main/assets/content.json'; fs.mkdirSync(path.dirname(f), { recursive: true });
fs.writeFileSync(f, JSON.stringify(out)); console.log(out.classes.length, 'classes', out.classes.filter(c => c.v || c.s).length, 'with video,', out.classes.filter(c => c.s).length, 'of them ours;', out.cards.length, 'cards;', out.questions.length, 'questions;', out.courses.length, 'more subjects with', out.courses.reduce((n, c) => n + c.classes.length, 0), 'classes;', fs.statSync(f).size >> 10, 'KB');

/** A phone refuses a file it cannot read and keeps the old one, so a slip here would silently stop all news. */
function check(o) {
  const bad = [], S = o.setup, day = /^20\d\d-\d\d-\d\d$/, FORM = { news: { id: 1, title: 1, text: 0, button: 0, link: 0, from: 0, until: 0, course: 0, under: 0, top: 0, keep: 0 }, kinds: { id: 1, name: 0, sub: 0, text: 0, minutes: 0 }, pages: { id: 1, title: 1, sub: 0, course: 0, c: 0, parts: 1 } }, NUM = ['under', 'minutes'], YES = ['top', 'keep'];
  const courses = ['bfm', ...o.courses.map(c => c.id)], classes = [...o.classes, ...o.courses.flatMap(c => c.classes)].map(c => c.id), uniq = (L, n) => { if (new Set(L).size < L.length) bad.push('same id twice in ' + n); };
  const link = (l, at) => { const [k, x] = (l || '').split(/:(.*)/s); if (!(l === undefined || l === 'play' || l.startsWith('https://') || k === 'class' && classes.includes(x) || k === 'page' && S.pages.some(p => p.id === x) || k === 'subject' && courses.includes(x) || k === 'tab' && ['classes', 'tests', 'revise'].includes(x) || k === 'test' && x)) bad.push(`${at}: link ${l}`); };
  for (const k of Object.keys(S)) if (!['news', 'kinds', 'pages', 'rules', 'least', 'words'].includes(k)) bad.push('not known: ' + k);
  for (const [n, f] of Object.entries(FORM)) { uniq(S[n].map(x => x.id), n); for (const x of S[n]) { for (const k in f) if (f[k] && !x[k]) bad.push(`${n} ${x.id}: no ${k}`);
    for (const [k, v] of Object.entries(x)) if (!(k in f)) bad.push(`${n} ${x.id}: not known: ${k}`); else if (k !== 'parts' && typeof v !== (NUM.includes(k) ? 'number' : YES.includes(k) ? 'boolean' : 'string')) bad.push(`${n} ${x.id}: ${k} is of the wrong kind`);
    if (x.course && !courses.includes(x.course)) bad.push(`${n} ${x.id}: no subject ${x.course}`); if (x.c && !classes.includes(x.c)) bad.push(`${n} ${x.id}: no class ${x.c}`); if (n === 'kinds' && /\d$|^(mod|quiz)/.test(x.id)) bad.push(`kinds ${x.id}: this id cannot be used`);
    for (const k of ['from', 'until']) if (x[k] && (!day.test(x[k]) || isNaN(Date.parse(x[k])))) bad.push(`${n} ${x.id}: ${k} must be like 2027-01-31`); link(x.link, `${n} ${x.id}`);
    for (const p of x.parts || []) { const k = Object.keys(p).filter(k => k !== 'link'); if (k.length !== 1 || !['h', 'p', 'li', 'key', 'row', 'button'].includes(k[0]) || (k[0] === 'row' ? !Array.isArray(p.row) || p.row.some(t => typeof t !== 'string') : typeof p[k[0]] !== 'string')) bad.push(`page ${x.id}: ${JSON.stringify(p).slice(0, 80)}`); link(p.link, 'page ' + x.id); } } }
  if (!Number.isInteger(S.least)) bad.push('least'); for (const k of ['rules', 'words']) if (Object.values(S[k]).some(v => typeof v !== 'string')) bad.push(k);
  uniq(classes, 'classes'); uniq(o.questions.map(q => q.id), 'questions'); uniq(o.cards.map(c => c.id), 'cards'); if (o.questions.length < 10 || o.ten.some(i => !o.questions.some(q => q.id === i))) bad.push('ten');
  if (bad.length) { console.error('NOT WRITTEN, mend app/mock/app.json:\n  ' + bad.join('\n  ')); process.exit(1); }
}
