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
  courses: JSON.parse(fs.readFileSync(dir + 'catalog.json', 'utf8'))  // the other subjects (tools/app/catalog.py); older versions of the app pass over this
};
const f = R + '/app/android/app/src/main/assets/content.json'; fs.mkdirSync(path.dirname(f), { recursive: true });
fs.writeFileSync(f, JSON.stringify(out)); console.log(out.classes.length, 'classes', out.classes.filter(c => c.v).length, 'with video;', out.cards.length, 'cards;', out.questions.length, 'questions;', out.courses.length, 'more subjects with', out.courses.reduce((n, c) => n + c.classes.length, 0), 'classes;', fs.statSync(f).size >> 10, 'KB');
