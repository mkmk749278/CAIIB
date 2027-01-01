// node app/stream/test.mjs: every way in, and every way that must stay shut.
import gate from './worker.js'; import assert from 'node:assert/strict';
const b64 = x => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url'), now = Math.floor(Date.now() / 1000);
const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, pair = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']), thief = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' }; globalThis.fetch = async () => new Response(JSON.stringify({ keys: [jwk] }));
const pass = async (p = {}, k = pair, h = { alg: 'RS256', kid: 'k1' }) => { const t = b64(h) + '.' + b64({ aud: 'oos', iss: 'https://securetoken.google.com/oos', sub: 'u1', iat: now - 5, exp: now + 3000, ...p }); return t + '.' + Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', k.privateKey, Buffer.from(t))).toString('base64url'); };
const data = Buffer.from('0123456789'), files = { 'abm/A01/master.m3u8': data, 'abm/A01/v720/s_001.m4s': data, 'abm/A02/master.m3u8': data };
const env = { PROJECT: 'oos', SECRET: 'long-secret', FREE: 'abm/A02', PAID: { get: async u => u === 'u1' ? ['abm'] : null }, VIDEOS: { get: async (k, o) => { const f = files[k]; if (!f) return null; const r = o.range.get('range')?.match(/(\d+)-(\d*)/), a = r ? +r[1] : 0, b = r && r[2] ? +r[2] : f.length - 1; return { size: f.length, httpEtag: '"e"', range: { offset: a, length: b - a + 1 }, body: f.subarray(a, b + 1) }; } } };
const go = (p, h = {}, method = 'GET') => gate.fetch(new Request('https://v.test' + p, { headers: h, method }), env), auth = t => ({ authorization: 'Bearer ' + t });
const ok = await go('/play/abm/A01', auth(await pass())); assert.equal(ok.status, 200); const { url } = await ok.json(), path = new URL(url).pathname;
assert.equal((await go(path)).status, 200); assert.equal((await go(path.replace('master.m3u8', 'v720/s_001.m4s'))).status, 200);
const r = await go(path, { range: 'bytes=2-4' }); assert.equal(r.status, 206); assert.equal(r.headers.get('content-range'), 'bytes 2-4/10'); assert.equal(await r.text(), '234');
for (const [n, t] of Object.entries({ none: '', forged: await pass({}, thief), old: await pass({ exp: now - 1 }), other: await pass({ aud: 'x' }), noalg: await pass({}, pair, { alg: 'none', kid: 'k1' }), key: await pass({}, pair, { alg: 'RS256', kid: 'zz' }) })) assert.equal((await go('/play/abm/A01', auth(t))).status, 401, n);
assert.equal((await go('/play/abm/A01', auth(await pass({ sub: 'u2' })))).status, 402); assert.equal((await go('/play/brbl/A01', auth(await pass()))).status, 402);
assert.equal((await go('/play/abm/A02')).status, 200, 'a free class needs no pass');
assert.equal((await go(path.replace('A01', 'A02'))).status, 403, 'a link opens its own class only'); assert.equal((await go(path.replace(/\/v\/(\d+)/, (_, t) => '/v/' + (+t + 9999)))).status, 403, 'its time cannot be stretched');
assert.equal((await go(path.replace('master.m3u8', '../A02/master.m3u8'))).status, 403); assert.equal((await go('/abm/A01/master.m3u8')).status, 404); assert.equal((await go(path, {}, 'POST')).status, 405);
const real = Date.now; Date.now = () => real() + 7 * 3600e3; assert.equal((await go(path)).status, 403, 'over after six hours'); Date.now = real;
console.log('the gate holds');
assert.equal((await go('/privacy')).status, 404, 'no page without an address to write to');
for (const p of ['/privacy', '/delete']) { const r = await gate.fetch(new Request('https://v.test' + p), { ...env, CONTACT: 'a@b.test' }), t = await r.text(); assert.equal(r.status, 200); assert.ok(t.includes('mailto:a@b.test') && !t.includes('CONTACT') && t.includes('OfficerOS')); }
console.log('the pages stand');

{ const store = { 'packs/abm.json': '{"v":1}', 'packs/bfm.json': '{"v":1}' }, V = { head: async k => store[k] ? { size: 7 } : null, get: async (k, o) => store[k] ? { httpEtag: '"e1"', body: o.onlyIf.get('if-none-match') === '"e1"' ? undefined : store[k] } : null };
  const ask = (p, h = {}) => gate.fetch(new Request('https://v.test' + p, { headers: h }), { ...env, VIDEOS: V });
  assert.equal((await ask('/pack/bfm')).status, 200, 'BFM is open'); assert.equal((await ask('/pack/bfm', { 'if-none-match': '"e1"' })).status, 304);
  assert.equal((await ask('/pack/abm')).status, 401); assert.equal((await ask('/pack/abm', auth(await pass({ sub: 'u2' })))).status, 402); assert.equal((await ask('/pack/abm', auth(await pass({}, thief)))).status, 401);
  const r = await ask('/pack/abm', auth(await pass())); assert.equal(r.status, 200); assert.equal(await r.text(), '{"v":1}'); assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.equal((await ask('/pack/brbl', auth(await pass()))).status, 404); assert.equal((await ask('/pack/../abm/A01')).status, 404); console.log('the packs hold'); }
