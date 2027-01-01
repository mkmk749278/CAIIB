// The gate to the paid classes (Cloudflare Worker in front of an R2 bucket that nobody can open directly).
//   GET /play/<course>/<class>     with the student's Firebase pass  →  {url, until}: a link that works for this class for 6 hours
//   GET /read/<course>/<class>     the captions of a class; /notes/<course>/<class>  its notes as a PDF, /print/… the same for A4 paper: open to all for BFM and the sample class, else with the pass
//   GET /pack/<course>             the questions and tests of a subject (BFM open to all)
//   GET /me                        with the pass: which subjects are open, until when, and on which phone; without it only what is on sale
//   POST /buy                      a payment as Google Play signed it → the subjects the student chose open for six months
//   POST /swap {from,to}           one change of subject, within 7 days and with no more than two classes watched
//   POST /here                     "use this phone instead": paid subjects are open on one phone at a time, three changes in 30 days
//   POST /word {about,what,text}  a mistake a student reports; no name and no account is kept with it, twenty a day from one phone
//   DELETE /me                     everything about this student goes; the order itself stays, with no name on it
//   GET /v/<until>.<who>.<mark>/<course>/<class>/<file>              →  the video's own files, only while the link is good
// Settings: VIDEOS (R2), DB (D1, tables in schema.sql), PLAY_KEY (Play Console's public licensing key; without it nothing is on sale), SALE (subjects on sale, "abm,brbl"), PROJECT (Firebase project id), SECRET (a long random word), FREE (more classes open to all, "bfm/TEST"; class A01 of every subject is the free sample).
const PAID = ['abm', 'abfm', 'brbl', 'ieifs', 'ppb', 'afm', 'rbwm'], DAY = 86400, MONTHS = 6, MOVES = 3, APP = 'in.officeros.app';
const HOURS = 6, KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const CONTENT = 'https://raw.githubusercontent.com/mkmk749278/CAIIB/main/app/android/app/src/main/assets/content.json';
const TYPES = { m3u8: 'application/vnd.apple.mpegurl', m4s: 'video/iso.segment', mp4: 'video/mp4', jpg: 'image/jpeg' };
const enc = new TextEncoder(), un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const say = (n, t) => new Response(JSON.stringify({ error: t }), { status: n, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const PAGES = {
  '/privacy': ['Privacy', `<p>OfficerOS is a study app for the CAIIB exam. This page says what the app keeps, why, and how to have it removed. In force from 30 December 2026.</p>
<h2>If you do not sign in</h2><p>Your answers, your progress and the name you type stay on your phone. If your phone’s own Google backup is on, Android may keep a copy in your Google account.</p>
<h2>If you sign in</h2><p>With Google, we receive your name, your email address and the link to your profile picture from Google; we never see your password. With a phone code, we receive your mobile number. We keep these, the name you type (you may leave it empty), and your study progress: classes watched, test answers, revision cards, exam date and settings. We use them only to sign you in and to bring your progress to your next phone.</p><p>Google Firebase signs you in, sends the code by SMS if you choose that way, checks that the request comes from a real phone, and stores this for us. For this it also handles technical details such as your internet address. All of it travels encrypted.</p>
<h2>If you buy a subject</h2><p>Google Play takes the payment. We never see your card, bank or UPI details. Google tells us the order number, the time and which subjects you chose. We keep these with your account, and a random number made on your phone, because paid subjects are open on one phone at a time.</p>
<h2>Class videos</h2><p>The classes come from our own store on Cloudflare; for a bought class, our server checks with your sign-in that the subject is open for you. A few classes of Bank Financial Management may still play in YouTube’s own player, under YouTube’s terms and Google’s privacy policy; nothing is asked of YouTube until you press play. A class you save stays inside the app on your phone. To find new classes, the app asks our server, which runs on Cloudflare, and tells it nothing about you beyond the internet address every connection carries.</p>
<h2>If you report a mistake</h2><p>We receive what you chose and wrote, and which class or question it is about. It comes without your name or your account. Please do not write personal details in it.</p>
<h2>What we never do</h2><p>No advertising. No selling or renting of your details. The app does not read your contacts, photos, messages or location.</p>
<h2>How long we keep it</h2><p>Until you delete your account. Then your email address, number, name and progress are removed from our records. If you bought a subject, only the order number, its time and the subjects stay, without your name, because accounts must be kept.</p>
<h2>Who it is for</h2><p>Bank officers and other adults. It is not meant for anyone under 18.</p>
<h2>Your rights, and how to reach us</h2><p>You may ask what we hold about you, have it corrected or have it removed. Write to CONTACT. To remove your account, see <a href="/delete">Delete your account</a>.</p>
<p>OfficerOS is independent and is not affiliated with the Indian Institute of Banking and Finance.</p>`],
  '/delete': ['Delete your account', `<p>You can have your OfficerOS account, and everything kept in it, removed at any time.</p>
<h2>Without the app</h2><p>Write to CONTACT with the subject “Delete my account”, and give the Google address or the mobile number you signed in with. We check that it is yours, and remove the account within 7 days. You do not need to install the app again.</p>
<h2>In the app</h2><p>Open <b>You</b>, then <b>Delete my account</b>. It is removed at once.</p>
<h2>What is removed</h2><p>Your email address or mobile number, your name, and all study progress saved in your account. Subjects you have bought close with it. If you bought one, only the order number, its time and the subjects stay, without your name, because accounts must be kept.</p><p>What is stored on your own phone stays there until you remove the app or clear its data.</p>`],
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

const json = (o, n = 200) => new Response(JSON.stringify(o), { status: n, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(t)))];
const hex = b => b.map(x => x.toString(16).padStart(2, '0')).join('');
/** What Google is told instead of who the student is; the app counts the same (Shop.kt). */
export const account = async uid => hex(await sha('officeros ' + uid));
/** The student's number, to read out when writing to us: seven letters and digits that cannot be confused. */
const code = async uid => (await sha('number ' + uid)).slice(0, 7).map(b => '23456789ABCDEFGHJKMNPQRSTUVWXYZ'[b % 31]).join('');
const pass = (env, req) => who(env, (req.headers.get('authorization') || '').replace(/^Bearer /, ''));
const phoneOf = req => { const p = req.headers.get('x-phone') || ''; return /^[0-9a-f]{32}$/.test(p) ? p : ''; };
const onSale = (env, me) => !env.PLAY_KEY ? [] : me?.test ? PAID : (env.SALE || '').split(',').filter(x => PAID.includes(x));
const one = (env, q, ...a) => env.DB.prepare(q).bind(...a).first();
const student = (env, uid) => one(env, 'SELECT * FROM student WHERE uid=?', uid);
const moves = (me, t) => JSON.parse(me?.moves || '[]').filter(x => x > t - 30 * DAY);

/** May this student use this subject on this phone, now? null = yes. The first phone that asks becomes the student's phone. */
async function shut(env, uid, subject, phone, t) {
  const a = await one(env, 'SELECT until FROM access WHERE uid=? AND subject=?', uid, subject); if (!a || a.until <= t) return say(402, 'not bought');
  if (!phone) return say(409, 'other phone'); let me = await student(env, uid);
  if (!me?.phone) { await env.DB.prepare('INSERT INTO student (uid, code, phone, born) VALUES (?,?,?,?) ON CONFLICT(uid) DO UPDATE SET phone=excluded.phone WHERE phone IS NULL').bind(uid, await code(uid), phone, t).run(); me = await student(env, uid); }
  return me.phone === phone ? null : say(409, 'other phone');
}
/** All the app needs to know about what the student has. */
async function mine(env, uid, phone, t) {
  let me = await student(env, uid); if (!me) { await env.DB.prepare('INSERT INTO student (uid, code, born) VALUES (?,?,?) ON CONFLICT(uid) DO NOTHING').bind(uid, await code(uid), t).run(); me = await student(env, uid); }
  const { results } = await env.DB.prepare('SELECT * FROM access WHERE uid=?').bind(uid).all(), has = {};
  for (const a of results) has[a.subject] = { until: a.until, swap: swappable(a, t) };
  return { code: me.code, sale: onSale(env, me), has, phone: !me.phone ? 'none' : me.phone === phone ? 'here' : 'other', left: Math.max(0, MOVES - moves(me, t).length) };
}
const swappable = (a, t) => !a.swapped && a.until > t && a.since > t - 7 * DAY && a.seen.split(',').filter(Boolean).length <= 2;
const row = (env, uid, s, at) => env.DB.prepare(`INSERT INTO access (uid, subject, since, until) VALUES (?1, ?2, ?3, CAST(strftime('%s', ?3, 'unixepoch', '+${MONTHS} months') AS INTEGER))
  ON CONFLICT(uid, subject) DO UPDATE SET until = CAST(strftime('%s', max(until, ?3), 'unixepoch', '+${MONTHS} months') AS INTEGER)`).bind(uid, s, at);

/** A payment is believed only when Google's own signature is on it, and opens what Google says was chosen, for the account that paid. The same payment twice opens nothing twice. */
async function buy(env, uid, body) {
  if (!env.PLAY_KEY) return say(503, 'not open'); let d;
  try {
    const k = await crypto.subtle.importKey('spki', un64(env.PLAY_KEY), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-1' }, false, ['verify']);
    if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', k, un64(body.sign), enc.encode(body.data))) return say(403, 'not from Google'); d = JSON.parse(body.data);
  } catch { return say(400, 'unreadable'); }
  if (d.packageName !== APP || !d.purchaseToken) return say(403, 'another app'); if (d.purchaseState === 4) return say(425, 'not paid yet');
  if (d.obfuscatedAccountId !== await account(uid)) return say(403, 'another account');
  const m = /^(subjects|again)_([1-4])$/.exec(d.productId || d.productIds?.[0] || ''); if (!m) return say(400, 'no such product');
  const want = [...new Set((d.obfuscatedProfileId || '').split('.').filter(x => PAID.includes(x)))].slice(0, +m[2]); if (!want.length) return say(400, 'no subject');
  if (m[1] === 'again') for (const s of want) if (!await one(env, 'SELECT 1 AS y FROM access WHERE uid=? AND subject=?', uid, s)) return say(403, 'never had');
  const key = hex(await sha(d.purchaseToken)), at = Math.min(Math.floor(d.purchaseTime / 1000) || 0, Math.floor(Date.now() / 1000)); if (!at) return say(400, 'no time');
  if (await one(env, 'SELECT 1 AS y FROM paid WHERE token=?', key)) return null;
  try { await env.DB.batch([env.DB.prepare('INSERT INTO paid (token, uid, product, subjects, at, ord) VALUES (?,?,?,?,?,?)').bind(key, uid, m[0], want.join(','), at, d.orderId || ''), ...want.map(s => row(env, uid, s, at))]); }
  catch (e) { if (!await one(env, 'SELECT 1 AS y FROM paid WHERE token=?', key)) throw e; }  // the same payment came twice at once: the other call did it
  return null;
}
async function swap(env, uid, me, { from, to }, t) {
  const a = await one(env, 'SELECT * FROM access WHERE uid=? AND subject=?', uid, String(from)), b = await one(env, 'SELECT until FROM access WHERE uid=? AND subject=?', uid, String(to));
  if (!a || !swappable(a, t)) return say(403, 'too late'); if (!onSale(env, me).includes(to) || b && b.until > t) return say(400, 'not that one');
  await env.DB.batch([env.DB.prepare('DELETE FROM access WHERE uid=? AND subject=? AND until<=?').bind(uid, to, t), env.DB.prepare("UPDATE access SET subject=?, swapped=1, seen='' WHERE uid=? AND subject=? AND swapped=0").bind(to, uid, from),
    env.DB.prepare("UPDATE paid SET subjects = trim(replace(',' || subjects || ',', ',' || ?1 || ',', ',' || ?2 || ','), ',') WHERE uid=?3 AND back=0").bind(from, to, uid)]);  // a refund then closes the new subject
  return null;
}
async function here(env, uid, me, phone, t) {
  if (!phone) return say(400, 'no phone'); if (!me) return say(400, 'nothing yet'); if (me.phone === phone) return null; const old = moves(me, t); if (me.phone && old.length >= MOVES) return say(429, 'too many');
  await env.DB.prepare('UPDATE student SET phone=?, moves=? WHERE uid=?').bind(phone, JSON.stringify(me.phone ? [...old, t] : old), uid).run(); return null;
}
async function desk(env, req, path) {
  const t = Math.floor(Date.now() / 1000), phone = phoneOf(req), uid = await pass(env, req);
  if (path === '/me' && req.method === 'GET' && !req.headers.get('authorization')) return json({ sale: onSale(env) });
  if (!uid) return say(401, 'sign in'); let no = null;
  if (req.method === 'DELETE') { if (path !== '/me') return say(405, 'method'); await env.DB.batch(['DELETE FROM access WHERE uid=?', 'DELETE FROM student WHERE uid=?', "UPDATE paid SET uid='' WHERE uid=?"].map(q => env.DB.prepare(q).bind(uid))); return json({}); }
  if (req.method === 'POST') {
    const text = await req.text(); if (text.length > 20000) return say(413, 'too long'); let b; try { b = JSON.parse(text || '{}'); } catch { return say(400, 'unreadable'); }
    no = path === '/buy' ? await buy(env, uid, b) : path === '/swap' ? await swap(env, uid, await student(env, uid), b, t) : path === '/here' ? await here(env, uid, await student(env, uid), phone, t) : say(405, 'method');
  } else if (path !== '/me') return say(405, 'method');
  return no || json(await mine(env, uid, phone, t));
}

/** Google gives money back without telling us. Every few hours its list of the last 29 days is read (GOOGLE: the key file of a service account that may see orders in Play Console),
 *  and the months that such a payment opened are taken back, once. A payment refunded before the app handed it over is written down too, so that it can never open anything. */
async function refunds(env, now = Date.now()) {
  const g = JSON.parse(env.GOOGLE), b = x => btoa(x).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), t = Math.floor(now / 1000), raw = a => String.fromCharCode(...new Uint8Array(a));
  const head = b(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b(JSON.stringify({ iss: g.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: 'https://oauth2.googleapis.com/token', iat: t, exp: t + 600 }));
  const k = await crypto.subtle.importKey('pkcs8', un64(g.private_key.replace(/-----[^-]+-----|\s/g, '')), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']), ask = async (u, o) => { const r = await fetch(u, o); if (!r.ok) throw new Error('Google ' + r.status); return r.json(); };
  const { access_token } = await ask('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: head + '.' + b(raw(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', k, enc.encode(head)))) }) });
  let next = '', n = 0;
  do {
    const d = await ask(`https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${APP}/purchases/voidedpurchases?startTime=${now - 29 * DAY * 1000}&maxResults=1000${next && '&token=' + encodeURIComponent(next)}`, { headers: { authorization: 'Bearer ' + access_token } });
    for (const v of d.voidedPurchases || []) {
      const key = hex(await sha(v.purchaseToken)), p = await one(env, 'SELECT * FROM paid WHERE token=?', key); if (p?.back) continue; n++;
      if (!p) { await env.DB.prepare("INSERT OR IGNORE INTO paid (token, uid, product, subjects, at, ord, back) VALUES (?,'','','',?,?,?)").bind(key, t, v.orderId || '', t).run(); continue; }
      await env.DB.batch([...p.subjects.split(',').map(s => env.DB.prepare(`UPDATE access SET until = CAST(strftime('%s', until, 'unixepoch', '-${MONTHS} months') AS INTEGER) WHERE uid=? AND subject=? AND EXISTS (SELECT 1 FROM paid WHERE token=? AND back=0)`).bind(p.uid, s, key)), env.DB.prepare('UPDATE paid SET back=? WHERE token=?').bind(t, key)]);
    }
    next = d.tokenPagination?.nextPageToken || '';
  } while (next);
  await env.DB.prepare("INSERT INTO note (k, v) VALUES ('refunds', ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(JSON.stringify({ at: t, n })).run(); return n;
}

