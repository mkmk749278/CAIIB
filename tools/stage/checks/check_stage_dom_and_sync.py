#!/usr/bin/env python3
"""
Independent DOM, visual-integrity, calculator, and screen-measured pixel-sync checker.
Runs against any CAIIB stage bundle in headless Chrome/Chromium via CDP.
"""
import asyncio, base64, glob, io, json, os, re, shutil, socket, subprocess, sys, tempfile, time, urllib.request
import numpy as np
from PIL import Image
import websockets


def fmt_ts(sec: float) -> str:
    m = int(sec // 60)
    s = sec - m * 60
    return f"{m}:{s:04.1f}"


def calc_expected(typed: str):
    """What a basic 12-digit calculator shows after these keys: one number at a time, worked left to right.
    Returns the set of right displays (after an operator the last number and the running result are both right)."""
    toks = re.findall(r'\d*\.?\d+|\d+\.|[+\-−×x*÷/=%√]', typed.replace(' ', '').replace(',', ''))
    ops = {'+': lambda a, b: a + b, '-': lambda a, b: a - b, '*': lambda a, b: a * b, '/': lambda a, b: a / b}
    same = {'−': '-', '×': '*', 'x': '*', '÷': '/'}
    acc = op = last = None
    shown = {''}
    for k in toks:
        k = same.get(k, k)
        if k in '%√':  # 200 × 15 % shows 30; the next key goes on from there
            v = float(last) if last is not None else (acc or 0.0)
            acc = v ** .5 if k == '√' else {None: lambda: v / 100, '*': lambda: acc * v / 100, '/': lambda: acc / v * 100 if v else 0.0,
                                            '+': lambda: acc * (1 + v / 100), '-': lambda: acc * (1 - v / 100)}[op]()
            op, last, shown = None, repr(acc), {acc}
        elif k in '+-*/=':
            if last is not None:
                acc = float(last) if op is None else ops[op](acc, float(last))
            shown = {acc} if k == '=' or last is None else {acc, last}
            op, last = (None if k == '=' else k), None
            if k == '=':
                last = repr(acc)
        else:
            last = k
            shown = {k}
    return shown


def calc_display_ok(display: str, typed: str) -> bool:
    d = display.replace(',', '').strip()
    for e in calc_expected(typed):
        if isinstance(e, str):
            if d == e or (e == '' and d in ('', '0')):
                return True
        elif e is not None:
            try:
                dec = len(d.split('.')[1]) if '.' in d else 0
                cut = int(e * 10 ** dec) / 10 ** dec  # a basic calculator cuts, a card may round
                if abs(float(d) - e) < 1e-9 or dec >= 4 and (abs(float(d) - round(e, dec)) < 1e-9 or abs(float(d) - cut) < 1e-9):
                    return True
            except ValueError:
                pass
    return False


def find_browser() -> str:
    env_bin = os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH') or os.environ.get('CHROME_BIN')
    if env_bin and os.path.exists(env_bin):
        return env_bin
    for cand in ('/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'):
        if os.path.exists(cand):
            return cand
    for pat in (
        '/ms-playwright/chromium-*/chrome-linux/chrome',
        os.path.expanduser('~/.cache/ms-playwright/chromium-*/chrome-linux/chrome'),
    ):
        hits = sorted(glob.glob(pat))
        if hits:
            return hits[-1]
    found = shutil.which('google-chrome') or shutil.which('chromium')
    if found:
        return found
    raise FileNotFoundError("No Chrome/Chromium executable found")


DOM_AUDIT_JS = r"""
(() => {
  const vw = 1280, vh = 720;
  const visible = (el, allowThinLine = false) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    let cur = el;
    let op = 1;
    while (cur && cur.nodeType === 1) {
      const s = getComputedStyle(cur);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      op *= parseFloat(s.opacity || '1');
      if (op < 0.08) return false;
      cur = cur.parentElement;
    }
    const r = el.getBoundingClientRect();
    const dimOk = allowThinLine ? (r.width > 1 || r.height > 1) : (r.width > 1 && r.height > 1);
    return dimOk && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  };

  // 1. Collect all visible text elements (HTML leaf text nodes + SVG <text>)
  const texts = [];
  const capEl = document.querySelector('#cap-pill, #caption-pill, .caption-pill, .band-captions, #band-captions, #band5');
  const hdrEl = document.querySelector('#band1, .band-header, #hdr-tag, header');
  const inCaption = (el) => capEl ? (capEl === el || capEl.contains(el)) : (el.getBoundingClientRect().top >= 615);
  const inHeader = (el) => hdrEl ? (hdrEl === el || hdrEl.contains(el)) : ((el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2) < 54);
  const inWordSkip = (el) => Boolean(el.closest('[data-calc-key], [data-calc-display], [data-icon], [data-scenery], [data-skip-word-count]'));

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let tn;
  while ((tn = walker.nextNode())) {
    const txt = (tn.nodeValue || '').trim();
    if (!txt) continue;
    const el = tn.parentElement;
    if (!el || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
    if (!visible(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(tn);
    const r = range.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const cs = getComputedStyle(el);
    texts.push({
      text: txt,
      x: r.left, y: r.top, w: r.width, h: r.height,
      cx: r.left + r.width / 2, cy: r.top + r.height / 2,
      fontSize: parseFloat(cs.fontSize || '0'),
      fontFamily: (cs.fontFamily || '').toLowerCase(),
      isCaption: inCaption(el),
      isHeader: inHeader(el),
      skipWordCount: inWordSkip(el),
      isCalcKey: Boolean(el.closest('[data-calc-key]')),
      isStamp: Boolean(el.closest('[data-stamp]')),
      isScenery: Boolean(el.closest('[data-scenery]')),
      inBand3: (r.top + r.height / 2) >= 118 && (r.top + r.height / 2) <= 532,
      tag: el.tagName.toLowerCase(),
    });
  }

  // 2. Collect visible bordered/filled boxes inside Band 3 (HTML + SVG rects)
  const boxes = [];
  const stageRoot = document.querySelector('#band3, #band-stage, .band-stage, #stage-main, main') || document.body;
  const hasExplicitCards = stageRoot.querySelector('[data-card]') !== null;

  const countInnerGraphics = (el, r, scope, belowY = null) => {
    let count = 0;
    for (const g of scope.querySelectorAll('path, circle, ellipse, polygon, line, polyline, image, use, rect')) {
      if (g === el) continue;
      const tag = g.tagName.toLowerCase();
      const allowThin = (tag === 'line' || tag === 'path' || tag === 'polyline');
      if (!visible(g, allowThin)) continue;
      const gr = g.getBoundingClientRect();
      if (gr.width < 2 && gr.height < 2) continue;
      // Skip same-size outline
      if (Math.abs(gr.left - r.left) < 4 && Math.abs(gr.top - r.top) < 4 &&
          Math.abs(gr.width - r.width) < 8 && Math.abs(gr.height - r.height) < 8) continue;
      // Skip enclosing container larger than this box
      if (gr.width > r.width + 6 || gr.height > r.height + 6) continue;
      const gcx = gr.left + gr.width / 2;
      const gcy = gr.top + gr.height / 2;
      const yMin = belowY !== null ? belowY : (r.top + 2);
      if (gcx >= r.left + 2 && gcx <= r.right - 2 && gcy >= yMin && gcy <= r.bottom - 2) {
        count++;
      }
    }
    return count;
  };

  // HTML boxes
  for (const el of stageRoot.querySelectorAll('div, section, article')) {
    if (inCaption(el) || !visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 130 || r.height <= 95) continue;
    if (r.width > 1180 && r.height > 390) continue; // skip full stage wrapper
    const cy = r.top + r.height / 2;
    if (cy < 120 || cy > 530) continue;
    const cs = getComputedStyle(el);
    const hasBorder = ['borderTopWidth','borderBottomWidth','borderLeftWidth','borderRightWidth']
      .some(k => parseFloat(cs[k] || '0') >= 1 && cs[k.replace('Width','Style')] !== 'none');
    const bg = cs.backgroundColor || '';
    const hasFill = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
    if (!hasBorder && !hasFill) continue;
    const insideTexts = texts.filter(t => !t.isCaption && t.cx >= r.left - 4 && t.cx <= r.right + 4 && t.cy >= r.top - 4 && t.cy <= r.bottom + 4);
    const bodyCutoff = r.top + Math.max(62, r.height * 0.35);
    const bodyTexts = insideTexts.filter(t => t.cy >= bodyCutoff);
    const innerAny = countInnerGraphics(el, r, el, null);
    const innerBody = countInnerGraphics(el, r, el, bodyCutoff);
    boxes.push({
      kind: 'html',
      isCard: el.hasAttribute('data-card'),
      x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
      textCount: insideTexts.length,
      bodyTextCount: bodyTexts.length,
      hasAnyGraphic: innerAny >= 1,
      hasBodyGraphic: innerBody >= 1,
      sampleText: insideTexts.slice(0, 2).map(t => t.text).join(' '),
    });
  }

  // SVG rects > 130x95 in Band 3
  for (const rect of stageRoot.querySelectorAll('svg rect')) {
    if (!visible(rect)) continue;
    const r = rect.getBoundingClientRect();
    if (r.width <= 130 || r.height <= 95) continue;
    if (r.width > 1100 && r.height > 380) continue;
    const cy = r.top + r.height / 2;
    if (cy < 118 || cy > 532) continue;
    const cs = getComputedStyle(rect);
    const stroke = cs.stroke || rect.getAttribute('stroke') || 'none';
    const fill = cs.fill || rect.getAttribute('fill') || 'none';
    if (stroke === 'none' && fill === 'none') continue;
    const insideTexts = texts.filter(t => !t.isCaption && t.cx >= r.left - 4 && t.cx <= r.right + 4 && t.cy >= r.top - 4 && t.cy <= r.bottom + 4);
    const bodyCutoff = r.top + Math.max(62, r.height * 0.35);
    const bodyTexts = insideTexts.filter(t => t.cy >= bodyCutoff);
    const svg = rect.closest('svg') || stageRoot;
    const innerAny = countInnerGraphics(rect, r, svg, null);
    const innerBody = countInnerGraphics(rect, r, svg, bodyCutoff);
    boxes.push({
      kind: 'svg-rect',
      isCard: rect.hasAttribute('data-card') || Boolean(rect.closest('[data-card]')),
      x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
      textCount: insideTexts.length,
      bodyTextCount: bodyTexts.length,
      hasAnyGraphic: innerAny >= 1,
      hasBodyGraphic: innerBody >= 1,
      sampleText: insideTexts.slice(0, 2).map(t => t.text).join(' '),
    });
  }

  // 3. Band 3 visible graphic area / content presence
  let band3Els = 0;
  for (const t of texts) {
    if (!t.isCaption && !t.isHeader && t.inBand3) band3Els++;
  }
  for (const el of stageRoot.querySelectorAll('svg')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.bottom > 125 && r.top < 525 && r.width > 20 && r.height > 20) {
      for (const ch of el.querySelectorAll('path, rect, circle, ellipse, polygon, line, polyline, image, use, text')) {
        const tag = ch.tagName.toLowerCase();
        if (visible(ch, tag === 'line' || tag === 'path' || tag === 'polyline')) {
          band3Els++;
          break;
        }
      }
    }
  }

  // 4. Calculator checks: explicit data-calc-* AND heuristic calculator SVG
  const calc = { explicit: null, heuristic: null };
  const expDisp = document.querySelector('[data-calc-display]');
  if (expDisp && visible(expDisp)) {
    const keys = Array.from(document.querySelectorAll('[data-calc-key]'))
      .filter(k => visible(k) && (k.getAttribute('data-pressed') === 'true' || k.getAttribute('data-lit') === 'true'))
      .map(k => k.getAttribute('data-calc-key'));
    calc.explicit = { display: (expDisp.textContent || '').trim(), litKeys: keys, typed: expDisp.getAttribute('data-typed') };
  } else {
    for (const svg of document.querySelectorAll('svg')) {
      if (!visible(svg)) continue;
      const svgTexts = Array.from(svg.querySelectorAll('text')).filter(t => visible(t));
      const keyTexts = svgTexts.filter(t => /^[0-9+\-×÷=.%]$/.test((t.textContent || '').trim()));
      if (keyTexts.length >= 6) {
        const dispTexts = svgTexts.filter(t => /^\d[\d.,]*$/.test((t.textContent || '').trim()) && (t.textContent || '').trim().length >= 3);
        const litKeys = [];
        for (const kt of keyTexts) {
          const kr = kt.getBoundingClientRect();
          const kcx = kr.left + kr.width / 2, kcy = kr.top + kr.height / 2;
          for (const rc of svg.querySelectorAll('rect')) {
            if (!visible(rc)) continue;
            const rr = rc.getBoundingClientRect();
            if (rr.width < 120 && rr.height < 90 && kcx >= rr.left && kcx <= rr.right && kcy >= rr.top && kcy <= rr.bottom) {
              const fill = (getComputedStyle(rc).fill || rc.getAttribute('fill') || '').toLowerCase();
              if (fill.includes('232, 176') || fill.includes('98, 199') || fill.includes('230, 122') ||
                  fill.includes('#e8b05c') || fill.includes('#62c79b') || fill.includes('#e67a68')) {
                litKeys.push((kt.textContent || '').trim());
              }
            }
          }
        }
        if (dispTexts.length > 0) {
          calc.heuristic = {
            display: (dispTexts[0].textContent || '').trim(),
            litKeys,
          };
        }
      }
    }
  }

  return { texts, boxes, hasExplicitCards, band3Els, calc };
})()
"""


BAND_CLIPS = {
    2: {'x': 0, 'y': 54,  'width': 1280, 'height': 66,  'scale': 0.25},
    3: {'x': 0, 'y': 120, 'width': 1280, 'height': 410, 'scale': 0.25},
    4: {'x': 0, 'y': 530, 'width': 1280, 'height': 90,  'scale': 0.25},
    'all': {'x': 0, 'y': 0, 'width': 1280, 'height': 720, 'scale': 0.25},
    '234': {'x': 0, 'y': 54, 'width': 1280, 'height': 566, 'scale': 0.25},
}


OPTION_AUDIT_JS = r"""
(() => {
  const out = [];
  document.querySelectorAll('#band3 .card-box, #band3 [class*="card"]').forEach(el => {
    const txt = (el.innerText || '').trim();
    if (!/^[A-D]\s*[.)·:]\s/.test(txt) || txt.length > 160) return;
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    const cs = getComputedStyle(el);
    const lab = el.querySelector('*') || el;
    const ls = getComputedStyle(lab);
    const cls = [...el.classList].filter(c => c !== 'card-box').sort().join(' ');
    out.push({text: txt.slice(0, 30), sig: [cls, cs.borderColor, cs.backgroundColor, ls.color].join('|')});
  });
  return out;
})()
"""


async def run_dom_and_sync_checks(bundle_dir: str, step_sec: float = 1.0):
    stage_meta = json.load(open(os.path.join(bundle_dir, 'stage.json'), encoding='utf-8'))
    entry_html = os.path.abspath(os.path.join(bundle_dir, stage_meta.get('entry', 'index.html')))
    duration = float(stage_meta['duration'])
    # The room look (owner, 2026-12-23: AR and Module B on): whole-frame scenes, no five bands. Same strictness on
    # facts, sync, size and pauses; only the rules that describe the old layout change.
    room = stage_meta.get('look') == 'room'
    max_words = 24 if room else 12  # a pause must show the whole question and every option as a phrase

    words_files = sorted(glob.glob(os.path.join(bundle_dir, 'data', '*_words.json')))
    beats_files = sorted(glob.glob(os.path.join(bundle_dir, 'data', '*_beats.json')))
    raw_words = json.load(open(words_files[0], encoding='utf-8')) if words_files else []
    words = raw_words['words'] if isinstance(raw_words, dict) and 'words' in raw_words else raw_words
    raw_beats = json.load(open(beats_files[0], encoding='utf-8')) if beats_files else []
    beats = raw_beats['beats'] if isinstance(raw_beats, dict) and 'beats' in raw_beats else raw_beats

    # Build speaking intervals from words.json
    speech_intervals = []
    for w in words:
        s = float(w.get('s', w.get('start', 0.0)))
        e = float(w.get('e', w.get('end', s + 0.1)))
        speech_intervals.append((s, e))

    holds = (raw_words.get('holds') or []) if isinstance(raw_words, dict) else []

    def in_hold(t: float) -> bool:
        return any(float(h['start']) <= t <= float(h['start']) + float(h['dur']) for h in holds)

    def is_speaking(t: float) -> bool:
        for s, e in speech_intervals:
            if s - 0.35 <= t <= e + 0.35:
                return True
        return False

    browser_bin = find_browser()
    with socket.socket() as sk:  # a free port of its own: checks run side by side must never share one browser
        sk.bind(('127.0.0.1', 0)); port = sk.getsockname()[1]
    chrome = subprocess.Popen([
        browser_bin, '--headless=new', '--no-sandbox', '--disable-gpu', f'--user-data-dir={tempfile.mkdtemp()}',
        '--disable-dev-shm-usage', f'--remote-debugging-port={port}',
        '--window-size=1280,720', '--hide-scrollbars', 'about:blank'
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    failures = []
    metrics = {'frames_audited': 0, 'beats_checked': 0, 'sentences_checked': 0}

    try:
        ws_url = None
        for _ in range(50):
            try:
                with urllib.request.urlopen(f'http://127.0.0.1:{port}/json/list', timeout=2) as r:
                    tabs = json.loads(r.read())
                if tabs:
                    ws_url = tabs[0]['webSocketDebuggerUrl']
                    break
            except Exception:
                await asyncio.sleep(0.2)
        if not ws_url:
            raise RuntimeError("Failed to connect to headless browser CDP")

        async with websockets.connect(ws_url, max_size=25 * 1024 * 1024) as ws:
            mid = 0

            async def call(method, params=None):
                nonlocal mid
                mid += 1
                await ws.send(json.dumps({'id': mid, 'method': method, 'params': params or {}}))
                while True:
                    msg = json.loads(await ws.recv())
                    if msg.get('id') == mid:
                        return msg.get('result', {})

            await call('Emulation.setDeviceMetricsOverride', {
                'width': 1280, 'height': 720, 'deviceScaleFactor': 1, 'mobile': False
            })
            await call('Page.navigate', {'url': 'file://' + entry_html})
            await asyncio.sleep(1.0)
            await call('Runtime.evaluate', {'expression': 'document.fonts.ready', 'awaitPromise': True})

            # ---- PASS 1: DOM, Empty Boxes, Empty Board, Calculator, Sizes, Words, Overlaps, End-screen ----
            empty_box_streaks = {}  # key -> {'start': t, 'box': b, 'reported': bool}
            empty_board_start = None
            empty_board_reported = False
            calc_history = []  # (t, display, tuple(litKeys))

            seen_font_fail = set()
            seen_overlap_fail = set()
            seen_word_fail = set()
            calc_idle, bad_font = 0, set()
            seen_end_fail = set()
            seen_opt_fail = set()

            t = 0.5
            while t < duration:
                await call('Runtime.evaluate', {'expression': f'window.renderAt({t:.3f});'})
                res = await call('Runtime.evaluate', {'expression': DOM_AUDIT_JS, 'returnByValue': True})
                snap = res.get('result', {}).get('value') or {}
                metrics['frames_audited'] += 1

                # 0. Lettered options (A. / B) / ...) must look identical during a pause: no option lit before
                #    the voice reveals it (gate 2026-12-20: A03 and A05 lit the answer card while the learner thought).
                if in_hold(t):
                    ores = await call('Runtime.evaluate', {'expression': OPTION_AUDIT_JS, 'returnByValue': True})
                    opts = ores.get('result', {}).get('value') or []
                    if len(opts) >= 2 and len({o['sig'] for o in opts}) > 1:
                        key = tuple(sorted(o['text'] for o in opts))
                        if key not in seen_opt_fail:
                            seen_opt_fail.add(key)
                            lit = [o['text'] for o in opts if o['sig'] != max(set(x['sig'] for x in opts), key=[x['sig'] for x in opts].count)]
                            failures.append({
                                'check': 'option_lit_in_hold', 'time': round(t, 2), 'ts': fmt_ts(t),
                                'detail': f"During a pause, option(s) {lit} look different from the others (class or colour); keep every option identical until the reveal, and skip any card-cycling beat while a hold is active"
                            })

                texts = snap.get('texts', [])
                boxes = snap.get('boxes', [])
                has_explicit_cards = bool(snap.get('hasExplicitCards', False))
                band3_els = snap.get('band3Els', 0)
                calc = snap.get('calc', {})

                # 1a. Font sizes & words outside caption (and outside band-1 header, calc keys/display, icons, single chars)
                non_cap_words = 0
                non_cap_texts = []
                for tx in texts:
                    if tx['isCaption']:
                        continue
                    if tx['text'].strip() not in ('¯', 'ˆ'):  # the bar of x̄ belongs to its letter
                        non_cap_texts.append(tx)
                    if not tx['isHeader'] and not tx['skipWordCount']:
                        # Count only words of 2+ letters (skips single chars, calculator digits/ops, currency symbols)
                        non_cap_words += len(re.findall(r"[A-Za-z]{2,}", tx['text']))
                    fs = tx['fontSize']
                    fam = tx['fontFamily']
                    if room and not re.search(r'dm sans|mono|caveat', fam) and fam not in bad_font:  # a broken font-family attribute falls back to Times
                        bad_font.add(fam)
                        failures.append({'check': 'font_family', 'time': round(t, 2), 'ts': fmt_ts(t),
                                         'detail': f"text {tx['text']!r} is drawn in {fam!r}, not DM Sans: look for double quotes inside font-family=\"…\""})
                    if tx['isScenery'] or (room and tx['isCalcKey'] and fs >= 21.5):
                        continue  # lettering that is part of the room; calculator keys
                    if 'caveat' in fam and fs < 53.5:
                        k = (tx['text'], round(fs))
                        if k not in seen_font_fail:
                            seen_font_fail.add(k)
                            failures.append({
                                'check': 'font_size', 'time': round(t, 2), 'ts': fmt_ts(t),
                                'detail': f"Caveat text {tx['text']!r} is {fs:.1f}px (< 54px)"
                            })
                    elif 'caveat' not in fam and fs < 31.5:
                        k = (tx['text'], round(fs))
                        if k not in seen_font_fail:
                            seen_font_fail.add(k)
                            failures.append({
                                'check': 'font_size', 'time': round(t, 2), 'ts': fmt_ts(t),
                                'detail': f"DM Sans text {tx['text']!r} is {fs:.1f}px (< 32px)"
                            })

                if non_cap_words > max_words:
                    bucket = int(t // 5)
                    if bucket not in seen_word_fail:
                        seen_word_fail.add(bucket)
                        failures.append({
                            'check': 'word_count', 'time': round(t, 2), 'ts': fmt_ts(t),
                            'detail': f"{non_cap_words} visible words outside header/caption (> {max_words})"
                        })

                # 1b. Overlaps between visible non-caption texts
                for i in range(len(non_cap_texts)):
                    a = non_cap_texts[i]
                    for j in range(i + 1, len(non_cap_texts)):
                        b = non_cap_texts[j]
                        ox = min(a['x'] + a['w'], b['x'] + b['w']) - max(a['x'], b['x'])
                        oy = min(a['y'] + a['h'], b['y'] + b['h']) - max(a['y'], b['y'])
                        if ox > 6 and oy > 6 and not (room and (a['isStamp'] or b['isStamp'])):
                            k = tuple(sorted([a['text'], b['text']]))
                            if k not in seen_overlap_fail:
                                seen_overlap_fail.add(k)
                                failures.append({
                                    'check': 'text_overlap', 'time': round(t, 2), 'ts': fmt_ts(t),
                                    'detail': f"Text overlap between {a['text']!r} and {b['text']!r}"
                                })

                # 1c. End-screen safety (last 20 s)
                if t >= duration - 20.0:
                    for tx in non_cap_texts:
                        if tx['inBand3']:
                            if tx['y'] + tx['h'] > 360 or tx['x'] < 300 or tx['x'] + tx['w'] > 980:
                                k = tx['text']
                                if k not in seen_end_fail:
                                    seen_end_fail.add(k)
                                    failures.append({
                                        'check': 'end_screen_safe', 'time': round(t, 2), 'ts': fmt_ts(t),
                                        'detail': f"Last-20s Band 3 text {tx['text']!r} outside upper-center safe box"
                                    })

                # 1d. Empty boxes:
                # (i) Any visible box (>130x95) with zero visible text AND zero visible inner graphic for > 1s.
                # (ii) Heading-but-no-body check: applies to explicit [data-card] elements (or, in legacy
                #      unmarked bundles with no [data-card] yet, large cards >= 415x215 with no body text/graphic).
                active_empty_keys = set()
                for bx in boxes:
                    if room and not bx['isCard']:
                        continue  # a window or a wall is not an empty box; cards carry data-card
                    totally_empty = (bx['textCount'] == 0 and not bx['hasAnyGraphic'])
                    check_card_body = bx['isCard'] if has_explicit_cards else (bx['kind'] == 'svg-rect' and bx['w'] >= 415 and bx['h'] >= 215)
                    empty_card_body = check_card_body and (bx['bodyTextCount'] == 0 and not bx['hasBodyGraphic'])
                    if totally_empty or empty_card_body:
                        key = (bx['kind'], round(bx['x'] / 25), round(bx['y'] / 25), round(bx['w'] / 25), round(bx['h'] / 25))
                        active_empty_keys.add(key)
                        if key not in empty_box_streaks:
                            empty_box_streaks[key] = {'start': t, 'box': bx, 'reported': False}
                        else:
                            if (t - empty_box_streaks[key]['start']) > 1.0 and not empty_box_streaks[key]['reported']:
                                empty_box_streaks[key]['reported'] = True
                                st = empty_box_streaks[key]['start']
                                label = f" ({bx['sampleText']!r})" if bx['sampleText'] else ""
                                reason = "heading but no body" if (not totally_empty and empty_card_body) else "no content"
                                failures.append({
                                    'check': 'empty_box',
                                    'time': round(st, 2),
                                    'ts': fmt_ts(st),
                                    'detail': f"Empty {bx['kind']} box {bx['w']}x{bx['h']}px{label} in Band 3 ({reason}) for > 1s"
                                })
                for k in list(empty_box_streaks.keys()):
                    if k not in active_empty_keys:
                        del empty_box_streaks[k]

                # 1e. Empty Band 3 for >= 2s while voice talks
                if band3_els == 0 and is_speaking(t):
                    if empty_board_start is None:
                        empty_board_start = t
                        empty_board_reported = False
                    elif (t - empty_board_start) >= 2.0 and not empty_board_reported:
                        empty_board_reported = True
                        failures.append({
                            'check': 'empty_board',
                            'time': round(empty_board_start, 2),
                            'ts': fmt_ts(empty_board_start),
                            'detail': f"Band 3 empty for >= 2s starting at {fmt_ts(empty_board_start)} while voice is speaking"
                        })
                else:
                    empty_board_start = None
                    empty_board_reported = False

                # 1f. Calculator check
                exp_c = calc.get('explicit')
                if exp_c:
                    disp = exp_c['display']
                    expected_digits = ''.join(exp_c['litKeys'])
                    calc_idle = calc_idle + 1 if exp_c.get('typed') == '' else 0
                    if calc_idle == 12:  # samples in a row: longer than any wait for the first key
                        failures.append({'check': 'calculator_idle', 'time': round(t, 2), 'ts': fmt_ts(t),
                                         'detail': 'the calculator stands at 0 and no key is ever typed: RoomCalculator.svg(t, { x, y, presses }) takes one options object'})
                    if exp_c.get('typed') is not None:
                        if not calc_display_ok(disp, exp_c['typed']):
                            failures.append({
                                'check': 'calculator_display', 'time': round(t, 2), 'ts': fmt_ts(t),
                                'detail': f"display {disp!r} is not what a basic calculator shows after {exp_c['typed']!r}: one number at a time"
                            })
                    elif room:
                        failures.append({
                            'check': 'calculator_display', 'time': round(t, 2), 'ts': fmt_ts(t),
                            'detail': 'data-calc-display needs data-typed="…" (every key pressed so far)'
                        })
                    elif disp and disp != expected_digits:
                        failures.append({
                            'check': 'calculator_display',
                            'time': round(t, 2),
                            'ts': fmt_ts(t),
                            'detail': f"data-calc-display shows {disp!r} but lit data-calc-key sequence is {expected_digits!r}"
                        })
                heu_c = calc.get('heuristic')
                if heu_c:
                    calc_history.append((t, heu_c['display'], tuple(heu_c['litKeys'])))

                # 1g. Answers not before hold ends (if beats declare hold_end & answer)
                for b in beats:
                    he = b.get('hold_end')
                    ans = b.get('answer')
                    if he and ans and t < float(he) - 0.1:
                        for tx in non_cap_texts:
                            if str(ans).lower() in tx['text'].lower():
                                failures.append({
                                    'check': 'answer_before_hold',
                                    'time': round(t, 2),
                                    'ts': fmt_ts(t),
                                    'detail': f"Answer {ans!r} visible at {fmt_ts(t)} before hold ends at {fmt_ts(float(he))}"
                                })

                t += step_sec

            # Evaluate heuristic calculator history: fixed display while different keys light up
            if len(calc_history) >= 2:
                disps = {h[1] for h in calc_history if h[1]}
                lit_sets = {h[2] for h in calc_history if h[2]}
                if len(disps) == 1 and len(lit_sets) >= 2:
                    t0 = calc_history[0][0]
                    dval = next(iter(disps))
                    failures.append({
                        'check': 'calculator_display',
                        'time': round(t0, 2),
                        'ts': fmt_ts(t0),
                        'detail': f"Calculator display stays fixed on {dval!r} while different keypad keys light up ({len(lit_sets)} distinct key states)"
                    })

            if room:  # captions may stand anywhere, so they never count as a change of the picture
                await call('Runtime.evaluate', {'expression': "(() => { const s = document.createElement('style'); "
                           "s.textContent = '#cap-pill,#caption-pill,.caption-pill{visibility:hidden !important}'; document.head.appendChild(s); })()"})

            # ---- PASS 2: Screen-Measured Sync (pixel diff around beats & sentences) ----
            async def grab_band(sec: float, band=3) -> np.ndarray:
                await call('Runtime.evaluate', {'expression': f'window.renderAt({sec:.4f});'})
                clip = BAND_CLIPS.get(band, BAND_CLIPS[3])
                shot = await call('Page.captureScreenshot', {
                    'format': 'jpeg', 'quality': 85, 'clip': clip
                })
                img = Image.open(io.BytesIO(base64.b64decode(shot['data']))).convert('RGB')
                return np.asarray(img, dtype=np.int16)

            # Check beats on the band named in beats.json ("band": 2|3|4, default 3)
            for b in beats:
                bt = float(b.get('t', 0.0))
                band = int(b.get('band', 3))
                if band not in (2, 3, 4):
                    band = 3
                if room:
                    band = 'all'
                t_pre = max(0.0, bt - 0.15)
                t_post = min(duration - 0.05, bt + 0.25)
                img_a = await grab_band(t_pre, band)
                img_b = await grab_band(t_post, band)
                mad = float(np.mean(np.abs(img_b - img_a)))
                metrics['beats_checked'] += 1
                if mad < 0.08:
                    img_c = await grab_band(min(duration - 0.05, bt + 0.35), band)
                    mad2 = float(np.mean(np.abs(img_c - img_a)))
                    if mad2 < 0.08:
                        failures.append({
                            'check': 'screen_sync_beat',
                            'time': round(bt, 2),
                            'ts': fmt_ts(bt),
                            'detail': f"Beat {b.get('what', '')!r} ({b.get('line_id', '')}) produced no visible band {band} pixel change within 0.25s (MAD={mad:.3f})"
                        })

            # Check every spoken sentence across active lesson area (Bands 2+3+4)
            sentences = []
            cur_s, cur_e, cur_words = None, None, []
            for w in words:
                w_start = float(w.get('s', w.get('start', 0.0)))
                w_end = float(w.get('e', w.get('end', w_start + 0.1)))
                wt = str(w.get('w', w.get('word', ''))).strip()
                if cur_s is None:
                    cur_s = w_start
                cur_e = w_end
                cur_words.append(wt)
                if re.search(r'[.!?]["\']?$', wt):
                    if cur_e - cur_s >= 1.2:
                        sentences.append((cur_s, cur_e, ' '.join(cur_words[:6])))
                    cur_s, cur_e, cur_words = None, None, []
            if cur_s is not None and cur_e - cur_s >= 1.2:
                sentences.append((cur_s, cur_e, ' '.join(cur_words[:6])))

            for s_start, s_end, preview in sentences:
                img_s = await grab_band(max(0.0, s_start - 0.1), 'all' if room else '234')
                img_m = await grab_band((s_start + s_end) / 2.0, 'all' if room else '234')
                img_e = await grab_band(min(duration - 0.05, s_end + 0.1), 'all' if room else '234')
                mad = max(float(np.mean(np.abs(img_m - img_s))), float(np.mean(np.abs(img_e - img_s))))
                metrics['sentences_checked'] += 1
                if mad < 0.08:
                    failures.append({
                        'check': 'screen_sync_sentence',
                        'time': round(s_start, 2),
                        'ts': fmt_ts(s_start),
                        'detail': f"No visual change in Bands 2–4 during sentence at {fmt_ts(s_start)} ({preview!r}..., MAD={mad:.3f})"
                    })

    finally:
        chrome.terminate()
        try:
            chrome.wait(timeout=5)
        except Exception:
            chrome.kill()

    return {
        'passed': len(failures) == 0,
        'metrics': metrics,
        'failures': failures,
    }


if __name__ == '__main__':
    res = asyncio.run(run_dom_and_sync_checks(sys.argv[1]))
    print(json.dumps(res, indent=2))
    sys.exit(0 if res['passed'] else 1)
