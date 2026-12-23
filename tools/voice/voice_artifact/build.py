#!/usr/bin/env python3
"""Build the voice-pages + progress artifact into .cache/voice_artifact/.

Usage: build.py <state.json> [abm <folder that holds course/abm>]
  "abm" builds the private ABM page (slug in PLAYBOOK §9) into .cache/voice_artifact_abm/.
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
ABM = 'abm' in sys.argv[2:3]
COURSE = R + '/course/bfm'
TITLE = 'BFM voice pages: Modules A, B, C and D'
if ABM:
    OUT += '_abm'; COURSE = (sys.argv[3] if len(sys.argv) > 3 else R) + '/course/abm'; TITLE = 'ABM voice pages'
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
        if ABM and 'LOCKED' not in open(s).read(3000):
            continue
        i = SPECIAL.get(os.path.relpath(p, COURSE), os.path.basename(p))
        head = next(l for l in open(s) if l.startswith('# '))
        m = re.search(r'"([^"]+)"', head)
        name = m.group(1) if m else re.split(r'\s·\s*CLASS EDITION', head[2:])[0].split('·', 1)[-1].strip()
        name = re.sub(r'\s*[—-]+\s*Class Script\s*$', '', name)
        parts = len(re.findall(r'^## part_\d+', open(p + '/voice_class.md').read(), re.M))
        out.append([i, name, parts, f])
    return sorted(out, key=lambda x: key(x[0]))

def main():
    state = json.load(open(sys.argv[1]))
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
    les = lessons()
    for i, _, _, f in les:
        shutil.copy(f, f'{OUT}/{i}.html')
        h = open(f).read()
        parts = json.loads(re.search(r'^const PARTS = (.*);$', h, re.M).group(1))
        json.dump([{'file': x['file'], 'section': x['section'], 'text': ' '.join(t['text'] for t in x['turns'])}
                   for x in parts], open(f'{OUT}/{i}.json', 'w'), ensure_ascii=False)
    shutil.copy(H + '/officeros.webp', OUT + '/officeros.webp')
    app = open(H + '/app.js').read().replace('__LESSONS__', json.dumps([l[:3] for l in les])).replace('BFM voice pages: Modules A, B, C and D', TITLE)
    if ABM:
        app = app.replace('BFM voice pages and progress', 'ABM voice pages and progress')
        for a, b in (('International Banking', 'Statistics'), ('Risk Management', 'Human Resource Management'), ('Treasury Management', 'Credit Management'), ('Balance Sheet Management', 'Compliance and Governance')):
            app = app.replace(a, b)
    js = json.dumps(state).replace('<', '\\u003c')
    html = ('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" '
            'content="width=device-width,initial-scale=1">\n<title>' + TITLE + '</title>\n'
            f'<style id="css">{open(H + "/style.css").read()}</style></head>\n<body><div id="root"></div>\n'
            f'<script id="state" type="application/json">{js}</script>\n<script id="app">{app}</script>\n</body></html>\n')
    open(OUT + '/index.html', 'w').write(html)
    print(len(les), 'lessons ->', OUT)

if __name__ == '__main__':
    main()
