// The gate to the paid classes (Cloudflare Worker in front of an R2 bucket that nobody can open directly).
//   GET /play/<course>/<class>     with the student's Firebase pass  →  {url, until}: a link that works for this class for 6 hours
//   GET /pack/<course>             the questions and tests of a subject (BFM open to all)
//   GET /v/<until>.<who>.<mark>/<course>/<class>/<file>              →  the video's own files, only while the link is good
// Settings: VIDEOS (R2), PAID (KV: "<uid>" → ["abm", …]; written only when a purchase is confirmed), PROJECT (Firebase project id), SECRET (a long random word), FREE (classes open to all, "abm/A01,…").
const HOURS = 6, KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const CONTENT = 'https://raw.githubusercontent.com/mkmk749278/CAIIB/main/app/android/app/src/main/assets/content.json';
const TYPES = { m3u8: 'application/vnd.apple.mpegurl', m4s: 'video/iso.segment', mp4: 'video/mp4', jpg: 'image/jpeg' };
const enc = new TextEncoder(), un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const say = (n, t) => new Response(JSON.stringify({ error: t }), { status: n, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const PAGES = {
  '/privacy': ['Privacy', `<p>OfficerOS is a study app for the CAIIB exam. This page says what the app keeps, why, and how to have it removed. In force from 30 December 2026.</p>
<h2>If you do not sign in</h2><p>Your answers, your progress and the name you type stay on your phone. If your phone’s own Google backup is on, Android may keep a copy in your Google account.</p>
<h2>If you sign in</h2><p>With Google, we receive your name, your email address and the link to your profile picture from Google; we never see your password. With a phone code, we receive your mobile number. We keep these, the name you type (you may leave it empty), and your study progress: classes watched, test answers, revision cards, exam date and settings. We use them only to sign you in and to bring your progress to your next phone.</p><p>Google Firebase signs you in, sends the code by SMS if you choose that way, checks that the request comes from a real phone, and stores this for us. For this it also handles technical details such as your internet address. All of it travels encrypted.</p>
<h2>Class videos</h2><p>Free classes play in YouTube’s own player, under YouTube’s terms and Google’s privacy policy. Nothing is asked of YouTube until you press play. To find new classes, the app asks our server, which runs on Cloudflare, and tells it nothing about you beyond the internet address every connection carries.</p>
<h2>What we never do</h2><p>No advertising. No selling or renting of your details. The app does not read your contacts, photos, messages or location.</p>
<h2>How long we keep it</h2><p>Until you delete your account. Then your email address, number, name and progress are removed from our records.</p>
<h2>Who it is for</h2><p>Bank officers and other adults. It is not meant for anyone under 18.</p>
<h2>Your rights, and how to reach us</h2><p>You may ask what we hold about you, have it corrected or have it removed. Write to CONTACT. To remove your account, see <a href="/delete">Delete your account</a>.</p>
<p>OfficerOS is independent and is not affiliated with the Indian Institute of Banking and Finance.</p>`],
  '/delete': ['Delete your account', `<p>You can have your OfficerOS account, and everything kept in it, removed at any time.</p>
<h2>Without the app</h2><p>Write to CONTACT with the subject “Delete my account”, and give the Google address or the mobile number you signed in with. We check that it is yours, and remove the account within 7 days. You do not need to install the app again.</p>
<h2>In the app</h2><p>Open <b>You</b>, then <b>Delete my account</b>. It is removed at once.</p>
<h2>What is removed</h2><p>Your email address or mobile number, your name, and all study progress saved in your account. We keep nothing back.</p><p>What is stored on your own phone stays there until you remove the app or clear its data.</p>`],
};
const page = (title, body, to) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · OfficerOS</title><style>:root{color-scheme:light dark}body{font:17px/1.6 system-ui,sans-serif;max-width:640px;margin:0 auto;padding:32px 22px 64px}h1{font-size:30px;line-height:1.2;margin:6px 0 20px}h2{font-size:19px;margin:30px 0 4px}p{margin:8px 0}small{opacity:.7}a{color:inherit}</style><small>OfficerOS</small><h1>${title}</h1>${body.replaceAll('CONTACT', `<a href="mailto:${to}">${to}</a>`)}</html>`;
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
    // the questions of one subject, kept beside the videos as packs/<subject>.json: BFM's for everyone, the others with the same pass as the classes
    if ((m = u.pathname.match(/^\/pack\/([a-z]{2,8})$/))) {
      if (m[1] !== 'bfm') {
        const o = await env.VIDEOS.head(`packs/${m[1]}.json`); if (!o) return say(404, 'being written');
        const uid = await who(env, (req.headers.get('authorization') || '').replace(/^Bearer /, '')); if (!uid) return say(401, 'sign in');
        if (!((await env.PAID.get(uid, 'json')) || []).includes(m[1])) return say(402, 'not bought');
      }
      const o = await env.VIDEOS.get(`packs/${m[1]}.json`, { onlyIf: req.headers }); if (!o) return say(404, 'being written');
      const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', etag: o.httpEtag };
      return new Response(o.body && req.method !== 'HEAD' ? o.body : null, { status: o.body ? 200 : 304, headers: h });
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
    // the two pages the Play Store asks for. The address to write to is a setting (CONTACT), never in this public file; without it the pages are not there.
    if (PAGES[u.pathname] && env.CONTACT) return new Response(req.method === 'HEAD' ? null : page(...PAGES[u.pathname], env.CONTACT), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
    // the list of classes, questions and cards the app looks at for news: straight from the repository, kept five minutes
    if (u.pathname === '/content.json') {
      const r = await fetch(CONTENT, { cf: { cacheTtl: 300, cacheEverything: true }, headers: req.headers.get('if-none-match') ? { 'if-none-match': req.headers.get('if-none-match') } : {} });
      if (r.status !== 200 && r.status !== 304) return say(502, 'not now');
      return new Response(r.status === 304 || req.method === 'HEAD' ? null : r.body, { status: r.status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=300', etag: r.headers.get('etag') || '' } });
    }
    return say(404, 'nothing here');
  }
};
