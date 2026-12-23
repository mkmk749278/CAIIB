{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'officeros-mock-v1', ALL = PAPERS.full;
const MODULES = { A: 'International banking', B: 'Risk management', C: 'Treasury', D: 'Balance sheet' };
const MOD_KEYS = ['A', 'B', 'C', 'D'];
const MOD_PAPERS = Object.fromEntries(MOD_KEYS.map(m => [`mod${m}`, ALL.filter(q => q.src[0] === m)]));
const isMod = p => /^mod[ABCD]$/.test(p);
const modOf = p => isMod(p) ? p[3] : null;
let QS, N, MINUTES;
const app = $('#app'), sheet = $('#sheet'), live = $('#live');
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} } };
let S = store.get(); if (S.run) { S.runs = { ten: S.run }; S.lasts = { ten: S.last }; delete S.run; delete S.last; } S.runs ||= {}; S.lasts ||= {}; S.paper ||= 'full';
let calc = new Calc(), tick, demo, opener, keep, justWarmed = false;
const save = () => store.set(S);
const run = () => S.runs[S.paper];
function qsFor(p) {
  if (p === 'fix') return S.runs.fix ? S.runs.fix.ids.map(id => ALL.find(q => q.id === id)).filter(Boolean) : [];
  return MOD_PAPERS[p] || PAPERS[p] || PAPERS.full;
}
function load(p) { // full, ten, modA..modD, or fix: only the ones missed last time
  if (p) S.paper = p; if (S.paper === 'fix' && !S.runs.fix) S.paper = 'full';
  if (!PAPERS[S.paper] && !MOD_PAPERS[S.paper] && S.paper !== 'fix') S.paper = 'full';
  if (isMod(S.paper)) S.mod = modOf(S.paper);
  QS = qsFor(S.paper); N = QS.length; MINUTES = Math.ceil(N * 1.2);
  if (run() && run().a.length !== N) delete S.runs[S.paper];
}
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const buzz = ms => { try { navigator.vibrate?.(ms); } catch {} };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const icon = {
  calc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M6 21V4h11l-2 4 2 4H6"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  tick: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cards: '<svg viewBox="0 0 24 24"><rect x="3.5" y="7.5" width="13" height="13" rx="2.5"/><path d="M8 4h10a2.5 2.5 0 0 1 2.5 2.5V16"/></svg>'
};
const ring = '<svg class="ring" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path d="M26 18C80 2 236 0 280 22c24 14 8 36-52 42C150 72 40 70 14 48 0 34 12 20 52 12"/></svg>';
const under = '<svg class="under" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M4 7C70 2 190 3 296 6"/></svg>';
const board = t => `<p class="board"><span>${esc(t)}</span>${under}</p>`;

/* marking */
const right = (q, r) => !!r && r.v != null && r.v !== '' && (q.type === 'one' ? r.v === q.a : Math.abs(num(r.v) - q.ans) <= q.tol);
const num = v => parseFloat(String(v).replace(/[,\s₹%]/g, ''));
const answered = r => !!r && r.v != null && r.v !== '';
const reason = (q, r) => {
  if (!answered(r)) return 'You left this one blank. There is no negative marking, so always answer.';
  if (q.type === 'one') return q.opts[r.v][1] || '';
  const hit = q.slips.find(s => Math.abs(s[0] - num(r.v)) <= s[1]);
  return hit ? hit[2] : 'That is not one of the usual slips. Follow the keys below and find where yours turned.';
};
const money = (v, u) => u === 'rupees' ? `₹${v}` : u[0] === '₹' ? `₹${v}${u.slice(1)}` : u[0] === '%' ? v + u : `${v} ${u}`.trim();
const mark = q => esc(q.type === 'one' ? q.opts[q.a][0] : money(q.show, q.unit));

