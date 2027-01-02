#!/usr/bin/env python3
"""A class video through an open Gemini chat (2 Jan 2027: 22 videos waited while the page of Gemini 3 on GitHub was empty).
Gemini writes only the boards, as a list tied to numbered sentences; this file turns them into the whole bundle, so there is no zip, no timing by
hand and no preflight for Gemini. Used by tools/gemini/chat_lane.py; the bundle then goes the usual road (stage_outbox -> bridge -> round_check).
  python3 tools/stage/boards_job.py ask ABM_A13 words.json            the request
  python3 tools/stage/boards_job.py build ABM_A13 r1 answer.md words.json out.zip"""
import io, json, os, re, sys, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ids
ROOT = ids.ROOT
MODEL = 'ABM_C26'  # a finished class whose drawing code has every later repair
LONG = {'heading': 44, 'big': 16, 'fact': 42, 'row': 50, 'line': 60, 'answer': 46, 'step': 40, 'label': 18, 'branch': 32}


def sentences(w):
    """[{n, s, e, text, words}] and, after a sentence, its pause."""
    out, cur = [], []
    for i, x in enumerate(w['words']):
        cur.append(x); nx = w['words'][i + 1] if i + 1 < len(w['words']) else None
        if not nx or nx['line_id'] != x['line_id'] or re.search(r'[.?!]["\u201d\u2019\']?$', x['word']):
            out.append(dict(n=len(out) + 1, s=cur[0]['start'], e=cur[-1]['end'], text=' '.join(y['word'] for y in cur), words=cur)); cur = []
    for h in w.get('holds') or []:
        near = [q for q in out if q['e'] <= h['start'] + 0.3]
        if near: near[-1]['hold'] = h
    return out


def ask(i, w):
    S = sentences(w); rows = []
    for q in S:
        rows.append(f"{q['n']}. {q['text']}")
        if q.get('hold'): rows.append(f"   *** PAUSE of {q['hold']['dur']:.0f} seconds: the student works. The answer may not be on the board before sentence {q['n'] + 1}. ***")
    return f"""# Boards for the class video {i}

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `{ids.script(i)}`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

## The look
Dark background, one idea at a time, large and simple. The board builds up: a new line comes with the sentence that says it, and the earlier lines stay.
No people, rooms, decoration or captions. Never copy a sentence; write its key words or its figure. No filler ("Follow the board", "Listen", "Key point").
Every figure, date and name must be what the voice says at that sentence. Write ₹ 1.40 crore, not ₹1.40 Cr; "20 October", not "20 Oct".

## What to answer
One file with a short first line and then ONE ```json block: a list of scenes in the order of the sentences. Each scene has "kind" and "heading" (up to {LONG['heading']} letters).
Every line on a board is a pair [sentence number, text]. If a line belongs to a word in the middle of a sentence write ["12:word", text].

- `"cards"`: 1 to 3 cards side by side, for things to compare or a small story. Each card: "big" (up to {LONG['big']} letters), "tone", "facts": 1 to 3 pairs, each up to {LONG['fact']} letters. Optional "foot": one pair.
- `"list"`: 2 to 4 rows, for steps, conditions, names. "rows": pairs, up to {LONG['row']} letters.
- `"sum"`: a worked sum without a pause. "given": one pair with the figures; "steps": 1 to 4 pairs, each one step with its result, up to {LONG['step']} letters, like "40 × 2% = 0.80 crore".
- `"question"`: every time the student must answer, with or without a pause, sums included. "lines": 1 to 4 pairs, first the figures he needs, last the question itself (up to {LONG['line']} letters each);
  "answer": 1 to 5 pairs that begin AFTER the pause, each one step or one fact, up to {LONG['answer']} letters.
- `"map"`: the closing mind map of the class. "center" (up to 12 letters), "branches": up to 4, each {{"label": up to {LONG['label']} letters, "ask": [sentence, "question"] if the voice asks first, "tell": [sentence, "the answer"]}}.
- `"end"`: the homework or the last words of the story. "title", "lines": pairs. The OfficerOS card on the last sentence is added by us.

- `"table"`: whenever the voice reads a table, columns or rows of figures, or says "on the board" about them. "head": ["Month", "1", "2", "Total"], "rows": 2 to 8 pairs [sentence, ["X (₹ lakh)", "2", "4", "6"]], at most 8 short cells; a total spoken later: ["13", "30"] in place of the cell.
- `"scatter"`: dots on two axes. "x", "y": the names of the axes; "dots": up to 4 of {{"at": sentence, "shape": "rising" | "falling" | "cloud" | "flat" | "u" | "outlier"}} or {{"at": sentence, "pts": [[0.1, 0.2], …]}} (each from 0 to 1), one replaces the other; "rows": 1 to 4 pairs beside them, up to 40 letters.
- `"bell"`: the normal curve, for Z, tails, areas and intervals. "marks": [sentence, z, "label under the line"]; "shade": [sentence, from z, to z, "6.68%"]; "rows": 1 to 5 pairs beside it, up to 40 letters.

"tone" is "gold", "teal" or "coral" (coral for a danger, a trap or a wrong answer).

```json
[
 {{"kind": "cards", "heading": "Two Borrowers, One Amount", "cards": [
   {{"big": "Tukaram", "tone": "coral", "facts": [[6, "Loan to buy yarn"], [7, "Bought two flats in Pune"]]}},
   {{"big": "Sadanand", "tone": "teal", "facts": [[8, "A flood took his stock"]]}}]}},
 {{"kind": "question", "heading": "Your Turn: Two Dates", "lines": [[91, "NPA: 15 May"], [92, "Notice: 18 July (31 days)"], [93, "Finish by? First reply until?"]],
   "answer": [[95, "Finish by 15 November"], [96, "13 days in July + 8 = 8 August"]]}}
]
```

## Before you save, check
1. Every sentence from 1 to {len(S)} has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small. The question itself takes two lines at most; an answer in the map at most 32 letters.
6. Each line belongs to the sentence that says it: never two lines on one sentence when the voice says the second one later.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
""" + '\n'.join(rows)


