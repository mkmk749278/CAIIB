// The app review kit for Gemini: node tools/app/make_review_kit.js  (after tools/app/build.py) -> .cache/app_kit/app_kit.zip
// Free paper only. Never put a paid paper in this kit: the Drive folder opens for anyone with the link.
const fs = require('fs'), path = require('path'), cp = require('child_process'), R = path.join(__dirname, '../..'), M = R + '/app/mock/', K = R + '/.cache/app_kit/kit';
const { PAPERS } = new Function(['questions.js', 'paper.js'].map(f => fs.readFileSync(M + f, 'utf8').replace(/if \(typeof module.*/, '')).join('\n') + '\nreturn {PAPERS}')();
fs.rmSync(K, { recursive: true, force: true }); fs.mkdirSync(K + '/src', { recursive: true });
const line = {}; // script lines by lesson
const teach = src => { const [les, ref] = src.split(' '); if (!line[les]) { line[les] = {}; const dirs = cp.execSync(`ls -d ${R}/course/bfm/*/*`).toString().split('\n'); const want = { A01: 'A1', A07: 'A9_incoterms' }[les] || les, d = dirs.find(x => path.basename(x) === want);
  if (d && fs.existsSync(d + '/script_class.md')) for (const l of fs.readFileSync(d + '/script_class.md', 'utf8').split('\n')) { const m = l.match(/^([A-Z]\d{2,3}[a-z]*) · (.*)/); if (m) line[les][m[1]] = m[2]; } }
  const ids = Object.keys(line[les]), p = (ref || '').match(/[A-Z]\d{2,3}[a-z]*/g) || [], a = ids.indexOf(p[0]), b = p[1] ? ids.indexOf(p[1]) : a; return a < 0 ? [] : ids.slice(a, Math.max(a, b) + 1).slice(0, 8).map(i => `${i}: ${line[les][i]}`); };
let blind = '# BFM free mock paper: questions only\n\nRules as at 31 December 2026. 100 questions, one mark each, no negative marking. Answer before you open any other file.\n', key = '# Answers, reasons and where each is taught\n\nClosed until pass 1 is saved.\n', no = 0;
PAPERS.full.forEach((q, i) => {
  const head = `\n## ${i + 1} · ${q.id}\n`, body = `${q.story ? `*Case:* ${q.story}\n\n` : ''}${q.q}\n${(q.list || []).map((x, k) => `${k + 1}. ${x}\n`).join('')}${q.ask ? q.ask + '\n' : ''}`;
  blind += head + body + (q.type === 'one' ? q.opts.map((o, k) => `- ${'ABCD'[k]}. ${o[0]}\n`).join('') : `Type the figure${q.unit ? ` (${q.unit})` : ""}.\n`);
  const t = teach(q.src); if (!t.length) no++;
  key += head + (q.type === 'one' ? `**${'ABCD'[q.a]}. ${q.opts[q.a][0]}**\n` + q.opts.map((o, k) => o[1] ? `- if ${'ABCD'[k]}: ${o[1]}\n` : '').join('') : `**${q.show} ${q.unit}** (accepted within ${q.tol})\n` + q.slips.map(s => `- if ${s[0]}: ${s[2]}\n`).join(''))
    + `Board: ${q.board}\nWhy: ${q.why}\n${q.keys ? `Keys: ${q.keys}\n` : ''}Taught in ${q.src}${t.length ? ':\n' + t.map(x => `> ${x}\n`).join('') : ' (line not found)\n'}`;
});
fs.writeFileSync(K + '/1_blind_paper.md', blind); fs.writeFileSync(K + '/2_answers.md', key);
fs.cpSync(R + '/.cache/app_dist', K + '/app', { recursive: true }); for (const f of ['app.css', 'app.js', 'study.js', 'cards.js', 'index.html']) fs.copyFileSync(M + f, K + '/src/' + f);
fs.copyFileSync(R + '/tools/app/test/walk.py', K + '/walk.py'); fs.copyFileSync(R + '/tools/gemini/skills/officeros-app-review/SKILL.md', K + '/SKILL.md');
cp.execSync('rm -f ../app_kit.zip && zip -qr ../app_kit.zip .', { cwd: K }); console.log(PAPERS.full.length, 'questions,', no, 'without a script line;', (fs.statSync(K + '/../app_kit.zip').size / 1024 | 0) + ' KB');
