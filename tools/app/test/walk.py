#!/usr/bin/env python3
"""Use the whole app like a student, on three phone sizes, and list every fault it can measure.

  python3 walk.py APP_DIR [--out DIR]        APP_DIR = the built web copy (.cache/app_dist, or app/ in the kit)

Needs: pip install playwright, python3 -m playwright install chromium (or CHROMIUM=/path/to/chrome).
It takes about a minute. Writes DIR/report.json and DIR/shots/*.png, prints PASS or the faults, exit 1 on a fault.
What it proves: every question can be answered; the score is right; every wrong option and every usual wrong figure shows its reason; each sum
typed on the app's own calculator is marked right; a reload keeps the place; the app works with no internet; nothing runs off the side; text is
big enough and stands out; buttons are big enough for a thumb;
a class plays, seeks and keeps its place (with a stand-in for YouTube's player); cards come back on the right day; YouTube is not contacted before Play. What it can't prove: that the app is pleasant, clear or worth coming back to."""
import argparse, asyncio, http.server, json, os, pathlib, sys, threading
from functools import partial
from playwright.async_api import async_playwright

PHONES = {'small': (360, 640), 'usual': (393, 851), 'big': (430, 932)}
MIN_TEXT, MIN_TAP, MIN_CONTRAST = 13, 40, 4.5
LOOK = r"""([minText, minTap, minC]) => {
  const out = [], seen = new Set(), say = (k, e, v) => { const t = (e.innerText || e.getAttribute('aria-label') || e.className || e.tagName).toString().trim().slice(0, 40), s = k + '|' + e.tagName + '.' + e.className; if (!seen.has(s)) { seen.add(s); out.push([k, `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''} "${t}"`, v]); } };
  const W = innerWidth; if (document.documentElement.scrollWidth > W) out.push(['page wider than the screen', location.hash, document.documentElement.scrollWidth]);
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (a, b) => a.slice(0, 3).map((v, i) => v * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const back = e => { const s = [], t = e.getBoundingClientRect(), x = t.left + t.width / 2, y = t.top + t.height / 2; for (let n = e; n; n = n.parentElement) { const q = n.getBoundingClientRect(); if (n !== document.body && n !== document.documentElement && (x < q.left || x > q.right || y < q.top || y > q.bottom)) continue; /* hangs outside this box: its colour is not behind the text */ const b = rgb(getComputedStyle(n).backgroundColor); s.push(b); if (b[3] === 1) break; } let b = [18, 23, 28, 1]; s.reverse().forEach(x => b = over(x, b)); return b; };
  const shown = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); if (!r.width || !r.height || c.visibility === 'hidden') return false; for (let n = e; n; n = n.parentElement) { if (+getComputedStyle(n).opacity < .05) return false; if (n.classList.contains('sr')) return false; } return true; };
  const root = document.querySelector('#sheet:not([hidden]) .panel') || document.body;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (tw.nextNode()) { const e = tw.currentNode.parentElement; if (!tw.currentNode.data.trim() || /SCRIPT|STYLE/.test(e.tagName) || !shown(e)) continue;
    const c = getComputedStyle(e), px = parseFloat(c.fontSize); if (px < minText) say('small text', e, px);
    let o = 1; for (let n = e; n; n = n.parentElement) o *= +getComputedStyle(n).opacity;
    const b = back(e), f = rgb(c.color); f[3] *= o; const l1 = lum(over(f, b)), l2 = lum(b), k = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
    if (k < (px >= 24 || (px >= 18.6 && +c.fontWeight >= 700) ? 3 : minC) && !e.closest('[disabled]')) say('faint text', e, +k.toFixed(2)); }
  for (const e of root.querySelectorAll('button,a,input,summary')) { if (!shown(e) || e.closest('p')) continue; const r = e.getBoundingClientRect(); if (Math.min(r.width, r.height) < minTap) say('small button', e, `${Math.round(r.width)}x${Math.round(r.height)}`);
    if (r.right > W + 1 || r.left < -1) say('off the side', e, Math.round(r.right)); }
  return out; }"""


