/* Today, Classes and Revise. app.js (the tests) calls Study(tools) once and shares its helpers and the one saved state S.
   Saved here: S.seen {A01:{at,done}} place in a class, S.cards {id:{b,d}} revision, S.deck missed question ids, S.days study days, S.exam 'YYYY-MM-DD'. */
function Study({ $, $$, esc, S, save, icon, board, mmss, go, openSheet, shut, stop, run, answered, mark, watch, ALL, MODULES, app, live, buzz, installer }) {
  S.seen ||= {}; S.cards ||= {}; S.deck ||= []; S.days ||= [];
  const YT = 'https://www.youtube-nocookie.com', GAPS = [1, 3, 7, 16, 35], SESSION = 20, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const find = id => CLASSES.find(c => c.id === id), out = c => !!c?.v && Date.parse(c.on) <= Date.now(), mins = s => `${Math.round(s / 60)} min`;
  const day = (t = new Date()) => Math.floor((t - t.getTimezoneOffset() * 6e4) / 864e5);
  const did = () => { const d = day(); if (S.days.at(-1) !== d) { S.days.push(d); S.days = S.days.slice(-60); save(); } };
  const when = c => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(c.on)).replace(/ (am|pm)/, (_, x) => ' ' + x.toUpperCase());
  const place = c => { const s = S.seen[c.id]; return s?.done ? 1 : s?.at ? Math.min(.99, s.at / c.len) : 0; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : /s$/.test(w) ? 'es' : 's'}`;
  const top = (t, r = '') => `<header><img src="logo.png" alt="" width="34" height="34"><b>${t}</b><span>${r}</span></header>`;
  const view = (name, html) => { stop(); drop(); document.body.className = name; app.innerHTML = html; };

  /* cards: the ones written for each class, and the test questions answered wrong */
  const seenAt = {}, DECK = CARDS.map(([c, q, a]) => ({ id: `${c}-${seenAt[c] = (seenAt[c] || 0) + 1}`, c, q, a }));
  const missed = () => S.deck.map(id => ALL.find(q => q.id === id)).filter(Boolean).map(q => ({ id: 'q:' + q.id, c: q.src.split(' ')[0], x: q, q: q.q }));
  const pool = () => [...missed(), ...DECK.filter(k => S.seen[k.c]?.done)];
  const due = () => pool().filter(k => !S.cards[k.id] || S.cards[k.id].d <= day());
  let hand = null;

  /* today */
  function today() {
    const open = CLASSES.filter(out), going = open.filter(c => S.seen[c.id]?.at > 20 && !S.seen[c.id].done).sort((a, b) => (S.seen[b.id].t || 0) - (S.seen[a.id].t || 0))[0];
    const c = going || open.find(c => !S.seen[c.id]?.done), n = due().length, done = CLASSES.filter(c => S.seen[c.id]?.done).length;
    const waitKey = ['full', 'ten', 'modA', 'modB', 'modC', 'modD', 'fix'].find(p => S.runs[p] && !S.runs[p].done && S.runs[p].a?.some(answered));
    const waitRun = waitKey ? S.runs[waitKey] : null;
    const waitName = waitKey === 'full' ? 'Full paper' : waitKey === 'ten' ? 'Quick ten' : waitKey === 'fix' ? 'Your misses' : waitKey ? `Module ${waitKey[3]}` : '';
    const D = day(), left = S.exam ? day(new Date(S.exam + 'T00:00')) - D : null, week = [...Array(7)].map((_, i) => D - 6 + i);
    const soon = CLASSES.filter(c => c.v && !out(c)).sort((a, b) => a.on < b.on ? -1 : 1)[0];
    view('today', `${top('OfficerOS', 'CAIIB BFM')}
    ${c ? `<section class="slate tonight"><h1>${going ? 'Carry on from here' : done ? 'Your next class' : 'Start with this class'}</h1>
      <a class="next" href="#class/${c.id}"><small>Module ${c.m}, class ${c.n}</small><b>${esc(c.t)}</b><span>${going ? `${mins(c.len - S.seen[c.id].at)} left` : mins(c.len)}</span></a>
      ${going ? `<i class="prog"><s style="width:${place(c) * 100}%"></s></i>` : ''}
      <a class="main" href="#class/${c.id}/${going ? Math.floor(S.seen[c.id].at) : 0}">${going ? `Continue at ${mmss(S.seen[c.id].at)}` : 'Watch it now'}</a></section>`
    : `<section class="slate tonight"><h1>You are up to date</h1><p>${soon ? `The next class opens ${when(soon)}.` : 'New classes are on the way.'}</p></section>`}
    <section class="rows">
      <a href="#revise"><b>${n ? `${plural(n, 'card')} to revise` : 'Revision cards'}</b><span>${n ? `About ${mins(Math.max(60, Math.min(n, SESSION) * 20))}` : pool().length ? 'Nothing due today' : 'They start when you finish a class'}</span></a>
      ${waitRun ? `<button data-resume="${waitKey}"><b>Your test is waiting</b><span>${waitName} · ${waitRun.a.filter(answered).length} of ${waitRun.a.length} answered · ${mmss(waitRun.left)} left</span></button>` : `<a href="#tests"><b>Mock test</b><span>Full paper, one module, or quick ten</span></a>`}
      <button data-st="exam"><b>${left > 0 ? `${plural(left, 'day')} to your exam` : left === 0 ? 'Your exam is today' : 'Set your exam date'}</b><span>${left > 0 ? pace(CLASSES.length - done, left) : left === 0 ? 'Answer every question. There is no negative marking.' : 'See how many classes a week you need'}</span></button>
    </section>
    <section class="week"><h2>This week</h2><div>${week.map(d => `<i class="${S.days.includes(d) ? 'on' : ''}${d === D ? ' now' : ''}"${d === D ? ' aria-label="Today"' : ''}><b>${'SMTWTFS'[(d + 4) % 7]}</b></i>`).join('')}</div><p class="quiet">${done} of ${CLASSES.length} classes finished</p></section>
    ${installer() ? '<button class="text keep" data-go="keep">Keep it on your phone</button>' : ''}
    <p class="foot">Rules as at 31 December 2026, for the May/June 2027 exam. OfficerOS is independent and not affiliated with IIBF. <a href="privacy.html">Privacy</a></p>`);
  }
  const pace = (n, d) => { if (!n) return 'Every class finished. Revise and take tests.'; const w = Math.ceil(n / Math.max(1, d / 7)); return `${plural(n, 'class')} left, about ${w} a week`; };
  function examDate() {
    const t = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    openSheet(`<div class="top"><h2>Your exam date</h2><button class="text" data-shut>Close</button></div><p class="quiet">The date on your admit letter. A rough date is fine for now.</p>
      <input id="exam" type="date" aria-label="Exam date" min="${t}" value="${S.exam || ''}"><button class="main" data-st="saveexam">Save the date</button>`, 'Your exam date');
  }

  /* classes */
  function classes(m) {
    m = MODULES[m] ? m : S.module || 'A'; S.module = m; save();
    const L = CLASSES.filter(c => c.m === m), ready = L.filter(out).length, done = L.filter(c => S.seen[c.id]?.done).length;
    view('classes', `${top('Classes', 'CAIIB BFM')}
    <div class="mtabs" role="tablist" aria-label="Module">${Object.keys(MODULES).map(k => `<button role="tab" data-mod="${k}" aria-selected="${k === m}" aria-label="Module ${k}, ${MODULES[k]}">${k}</button>`).join('')}</div>
    <h1>${MODULES[m]}</h1><p class="quiet">${ready ? `${ready} of ${L.length} classes open${done ? `, ${done} finished` : ''}. Free to watch.` : `${plural(L.length, 'class')}, opening after the module before it.`}</p>
    <ol class="list">${L.map(c => { const p = place(c), o = out(c); return `<li>${o ? `<a href="#class/${c.id}">` : '<div>'}<i class="num ${p === 1 ? 'done' : ''}">${p === 1 ? icon.tick : c.n}</i><span><b>${esc(c.t)}</b><small>${o ? (p > 0 && p < 1 ? `${mins(c.len - S.seen[c.id].at)} left of ${mins(c.len)}` : mins(c.len)) : c.v ? `Opens ${when(c)}` : 'Being made'}</small>${p > 0 && p < 1 ? `<i class="prog"><s style="width:${p * 100}%"></s></i>` : ''}</span>${o ? '</a>' : '</div>'}</li>`; }).join('')}</ol>`);
  }

  /* one class. The player is YouTube's own; nothing is asked of YouTube before Play is pressed. */
  let frame, now, beat, t0;
  function drop() { if (frame) save(); clearInterval(beat); frame = now = null; }
  function lesson(id, at) {
    const c = find(id); if (!out(c)) return go('classes');
    const L = CLASSES.filter(out), nx = L[L.indexOf(c) + 1], s = S.seen[c.id] || {}, k = DECK.filter(x => x.c === c.id).length, from = at ?? (s.done ? 0 : s.at || 0);
    view('lesson', `<header><a class="ico" href="#classes/${c.m}" aria-label="All classes">${icon.back}</a><b>Module ${c.m}, class ${c.n}</b><span>${mins(c.len)}</span></header>
    <div class="player"><button data-play="${from}"><em>${esc(c.h)}</em><span>${icon.play}${from > 20 ? `Play from ${mmss(from)}` : 'Play the class'}</span></button></div>
    <a class="text yt" href="https://youtu.be/${c.v}?t=${Math.floor(from)}" target="_blank" rel="noopener">Not playing? Open it on YouTube</a>
    <h1>${esc(c.t)}</h1>
    <div class="acts"><button data-st="done" aria-pressed="${!!s.done}">${icon.tick}<span>${s.done ? 'Finished' : 'Mark finished'}</span></button>${k ? `<a href="#cards/${c.id}">${icon.cards}<span>${plural(k, 'card')}</span></a>` : ''}</div>
    <p class="done-note"${s.done ? '' : ' hidden'}>${k ? `${plural(k, 'card')} from this class ${k === 1 ? 'is' : 'are'} now in Revise.` : 'Class marked finished.'}</p>
    <h2>Chapters</h2><ol class="chap">${c.ch.map(([t, n]) => `<li><button data-play="${t}"><i>${mmss(t)}</i><span>${esc(n)}</span></button></li>`).join('')}</ol>
    <details class="learn"><summary><span>What this class covers</span></summary><ul>${c.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>
    ${nx ? `<a class="nextup" href="#class/${nx.id}"><small>Next class</small><b>${esc(nx.t)}</b></a>` : ''}`);
    now = c; mark2(from);
  }
  function mark2(t) { if (!now) return; const i = now.ch.findLastIndex(x => x[0] <= t + .5); $$('.chap li').forEach((x, k) => x.classList.toggle('here', k === i && t > 0)); }
  const tell = (func, ...args) => frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args, id: 1, channel: 'widget' }), YT);
  function play(at) {
    const box = $('.player'); box.scrollIntoView({ block: 'nearest' }); did();
    if (frame) { tell('seekTo', at, true); tell('playVideo'); return; }
    frame = document.createElement('iframe'); frame.title = now.t; frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `${YT}/embed/${now.v}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&start=${Math.floor(at)}&origin=${encodeURIComponent(location.origin)}`;
    const f = frame, hello = () => f.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), YT);
    f.onload = () => { hello(); clearInterval(beat); let n = 0; beat = setInterval(() => ++n > 10 ? clearInterval(beat) : hello(), 500); }; t0 = 0; box.replaceChildren(f);
  }
  addEventListener('message', e => { // YouTube's player says where it is; that is how the app keeps the student's place
    if (e.origin !== YT || !frame || e.source !== frame.contentWindow || !now) return;
    let d; try { d = JSON.parse(e.data); } catch { return; } const t = d.info?.currentTime; clearInterval(beat);
    if (!(t > 0)) return; const s = S.seen[now.id] ||= {}; s.at = Math.round(t); s.t = Date.now(); mark2(t);
    if (!s.done && t > now.len * .95) finished(true);
    if (Date.now() - t0 > 5000) { t0 = Date.now(); save(); }
  });
  function finished(v) {
    const s = S.seen[now.id] ||= {}; s.done = v; if (v) { did(); buzz(12); } save();
    const b = $('[data-st=done]'); b.setAttribute('aria-pressed', v); $('span', b).textContent = v ? 'Finished' : 'Mark finished'; const dn = $('.done-note'); if (dn) dn.hidden = !v; live.textContent = v ? 'Class finished. Its cards are in Revise.' : '';
  }
  addEventListener('securitypolicyviolation', e => { if (frame && e.blockedURI.startsWith(YT)) { drop(); const b = $('.player'), c = find(location.hash.split('/')[1]); now = c; b.innerHTML = `<a class="blocked" href="https://youtu.be/${c.v}" target="_blank" rel="noopener">${icon.play}<span>This preview page can’t show the video. Open it on YouTube.</span></a>`; } });

  /* revise */
  function revise() {
    const n = due().length, all = pool().length, next = pool().map(k => S.cards[k.id]?.d).filter(d => d > day()).sort((a, b) => a - b)[0], L = CLASSES.filter(c => out(c) && DECK.some(k => k.c === c.id));
    view('revise', `${top('Revise', all ? plural(all, 'card') : '')}
    <section class="slate"><h1>${n ? 'Before you sleep' : all ? 'Nothing due today' : 'Your cards start here'}</h1>
      <p>${n ? `${plural(n, 'card')} ${n === 1 ? 'is' : 'are'} due. Say the answer aloud, then look.` : all ? `Your next cards come back ${next === day() + 1 ? 'tomorrow' : `in ${plural(next - day(), 'day')}`}.` : 'Finish a class or take a test. Its cards, and every question you got wrong, come here by themselves.'}</p>
      ${n ? `<a class="main" href="#cards">Start${n > SESSION ? ` with ${SESSION}` : ''}</a>` : ''}</section>
    <p class="quiet how">A card you know comes back after 1 day, then 3, 7, 16 and 35. One you miss comes back the same night.</p>
    <h2>Cards by class</h2><div class="rows">${L.map(c => { const k = DECK.filter(x => x.c === c.id), g = k.filter(x => S.cards[x.id]?.b >= 2).length, du = S.seen[c.id]?.done ? k.filter(x => !S.cards[x.id] || S.cards[x.id].d <= day()).length : 0; return `<a href="#cards/${c.id}"><b>${esc(c.t)}</b><span>${plural(k.length, 'card')}${du ? ` · ${du} due` : ''}${g ? `, ${g} firm` : ''}</span></a>`; }).join('')}
    ${S.deck.length ? (() => { const m = missed(), mg = m.filter(x => S.cards[x.id]?.b >= 2).length, mdu = m.filter(x => !S.cards[x.id] || S.cards[x.id].d <= day()).length; return `<a href="#cards/missed"><b>Questions you got wrong</b><span>${plural(m.length, 'card')}${mdu ? ` · ${mdu} due` : ''}${mg ? `, ${mg} firm` : ''}</span></a>`; })() : ''}</div>`);
  }
  function cards(of) {
    const L = of === 'missed' ? missed() : of ? DECK.filter(k => k.c === of && out(find(of))) : due().slice(0, SESSION);
    if (!L.length) return go('revise'); hand = { L: [...L], i: 0, knew: 0, again: 0, n: L.length, back: of && of !== 'missed' ? `class/${of}` : 'revise' }; card();
  }
  function card(shown) {
    const h = hand, k = h.L[h.i], x = k?.x;
    if (!k) { view('cards', `<header><b>Done for tonight</b></header><section class="slate"><h1>${h.again ? 'That is how it sticks' : 'All of them, first time'}</h1><p>${h.knew} of ${h.n} known at first look.${h.again ? ' The rest came round again, and will come back tomorrow.' : ''}</p></section><a class="main end" href="#">Back to Today</a><a class="text end" href="#revise">See all cards</a>`); live.textContent = 'Done for tonight'; return; }
    view('cards', `<header><a class="ico" href="#${h.back}" aria-label="Stop here">${icon.back}</a><div class="long" aria-hidden="true"><i style="width:${h.i / h.L.length * 100}%"></i></div><span>${h.i < h.n ? `${h.i + 1} of ${h.n}` : `Again · ${h.i - h.n + 1} of ${h.L.length - h.n}`}</span></header>
    <section class="slate face"><p class="where">${esc(x ? x.topic : find(k.c).t)}</p><h1 tabindex="-1">${esc(k.q)}</h1>${x?.story ? `<p class="story">${esc(x.story)}</p>` : ''}${x?.list ? `<ol>${x.list.map(v => `<li>${esc(v)}</li>`).join('')}</ol><p>${esc(x.ask)}</p>` : ''}${x?.type === 'one' ? `<ul class="plainopts">${x.opts.map(o => `<li>${esc(o[0])}</li>`).join('')}</ul>` : ''}
    <div class="back">${shown ? `<p class="ans">${x ? mark(x) : esc(k.a)}</p>${x ? board(x.board) + `<p>${esc(x.why)}</p>` + watch(x) : ''}` : ''}</div></section>
    <footer>${shown ? '<button class="ghost" data-st="again">Again</button><button class="main" data-st="knew">I knew it</button>' : '<button class="main" data-st="show">Show the answer</button>'}</footer>`);
    if (!shown) { scrollTo(0, 0); $('h1').focus({ preventScroll: true }); } else { live.textContent = $('.ans').textContent; $('.back')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' }); }
  }
  function grade(ok) {
    const h = hand, k = h.L[h.i], c = S.cards[k.id] || { b: 0 }, first = h.i < h.n; did();
    if (ok) { S.cards[k.id] = first ? { b: Math.min(c.b + 1, GAPS.length), d: day() + GAPS[Math.min(c.b, GAPS.length - 1)] } : { b: 0, d: day() + 1 }; if (first) h.knew++; }
    else { S.cards[k.id] = { b: 0, d: day() }; if (first) h.again++; h.L.push(k); }
    save(); buzz(8); h.i++; card();
  }

  function click(b) {
    const d = b.dataset;
    if (d.mod) { history.replaceState(null, '', `#classes/${d.mod}`); classes(d.mod); $(`[data-mod=${d.mod}]`).focus({ preventScroll: true }); return true; }
    if (d.play != null) { play(+d.play); return true; }
    if (!d.st) return false;
    ({ exam: examDate, show: () => card(true), knew: () => grade(true), again: () => grade(false), done: () => finished(!S.seen[now.id]?.done), saveexam: () => { S.exam = $('#exam').value; save(); shut(); today(); } })[d.st]?.();
    return true;
  }
  return { click, did, today, keep: ids => { S.deck = [...new Set([...S.deck, ...ids])]; ids.forEach(id => delete S.cards['q:' + id]); },
    routes: { '': today, classes, class: (id, t) => lesson(id, t == null ? undefined : +t || 0), revise, cards } };
}