function paperTitle(p) {
  if (p === 'full') return 'Full paper';
  if (p === 'ten') return 'Quick ten';
  if (p === 'fix') return 'Your misses';
  if (isMod(p)) return `Module ${modOf(p)}`;
  return 'Full paper';
}
function weakestMod() {
  const fr = S.runs.full;
  if (fr && fr.done && fr.a.length === ALL.length) {
    const stats = MOD_KEYS.map(m => {
      const idx = ALL.map((q, i) => i).filter(i => ALL[i].src[0] === m);
      const got = idx.filter(i => right(ALL[i], fr.a[i])).length;
      return { m, name: MODULES[m], got, of: idx.length };
    });
    const low = Math.min(...stats.map(x => x.got / x.of));
    if (low < 1) return stats.find(x => x.got / x.of === low);
  }
  const doneMods = MOD_KEYS.map(m => {
    const l = S.lasts[`mod${m}`];
    if (!l) return null;
    const of = MOD_PAPERS[`mod${m}`].length;
    return { m, name: MODULES[m], got: l.score, of };
  }).filter(Boolean);
  if (doneMods.length) {
    const low = Math.min(...doneMods.map(x => x.got / x.of));
    if (low < 1) return doneMods.find(x => x.got / x.of === low);
  }
  return null;
}
function otherUnfinished() {
  const order = ['full', 'ten', 'modA', 'modB', 'modC', 'modD', 'fix'];
  for (const p of order) {
    if (p === S.paper) continue;
    const r = S.runs[p], qs = qsFor(p);
    if (r && !r.done && qs.length && r.a.length === qs.length && r.a.some(answered)) {
      return { p, title: paperTitle(p), done: r.a.filter(answered).length, of: qs.length, left: r.left };
    }
  }
  return null;
}

/* the tests page */
function home() {
  stop();
  load(); const r = run(), open = r && !r.done, last = S.lasts[S.paper], warm = S.warm, sums = QS.filter(q => q.type === 'key').length, fix = S.paper === 'fix', mod = modOf(S.paper);
  const weak = weakestMod(), other = !open ? otherUnfinished() : null;
  const modTabTarget = `mod${S.mod || (weak ? weak.m : 'A')}`;
  const tabs = [
    ['full', 'Full paper', '100 in 2 hours', S.paper === 'full'],
    ['ten', 'Quick ten', '10 in 12 minutes', S.paper === 'ten'],
    [modTabTarget, 'One module', '15–30 tonight', !!mod],
    ...(S.runs.fix ? [['fix', 'Your misses', `${S.runs.fix.ids.length} to fix`, fix]] : [])
  ];
  const warmHtml = `<section class="slate${warm != null && !justWarmed ? ' warm-after' : ''}">
    <h1>Try one now</h1>
    <p class="ask">${esc(WARM.q)}</p>
    <div class="two">${WARM.opts.map((o, i) => `<button data-warm="${i}" class="${warm == null ? '' : i === WARM.a ? 'yes' : i === warm ? 'no' : 'dim'}" ${warm == null ? '' : 'disabled'}>${esc(o)}${warm != null && i === WARM.a ? ring : ''}</button>`).join('')}</div>
    <div class="after">${warm == null ? '' : board(WARM.board) + `<p>${esc(warm === WARM.a ? WARM.right : WARM.wrong)}</p>`}</div>
  </section>`;
  const warmTop = (warm == null && !open && !other) || justWarmed;
  document.body.className = 'home';
  app.innerHTML = `
  <header><img src="logo.png" alt="" width="34" height="34"><b>Tests</b><span>CAIIB BFM</span></header>
  ${warmTop ? warmHtml : ''}
  <section class="go">
    ${other ? `<button class="resume-bar" data-resume="${other.p}"><b>Pick up where you left off: ${other.title}</b><span>${other.done} of ${other.of} answered · ${mmss(other.left)} left</span></button>` : ''}
    <div class="tabs${tabs.length === 4 ? ' four' : ''}" role="radiogroup" aria-label="Which test">${tabs.map(t => `<button role="radio" data-paper="${t[0]}" aria-checked="${t[3]}"><b>${t[1]}</b><span>${t[2]}</span></button>`).join('')}</div>
    ${mod ? `${weak ? `<p class="weaknote">Weakest last time: Module ${weak.m} (${weak.name}, ${weak.got} of ${weak.of}).</p>` : ''}<div class="modpick" role="radiogroup" aria-label="Which module">${MOD_KEYS.map(m => {
      const pid = `mod${m}`, cnt = MOD_PAPERS[pid].length, mr = S.runs[pid], ml = S.lasts[pid];
      const sub = mr && !mr.done ? `${mr.a.filter(answered).length} of ${cnt} done` : ml ? `Last: ${ml.score} of ${cnt}` : `${cnt} Qs · ${Math.ceil(cnt * 1.2)} min`;
      return `<button role="radio" data-tmod="${m}" aria-checked="${mod === m}"><b>${m} · ${{ A: 'International', B: 'Risk', C: 'Treasury', D: 'Balance sheet' }[m]}</b><span>${sub}</span></button>`;
    }).join('')}</div>` : ''}
    <h2>${open ? 'Your test is waiting' : fix ? 'Only what you missed' : mod ? `Module ${mod}: ${MODULES[mod]}` : N > 20 ? 'The whole paper' : 'Ten, at exam pace'}</h2>
    ${open ? `<p>${r.a.filter(answered).length} of ${N} answered, ${mmss(r.left)} left.</p><button class="main" data-go="resume">Continue the test</button><button class="text" data-go="fresh">Start again</button>`
    : `<p>${fix ? `${N} ${N === 1 ? 'question' : 'questions'} from your last test.` : mod ? `${N} questions in ${MINUTES} minutes, at exam pace. ${sums ? `${sums} sums have no options.` : 'Close it any time: it keeps your place.'}` : N > 20 ? `All four modules, mixed as in the exam, with four case studies. ${sums} sums have no options. Close it any time: it keeps your place and stops the clock.` : `${N} questions in ${MINUTES} minutes. ${sums} sums have no options, as in the exam.`}</p>
    <div class="pick" role="radiogroup" aria-label="How to take the test">
      <button role="radio" data-mode="exam" aria-checked="${(S.mode || 'exam') === 'exam'}"><b>Exam</b><span>Answers at the end</span></button>
      <button role="radio" data-mode="coach" aria-checked="${S.mode === 'coach'}"><b>Coach</b><span>Explained as you go</span></button>
    </div>
    <button class="main" data-go="start">Start the test</button>`}
    ${last && r?.done ? `<button class="text" data-go="result">See your last result: ${last.score} of ${N}</button>` : ''}
  </section>
  ${warmTop ? '' : warmHtml}
  <p class="foot">The questions are our own, not IIBF’s. Rules as at 31 December 2026, for the May/June 2027 exam.</p>`;
}

