#!/usr/bin/env python3
"""Write research/jaiib/<paper>/syllabus_official.md from units.txt ("B<TAB>heading" or "-<TAB>text" lines, made from the
bold type of IIBF's PDF with pdftohtml -xml).  python3 research/jaiib/build_syllabus.py <units.txt>"""
import re, sys
from pathlib import Path
SRC = 'https://www.iibf.org.in/documents/RulesSyllabus/2026/FlagshipCourses/21%20-%20JAIIB-Final_Exam_24.07.25_Final_23.02.2026.pdf'
KEYS = {'I': 'ieifs', 'II': 'ppb', 'III': 'afm', 'IV': 'rbwm'}
CONT = {'Economies', 'Corporate/Wholesale Banking', 'etc.'}  # second line of a heading
papers, cur, mod, unit = {}, None, None, None
for line in open(sys.argv[1], encoding='utf8'):
    b, s = line.rstrip('\n').split('\t')
    if s.startswith('IMPORTANT RULES'): break
    if m := re.match(r'PAPER (I+V?) – (.*)', s):
        cur = papers[KEYS[m[1]]] = {'no': m[1], 'name': m[2], 'mods': []}; continue
    if m := re.match(r'module ([A-D]): (.*)', s, re.I):
        mod = {'id': m[1], 'name': m[2], 'units': []}; cur['mods'].append(mod); unit = None; continue
    if b == 'B':
        if s in CONT: unit['name'] += ' ' + s
        else: unit = {'name': s, 'text': ''}; mod['units'].append(unit)
    else: unit['text'] += (' ' if unit['text'] else '') + s
def split(t):
    out, d, c = [], 0, ''
    for i, ch in enumerate(t):
        d += (ch == '(') - (ch == ')')
        if d <= 0 and (ch in ',;' or (ch == '?' and t[i+1:i+2] == ' ')):
            if ch == ',' and re.match(r'\d', t[i+1:i+2]) and t[i-1:i].isdigit(): c += ch; continue
            c += '?' * (ch == '?'); out.append(c.strip()); c = ''
        else: c += ch
    out.append(c.strip()); res = []
    for x in out:
        x = x.strip(' .')
        if not x: continue
        # a bare year, "etc" or "and …" belongs to the item before it
        if res and re.match(r'(\d{4}\b|etc\b|and |& |or )', x): res[-1] += ', ' + x
        else: res += re.split(r'\. (?=[A-Z])', x) if len(x) > 130 else [x]  # one unit is set with full stops
    return res
for k, p in papers.items():
    n = s = 0; body = []
    for m in p['mods']:
        body.append(f"\n## Module {m['id']}: {m['name'].upper()}\n"); i = 0
        for u in m['units']:
            if u['name'].startswith('Additional Reading') and not u['text']: body.append('*(IIBF heading: Additional Reading Material on Home Loans)*\n'); continue
            i += 1; n += 1; body.append(f"**{m['id']}{i} {u['name']}**")
            for j, x in enumerate(split(u['text']) or [u['name']], 1): body.append(f"- {m['id']}{i}.{j} {x}"); s += 1
            body.append('')
    head = f"""# JAIIB Paper {p['no']}, {p['name'].title()}: the official syllabus, sub-topic by sub-topic

Source: IIBF JAIIB Rules & Syllabus 2026, the booklet linked on IIBF's JAIIB page
({SRC}, read 2026-12-23). Split at its commas; the ids are ours. **This list decides what the course must teach.**
Re-check against the 2027 booklet when IIBF publishes it. Pattern: about 100 objective questions for 100 marks, 2 hours, no negative
marking; pass 50 (or 45 in each subject with 50 % overall in one attempt); rule cut-off 31 Dec for Mar–Aug exams, 30 Jun for Sep–Feb exams.
{n} units, {s} sub-topics.
"""
    d = Path(__file__).parent / k; d.mkdir(exist_ok=True)
    (d / 'syllabus_official.md').write_text(head + '\n'.join(body).rstrip() + '\n'); print(k, n, 'units', s, 'sub-topics')
