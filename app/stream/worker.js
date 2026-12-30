// The gate to the paid classes (Cloudflare Worker in front of an R2 bucket that nobody can open directly).
//   GET /play/<course>/<class>     with the student's Firebase pass  →  {url, until}: a link that works for this class for 6 hours
//   GET /v/<until>.<who>.<mark>/<course>/<class>/<file>              →  the video's own files, only while the link is good
// Settings: VIDEOS (R2), PAID (KV: "<uid>" → ["abm", …]; written only when a purchase is confirmed), PROJECT (Firebase project id), SECRET (a long random word), FREE (classes open to all, "abm/A01,…").
const HOURS = 6, KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const TYPES = { m3u8: 'application/vnd.apple.mpegurl', m4s: 'video/iso.segment', mp4: 'video/mp4', jpg: 'image/jpeg' };
const enc = new TextEncoder(), un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const say = (n, t) => new Response(JSON.stringify({ error: t }), { status: n, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
let keys = null, keysUntil = 0;

async function mark(env, text) {
  const k = await crypto.subtle.importKey('raw', enc.encode(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(text)))].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
}
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

/** The student behind a Firebase pass, or null when it is forged, old, or made for another project. */
export async function who(env, pass, now = Date.now()) {
  try {
    const [h, p, s] = pass.split('.'), head = JSON.parse(new TextDecoder().decode(un64(h))), b = JSON.parse(new TextDecoder().decode(un64(p))), t = now / 1000;
    if (head.alg !== 'RS256' || b.aud !== env.PROJECT || b.iss !== 'https://securetoken.google.com/' + env.PROJECT || !b.sub || b.exp < t || b.iat > t + 60) return null;
    if (!keys || now > keysUntil || !keys.some(k => k.kid === head.kid)) { const r = await fetch(KEYS); if (!r.ok) return null; keys = (await r.json()).keys; keysUntil = now + 3600e3; }
    const j = keys.find(k => k.kid === head.kid); if (!j) return null;
    const k = await crypto.subtle.importKey('jwk', j, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', k, un64(s), enc.encode(h + '.' + p)) ? b.sub : null;
  } catch { return null; }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url); let m;
    if (req.method !== 'GET' && req.method !== 'HEAD') return say(405, 'method');
    if ((m = u.pathname.match(/^\/play\/([a-z]{2,8})\/([A-Za-z0-9]{2,6})$/))) {
      const [, course, id] = m, name = course + '/' + id, free = (env.FREE || '').split(',').includes(name); let uid = 'free';
      if (!free) {
        uid = await who(env, (req.headers.get('authorization') || '').replace(/^Bearer /, '')); if (!uid) return say(401, 'sign in');
        if (!((await env.PAID.get(uid, 'json')) || []).includes(course)) return say(402, 'not bought');
      }
      const until = Math.floor(Date.now() / 1000) + Math.round((+env.HOURS || HOURS) * 3600), w = (await mark(env, 'who ' + uid)).slice(0, 10);
      return new Response(JSON.stringify({ url: `${u.origin}/v/${until}.${w}.${await mark(env, `${until} ${w} ${name}`)}/${name}/master.m3u8`, until }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    }
    if ((m = u.pathname.match(/^\/v\/(\d+)\.([0-9a-f]{10})\.([0-9a-f]{32})\/([a-z]{2,8}\/[A-Za-z0-9]{2,6})\/((?:[a-z0-9_]+\/)?[a-z0-9_]+\.([a-z0-9]+))$/))) {
      const [, until, w, sig, name, file, ext] = m;
      if (!same(sig, await mark(env, `${until} ${w} ${name}`)) || +until < Date.now() / 1000 || !TYPES[ext]) return say(403, 'link over');
      const o = await env.VIDEOS.get(name + '/' + file, { range: req.headers, onlyIf: req.headers }); if (!o) return say(404, 'no file');
      const h = new Headers({ 'content-type': TYPES[ext], 'accept-ranges': 'bytes', etag: o.httpEtag, 'cache-control': 'private, max-age=21600' });
      if (!o.body) return new Response(null, { status: 304, headers: h });
      const part = req.headers.get('range') && o.range && (o.range.length ?? o.size) < o.size;
      if (part) { const a = o.range.offset ?? o.size - o.range.suffix, n = o.range.length ?? o.size - a; h.set('content-range', `bytes ${a}-${a + n - 1}/${o.size}`); h.set('content-length', n); } else h.set('content-length', o.size);
      return new Response(req.method === 'HEAD' ? null : o.body, { status: part ? 206 : 200, headers: h });
    }
    return say(404, 'nothing here');
  }
};
