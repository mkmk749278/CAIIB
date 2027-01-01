// node tools/stage/stills.js <bundle folder> [limit 14]: stretches in which nothing new comes on the board, read from the chapter files in a second, no render (1 Jan 2027: six first rounds
// of ABM each cost a full render to learn this). Prints JSON [[start, seconds], …]. The times in "beats" do not count: they put nothing on the board. Thinking pauses are taken off.
global.window = {}; const fs = require('fs'), path = require('path'), b = process.argv[2], limit = +(process.argv[3] || 14), d = path.join(b, 'chapters'), D = path.join(b, 'data');
if (!fs.existsSync(d)) { console.log('[]'); process.exit(0); }
fs.readdirSync(d).filter(f => /\.js$/.test(f)).sort().forEach(f => { try { (0, eval)(fs.readFileSync(path.join(d, f), 'utf8')); } catch (e) {} });
const meta = JSON.parse(fs.readFileSync(path.join(b, 'stage.json'))), C = Object.keys(window).filter(k => /_CHAPTERS$/.test(k)).map(k => window[k])[0];
if (!C) { console.log('[]'); process.exit(0); }
const T = new Set([0]), go = (o, t0) => {
  if (Array.isArray(o)) return o.forEach(x => go(x, t0));
  if (!o || typeof o != 'object') return;
  for (const [k, v] of Object.entries(o)) {
    if (k == 'beats') continue;
    if (k == 'keys' && Array.isArray(v)) v.forEach(x => { const n = Array.isArray(x) ? x.find(y => typeof y == 'number') : x && x.t; if (n >= t0) T.add(n); });
    else if (typeof v == 'number') { if (/^(t|t0|answer_t)$|At$|_t$/.test(k)) T.add(v); } else go(v, t0);
  }
};
Object.values(C).flat().filter(s => s && typeof s == 'object').forEach(s => go(s, s.t0));
const w = fs.readdirSync(D).find(f => /_words\.json$/.test(f)), W = w ? JSON.parse(fs.readFileSync(path.join(D, w))) : {}, H = (W.holds || []).map(h => [h.start, h.start + h.dur]);
const end = (+meta.duration || Math.max(...T)) - 20, t = [...T].filter(x => x < end).sort((a, c) => a - c).concat(end), out = [];
for (let i = 1; i < t.length; i++) { const a = t[i - 1], c = t[i], off = H.reduce((s, [x, y]) => s + Math.max(0, Math.min(c, y) - Math.max(a, x)), 0); if (c - a - off >= limit) out.push([+a.toFixed(1), +(c - a).toFixed(1)]); }
console.log(JSON.stringify(out));
