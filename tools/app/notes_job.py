#!/usr/bin/env python3
"""The notes of a class, written by a Gemini from the class's own words, tested here, then made into both PDFs by notes.py (PLAYBOOK §6).

  python3 tools/app/notes_job.py bfm/A05 …          request NOTES_BFM_A05 in Drive _gemini/handoff/ for each (--again: a second time, --show: only print)
  python3 tools/app/notes_job.py pull [bfm/A05 …]   fetch the answers, test them, put the good ones beside the script as notes.json and build the PDFs (no push)
What the tests say under LOOK is for Claude: a figure that stands nowhere in the class script, a sum that does not come out. Then notes.py <class> --push."""
import json, pathlib, re, subprocess, sys, tempfile
R = pathlib.Path(__file__).resolve().parents[2]; sys.path[:0] = [str(R / 'tools/app'), str(R / 'tools/gemini')]; import quiz_job
TEXT = """# Write the notes of one class: {name} · class {cls}: {title} · {{now}}

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   (its first line: "Answer them on paper first. The next page has the answers."), "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
4. **Letters are large, so a page holds little.** Together the blocks of one page hold at most 95 words (a page with a picture or a sum at most 70). Split an idea rather than fill a page.
   Each page has a heading of at most 30 letters that says the idea ("TT sits next to the market"), not a label ("Concept 1").
5. Sums: a basic calculator only. KEYS go from left to right, one number or sign a key, and must give exactly the answer written. Money as ₹34,10,876, dollars as 40,000 dollars or USD 40,000.
6. Every trap block names the wrong idea and why it is wrong. At least three in the notes.

## The form: one JSON file, exactly like the example below
Blocks you may use (each is one object in "b"): {{"p": "text"}} · {{"key": "the one line to remember"}} · {{"trap": "text"}} · {{"head": ["…","…"], "row": [["…","…"], …]}} a table of two or three columns, 3 to 7 rows ·
{{"map": {{"root": "…", "arms": [["name", ["leaf", …]], …]}}}} 4 or 6 arms, 2 or 3 leaves each, a leaf at most 8 words · {{"sides": [["small line", "Big words", "text"], ["…", "…", "…"]]}} two things against each other ·
{{"rungs": [["name", "figure or word", "why"], …], "mid": 2}} a ladder or an order, top first, 3 to 6 rungs ("mid" = the number of the rung in the middle, counted from 0; leave it out if there is none) ·
{{"calc": {{"t": "what we work out", "keys": ["85.40","×","0.9995","="], "a": "85.3573", "note": "only if needed"}}}} · {{"steps": [["Step", "what to do"], …]}} · {{"ask": ["…", …]}} numbered questions or answers · {{"gaps": [["question", "short answer"], …]}}
**Two stars** make words bold. Inside a text use only ’ “ ” as quote marks, never the straight one. "at" is the second of the video where the idea begins, taken from the lines below. "line" on top: at most 12 words, what the reader can do after this class. "title": at most 45 letters.
"id": "{cls}", "video" and "rule" exactly as: {fixed}

Save it as **from_gemini.md** in this folder: the JSON and nothing else before it; under it a line "MODEL:" with which Gemini and model you are, and a line "DOUBTS:" with anything in the class you think is wrong.
Write it yourself, page by page; do not write a program for it. Before you save, read each page as the student: is it clear without the video? Is each sum right, key by key? Is every important point of the class there?

## The example: another class, as it should look (do not copy its words)
{example}

## The words of this class: [second] line
{lines}
"""
def folder(x):
    s, i = x.split('/'); d = R / quiz_job.PATH[s] / i[0] / i
    return d if (d / 'script_class.md').exists() else R / quiz_job.PATH[s] / {'A01': 'A/A1', 'A07': 'A/A9_incoterms', '00': '00_start'}[i]
def stage(x): s, i = x.split('/'); return R / 'video/stage' / (i if s == 'bfm' else f'{s.upper()}_{i}')
def video(x): s, i = x.split('/'); return next((k.get('v') for k in json.loads((R / 'app/android/app/src/main/assets/content.json').read_text())['classes'] if k['id'] == i), None) if s == 'bfm' else None
def script(x): return (folder(x) / 'script_class.md').read_text(encoding='utf-8')
def fixed(x):
    return {k: v for k, v in (('video', video(x)), ('rule', 'Rules as at 31 December 2026')) if v}
def build(x):
    s, i = x.split('/'); W = json.loads(next((stage(x) / 'data').glob('*_words.json')).read_text())['words']; at = {}
    for w in W: at.setdefault(w['line_id'], w['start'])
    L = [re.sub(r'\s+', ' ', l) for l in script(x).split('\n') if re.match(r'^[A-Z]{1,2}\d+\w* ·', l) or l.startswith('## ')]; L = [l if l[0] == '#' else f"[{int(at[l.split(' ·')[0]])}] {l.split('· ', 1)[1]}" for l in L if l[0] == '#' or l.split(' ·')[0] in at]
    assert len(L) > 30, (x, len(L)); ex = re.sub(r'"video": "[^"]*"', '"video": "…"', (R / 'course/bfm/A/A1/notes.json').read_text())
    return f'NOTES_{s.upper()}_{i.upper()}', TEXT.format(name=quiz_job.NAME[s], cls=i, title=quiz_job.titles().get(x, i), fixed=json.dumps(fixed(x), ensure_ascii=False), example=ex, lines='\n'.join(L))