class Run:
    def __init__(self, url, out): self.url, self.out, self.faults, self.facts, self.shots = url, out, [], {}, 0

    def bad(self, where, what, *more): self.faults.append([where, what, *map(str, more)])

    async def page(self, browser, phone, reduced=False):
        w, h = PHONES[phone]
        ctx = await browser.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, reduced_motion='reduce' if reduced else 'no-preference')
        p = await ctx.new_page(); p.set_default_timeout(8000)
        p.on('pageerror', lambda e: self.bad(phone, 'script error', e))
        p.on('console', lambda m: m.type == 'error' and 'ERR_' not in m.text and 'Failed to load' not in m.text and self.bad(phone, 'console error', m.text))
        await p.goto(self.url + '#tests'); await p.wait_for_selector('.go'); return ctx, p

    async def look(self, p, where, shot=None):
        await p.evaluate("document.getAnimations().forEach(a=>{try{a.finish()}catch{}})")  # measure what the eye ends up seeing, not the fade
        for k, e, v in await p.evaluate(LOOK, [MIN_TEXT, MIN_TAP, MIN_CONTRAST]): self.bad(where.split(' ')[0], k, e, v)
        if shot: await p.screenshot(path=self.out / 'shots' / f'{shot}.png', full_page=True); self.shots += 1

    async def questions(self, p):
        return await p.evaluate("PAPERS.full.map(q=>({id:q.id,t:q.type,a:q.a,ans:q.ans,keys:q.keys,group:q.group,slips:(q.slips||[]).map(s=>[s[0],s[2]]),opts:(q.opts||[]).map(o=>o[1]||'')}))")

    async def exam(self, b, phone):
        """The whole paper in exam mode: right, wrong, blank, sure and guessing, in a known mix."""
        ctx, p = await self.page(b, phone); await self.look(p, f'{phone} home', f'{phone}_1_home')
        await p.click('[data-warm="0"]'); await self.look(p, f'{phone} home', f'{phone}_2_home_answered')
        await p.click('[data-mode=exam]'); await p.click('[data-go=start]'); qs = await self.questions(p); want = 0; cases = set()
        for i, q in enumerate(qs):
            wrong, blank = i % 4 == 3, i % 25 == 24
            if not blank:
                if q['t'] == 'one': await p.click(f"[data-opt=\"{(q['a'] + 1) % 4 if wrong else q['a']}\"]")
                else: await p.fill('#typed', str(q['slips'][0][0] if wrong else q['ans']))
                await p.click(f'[data-sure="{1 if i % 5 else 0}"]'); want += not wrong
            shot = f"{phone}_3_{'typed' if q['t'] != 'one' else 'options'}" if i in (0, 1, 2, 3, 4, 5) else None
            if q['group'] and q['group'] not in cases: cases.add(q['group']); shot = f"{phone}_4_case_{q['group']}"
            await self.look(p, f"{phone} {q['id']}", shot)
            if i == 50:
                await p.reload(); await p.wait_for_selector('.where')
                if 'Question 51 of' not in await p.text_content('.where'): self.bad(phone, 'a reload lost the place')
            if i < len(qs) - 1: await p.click('[data-act=next]')
        await p.click('[data-act=calc]'); await self.look(p, f'{phone} calculator', f'{phone}_5_calculator'); await p.click('.top [data-shut]')
        await p.click('[data-act=next]'); await self.look(p, f'{phone} grid', f'{phone}_6_all_questions'); await p.click('[data-act=finish]'); await p.wait_for_selector('.score')
        got = int(await p.text_content('.score strong')); self.facts[f'{phone} score'] = f'{got}, expected {want}'
        if got != want: self.bad(phone, 'wrong score', got, want)
        await self.look(p, f'{phone} result', f'{phone}_7_result'); await p.eval_on_selector_all('details', 'e=>e.forEach(x=>x.open=true)'); await p.wait_for_timeout(300)
        n = await p.locator('details .verdict').count()
        if n != len(qs): self.bad(phone, 'explanations missing in the result', n, len(qs))
        await self.look(p, f'{phone} result', f'{phone}_8_result_open'); await p.click('[data-go=fix]')
        await p.wait_for_selector('.where'); self.facts[f'{phone} your misses'] = await p.text_content('.where'); await ctx.close()

    async def coach(self, b, lo, hi):
        """Coach mode: every wrong option and every usual wrong figure must show its own reason; sums are keyed on the app's calculator."""
        ctx, p = await self.page(b, 'usual', True); await p.click('[data-mode=coach]'); await p.click('[data-go=start]'); qs = await self.questions(p); tried = sums = 0
        for i in range(lo, min(hi, len(qs))):
            q = qs[i]; tries = [(k, r) for k, r in enumerate(q['opts']) if k != q['a']] if q['t'] == 'one' else [(v, r) for v, r in q['slips']]
            for v, reason in tries:
                await p.evaluate("([i,v])=>{const s=JSON.parse(localStorage['officeros-mock-v1']);s.runs.full.i=i;s.runs.full.a[i]={v,sure:1,shown:true};localStorage['officeros-mock-v1']=JSON.stringify(s);Storage.prototype.setItem=()=>{}}", [i, v if q['t'] == 'one' else str(v)])
                await p.reload(); await p.wait_for_selector('.tell'); tried += 1
                if not reason or (await p.text_content('.slip')).strip() != reason.strip(): self.bad(q['id'], 'the reason for a wrong answer is not shown', v)
            await p.evaluate("i=>{const s=JSON.parse(localStorage['officeros-mock-v1']);s.runs.full.i=i;s.runs.full.a[i]={};localStorage['officeros-mock-v1']=JSON.stringify(s);Storage.prototype.setItem=()=>{}}", i); await p.reload(); await p.wait_for_selector('.where')
            if q['t'] == 'key' and q['keys']:
                await p.click('[data-act=calc]'); await p.eval_on_selector('.pad', "(pad,ks)=>{const hit=k=>[...pad.children].find(b=>b.dataset.k===k).click();hit('AC');hit('AC');ks.forEach(hit)}", q['keys'].split(' ')); await p.click('[data-act=use]')
            elif q['t'] == 'key': await p.fill('#typed', str(q['ans']))
            else: await p.click(f"[data-opt=\"{q['a']}\"]")
            await p.click('[data-act=next]'); v = await p.text_content('.verdict'); sums += q['t'] == 'key'
            if v != 'Right.': self.bad(q['id'], 'the right answer is not marked right', await p.input_value('#typed') if q['t'] == 'key' else '', v)
            if i % 10 == 0: await self.look(p, f"usual {q['id']}", f"coach_{q['id']}")
        self.facts[f'coach {lo + 1}-{min(hi, len(qs))}'] = f'{tried} wrong answers explained, {sums} sums keyed'; await ctx.close()

    async def study(self, b, phone):
        """Today, a class, its cards, the exam date. The player is a stand-in that answers as YouTube's does."""
        ctx, p = await self.page(b, phone); asked = []
        async def yt(route): asked.append(route.request.url); await route.fulfill(content_type='text/html', body='''<body style="background:#234"><script>let t=+new URL(location).searchParams.get('start');const say=()=>parent.postMessage(JSON.stringify({event:'infoDelivery',info:{currentTime:t}}),'*');
          onmessage=e=>{const d=JSON.parse(e.data);if(d.func==='seekTo')t=d.args[0];if(d.event==='listening'||d.func)say()}</script>''')
        await ctx.route('**://*.youtube-nocookie.com/**', yt); await ctx.route('**://*.youtube.com/**', yt)
        async def go(h, sel): await p.evaluate('h=>{location.hash=h}', h); await p.wait_for_selector(sel)
        def need(ok, what, *more): ok or self.bad(phone, what, *more)
        saved = lambda js: p.evaluate("()=>{const s=JSON.parse(localStorage['officeros-mock-v1']);return " + js + "}")
        await go('', '.tonight'); await self.look(p, f'{phone} today', f'{phone}_a_today_new')
        for m in 'ABCD': await go(f'classes/{m}', f'[data-mod={m}][aria-selected=true]'); await self.look(p, f'{phone} classes', f'{phone}_b_classes_{m}')
        await p.click('[data-mod=A]'); await p.click('.list a >> nth=0'); await p.wait_for_selector('.player'); await self.look(p, f'{phone} class', f'{phone}_c_class'); need(not asked, 'YouTube was contacted before Play', asked)
        await p.click('.player button'); await p.wait_for_selector('.player iframe'); await p.wait_for_timeout(700); need(len(asked) == 1 and 'youtube-nocookie.com/embed/' in asked[0], 'the player did not open', asked)
        await p.click('.chap li:nth-child(3) button'); await p.wait_for_timeout(300); want = await p.evaluate("CLASSES[0].ch[2][0]"); need(await saved('s.seen.A00.at') == want, 'a chapter tap did not move the video', want)
        need(await p.locator('.chap li.here').inner_text() == await p.locator('.chap li:nth-child(3)').inner_text(), 'the playing chapter is not marked'); await self.look(p, f'{phone} class', f'{phone}_d_class_playing')
        await p.reload(); await p.wait_for_selector('.player'); need('Play from' in await p.text_content('.player button'), 'a reload lost the place in the class')
        await go('', '.tonight'); need('Continue at' in await p.text_content('.tonight .main'), 'Today does not offer to carry on'); await self.look(p, f'{phone} today', f'{phone}_e_today_going')
        await go('class/A00', '.player'); await p.click('[data-st=done]'); await self.look(p, f'{phone} class', f'{phone}_f_class_done'); n = await p.evaluate("CARDS.filter(c=>c[0]==='A00').length")
        await go('revise', '.slate'); need(f'{n} cards are due' in await p.text_content('.slate p'), 'finishing a class did not bring its cards'); await self.look(p, f'{phone} revise', f'{phone}_g_revise'); await p.click('.slate .main')
        for i in range(n + 1):  # know all but the first; the first must come round again
            await p.wait_for_selector('[data-st=show]'); await self.look(p, f'{phone} card', f'{phone}_h_card' if i == 0 else None); await p.click('[data-st=show]'); await self.look(p, f'{phone} card', f'{phone}_i_card_answer' if i == 0 else None); await p.click('[data-st=again]' if i == 0 else '[data-st=knew]')
        need(f'{n - 1} of {n}' in await p.text_content('.slate p'), 'the card count is wrong', await p.text_content('.slate p')); await self.look(p, f'{phone} cards done', f'{phone}_j_cards_done')
        need(await saved("Object.values(s.cards).filter(c=>c.b===1).length") == n - 1, 'cards were not moved to a later day'); await go('revise', '.slate'); need('tomorrow' in await p.text_content('.slate p'), 'cards do not come back tomorrow')
        await p.evaluate("()=>{const s=JSON.parse(localStorage['officeros-mock-v1']);for(const c of Object.values(s.cards))c.d-=1;localStorage['officeros-mock-v1']=JSON.stringify(s);Storage.prototype.setItem=()=>{}}"); await p.reload(); await p.wait_for_selector('.slate'); need(f'{n} cards are due' in await p.text_content('.slate p'), 'cards did not come back the next day')
        await go('', '.rows'); await p.click('[data-st=exam]'); await p.fill('#exam', await p.evaluate("new Date(Date.now()+100*864e5).toISOString().slice(0,10)")); await self.look(p, f'{phone} exam date', f'{phone}_k_exam_date'); await p.click('[data-st=saveexam]')
        need('days to your exam' in await p.text_content('[data-st=exam]'), 'the exam date is not kept'); await self.look(p, f'{phone} today', f'{phone}_l_today_dated')
        q = await p.evaluate("CLASSES.filter(c=>!c.v)[0].id")
        await go(f'class/{q}', '.list'); await go('nowhere', '.tonight'); self.facts[f'{phone} study'] = f'class, {n} cards, exam date'; await ctx.close()

    async def misses(self, b):
        """Questions answered wrong become cards; blanks do not. A watch link opens the class inside the app. Data saved by the first version still opens."""
        ctx, p = await self.page(b, 'usual'); await p.click('[data-paper=ten]'); await p.click('[data-go=start]')
        await p.evaluate("()=>{const s=JSON.parse(localStorage['officeros-mock-v1']);s.runs.ten.a=PAPERS.ten.map((q,i)=>i<4?{v:q.type==='one'?(q.a+1)%4:'0.0001',sure:1}:{});localStorage['officeros-mock-v1']=JSON.stringify(s);Storage.prototype.setItem=()=>{}}"); await p.reload(); await p.wait_for_selector('.where')
        await p.click('[data-act=grid]'); await p.click('[data-act=finish]'); await p.wait_for_selector('.score'); await p.locator('#nav a[href="#revise"]').click(); await p.wait_for_selector('.slate')
        if '4 cards are due' not in await p.text_content('.slate p'): self.bad('usual', 'wrong answers did not become cards', await p.text_content('.slate p'))
        await p.click('.slate .main')
        for i in range(4): await self.look(p, 'usual miss card', f'usual_m_miss_{i}'); await p.click('[data-st=show]'); await self.look(p, 'usual miss card', f'usual_n_miss_{i}_answer'); await p.click('[data-st=knew]')
        w = await p.evaluate("Object.keys(AT).length"); await p.evaluate("()=>{localStorage['officeros-mock-v1']=JSON.stringify({warm:1,mode:'coach',run:{mode:'exam',i:2,left:300,a:PAPERS.ten.map(()=>({})),done:false}});Storage.prototype.setItem=()=>{}}"); await p.goto(self.url + '?old'); await p.wait_for_selector('.rows')
        if 'waiting' in await p.text_content('.rows'): self.bad('usual', 'an unanswered test is shown as waiting')
        await p.evaluate("location.hash='tests'"); await p.click('[data-paper=ten]'); await p.wait_for_selector('[data-go=resume]'); self.facts['old data'] = f'opens; {w} questions link to a class moment'; await ctx.close()

    async def modules(self, b, phone):
        """One module tonight, the bar that resumes another open test, the misses as text, and the button to the weakest module."""
        ctx, p = await self.page(b, phone); need = lambda ok, what, *m: ok or self.bad(phone, what, *m)
        await p.click('[data-paper^=mod]'); await p.wait_for_selector('.modpick'); await self.look(p, f'{phone} module picker', f'{phone}_p_modules'); left = 0
        for m, n in (('A', 28), ('B', 30), ('C', 27), ('D', 15)):
            await p.click(f'[data-tmod={m}]'); t = await p.text_content('.modpick [aria-checked=true]'); left += n; need(f'{n} Qs' in t, 'module size', m, t)
            need(await p.evaluate("m=>{const g=PAPERS.full.map((q,i)=>[q.group,q.src[0]]).filter(x=>x[0]);return g.every(x=>g.filter(y=>y[0]===x[0]).every(y=>y[1]===x[1]))}", m), 'a case study is split between modules')
        await p.click('[data-mode=exam]'); await p.click('[data-go=start]'); await p.wait_for_selector('.where'); need('of 15' in await p.text_content('.where'), 'module D is not 15 questions')
        await (p.click('[data-opt="0"]') if await p.locator('[data-opt="0"]').count() else p.fill('#typed', '5')); await p.click('[data-go=home]'); await p.click('[data-paper=full]'); await p.wait_for_selector('.resume-bar'); await self.look(p, f'{phone} resume bar', f'{phone}_q_resume')
        await p.click('.resume-bar'); await p.wait_for_selector('.where'); need('of 15' in await p.text_content('.where'), 'the resume bar opened another test')
        await p.click('[data-go=home]'); await p.click('[data-paper=full]'); await p.click('[data-go=start]'); await p.wait_for_selector('.where')
        await p.evaluate("()=>{const s=JSON.parse(localStorage['officeros-mock-v1']);s.runs.full.a=PAPERS.full.map(q=>({v:q.type==='one'?(q.src[0]==='B'?(q.a+1)%4:q.a):String(q.src[0]==='B'?0.0001:q.ans),sure:1}));localStorage['officeros-mock-v1']=JSON.stringify(s);Storage.prototype.setItem=()=>{}}")
        await p.reload(); await p.wait_for_selector('.where'); await p.click('[data-act=grid]'); await p.click('[data-act=finish]'); await p.wait_for_selector('.score'); need('Module B' in await p.text_content('.planbtn'), 'the weakest module is wrong')
        await p.evaluate("navigator.clipboard.writeText=t=>{window.copied=t;return Promise.resolve()};0"); await p.click('[data-act=copy]'); await p.wait_for_timeout(100); c = (await p.evaluate('copied')).split('\n'); need(len(c) == 32, 'copied lines', len(c)); await self.look(p, f'{phone} copied', f'{phone}_r_copied')
        await p.evaluate("navigator.clipboard.writeText=()=>Promise.reject();0"); await p.click('[data-act=copy]'); await p.wait_for_selector('.copybox'); await self.look(p, f'{phone} copy by hand', f'{phone}_s_copy_sheet'); await p.click('.top [data-shut]')
        await p.click('.planbtn'); await p.wait_for_selector('.where'); need('of 30' in await p.text_content('.where'), 'the plan button opened another test'); self.facts[f'{phone} modules'] = 'four papers, resume bar, copy, weakest'; await ctx.close()

    async def offline(self, b):
        ctx, p = await self.page(b, 'usual'); await p.evaluate('navigator.serviceWorker.ready'); await p.wait_for_timeout(700); await ctx.set_offline(True); await p.reload()
        await p.click('[data-paper=ten]'); await p.click('[data-go=start]'); self.facts['no internet'] = await p.text_content('.where')
        t = await p.evaluate("()=>{const x=JSON.parse(localStorage['officeros-mock-v1']).runs.ten.left;return x}"); await p.click('[data-go=home]'); await p.wait_for_timeout(1500)
        if t - await p.evaluate("()=>JSON.parse(localStorage['officeros-mock-v1']).runs.ten.left") > 2.5: self.bad('usual', 'the clock runs while the test is closed')
        await p.goto(self.url + 'privacy.html'); await self.look(p, 'usual privacy', 'usual_9_privacy'); await ctx.close()