RISE = [[.08, .1], [.2, .24], [.3, .27], [.42, .45], [.55, .52], [.66, .69], [.78, .75], [.92, .93]]
SHAPES = dict(rising=RISE, falling=[[a, round(1 - b, 2)] for a, b in RISE], flat=[[k / 10, .45] for k in range(1, 10)], u=[[k / 10, round(.1 + 3.4 * (k / 10 - .5) ** 2, 3)] for k in range(1, 10)],
              cloud=[[.1, .35], [.18, .7], [.28, .15], [.35, .55], [.45, .85], [.5, .3], [.6, .62], [.68, .2], [.75, .9], [.85, .5], [.92, .78], [.4, .1]],
              outlier=[[.1, .2], [.17, .33], [.25, .22], [.3, .4], [.38, .3], [.2, .12], [.9, .95, 1]])


def scenes(answer, w):
    """Gemini's list -> (scenes in our own form, what is wrong). Raises ValueError when it cannot be used at all."""
    m = re.findall(r'```(?:json)?\s*(\[.*?\])\s*```', answer, re.S) or re.findall(r'(\[\s*\{.*\}\s*\])', answer, re.S)
    if not m: raise ValueError('no ```json list of scenes in the answer')
    try: L = json.loads(max(m, key=len))
    except json.JSONDecodeError as e: raise ValueError(f'the JSON does not open: {e}')
    S = sentences(w); N = len(S); bad = []; used = {}

    def at(x, where):
        n, _, word = str(x).partition(':')
        n = int(re.sub(r'\D', '', n) or 0)
        if not 1 <= n <= N: raise ValueError(f'{where}: there is no sentence {x}')
        q = S[n - 1]; used.setdefault(n, 0); used[n] += 1
        if word:
            hit = [y for y in q['words'] if re.sub(r'\W', '', y['word']).lower() == re.sub(r'\W', '', word).lower()]
            if hit: return n, round(hit[0]['start'], 2)
            bad.append(f'sentence {n} has no word "{word}"')
        return n, round(q['s'], 2)

    def pairs(v, where, most):
        if v and not isinstance(v[0], list): v = [v]
        r = []
        for p in v or []:
            if not (isinstance(p, list) and len(p) == 2): raise ValueError(f'{where}: a line must be [sentence, text]')
            n, t = at(p[0], where); txt = str(p[1]).strip()
            if len(txt) > most: bad.append(f'{where}: "{txt}" has {len(txt)} letters, room for {most}')
            if r and t <= r[-1][1]: t = round(r[-1][1] + 0.6, 2)  # two lines on one sentence come one after the other
            r.append((n, t, txt))
        return r

    out = []
    for k, x in enumerate(L, 1):
        kind, head = x.get('kind'), str(x.get('heading') or x.get('title') or ''); where = f'scene {k} ({head})'; tone = x.get('tone') or 'gold'
        y = dict(kind={'sum': 'calcSum', 'map': 'mindMap'}.get(kind, kind), heading=head)
        if len(head) > LONG['heading']: bad.append(f'{where}: the heading is too long')
        if kind == 'cards':
            y['cards'] = []
            for c in x.get('cards') or []:
                f = pairs(c.get('facts'), where, LONG['fact'])
                if not f: raise ValueError(f'{where}: a card without facts')
                d = dict(t=f[0][1], label='', big=str(c.get('big', '')), tone=c.get('tone') or 'neutral', sub=f[0][2])
                for j, (_, t, s) in enumerate(f[1:4], 2): d[f'sub{j}'] = s; d[f'sub{j}At'] = t
                y['cards'].append(d)
            if not 1 <= len(y['cards']) <= 4: raise ValueError(f"{where}: {len(y['cards'])} cards")
            if x.get('foot'): f = pairs(x['foot'], where, 56)[0]; y['foot'] = dict(t=f[1], text=f[2], tone='gold')
            first = min(c['t'] for c in y['cards'])
        elif kind == 'list':
            r = pairs(x.get('rows'), where, LONG['row'])
            if not 1 <= len(r) <= 5: raise ValueError(f'{where}: {len(r)} rows')
            y['items'] = [dict(t=t, text=s, tone=('gold', 'teal', 'coral', 'gold', 'teal')[j] if not x.get('tone') else tone) for j, (_, t, s) in enumerate(r)]; first = r[0][1]
        elif kind == 'sum':
            g = pairs(x.get('given'), where, LONG['row']); r = pairs(x.get('steps'), where, LONG['step'])
            if not r or len(r) > 5: raise ValueError(f'{where}: {len(r)} steps')
            if g: y['given'] = dict(t=g[0][1], text=g[0][2], **({'cues': [dict(t=t, text=s) for _, t, s in g[1:]]} if g[1:] else {}))
            y['steps'] = [dict(t=t, text=s, tone='gold' if j == len(r) - 1 else 'teal') for j, (_, t, s) in enumerate(r)]; first = (g or r)[0][1]
        elif kind == 'question':
            q = pairs(x.get('lines'), where, LONG['line']); a = pairs(x.get('answer'), where, LONG['answer'])
            if not q or not a or len(q) > 5: raise ValueError(f'{where}: {len(q)} lines and {len(a)} answers')
            for j, (_, t, s) in enumerate(q, 1): y['question' + (str(j) if j > 1 else '')] = s; y.update({f'question{j}At': t} if j > 1 else {})
            holds = [S[n - 1]['hold'] for n in range(q[0][0], a[0][0]) if S[n - 1].get('hold')]
            if holds:
                h = holds[-1]; y['hold'] = dict(start=h['start'], end=round(h['start'] + h['dur'], 2), dur=h['dur'])
                if a[0][1] < y['hold']['end']: bad.append(f'{where}: an answer stood before the end of the pause; moved'); a[0] = (a[0][0], round(y['hold']['end'] + 0.1, 2), a[0][2])
            y.update(revealAt=a[0][1], answer=a[0][2], answerTone=tone); first = q[0][1]
            if a[1:]: y['aCues'] = [dict(t=t, text=s) for _, t, s in a[1:6]]
        elif kind == 'map':
            y.update(kind='mindMap', center=str(x.get('center') or 'Today')[:14], branches=[]); ts = []
            for b in (x.get('branches') or [])[:4]:
                tell = pairs(b.get('tell'), where, LONG['branch'])[0]; d = dict(t=tell[1], label=str(b.get('label', '')), body=tell[2], tone=b.get('tone') or ('gold', 'teal', 'coral', 'teal')[len(y['branches'])])
                if b.get('ask'): q = pairs(b['ask'], where, LONG['branch'])[0]; d.update(ask=q[2], askAt=q[1]); ts.append(q[1]); hn = q[0]
                ts.append(tell[1]); y['branches'].append(d)
            if not ts: raise ValueError(f'{where}: no branches')
            first = min(ts); y['doneAt'] = max(ts)
            h = [q['hold'] for q in S if q.get('hold') and first <= q['hold']['start'] <= max(ts)]
            if h: y['hold'] = dict(start=h[0]['start'], end=round(h[0]['start'] + h[0]['dur'], 2), dur=h[0]['dur'])
        elif kind == 'table':
            r = []
            for p in x.get('rows') or []:
                if not (isinstance(p, list) and len(p) == 2 and isinstance(p[1], list)): raise ValueError(f'{where}: a row of a table must be [sentence, [cells]]')
                t = at(p[0], where)[1]
                if r and t <= r[-1]['t']: t = round(r[-1]['t'] + 0.6, 2)
                r.append(dict(t=t, tone=('gold', 'teal', 'coral')[len(r) % 3], cells=[[at(c[0], where)[1], str(c[1])] if isinstance(c, list) else str(c) for c in p[1]]))
            if not 1 <= len(r) <= 8 or max(len(q['cells']) for q in r) > 9: raise ValueError(f'{where}: a table has 1 to 8 rows of at most 9 cells')
            y.update(rows=r, **({'head': [str(c) for c in x['head']]} if x.get('head') else {})); first = min(q['t'] for q in r)
        elif kind in ('scatter', 'bell'):
            r = pairs(x.get('rows'), where, 40)
            if not 1 <= len(r) <= 5: raise ValueError(f'{where}: {len(r)} rows')
            y['steps'] = [dict(t=t, text=s, tone=('gold', 'teal', 'coral')[j % 3]) for j, (_, t, s) in enumerate(r)]; first = r[0][1]
            if kind == 'bell':
                M = [dict(t=at(m[0], where)[1], z=float(m[1]), text=str(m[2])) for m in x.get('marks') or []]; H = [dict(t=at(m[0], where)[1], a=max(-3.3, float(m[1])), b=min(3.3, float(m[2])), text=str(m[3]), tone='teal', ty=0.3) for m in x.get('shade') or []]
                first = min([first] + [m['t'] for m in M + H]); y['bell'] = dict(t=first, marks=M, shade=H)
            else:
                D = [dict(t=at(d['at'], where)[1], pts=d.get('pts') or SHAPES[d['shape']], tone=('teal', 'gold', 'coral', 'teal')[j % 4]) for j, d in enumerate(x.get('dots') or [])]
                if not D: raise ValueError(f'{where}: no dots')
                for a, b in zip(D, D[1:]): a['to'] = b['t']
                first = min([first] + [d['t'] for d in D]); y['scatter'] = dict(t=first, x=str(x.get('x') or 'X'), y=str(x.get('y') or 'Y'), sets=D)
        elif kind == 'end':
            r = pairs(x.get('lines'), where, 60)
            if not r: raise ValueError(f'{where}: no lines')
            y = dict(kind='safeEnd', title=head or 'Before the Next Class', body=r[0][2], cues=[dict(t=t, text=s) for _, t, s in r[1:]], tone='gold'); first = r[0][1]
        else: raise ValueError(f'{where}: the kind "{kind}" is not known')
        y['t0'] = first; out.append(y)
    out.sort(key=lambda y: y['t0'])
    for a, b in zip(out, out[1:]):
        if b['t0'] - a['t0'] < 0.5: bad.append(f"two scenes at {a['t0']}: {a.get('heading')} and {b.get('heading')}")
    last = S[-1]['s']
    out = [y for y in out if y['t0'] < last - 0.2] + [dict(kind='safeEnd', isBrand=True, t0=last, sub2At=round(last + 1.5, 2), tone='gold')]
    out[0]['t0'] = 0
    for j, y in enumerate(out):
        y['t1'] = out[j + 1]['t0'] if j + 1 < len(out) else w['duration']
        h = next((q['hold'] for q in S if q.get('hold') and y['t0'] <= q['hold']['start'] < y['t1']), None)
        if h and 'hold' not in y: y['hold'] = dict(start=h['start'], end=round(h['start'] + h['dur'], 2), dur=h['dur'])
    bare = [n for n in range(1, N) if n not in used and n + 1 not in used and n + 2 not in used]
    if len(bare) > N * 0.3: raise ValueError(f'{len(bare)} of {N} sentences have nothing new on the board: {bare[:40]}')
    bad += [f'sentence {n}: nothing new for three sentences' for n in bare]
    return out, bad


