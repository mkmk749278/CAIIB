// Checks the mock test: one right option each, every key sequence gives the answer on the exam calculator, no slip overlaps the answer.
//   node tools/check/mock_questions.js [-v]
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../../app/mock/');
const { QS, PAPERS } = new Function(['questions.js', 'paper.js'].map(f => fs.readFileSync(dir + f, 'utf8').replace(/if \(typeof module.*/, '')).join('\n') + '\nreturn {QS,PAPERS}')();
const { Calc } = require(dir + 'calc.js');
let bad = 0; const say = (q, m) => { bad++; console.log('BAD', q.id, m); }, at = [0, 0, 0, 0], mod = {};
for (const q of QS) {
  const m = q.src[0]; mod[m] = (mod[m] || 0) + 1;
  if (q.type === 'one') {
    at[q.a]++;
    if (q.opts.length !== 4 || q.opts.filter(o => !o[1]).length !== 1 || q.opts[q.a][1]) say(q, 'options');
    if (new Set(q.opts.map(o => o[0])).size !== 4) say(q, 'same option twice');
  }
  if (q.keys) {
    const c = new Calc(); q.keys.split(' ').forEach(k => c.press(k)); if (process.argv.includes('-v')) console.log(q.id, c.shown, q.show ?? q.opts[q.a][0]);
    if (q.type === 'key') { const v = c.value; if (![v, v / 1e5, -v, 1 / v].some(x => Math.abs(x - q.ans) <= q.tol)) say(q, `keys give ${c.shown}, answer ${q.ans}`); }
  }
  for (const s of q.slips || []) if (Math.abs(s[0] - q.ans) <= q.tol + s[1]) say(q, 'slip hits answer ' + s[0]);
  for (const t of [q.board]) if (t.length > 50) say(q, 'board line long ' + t.length);
}
if (new Set(QS.map(q => q.id)).size !== QS.length) { bad++; console.log('BAD same id twice'); }
console.log(QS.length, 'questions; paper', PAPERS.full.length, JSON.stringify(mod), 'typed', QS.filter(q => q.type === 'key').length, 'answers A-D', at.join('/'), bad ? bad + ' faults' : 'no faults');
process.exit(bad ? 1 : 0);
