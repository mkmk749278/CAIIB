#!/usr/bin/env python3
"""Build the voice-pages + progress artifact into .cache/voice_artifact/.

Usage: build.py <state.json> [abm|abfm|brbl|ppb|rbwm|ieifs|afm [<folder that holds course/<paper>>]]
  a paper name builds that paper's private page (slugs in PLAYBOOK §9) into .cache/voice_artifact_<paper>/.
  state.json = the live tick state. ALWAYS take it from the live artifact first
  (read index.html of slug 8890be13-c503-4cdf-899c-2307549f769c and copy the JSON
  in <script id="state">), or the owner's ticks are lost. Then set "enh" / "vid"
  for lessons Claude finished, and publish_files every file in the folder
  (shared_live "public", artifact_title "BFM voice pages: Modules A, B, C and D").
Lessons: every folder with script_class.md + voice_page_class.html, course order.
"""
import glob, json, os, re, shutil, sys
H = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(os.path.dirname(H)))
OUT = R + '/.cache/voice_artifact'
MODS = {'abm': ('Statistics', 'Human Resource Management', 'Credit Management', 'Compliance and Governance'),
        'abfm': ('The Management Process', 'Advanced Financial Management', 'Valuation, Mergers and Acquisitions', 'Emerging Business Solutions'),
        'ppb': ('General Banking Operations', 'Functions of Banks', 'Banking Technology', 'Ethics in Banks'),  # JAIIB Paper 2: course/jaiib/ppb
        'rbwm': ('Retail Banking', 'Retail Products and Recovery', 'Support Services: Marketing', 'Wealth Management'),  # JAIIB Paper 4
        'ieifs': ('Indian Economic Architecture', 'Economic Concepts Related to Banking', 'Indian Financial Architecture', 'Financial Products and Services'),  # JAIIB Paper 1
        'afm': ('Accounting Principles and Processes', 'Financial Statements and Core Banking Systems', 'Financial Management', 'Taxation and Fundamentals of Costing'),  # JAIIB Paper 3
        'brbl': ('Regulations and Compliance', 'Banking Laws, Part A', 'Banking Laws, Part B', 'Commercial and Other Laws')}
JAIIB = ('ieifs', 'ppb', 'afm', 'rbwm')
PAPER = (sys.argv[2:3] or [''])[0]
if PAPER and PAPER not in MODS:
    sys.exit(f'unknown paper {PAPER}: use ' + ', '.join(MODS))
COURSE = R + '/course/bfm'
TITLE = 'BFM voice pages: Modules A, B, C and D'
if PAPER:
    OUT += '_' + PAPER; COURSE = (sys.argv[3] if len(sys.argv) > 3 else R) + '/course/' + ('jaiib/' if PAPER in JAIIB else '') + PAPER; TITLE = ('JAIIB ' if PAPER in JAIIB else '') + {'ieifs': 'IE & IFS'}.get(PAPER, PAPER.upper()) + ' voice pages'
WAIT = os.environ.get('WAIT', '').split()  # classes the owner should not record yet
NAMES = {('abm', 'C01'): 'Credit: Importance, History, Principles'}
SPECIAL = {'A/A1': 'A01', 'A/A9_incoterms': 'A07', '00_start': '00'}

def key(i):
    m = re.match(r'([0A-D])(\d*)(\w*)', i)
    return ('0ABCD'.index(m.group(1)), int(m.group(2) or (99 if m.group(3) else 0)), m.group(3))  # a revision (AR) comes last