/* test */
function start(p, ids) { if (ids) S.runs.fix = { ids, a: ids.map(() => ({})) }; load(p); S.runs[S.paper] = { ids, mode: S.mode || 'exam', i: 0, left: MINUTES * 60, a: QS.map(() => ({})), done: false }; if (ids) S.runs.fix.mode = 'coach'; save(); go('test'); }
function test() {
  load(); const r = run(); if (!r || r.done) return go('tests');
  document.body.className = 'test'; clock(); question();
}
function clock() {
  clearInterval(tick); let t0 = Date.now(), base = run().left;
  tick = setInterval(() => {
    const r = run(); if (!r || r.done) return clearInterval(tick);
    r.left = Math.max(0, base - (Date.now() - t0) / 1000);
    const c = $('#time'); if (c) { c.textContent = mmss(r.left); c.classList.toggle('late', r.left < 120); }
    if (Math.floor(r.left) % 5 === 0) save();
    if (r.left <= 0) finish();
  }, 500);
}
function stop() { clearInterval(tick); clearInterval(demo); save(); }

function question() {
  const r = run(), i = r.i, q = QS[i], me = r.a[i], shut = r.mode === 'coach' && me.shown;
  const ok = right(q, me);
  app.innerHTML = `
  <header><button class="ico" data-go="home" aria-label="Pause and go back">${icon.back}</button>
    ${N > 20 ? `<div class="long" aria-hidden="true"><i style="width:${r.a.filter(answered).length / N * 100}%"></i><u style="left:${(i + .5) / N * 100}%"></u></div>` : `<div class="dots" aria-hidden="true">${QS.map((_, k) => `<i class="${k === i ? 'here' : ''} ${answered(r.a[k]) ? 'has' : ''} ${r.a[k].flag ? 'flag' : ''}"></i>`).join('')}</div>`}
    <span id="time" class="${r.left < 120 ? 'late' : ''}">${mmss(r.left)}</span></header>
  <article>
    <p class="where">Question ${i + 1} of ${N}${q.group ? ' · Case' : ''}</p>
    ${q.story ? `<p class="story">${esc(q.story)}</p>` : ''}
    <h1 tabindex="-1">${esc(q.q)}</h1>
    ${q.list ? `<ol>${q.list.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="ask">${esc(q.ask)}</p>` : ''}
    ${q.type === 'one' ? `<div class="opts" role="radiogroup" aria-label="Options">${q.opts.map((o, k) => {
      const c = shut ? (k === q.a ? 'yes' : k === me.v ? 'no' : 'dim') : '';
      return `<button role="radio" data-opt="${k}" aria-checked="${me.v === k}" class="${c}" ${shut ? 'disabled' : ''}><i>${'ABCD'[k]}</i><span>${esc(o[0])}</span>${shut && k === q.a ? ring : ''}</button>`;
    }).join('')}</div>`
    : `<label class="typed ${shut ? (ok ? 'yes' : 'no') : ''}"><span>Type your answer</span><div><input id="typed" inputmode="decimal" autocomplete="off" value="${esc(me.v ?? '')}" ${shut ? 'disabled' : ''}><em>${esc(q.unit)}</em></div></label>`}
    <div class="sure ${answered(me) && !shut ? 'on' : ''}"><span>How sure are you?</span><button data-sure="1" aria-pressed="${me.sure === 1}">Sure</button><button data-sure="0" aria-pressed="${me.sure === 0}">Guessing</button></div>
    ${shut ? explain(q, me) : ''}
  </article>
  <footer><button class="ico" data-act="prev" aria-label="Previous question" ${i === 0 ? 'disabled' : ''}>${icon.back}</button><button class="ico" data-act="calc" aria-label="Calculator">${icon.calc}</button><button class="ico" data-act="flag" aria-pressed="${!!me.flag}" aria-label="Mark for review">${icon.flag}</button><button class="ico" data-act="grid" aria-label="All questions">${icon.grid}</button>
    <button class="main" data-act="next">${r.mode === 'coach' && !shut && answered(me) ? 'Check' : i === N - 1 ? 'Finish' : answered(me) ? 'Next' : 'Skip'}</button></footer>`;
}
function refresh() { const y = scrollY; question(); scrollTo(0, y); }

function watch(q) {
  const l = LINKS[q.src.split(' ')[0]], at = q.at ?? AT[q.id];
  if (!l || Date.parse(l.on) > Date.now()) return '';
  return `<a class="watch" href="#class/${q.src.split(' ')[0]}/${at}">${icon.play}<span><b>Watch this moment</b>${esc(l.t)}, from ${mmss(at)}</span></a>`;
}
function explain(q, me) {
  const ok = right(q, me);
  return `<div class="tell ${ok ? 'ok' : 'miss'}">
    <p class="verdict">${ok ? (S.paper === 'fix' ? `Right. Fixed ${QS.filter((x, k) => run().a[k]?.shown && right(x, run().a[k])).length} of ${N}.` : 'Right.') : `The answer is ${mark(q)}.`}</p>
    ${ok ? '' : `<p class="slip">${esc(reason(q, me))}</p>`}
    ${board(q.board)}
    <p>${esc(q.why)}</p>
    ${q.keys ? `<div class="keys"><button data-keys="${q.id}">${icon.play}Show it on the calculator</button><p class="lcd" hidden></p><p class="tape">${q.keys.split(' ').map(k => `<kbd>${k}</kbd>`).join('')}</p>${q.keyNote ? `<small>${esc(q.keyNote)}</small>` : ''}</div>` : ''}
    ${watch(q)}
  </div>`;
}

function next() {
  const r = run(), me = r.a[r.i];
  if (r.mode === 'coach' && answered(me) && !me.shown) {
    me.shown = true; save(); question(); const ok = right(QS[r.i], me); buzz(ok ? 12 : [18, 50, 18]); live.textContent = $('.verdict').textContent;
    return $('.tell').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
  }
  if (r.i < N - 1) return to(r.i + 1);
  const left = r.a.filter(a => !answered(a)).length;
  left ? grid(`${left} ${left === 1 ? 'question is' : 'questions are'} still blank. There is no negative marking, so answer every one.`, 'blank') : finish();
}
function to(i) { run().i = i; save(); shut(); question(); scrollTo(0, 0); $('article h1').focus({ preventScroll: true }); }

function finish() {
  const r = run(); if (!r || r.done) return;
  r.done = true; S.lasts[S.paper] = { score: QS.filter((q, i) => right(q, r.a[i])).length }; study.keep(QS.filter((q, i) => answered(r.a[i]) && !right(q, r.a[i])).map(q => q.id)); clearInterval(tick); save(); shut(); go('result');
}

/* result */
const GROUPS = [
  ['danger', 'Sure, but wrong', 'Fix these first. In the exam you would not even look twice.', (ok, a) => !ok && a.sure === 1],
  ['miss', 'Missed', 'Learn the board line, then try again.', (ok, a) => !ok && a.sure !== 1],
  ['lucky', 'Right, but guessing', 'You got the mark. Make it safe.', (ok, a) => ok && a.sure === 0],
  ['ok', 'You know these', 'Leave them alone until revision week.', (ok, a) => ok && a.sure !== 0]
];
function missesText() {
  const r = run(); if (!r) return '';
  const danger = QS.map((q, i) => i).filter(i => !right(QS[i], r.a[i]) && r.a[i].sure === 1);
  const other = QS.map((q, i) => i).filter(i => !right(QS[i], r.a[i]) && r.a[i].sure !== 1);
  const lines = [...danger, ...other].slice(0, 100).map(i => `${QS[i].topic}: ${QS[i].board}`);
  return `OfficerOS · CAIIB BFM · my misses\n\n${lines.join('\n')}`;
}
function copyMisses(btn) {
  const txt = missesText(); if (!txt) return;
  const fallback = () => {
    openSheet(`<div class="top"><h2>Take these with me</h2><button class="text" data-shut>Close</button></div>
    <p class="quiet">Copy and paste into WhatsApp or your notes.</p>
    <textarea class="copybox" readonly aria-label="Missed board lines">${esc(txt)}</textarea>
    <button class="main" data-shut>Done</button>`, 'Take these with me');
    const ta = $('.copybox', sheet); if (ta) { ta.focus(); ta.select(); }
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(txt).then(() => {
      const count = txt.split('\n').length - 2;
      btn.textContent = `Copied ${count} ${count === 1 ? 'line' : 'lines'}`;
      live.textContent = `Copied ${count} missed board lines.`;
    }).catch(fallback);
  } else fallback();
}
function result() {
  load(); const r = run(); if (!r || !r.done) return go('tests');
  stop(); document.body.className = 'result';
  const n = S.lasts[S.paper].score, sets = GROUPS.map(g => [...g, QS.map((q, i) => i).filter(i => g[3](right(QS[i], r.a[i]), r.a[i]))]);
  const danger = sets[0][4].length, first = (sets[0][4][0] ?? sets[1][4][0]);
  const line = n === N ? 'Every one right.' : danger ? `You were sure of ${danger === 1 ? 'one answer that was' : danger + ' answers that were'} wrong. Start there.` : n >= N / 2 ? 'Past the halfway line. Now close the gaps.' : 'Below the halfway line today. The list below is your plan.';
  const missed = [...sets[0][4], ...sets[1][4]], mods = S.paper === 'full' ? Object.entries(MODULES).map(([m, name]) => { const k = QS.map((q, i) => i).filter(i => QS[i].src[0] === m); return { m, name, of: k.length, got: k.filter(i => right(QS[i], r.a[i])).length }; }) : [], low = mods.length && Math.min(...mods.map(x => x.got / x.of));
  const weak = mods.length && n < N ? mods.find(x => x.got / x.of === low) : null;
  app.innerHTML = `
  <header><button class="ico" data-go="home" aria-label="Back to tests">${icon.back}</button><b>Your result</b><span>${isMod(S.paper) ? `Module ${modOf(S.paper)}` : ''}</span></header>
  <section class="slate score">
    <h1><strong>${n}</strong> of ${N}</h1>
    <div class="bar" role="img" aria-label="${n} right out of ${N}; the pass line is at half">${sets.slice().reverse().filter(g => g[4].length).flatMap(g => N > 20 ? `<i class="${g[0]}" style="flex:${g[4].length}"></i>` : g[4].map(() => `<i class="${g[0]}"></i>`)).join('')}<u><em>pass line, 50%</em></u></div>
    <p>${line}</p>
    <p class="quiet">${mmss(MINUTES * 60 - r.left)} used of ${MINUTES}:00</p>
  </section>
  ${mods.length ? `<section class="mods"><h2>By module</h2>${mods.map(x => `<div class="${x.got / x.of === low && n < N ? 'low' : ''}"><b>${x.m}</b><span>${x.name}</span><em>${x.got} of ${x.of}</em><i><s style="width:${x.got / x.of * 100}%"></s></i></div>`).join('')}</section>` : ''}
  ${weak ? `<button class="planbtn" data-startmod="${weak.m}"><b>Tomorrow night: start with Module ${weak.m}</b><span>${weak.name} · ${weak.got} of ${weak.of} · ${MOD_PAPERS[`mod${weak.m}`].length} questions at exam pace</span></button>` : ''}
  ${missed.length ? `<div class="again">${danger && missed.length > danger ? `<button class="main" data-go="fixdanger">Fix the ${danger === 1 ? 'one' : danger} you were sure of first</button><button class="text" data-go="fix">Or practise all ${missed.length} you missed</button>` : `<button class="main" data-go="fix">Practise the ${missed.length === 1 ? 'one' : missed.length} you missed</button>`}<button class="text copybtn" data-act="copy">Take these with me</button></div>` : ''}
  ${sets.filter(g => g[4].length).map(g => `<section class="set ${g[0]}"><h2>${g[1]} <span>${g[4].length}</span></h2><p>${g[2]}</p>
    ${g[4].map(i => `<details data-i="${i}" ${i === first ? 'open' : ''}><summary><span><small>${esc(QS[i].topic)}</small>${esc(QS[i].q)}</span></summary>${QS[i].list ? `<ol>${QS[i].list.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${answered(r.a[i]) ? `<p class="yours">Your answer: ${esc(QS[i].type === 'one' ? QS[i].opts[r.a[i].v][0] : money(r.a[i].v, QS[i].unit))}</p>` : ''}${QS[i].story ? `<p class="story">${esc(QS[i].story)}</p>` : ''}${i === first ? explain(QS[i], r.a[i]) : '<div class="slot"></div>'}</details>`).join('')}</section>`).join('')}
  <div class="again"><button class="${missed.length ? 'text' : 'main'}" data-go="start">Take it again</button></div>
  <p class="foot">A practice score shows where to look, not whether you will pass.</p>`;
}

/* sheets */
function openSheet(html, label) { opener = document.activeElement; sheet.innerHTML = `<div class="veil" data-shut></div><div class="panel" role="dialog" aria-modal="true" aria-label="${label}">${html}</div>`; sheet.hidden = false; $('.panel button', sheet)?.focus({ preventScroll: true }); }
function shut() { if (sheet.hidden) return; sheet.hidden = true; sheet.innerHTML = ''; opener?.isConnected && opener.focus({ preventScroll: true }); }
function grid(note, filt = 'all') {
  const r = run();
  const hasN = r.a.filter(answered).length, blankN = N - hasN, flagN = r.a.filter(a => a.flag).length;
  const shown = QS.map((q, i) => i).filter(i => filt === 'blank' ? !answered(r.a[i]) : filt === 'flag' ? !!r.a[i].flag : true);
  openSheet(`<div class="grid-wrap"><div class="grid-head"><div class="top"><h2>All questions</h2><button class="text" data-shut>Close</button></div>
  <p class="quiet">${hasN} answered · ${blankN} blank · ${flagN} marked</p>
  ${note ? `<p class="grid-note">${note}</p>` : ''}
  <div class="gfilt" role="tablist" aria-label="Filter questions"><button role="tab" data-gfilt="all" aria-selected="${filt === 'all'}">All (${N})</button><button role="tab" data-gfilt="blank" aria-selected="${filt === 'blank'}">Blank (${blankN})</button><button role="tab" data-gfilt="flag" aria-selected="${filt === 'flag'}">Marked (${flagN})</button></div></div>
  <div class="grid-body">${shown.length ? `<div class="cells ${N > 20 ? 'many' : ''}">${shown.map(i => `<button data-to="${i}" class="${answered(r.a[i]) ? 'has' : ''} ${r.a[i].flag ? 'flag' : ''} ${i === r.i ? 'here' : ''}" aria-label="Question ${i + 1}, ${answered(r.a[i]) ? 'answered' : 'blank'}${r.a[i].flag ? ', marked' : ''}">${i + 1}</button>`).join('')}</div>` : `<p class="quiet grid-empty">${filt === 'blank' ? 'No blank questions left.' : 'No marked questions yet.'}</p>`}</div>
  <div class="grid-foot"><p class="keyline"><i class="has"></i>Answered <i class="flag"></i>Marked <i></i>Blank</p><button class="main" data-act="finish">${blankN ? `Finish with ${blankN} blank` : 'Finish the test'}</button></div></div>`, 'All questions');
}
const PAD = ['AC', '⌫', '√', '%', 'TAX−', 'TAX+', '÷', '×', '7', '8', '9', '−', '4', '5', '6', '+', '1', '2', '3', '=', '0', '.'];
const lcd = s => s === 'Error' ? s : s.replace(/^(-?)(\d+)/, (_, m, d) => m + d.replace(/\B(?=(\d{3})+$)/g, ','));
function calculator() {
  const key = QS[run().i].type === 'key' && !run().a[run().i].shown;
  openSheet(`<div class="top"><h2>Exam calculator</h2><button class="text" data-shut>Close</button></div><p class="lcd" id="lcd">${lcd(calc.shown)}</p>
  <div class="pad">${PAD.map(k => `<button data-k="${k}" class="${/^[\d.]$/.test(k) ? 'n' : k === '=' ? 'eq' : 'o'}${k === '0' ? ' wide' : ''}">${k}</button>`).join('')}</div>
  <p class="quiet">Basic calculator, as IIBF allows. Tax keys are set at ${calc.tax}%.</p>${key ? '<button class="main" data-act="use">Use this as my answer</button>' : ''}`, 'Calculator');
}
function play(btn) {
  const q = QS.find(x => x.id === btn.dataset.keys), box = btn.closest('.keys'), out = $('.lcd', box), ks = $$('kbd', box), c = new Calc();
  clearInterval(demo); out.hidden = false; ks.forEach(k => k.className = ''); let i = 0; out.textContent = '0';
  const step = () => { if (i >= ks.length || !btn.isConnected) return clearInterval(demo); ks[i - 1]?.classList.remove('hit'); c.press(ks[i].textContent); ks[i].className = 'hit was'; out.textContent = lcd(c.shown); i++; };
  if (calm) { while (i < ks.length) step(); } else demo = setInterval(step, 330);
}

/* events */
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-shut]'); if (!b) return;
  const d = b.dataset, r = run();
  if ('shut' in d) return shut();
  if (study.click(b)) return;
  if (d.warm) { S.warm = +d.warm; justWarmed = true; save(); buzz(12); home(); live.textContent = $('.after p:last-child').textContent; return; }
  if (d.mode) { S.mode = d.mode; save(); $$('[data-mode]').forEach(x => x.setAttribute('aria-checked', x === b)); return; }
  if (d.paper) { load(d.paper); save(); home(); $(`[data-paper="${d.paper}"]`)?.focus({ preventScroll: true }); return; }
  if (d.tmod) { load(`mod${d.tmod}`); save(); home(); $(`[data-tmod="${d.tmod}"]`)?.focus({ preventScroll: true }); return; }
  if (d.resume) { load(d.resume); save(); go('test'); return; }
  if (d.startmod) { return start(`mod${d.startmod}`); }
  if (d.go === 'keep') { const k = keep; keep = null; k?.prompt(); return route(); }
  if (d.go === 'fixdanger') return start('fix', QS.filter((q, i) => !right(q, r.a[i]) && r.a[i].sure === 1).map(q => q.id));
  if (d.go === 'fix') return start('fix', QS.filter((q, i) => !right(q, r.a[i])).map(q => q.id));
  if (d.go) return d.go === 'start' || d.go === 'fresh' ? start(S.paper, r?.ids) : go({ home: 'tests', resume: 'test', result: 'result' }[d.go]);
  if (d.keys) return play(b);
  if (d.k) { calc.press(d.k); buzz(6); $('#lcd').textContent = lcd(calc.shown); return; }
  if (d.to) return to(+d.to);
  if (d.opt) { r.a[r.i].v = +d.opt; study.did(); save(); buzz(8); refresh(); $(`[data-opt="${d.opt}"]`).focus({ preventScroll: true }); return; }
  if (d.sure) { r.a[r.i].sure = +d.sure; save(); refresh(); $(`[data-sure="${d.sure}"]`).focus({ preventScroll: true }); return; }
  if (d.gfilt) return grid('', d.gfilt);
  if (d.act === 'copy') return copyMisses(b);
  if (d.act === 'prev' && r.i > 0) return to(r.i - 1);
  if (d.act === 'calc') calculator();
  if (d.act === 'grid') grid();
  if (d.act === 'flag') { r.a[r.i].flag = !r.a[r.i].flag; save(); refresh(); $('[data-act=flag]').focus({ preventScroll: true }); }
  if (d.act === 'next') next();
  if (d.act === 'finish') finish();
  if (d.act === 'use') {
    let v = calc.value; const q = QS[r.i];
    if (q.unit === '₹ lakh' && Math.abs(v) >= 100000) v = v / 100000;
    r.a[r.i].v = String(parseFloat(v.toFixed(4))); save(); shut(); refresh();
  }
});
document.addEventListener('input', e => {
  if (e.target.id !== 'typed') return;
  const r = run(), me = r.a[r.i]; me.v = isNaN(num(e.target.value)) ? '' : e.target.value; save();
  $('.sure').classList.toggle('on', answered(me));
  $('[data-act=next]').textContent = !answered(me) ? 'Skip' : r.mode === 'coach' ? 'Check' : r.i === N - 1 ? 'Finish' : 'Next';
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') return shut();
  if (!$('#lcd') || e.ctrlKey || e.metaKey) return;
  const k = { '*': '×', '/': '÷', '-': '−', Enter: '=', Backspace: '⌫', Delete: 'AC' }[e.key] || e.key;
  if (PAD.includes(k)) { e.preventDefault(); $(`[data-k="${k}"]`).click(); }
});
document.addEventListener('toggle', e => { const s = e.target.open && $('.slot', e.target); if (s) s.outerHTML = explain(QS[e.target.dataset.i], run().a[e.target.dataset.i]); }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

function go(v) { const now = location.hash.slice(1); if (now === v) route(); else location.hash = v; }
const study = Study({ $, $$, esc, S, save, icon, board, mmss, go, openSheet, shut, stop, run, answered, mark, watch, ALL, MODULES, app, live, buzz, installer: () => keep });
const ROUTES = { ...study.routes, tests: home, test, result }, TAB = { '': '', classes: 'classes', class: 'classes', tests: 'tests', result: 'tests', revise: 'revise' };
function route() {
  const [name, ...rest] = location.hash.slice(1).split('/'), v = Object.hasOwn(ROUTES, name) ? name : ''; if (v !== 'tests') justWarmed = false; shut(); scrollTo(0, 0);
  $('#nav').hidden = !(v in TAB); $$('#nav a').forEach(a => a.getAttribute('href').slice(1) === TAB[v] ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); ROUTES[v](...rest);
}
addEventListener('hashchange', route);
/* on the phone: install button when the browser offers it, and a full copy for use without internet */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); keep = e; if (document.body.className === 'today') study.today(); });
addEventListener('appinstalled', () => { keep = null; if (document.body.className === 'today') study.today(); });
if (location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
route();
}
