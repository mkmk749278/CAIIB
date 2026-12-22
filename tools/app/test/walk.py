#!/usr/bin/env python3
"""Use the mock-test app like a student, on three phone sizes, and list every fault it can measure.

  python3 walk.py APP_DIR [--out DIR]        APP_DIR = the built web copy (.cache/app_dist, or app/ in the kit)

Needs: pip install playwright, python3 -m playwright install chromium (or CHROMIUM=/path/to/chrome).
It takes about a minute. Writes DIR/report.json and DIR/shots/*.png, prints PASS or the faults, exit 1 on a fault.
What it proves: every question can be answered; the score is right; every wrong option and every usual wrong figure shows its reason; each sum
typed on the app's own calculator is marked right; a reload keeps the place; the app works with no internet; nothing runs off the side; text is
big enough and stands out; buttons are big enough for a thumb. What it can't prove: that the app is pleasant, clear or worth coming back to."""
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
        await p.goto(self.url); await p.wait_for_selector('.go'); return ctx, p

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

    async def offline(self, b):
        ctx, p = await self.page(b, 'usual'); await p.evaluate('navigator.serviceWorker.ready'); await p.wait_for_timeout(700); await ctx.set_offline(True); await p.reload()
        await p.click('[data-paper=ten]'); await p.click('[data-go=start]'); self.facts['no internet'] = await p.text_content('.where')
        t = await p.evaluate("()=>{const x=JSON.parse(localStorage['officeros-mock-v1']).runs.ten.left;return x}"); await p.click('[data-go=home]'); await p.wait_for_timeout(1500)
        if t - await p.evaluate("()=>JSON.parse(localStorage['officeros-mock-v1']).runs.ten.left") > 2.5: self.bad('usual', 'the clock runs while the test is closed')
        await p.goto(self.url + 'privacy.html'); await self.look(p, 'usual privacy', 'usual_9_privacy'); await ctx.close()


async def main():
    ap = argparse.ArgumentParser(); ap.add_argument('app'); ap.add_argument('--out', default='app_report'); a = ap.parse_args()
    out = pathlib.Path(a.out); (out / 'shots').mkdir(parents=True, exist_ok=True)
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *_): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), partial(H, directory=a.app)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    r = Run(f'http://localhost:{srv.server_port}/', out)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None)
        jobs = {f'exam {k}': r.exam(b, k) for k in PHONES} | {f'coach {i}': r.coach(b, i, i + 20) for i in range(0, 100, 20)} | {'offline': r.offline(b)}
        for name, res in zip(jobs, await asyncio.gather(*jobs.values(), return_exceptions=True)):
            if isinstance(res, Exception): r.bad(name, 'the walk stopped', str(res).split('\n')[0])
        await b.close()
    seen = []; [seen.append(f) for f in r.faults if f not in seen]
    json.dump({'passed': not seen, 'facts': r.facts, 'faults': seen}, open(out / 'report.json', 'w'), ensure_ascii=False, indent=1)
    for k, v in r.facts.items(): print(f'  {k}: {v}')
    for f in seen: print('FAULT', ' | '.join(f))
    print('PASS' if not seen else f'{len(seen)} faults', f'· {r.shots} pictures in {out}/shots'); sys.exit(bool(seen))

asyncio.run(main())
