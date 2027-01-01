#!/usr/bin/env python3
"""Voice studio: ONE private page for every course, subject, module and class (28 Dec 2026; replaces the eight voice pages).

  python3 tools/voice/studio/build.py        -> .cache/voice_studio/  (then publish_files with the slug in PLAYBOOK §9)
A new course or subject = one entry in courses.json (id, short, name, path, drive, modules). No page code.
The owner's ticks live in the page's own database (collection `ticks`, document `<subject>.<class>`:
{p:{"1":<ms recorded>}, rec, enh, vid}), so a rebuild never touches them. Claude reads / sets them with db_list / db_write.
A class whose Status line is not LOCKED is listed as "being finished", without its text. (BFM's older scripts have no such line.)
"""
import glob, json, os, re, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(os.path.dirname(H))); OUT = R + '/.cache/voice_studio'
SPECIAL = {'bfm:A/A1': 'A01', 'bfm:A/A9_incoterms': 'A07', 'bfm:00_start': '00'}
NAMES = {'abm.C01': 'Credit: Importance, History, Principles'}

def key(i):
    m = re.match(r'([0A-Z])(\d*)(\w*)', i)
    return (m[1], int(m[2] or (99 if m[3] else 0)), m[3])   # a revision class (AR) comes last

def title(s, i, sid):
    head = next(l for l in s.splitlines() if l.startswith('# ')); m = re.search(r'"([^"]+)"', head)
    n = m[1] if m else re.split(r'\s·\s*CLASS EDITION', head[2:])[0].split('·', 1)[-1].strip()
    n = re.sub(r'\s*[—-]+\s*Class Script\s*$', '', n)
    if sid != 'bfm':
        n = re.sub(r'^(Module \w · )?(Lesson )?[A-Z]\d+\w* *[·—-] *|^(CAIIB )?AB\w+ (Script|[A-D]\d+)?[^—]*— *|^Module \w · Lesson \w+( *[·—] *|$)|\s*\(r\d\)', '', n).strip()
        if not n or re.match(r'(Class|Lesson) ', n):
            t = re.search(r'^# Title: (.+)$', s, re.M); n = t[1] if t else NAMES.get(f'{sid}.{i}', i)
    return n

def main():
    cat = json.load(open(H + '/courses.json')); vids = json.load(open(R + '/tools/youtube/schedule.json'))['videos']
    shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/text')
    for c in cat['courses']:
        for s in c['subjects']:
            base = f"{R}/{s.pop('path')}"; sid = s['id']; mods = {m: [] for m in s['modules']}; text = {m: {} for m in mods}
            for p in glob.glob(base + '/00_start') + glob.glob(base + '/[A-Z]/*/'):
                p = p.rstrip('/'); f = p + '/script_class.md'
                if not os.path.exists(f): continue
                src = open(f).read(); i = SPECIAL.get(f'{sid}:{os.path.relpath(p, base)}', os.path.basename(p)); v = p + '/voice_page_class.html'
                ready = sid == 'bfm' or re.search(r'(?mi)^[-*] +\**Status.*\b(?:LOCKED|READY TO RECORD)', src[:3000])   # not 'BLOCKED ACCOUNT' in the text
                row = {'id': i, 'name': title(src, i, sid), 'n': []}
                if ready:
                    assert os.path.exists(v), f'no voice page: {p}'
                    parts = [' '.join(t['text'] for t in x['turns']) for x in json.loads(re.search(r'^const PARTS = (.*);$', open(v).read(), re.M)[1])]
                    assert parts and all(parts), p
                    row['n'] = [len(x) for x in parts]; text[i[0]][i] = parts
                if sid == 'bfm' and (y := vids.get('S00' if i == '00' else i, {}).get('videoId')): row['yt'] = y
                mods[i[0]].append(row)
            s['modules'] = [{'id': m, 'name': n, 'classes': sorted(mods[m], key=lambda r: key(r['id']))} for m, n in s['modules'].items()]
            for m, d in text.items(): json.dump(d, open(f'{OUT}/text/{sid}-{m}.json', 'w'), ensure_ascii=False, indent=0)
            a = [r for m in s['modules'] for r in m['classes']]
            print(sid, len(a), 'classes', sum(len(r['n']) for r in a), 'parts', 'not ready:', [r['id'] for r in a if not r['n']])
    json.dump(cat, open(OUT + '/catalog.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    for f in ('index.html', 'studio.css', 'studio.js'): shutil.copy(f'{H}/{f}', OUT)
    shutil.copy(R + '/app/mock/logo.png', OUT)
    for f in ('latin', 'latin-ext'): shutil.copy(f'{R}/app/mock/fonts/dm-sans-{f}-wght-normal.woff2', OUT)

if __name__ == '__main__': main()