def texts(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict): yield from (t for k, v in o.items() if k not in ('video', 'id', 'at') for t in texts(v))
    elif isinstance(o, list): yield from (t for v in o for t in texts(v))
def keys(K):
    """What a basic calculator shows: left to right, no × before +."""
    v, op = None, None
    for k in K:
        k = k.strip(); n = re.fullmatch(r'[₹]?([\d,]*\.?\d+)(%?)', k)
        if n:
            y = float(n[1].replace(',', '')); y = y / 100 if n[2] else y; v = y if v is None or op is None else {'+': v + y, '−': v - y, '-': v - y, '×': v * y, '÷': v / y if y else 0}[op]; op = None
        elif k in '+−-×÷': op = k
        elif k == '√': v = v ** .5
        elif k == '=': pass
        else: return None
    return v
def check(x, N):
    bad, look = [], []; f = re.sub(r'(?<=\d),(?=\d)', '', script(x)); K = {'p', 'key', 'trap', 'row', 'map', 'sides', 'rungs', 'calc', 'steps', 'ask', 'gaps'}
    if not 8 <= len(N['pages']) <= 18: bad.append(f"{len(N['pages'])} pages")
    end = json.loads((next((stage(x) / 'data').glob('*_words.json'))).read_text())['words'][-1]['end']
    for n, p in enumerate(N['pages'], 1):
        if not p.get('b') or any(len(set(b) & K) != 1 or set(b) - K - {'head', 'mid', 'from'} for b in p['b']): bad.append(f'page {n}: a block that is not known'); continue
        if n > 1 and not 0 <= p.get('at', -1) < end: bad.append(f'page {n}: no right second')
        for b in p['b']:
            if 'calc' in b:
                v = keys(b['calc']['keys']); a = re.search(r'[\d,]*\.?\d+', b['calc']['a'].replace('₹', '')); y = float(a[0].replace(',', '')) if a else None; d = len(a[0].split('.')[1]) if a and '.' in a[0] else 0
                if v is None or y is None or all(abs(v * m - y) > .51 * 10 ** -d + 1e-9 for m in (1, -1, 100)): look.append(f"page {n}: {' '.join(b['calc']['keys'])} gives {v}, written {b['calc']['a']}")
    if 'map' not in N['pages'][0]['b'][0]: bad.append('no map on page 1')
    if 'gaps' not in N['pages'][-1]['b'][-1]: bad.append('no last page to cover and say')
    sums = [b['calc']['a'] for p in N['pages'] for b in p['b'] if 'calc' in b]
    for t in texts(N):
        if '—' in t or '–' in t: bad.append('a dash: ' + t[:60])
        for g in re.findall(r'\d[\d,]*(?:\.\d+)?', t):
            z = g.replace(',', '').rstrip('.')
            if len(z) > 1 and z not in f and not any(z in a.replace(',', '') for a in sums): look.append(f'figure {g}: {t[:90]}')
    return bad, list(dict.fromkeys(look))
if __name__ == '__main__':
    import handoff; a = [x for x in sys.argv[1:] if x[0] != '-']
    if '--show' in sys.argv: [print(build(x)[1]) for x in a]; sys.exit()
    if a[0] == 'pull':
        d = R / '.cache/notes_in'; d.mkdir(parents=True, exist_ok=True); handoff.drive('rclone', 'copy', 'gd:_gemini/handoff', str(d), '--include', 'NOTES_*/from_gemini*', '--transfers', '8')
        for q in sorted(d.iterdir()):
            s, i = q.name.split('_')[1:]; s = s.lower(); x = next(y for y in quiz_job.titles() if y.lower() == f'{s}/{i}'.lower()); g = max(q.glob('from_gemini*'), key=lambda p: p.stat().st_mtime, default=None)
            if not g or len(a) > 1 and x not in a or (folder(x) / 'notes.json').exists() and len(a) == 1: continue
            t = handoff.text(g) if hasattr(handoff, 'text') else g.read_text(encoding='utf-8-sig')
            try: N, e = json.JSONDecoder().raw_decode(re.sub(r'\\(?=[*_\[\]&#~<>.+-])', '', t[t.index('{'):]))
            except ValueError as er: print(x, 'NOT JSON', er); continue
            N.update(id=x.split('/')[1], **fixed(x)); bad, look = check(x, N); f = folder(x) / 'notes.json'; f.write_text(re.sub(r'\n {5,}', ' ', json.dumps(N, ensure_ascii=False, indent=1)) + '\n', encoding='utf-8')
            r = subprocess.run([sys.executable, str(R / 'tools/app/notes.py'), x], capture_output=True, text=True); print(x, len(N['pages']), 'pages', 'BAD ' + ' · '.join(bad) if bad else 'form fine', r.stderr.strip().replace('\n', ' · ')); print(*('   LOOK ' + l for l in look), sep='\n', end='\n' if look else '')
        sys.exit()
    have = handoff.drive('rclone', 'lsf', '--dirs-only', 'gd:_gemini/handoff').split(); d = pathlib.Path(tempfile.mkdtemp()); n = 0
    for x in a:
        k, t = build(x)
        if k + '/' in have and '--again' not in sys.argv: print(k, 'asked before'); continue
        (d / k).mkdir(); (d / k / 'to_gemini.md').write_text(t.replace('{now}', handoff.ist()) + handoff.WAKE, encoding='utf-8'); n += 1
    if n: handoff.drive('rclone', 'copy', str(d), 'gd:_gemini/handoff', '--transfers', '8')
    print(n, 'sent')