def lessons():
    out = []
    for p in [COURSE + '/00_start'] + sorted(glob.glob(COURSE + '/[ABCD]/*')):
        f, s = p + '/voice_page_class.html', p + '/script_class.md'
        if not (os.path.exists(f) and os.path.exists(s)):
            continue
        if PAPER and not re.search(r'(?mi)^[-*] +\**Status.*\bLOCKED', open(s).read(3000)):  # not 'BLOCKED ACCOUNT' in the text (28 Dec 2026)
            continue
        i = SPECIAL.get(os.path.relpath(p, COURSE), os.path.basename(p))
        head = next(l for l in open(s) if l.startswith('# '))
        m = re.search(r'"([^"]+)"', head)
        name = m.group(1) if m else re.split(r'\s·\s*CLASS EDITION', head[2:])[0].split('·', 1)[-1].strip()
        name = re.sub(r'\s*[—-]+\s*Class Script\s*$', '', name)
        if PAPER:  # file-style headings: take the title out, or use the plan's
            name = re.sub(r'^(Module \w · )?(Lesson )?[A-D]\d+\w* *[·—-] *|^(CAIIB )?AB\w+ (Script|[A-D]\d+)?[^—]*— *|^Module \w · Lesson \w+( *[·—] *|$)|\s*\(r\d\)', '', name).strip()
            if not name or re.match(r'(Class|Lesson) ', name):
                t = re.search(r'^# Title: (.+)$', open(s).read(), re.M)
                name = t.group(1) if t else NAMES.get((PAPER, i), i)
            if i in WAIT:
                name += ' (WAIT: still being polished)'
        parts = len(re.findall(r'^## part_\d+', open(p + '/voice_class.md').read(), re.M))
        out.append([i, name, parts, f])
    return sorted(out, key=lambda x: key(x[0]))

def main():
    state = json.load(open(sys.argv[1]))
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
    les = lessons(); packs = {}
    for i, _, _, f in les:
        h = open(f).read()
        parts = json.loads(re.search(r'^const PARTS = (.*);$', h, re.M).group(1))
        parts = [{'file': x['file'], 'section': x['section'], 'text': ' '.join(t['text'] for t in x['turns'])} for x in parts]
        if PAPER:  # one file per module (A.json …): a paper has up to 324 files otherwise
            packs.setdefault(i[0], {})[i] = parts
        else:
            shutil.copy(f, f'{OUT}/{i}.html')
            json.dump(parts, open(f'{OUT}/{i}.json', 'w'), ensure_ascii=False)
    for m, d in packs.items():
        json.dump(d, open(f'{OUT}/{m}.json', 'w'), ensure_ascii=False, indent=0)
    shutil.copy(H + '/officeros.webp', OUT + '/officeros.webp')
    app = open(H + '/app.js').read().replace('__LESSONS__', json.dumps([l[:3] for l in les])).replace('BFM voice pages: Modules A, B, C and D', TITLE)
    if PAPER:
        app = app.replace('BFM voice pages and progress', TITLE + ' and progress')
        for a, b in (("fetch(id+'.json').then(function(r){return r.json()}).then(function(j){cache[id]=j;render()}",
                      "fetch(id[0]+'.json').then(function(r){return r.json()}).then(function(j){for(var q in j)cache[q]=j[q];render()}"),
                     ("var f=el('a','full','Open the full voice page ›');f.href=id+'.html';p.appendChild(f);", ''),
                     ('Could not load. Open the full page below.', 'Could not load. Close the lesson and open it again.')):
            assert app.count(a) == 1, a
            app = app.replace(a, b)
        for a, b in zip(('International Banking', 'Risk Management', 'Treasury Management', 'Balance Sheet Management'), MODS[PAPER]):
            app = app.replace('· ' + a, '· ' + b)
    js = json.dumps(state).replace('<', '\\u003c')
    html = ('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" '
            'content="width=device-width,initial-scale=1">\n<title>' + TITLE.replace('&', '&amp;') + '</title>\n'
            f'<style id="css">{open(H + "/style.css").read()}</style></head>\n<body><div id="root"></div>\n'
            f'<script id="state" type="application/json">{js}</script>\n<script id="app">{app}</script>\n</body></html>\n')
    open(OUT + '/index.html', 'w').write(html)
    print(len(les), 'lessons ->', OUT)

if __name__ == '__main__':
    main()