def build(i, answer, w):
    """-> (bytes of the zip, what is left to mend)."""
    out, bad = scenes(answer, w); src = os.path.join(ROOT, 'video/stage', MODEL); low, mlow = i.lower(), MODEL.lower()
    f = {}
    for d, _, names in os.walk(src):
        rel = os.path.relpath(d, src)
        if rel.split(os.sep)[0] in ('chapters', 'data', 'fonts'): continue
        for n in names:
            if n in ('package.json', 'package-lock.json') or n.endswith(('.png', '.md')): continue
            p = os.path.normpath(os.path.join(rel, n)); f[p.replace(mlow, low)] = open(os.path.join(d, n), encoding='utf-8').read().replace(MODEL, i).replace(mlow, low)
    import bell, draw  # the curve, the dots and the table
    f['shared.js'] = draw.into(bell.into(f['shared.js']))
    title = re.sub(r'^# *', '', open(os.path.join(ROOT, ids.script(i)), encoding='utf-8').readline()).strip()
    page = f'{low}_full.html'; h = f[page]
    h = re.sub(r'<title>.*?</title>', lambda _: f'<title>{i}</title>', h); h = re.sub(r'DURATION = [\d.]+', f"DURATION = {w['duration']}", h)
    parts = [out[k:k + 12] for k in range(0, len(out), 12)]
    h = re.sub(r'(<script src="chapters/ch\d+\.js"></script>\n)+', ''.join(f'<script src="chapters/ch{k}.js"></script>\n' for k in range(1, len(parts) + 1)), h)
    f[page] = re.sub(r'c <= \d+', f'c <= {len(parts)}', h)
    for k, p in enumerate(parts, 1): f[f'chapters/ch{k}.js'] = f'window.{i}_CHAPTERS = window.{i}_CHAPTERS || {{}};\nwindow.{i}_CHAPTERS[{k}] = {json.dumps(p, ensure_ascii=False, indent=2)};\n'
    f['stage.json'] = json.dumps(dict(id=i, look='room', audio=f'{ids.drv(i)}/stage/master.wav', script=ids.script(i), entry=page, duration=w['duration'], fps=30, width=1280, height=720), indent=2)
    caps = []
    for q in sentences(w):
        for k in range(0, len(q['words']), 6): c = q['words'][k:k + 6]; caps.append(dict(s=c[0]['start'], e=c[-1]['end'], t=' '.join(y['word'] for y in c)))
    f[f'data/{low}_captions.js'] = f'window.{i}_CAPTIONS = {json.dumps(caps, ensure_ascii=False)};\n'; f[f'data/{low}_words.json'] = json.dumps(w, ensure_ascii=False)
    f['BOARDS.md'] = f'# {title}\n\nBuilt from Gemini\'s list of boards (tools/stage/boards_job.py).\n\n' + ('\n'.join('- ' + b for b in bad) or 'Nothing to mend by the first look.') + '\n'
    z = io.BytesIO()
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as o:
        for n in sorted(f): o.writestr(n, f[n])
    return z.getvalue(), bad


if __name__ == '__main__':
    if sys.argv[1] == 'ask': print(ask(sys.argv[2], json.load(open(sys.argv[3]))))
    else:
        b, bad = build(sys.argv[2], open(sys.argv[4]).read(), json.load(open(sys.argv[5]))); open(sys.argv[6], 'wb').write(b); print('\n'.join(bad), f'\n{len(b)} bytes')