/** A mistake in a class or a question. [by] is a mark of the phone that changes every day: enough to stop a flood, not enough to know who wrote. */
async function word(env, req) {
  if (req.method !== 'POST') return say(405, 'method'); const phone = phoneOf(req), text = await req.text(); if (!phone || text.length > 4000) return say(400, 'unreadable');
  let b; try { b = JSON.parse(text); } catch { return say(400, 'unreadable'); } const f = (x, n) => typeof x === 'string' ? x.slice(0, n) : '', about = f(b?.about, 60), what = f(b?.what, 60); if (!about || !what) return say(400, 'nothing said');
  const t = Math.floor(Date.now() / 1000), by = (await mark(env, `word ${Math.floor(t / DAY)} ${phone}`)).slice(0, 10); if ((await one(env, 'SELECT count(*) n FROM word WHERE by=?', by)).n >= 20) return say(429, 'enough for today');
  await env.DB.prepare('INSERT INTO word (at, by, about, what, text, app, mine) VALUES (?,?,?,?,?,?,?)').bind(t, by, about, what, f(b.text, 600), Number.isInteger(b.app) ? b.app : 0, f(b.mine, 40)).run(); return json({ ok: true });
}

export default {
  async scheduled(event, env) { if (env.DB && env.GOOGLE) await refunds(env); },
  async fetch(req, env) {
    const u = new URL(req.url); let m;
    if (u.pathname === '/word') return env.DB ? word(env, req) : say(503, 'not open');
    if (/^\/(me|buy|swap|here)$/.test(u.pathname)) return env.DB ? desk(env, req, u.pathname) : say(503, 'not open');
    if (req.method !== 'GET' && req.method !== 'HEAD') return say(405, 'method');
    if ((m = u.pathname.match(/^\/play\/([a-z]{2,8})\/([A-Za-z0-9]{2,6})$/))) {
      const [, course, id] = m, name = course + '/' + id, phone = phoneOf(req), t = Math.floor(Date.now() / 1000), free = id === 'A01' || course === 'bfm' || (env.FREE || '').split(',').includes(name);
      if (!free) {
        const uid = await pass(env, req); if (!uid) return say(401, 'sign in'); const no = env.DB ? await shut(env, uid, course, phone, t) : say(402, 'not bought'); if (no) return no;
        await env.DB.prepare("UPDATE access SET seen = seen || ',' || ?3 WHERE uid=?1 AND subject=?2 AND length(seen) < 40 AND instr(seen, ?3) = 0").bind(uid, course, id + ';').run();
      }
      const until = t + Math.round((+env.HOURS || HOURS) * 3600), w = (await mark(env, 'phone ' + phone)).slice(0, 10);  // the link works only on the phone that asked
      return json({ url: `${u.origin}/v/${until}.${w}.${await mark(env, `${until} ${w} ${name}`)}/${name}/master.m3u8`, until });
    }
    // the words of a class (captions, and the text to read along) and its notes to print
    if ((m = u.pathname.match(/^\/(read|notes|print)\/([a-z]{2,8})\/([A-Za-z0-9]{1,6})(\.pdf)?$/))) {
      const [, kind, course, id] = m;
      if (course !== 'bfm' && id !== 'A01' && !(env.FREE || '').split(',').includes(course + '/' + id)) { const uid = await pass(env, req); if (!uid) return say(401, 'sign in'); const no = env.DB ? await shut(env, uid, course, phoneOf(req), Math.floor(Date.now() / 1000)) : say(402, 'not bought'); if (no) return no; }
      const o = await env.VIDEOS.get(`${kind}/${course}/${id}.${kind === 'read' ? 'json' : 'pdf'}`, { onlyIf: req.headers }); if (!o) return say(404, 'not yet');
      const h = { 'content-type': kind === 'read' ? 'application/json; charset=utf-8' : 'application/pdf', 'cache-control': 'private, max-age=3600', etag: o.httpEtag, ...(kind !== 'read' && { 'content-disposition': `inline; filename="OfficerOS ${course.toUpperCase()} ${id} notes${kind === 'print' ? ' to print' : ''}.pdf"` }) };
      return new Response(o.body && req.method !== 'HEAD' ? o.body : null, { status: o.body ? 200 : 304, headers: h });
    }
    // the questions of one subject, kept beside the videos as packs/<subject>.json: BFM's for everyone, the others with the same pass as the classes
    if ((m = u.pathname.match(/^\/pack\/([a-z]{2,8})$/))) {
      let f = `packs/${m[1]}.json`;
      if (m[1] !== 'bfm') {  // whoever has not bought the subject gets its sample, if there is one
        const uid = await pass(env, req), no = !uid ? say(401, 'sign in') : env.DB ? await shut(env, uid, m[1], phoneOf(req), Math.floor(Date.now() / 1000)) : say(402, 'not bought');
        if (no?.status === 409) return no; if (no) { const part = `packs/${m[1]}-free.json`; if (await env.VIDEOS.head(part)) f = part; else return await env.VIDEOS.head(f) ? no : say(404, 'being written'); }
      }
      const o = await env.VIDEOS.get(f, { onlyIf: req.headers }); if (!o) return say(404, 'being written');
      const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', etag: o.httpEtag };
      return new Response(o.body && req.method !== 'HEAD' ? o.body : null, { status: o.body ? 200 : 304, headers: h });
    }
    if ((m = u.pathname.match(/^\/v\/(\d+)\.([0-9a-f]{10})\.([0-9a-f]{32})\/([a-z]{2,8}\/[A-Za-z0-9]{2,6})\/((?:[a-z0-9_]+\/)?[a-z0-9_]+\.([a-z0-9]+))$/))) {
      const [, until, w, sig, name, file, ext] = m;
      if (!same(sig, await mark(env, `${until} ${w} ${name}`)) || !same(w, (await mark(env, 'phone ' + phoneOf(req))).slice(0, 10)) || +until < Date.now() / 1000 || !TYPES[ext]) return say(403, 'link over');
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