async def main():
    ap = argparse.ArgumentParser(); ap.add_argument('app'); ap.add_argument('--out', default='app_report'); ap.add_argument('--only', default='', help='run only the parts whose name starts with this, e.g. study'); a = ap.parse_args()
    out = pathlib.Path(a.out); (out / 'shots').mkdir(parents=True, exist_ok=True)
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *_): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), partial(H, directory=a.app)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    r = Run(f'http://localhost:{srv.server_port}/', out)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None)
        jobs = {f'exam {k}': r.exam(b, k) for k in PHONES} | {f'coach {i}': r.coach(b, i, i + 20) for i in range(0, 100, 20)} | {'offline': r.offline(b), 'misses': r.misses(b)} | {f'study {k}': r.study(b, k) for k in PHONES} | {f'modules {k}': r.modules(b, k) for k in PHONES}
        jobs = {k: v for k, v in jobs.items() if k.startswith(a.only) or v.close()}
        for name, res in zip(jobs, await asyncio.gather(*jobs.values(), return_exceptions=True)):
            if isinstance(res, Exception): r.bad(name, 'the walk stopped', str(res).split('\n')[0])
        await b.close()
    seen = []; [seen.append(f) for f in r.faults if f not in seen]
    json.dump({'passed': not seen, 'facts': r.facts, 'faults': seen}, open(out / 'report.json', 'w'), ensure_ascii=False, indent=1)
    for k, v in r.facts.items(): print(f'  {k}: {v}')
    for f in seen: print('FAULT', ' | '.join(f))
    print('PASS' if not seen else f'{len(seen)} faults', f'· {r.shots} pictures in {out}/shots'); sys.exit(bool(seen))

asyncio.run(main())
