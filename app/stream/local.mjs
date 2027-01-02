// The gate on this machine, for tests: node app/stream/local.mjs <folder with abm/A01/master.m3u8 …> <port> <free classes> [hours a link lives]
import gate from './worker.js'; import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [dir, port, FREE, HOURS] = process.argv.slice(2);
const VIDEOS = { async head(k) { return fs.existsSync(path.join(dir, k)) ? {} : null; }, async get(k, o) { const f = path.join(dir, k); if (!fs.existsSync(f)) return null; const b = fs.readFileSync(f), r = o.range?.get('range')?.match(/(\d+)-(\d*)/), a = r ? +r[1] : 0, z = r && r[2] ? +r[2] : b.length - 1; return { size: b.length, httpEtag: '"x"', range: { offset: a, length: z - a + 1 }, body: b.subarray(a, z + 1) }; } };
const env = { PROJECT: 'test', SECRET: 'only for tests', FREE, HOURS, VIDEOS };
http.createServer(async (q, s) => { const r = await gate.fetch(new Request(`http://localhost:${port}${q.url}`, { method: q.method, headers: q.headers }), env); console.log(r.status, q.url.replace(/\/v\/[^/]+/, '/v/…')); s.writeHead(r.status, Object.fromEntries(r.headers)); s.end(Buffer.from(await r.arrayBuffer())); }).listen(+port);
