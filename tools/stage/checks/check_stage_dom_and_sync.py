#!/usr/bin/env python3
"""
Independent DOM, visual-integrity, calculator, and screen-measured pixel-sync checker.
Runs against any CAIIB stage bundle in headless Chrome/Chromium via CDP.
"""
import asyncio, base64, glob, io, json, os, re, shutil, subprocess, sys, time, urllib.request
import numpy as np
from PIL import Image
import websockets


def fmt_ts(sec: float) -> str:
    m = int(sec // 60)
    s = sec - m * 60
    return f"{m}:{s:04.1f}"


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
  const visible = (el) => {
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
    return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  };

  // 1. Collect all visible text elements (HTML leaf text nodes + SVG <text>)
  const texts = [];
  const capEl = document.querySelector('#caption-pill, .caption-pill, .band-captions, #band-captions');
  const inCaption = (el) => capEl ? (capEl === el || capEl.contains(el)) : (el.getBoundingClientRect().top >= 615);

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
      inBand3: (r.top + r.height / 2) >= 118 && (r.top + r.height / 2) <= 532,
      tag: el.tagName.toLowerCase(),
    });
  }

  // 2. Collect visible bordered/filled boxes > 120x60 inside Band 3 (HTML + SVG rects)
  const boxes = [];
  const stageRoot = document.querySelector('#band-stage, .band-stage, #stage-main, main') || document.body;

  // HTML boxes
  for (const el of stageRoot.querySelectorAll('div, section, article')) {
    if (inCaption(el) || !visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 120 || r.height <= 60) continue;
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
    const bodyTexts = insideTexts.filter(t => t.cy >= r.top + Math.max(62, r.height * 0.35));
    const hasChildSvg = el.querySelector('svg path, svg circle, svg line, svg rect') !== null;
    boxes.push({
      kind: 'html',
      x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
      textCount: insideTexts.length,
      bodyTextCount: bodyTexts.length,
      hasChildGraphic: hasChildSvg,
      sampleText: insideTexts.slice(0, 2).map(t => t.text).join(' '),
    });
  }

  // SVG rects > 120x60 in Band 3
  for (const rect of stageRoot.querySelectorAll('svg rect')) {
    if (!visible(rect)) continue;
    const r = rect.getBoundingClientRect();
    if (r.width <= 120 || r.height <= 60) continue;
    if (r.width > 1100 && r.height > 380) continue;
    const cy = r.top + r.height / 2;
    if (cy < 118 || cy > 532) continue;
    const cs = getComputedStyle(rect);
    const stroke = cs.stroke || rect.getAttribute('stroke') || 'none';
    const fill = cs.fill || rect.getAttribute('fill') || 'none';
    if (stroke === 'none' && fill === 'none') continue;
    // Skip tiny header bar fills that sit inside a parent card
    const insideTexts = texts.filter(t => !t.isCaption && t.cx >= r.left - 4 && t.cx <= r.right + 4 && t.cy >= r.top - 4 && t.cy <= r.bottom + 4);
    const bodyTexts = insideTexts.filter(t => t.cy >= r.top + Math.max(62, r.height * 0.35));
    // Check if there are meaningful inner graphics (circles, paths, small rects) inside this rect
    let innerGraphics = 0;
    const svg = rect.closest('svg');
    if (svg) {
      for (const g of svg.querySelectorAll('circle, ellipse, polygon, path, line, rect')) {
        if (g === rect || !visible(g)) continue;
        const gr = g.getBoundingClientRect();
        if (gr.width < 4 && gr.height < 4) continue;
        // Must be strictly smaller and centered inside rect body (below top 55px header)
        if (gr.width < r.width * 0.85 && gr.height < r.height * 0.85) {
          const gcx = gr.left + gr.width / 2, gcy = gr.top + gr.height / 2;
          if (gcx >= r.left + 8 && gcx <= r.right - 8 && gcy >= r.top + 58 && gcy <= r.bottom - 8) {
            innerGraphics++;
          }
        }
      }
    }
    boxes.push({
      kind: 'svg-rect',
      x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
      textCount: insideTexts.length,
      bodyTextCount: bodyTexts.length,
      hasChildGraphic: innerGraphics >= 2,
      sampleText: insideTexts.slice(0, 2).map(t => t.text).join(' '),
    });
  }

  // 3. Band 3 visible graphic area / content presence
  let band3Els = 0;
  for (const t of texts) {
    if (!t.isCaption && t.inBand3) band3Els++;
  }
  for (const el of stageRoot.querySelectorAll('svg')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.bottom > 125 && r.top < 525 && r.width > 40 && r.height > 40) {
      // Check if SVG actually has visible child shapes
      for (const ch of el.querySelectorAll('path, rect, circle, ellipse, polygon, text')) {
        if (visible(ch)) { band3Els++; break; }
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
    calc.explicit = { display: (expDisp.textContent || '').trim(), litKeys: keys };
  } else {
    // Heuristic: look for an SVG containing >= 6 single-digit/op texts (keypad) + a numeric display text
    for (const svg of document.querySelectorAll('svg')) {
      if (!visible(svg)) continue;
      const svgTexts = Array.from(svg.querySelectorAll('text')).filter(visible);
      const keyTexts = svgTexts.filter(t => /^[0-9+\-×÷=.%]$/.test((t.textContent || '').trim()));
      if (keyTexts.length >= 6) {
        const dispTexts = svgTexts.filter(t => /^\d[\d.,]*$/.test((t.textContent || '').trim()) && (t.textContent || '').trim().length >= 3);
        const litKeys = [];
        for (const kt of keyTexts) {
          const kr = kt.getBoundingClientRect();
          const kcx = kr.left + kr.width / 2, kcy = kr.top + kr.height / 2;
          // Check if its backing rect has an accent/highlighted fill (non-dark)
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

  return { texts, boxes, band3Els, calc };
})()
"""


async def run_dom_and_sync_checks(bundle_dir: str, step_sec: float = 1.0):
    stage_meta = json.load(open(os.path.join(bundle_dir, 'stage.json'), encoding='utf-8'))
    entry_html = os.path.abspath(os.path.join(bundle_dir, stage_meta.get('entry', 'index.html')))
    duration = float(stage_meta['duration'])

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

    def is_speaking(t: float) -> bool:
        for s, e in speech_intervals:
            if s - 0.35 <= t <= e + 0.35:
                return True
        return False

    browser_bin = find_browser()
    port = 9477
    chrome = subprocess.Popen([
        browser_bin, '--headless=new', '--no-sandbox', '--disable-gpu',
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
            empty_box_streaks = {}  # key -> {'start': t, 'dur': d, 'box': b, 'reported': bool}
            empty_board_start = None
            empty_board_reported = False
            calc_history = []  # (t, display, tuple(litKeys))

            seen_font_fail = set()
            seen_overlap_fail = set()
            seen_word_fail = set()
            seen_end_fail = set()

            t = 0.5
            while t < duration:
                await call('Runtime.evaluate', {'expression': f'window.renderAt({t:.3f});'})
                res = await call('Runtime.evaluate', {'expression': DOM_AUDIT_JS, 'returnByValue': True})
                snap = res.get('result', {}).get('value') or {}
                metrics['frames_audited'] += 1

                texts = snap.get('texts', [])
                boxes = snap.get('boxes', [])
                band3_els = snap.get('band3Els', 0)
                calc = snap.get('calc', {})

                # 1a. Font sizes & words outside caption
                non_cap_words = 0
                non_cap_texts = []
                for tx in texts:
                    if tx['isCaption']:
                        continue
                    non_cap_texts.append(tx)
                    non_cap_words += len(re.findall(r"[A-Za-z0-9₹$%]+", tx['text']))
                    fs = tx['fontSize']
                    fam = tx['fontFamily']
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

                if non_cap_words > 12:
                    bucket = int(t // 5)
                    if bucket not in seen_word_fail:
                        seen_word_fail.add(bucket)
                        failures.append({
                            'check': 'word_count', 'time': round(t, 2), 'ts': fmt_ts(t),
                            'detail': f"{non_cap_words} visible words outside caption (> 12)"
                        })

                # 1b. Overlaps between visible non-caption texts
                for i in range(len(non_cap_texts)):
                    a = non_cap_texts[i]
                    for j in range(i + 1, len(non_cap_texts)):
                        b = non_cap_texts[j]
                        ox = min(a['x'] + a['w'], b['x'] + b['w']) - max(a['x'], b['x'])
                        oy = min(a['y'] + a['h'], b['y'] + b['h']) - max(a['y'], b['y'])
                        if ox > 6 and oy > 6:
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

                # 1d. Empty boxes (> 120x60 with no text inside, or tall card > 140px with empty body & no graphic) for > 1s
                active_empty_keys = set()
                for bx in boxes:
                    is_empty = (bx['textCount'] == 0 and not bx['hasChildGraphic']) or (
                        bx['h'] >= 140 and bx['bodyTextCount'] == 0 and not bx['hasChildGraphic']
                    )
                    if is_empty:
                        key = (bx['kind'], round(bx['x'] / 25), round(bx['y'] / 25), round(bx['w'] / 25), round(bx['h'] / 25))
                        active_empty_keys.add(key)
                        if key not in empty_box_streaks:
                            empty_box_streaks[key] = {'start': t, 'dur': step_sec, 'box': bx, 'reported': False}
                        else:
                            empty_box_streaks[key]['dur'] += step_sec
                            if empty_box_streaks[key]['dur'] > 1.0 and not empty_box_streaks[key]['reported']:
                                empty_box_streaks[key]['reported'] = True
                                st = empty_box_streaks[key]['start']
                                label = f" ({bx['sampleText']!r})" if bx['sampleText'] else ""
                                failures.append({
                                    'check': 'empty_box',
                                    'time': round(st, 2),
                                    'ts': fmt_ts(st),
                                    'detail': f"Empty {bx['kind']} box {bx['w']}x{bx['h']}px{label} in Band 3 with no body text for > 1s"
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
                    if disp and disp != expected_digits:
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

            # ---- PASS 2: Screen-Measured Sync (Band 3 pixel diff around beats & sentences) ----
            async def grab_band3(sec: float) -> np.ndarray:
                await call('Runtime.evaluate', {'expression': f'window.renderAt({sec:.4f});'})
                shot = await call('Page.captureScreenshot', {
                    'format': 'jpeg', 'quality': 85,
                    'clip': {'x': 0, 'y': 120, 'width': 1280, 'height': 410, 'scale': 0.25}
                })
                img = Image.open(io.BytesIO(base64.b64decode(shot['data']))).convert('RGB')
                return np.asarray(img, dtype=np.int16)

            # Check beats (pixel change within [-0.15s, +0.25s] of spoken word)
            for b in beats:
                bt = float(b.get('t', 0.0))
                t_pre = max(0.0, bt - 0.15)
                t_post = min(duration - 0.05, bt + 0.25)
                img_a = await grab_band3(t_pre)
                img_b = await grab_band3(t_post)
                mad = float(np.mean(np.abs(img_b - img_a)))
                metrics['beats_checked'] += 1
                if mad < 0.08:
                    # Also check +0.35s in case fade-in ramp starts slightly after beat t
                    img_c = await grab_band3(min(duration - 0.05, bt + 0.35))
                    mad2 = float(np.mean(np.abs(img_c - img_a)))
                    if mad2 < 0.08:
                        failures.append({
                            'check': 'screen_sync_beat',
                            'time': round(bt, 2),
                            'ts': fmt_ts(bt),
                            'detail': f"Beat {b.get('what', '')!r} ({b.get('line_id', '')}) produced no visible Band 3 pixel change within 0.25s (MAD={mad:.3f})"
                        })

            # Check every spoken sentence (grouped by sentence-ending punctuation in words.json)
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
                img_s = await grab_band3(max(0.0, s_start - 0.1))
                img_m = await grab_band3((s_start + s_end) / 2.0)
                img_e = await grab_band3(min(duration - 0.05, s_end + 0.1))
                mad = max(float(np.mean(np.abs(img_m - img_s))), float(np.mean(np.abs(img_e - img_s))))
                metrics['sentences_checked'] += 1
                if mad < 0.08:
                    failures.append({
                        'check': 'screen_sync_sentence',
                        'time': round(s_start, 2),
                        'ts': fmt_ts(s_start),
                        'detail': f"No Band 3 visual change during sentence at {fmt_ts(s_start)} ({preview!r}..., MAD={mad:.3f})"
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
