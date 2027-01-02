// Chapters written as JavaScript (comments, keys without quotes) become the plain lists that fields.js and build_up.py can mend. ABM D01 came so, and none of its cards was put right.
// node tools/stage/plain.js ABM_D01        run before fields.js
const fs = require('fs'), vm = require('vm'), path = require('path');
for (const id of process.argv.slice(2)) {
  const d = path.join('video/stage', id, 'chapters');
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.js')).sort()) {
    const p = path.join(d, f), s = fs.readFileSync(p, 'utf8');
    try { JSON.parse(s.slice(s.indexOf('] = ') + 4).trim().replace(/;$/, '')); continue; } catch (e) { /* not plain yet */ }
    const w = {}; w.window = w; vm.runInNewContext(s, w);
    const name = Object.keys(w).find((k) => k.endsWith('_CHAPTERS')), all = name && w[name], n = all && Object.keys(all);
    if (!n || n.length !== 1 || !Array.isArray(all[n[0]]) || /=>|function/.test(JSON.stringify(all[n[0]], (k, v) => (typeof v === 'function' ? 'function' : v)))) { console.log(id, f, 'NOT A LIST: look by hand'); continue; }
    fs.writeFileSync(p, `window.${name} = window.${name} || {};\nwindow.${name}[${n[0]}] = ${JSON.stringify(all[n[0]], null, 2)};\n`);
    console.log(id, f, 'made plain,', all[n[0]].length, 'scenes');
  }
}
