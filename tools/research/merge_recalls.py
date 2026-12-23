#!/usr/bin/env python3
"""Merge Gemini's recall answers of a subject into one CSV and check them: python3 -I tools/research/merge_recalls.py abfm [folder of saved page texts]
Counts malformed rows, unknown syllabus ids and, with the page texts, rows whose key words and figures are not on the page they name."""
import csv, glob, io, re, sys, collections
S = sys.argv[1]; H0 = 'cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence'.split(',')
ids = set(re.findall(r'(?m)^- ([A-D]\d+\.\d+)', open(f'research/{S}/syllabus_official.md', encoding='utf-8').read())); R = []
for f in sorted(glob.glob(f'research/{S}/inbox/gemini_{S.upper()}_RECALLS_r*.md')):
    on = False; n = bad = 0
    for l in open(f, encoding='utf-8').read().split('\n'):
        l = l.strip()
        if l.startswith('cycle,'): on = True; continue
        if not on or l.count(',') < 5: continue
        r = next(csv.reader(io.StringIO(l)))
        if len(r) != len(H0) or not r[3].startswith('http'): bad += 1; print('  malformed', len(r), l[:120]); continue
        r[0] = r[0] or 'unknown'; R.append({**dict(zip(H0, r)), 'file': re.search(r'_(r\d.*)\.md', f)[1]}); n += 1
    print(f.split('/')[-1], n, 'rows, malformed', bad)
print(len(R), 'rows; unknown ids', dict(collections.Counter(r['syllabus_id'] for r in R if r['syllabus_id'] not in ids)))
print('cycles', dict(sorted(collections.Counter(r['cycle'] for r in R).items())), '| with an answer', sum(r['claimed_answer'].lower() not in ('', 'not given') for r in R), '| sub-topics', len({r['syllabus_id'] for r in R} & ids), 'of', len(ids))
if len(sys.argv) > 2:
    T = {}
    for g in glob.glob(sys.argv[2] + '/**/*.txt', recursive=True):
        t = open(g, encoding='utf-8').read(); u = re.search(r'https?://\S+', t[:400]); k = lambda x: re.sub(r'\W+', '', re.sub(r'https?://(www\.)?', '', x.lower()))
        T[k(u[0]) if u else k(g)] = re.sub(r'(?<=\d),(?=\d)', '', t.lower())
    stem = lambda s: {w[:5] for w in re.findall(r'[a-z]{4,}', s.lower())} - {'quest', 'recal', 'abfm', 'brbl', 'which', 'based', 'under', 'what', 'about', 'case', 'study', 'numer', 'calcu', 'that', 'from', 'with', 'relat', 'conce'}
    num = lambda s: {x.rstrip('.') for x in re.findall(r'\d[\d.]*', re.sub(r'(?<=\d),(?=\d)', '', s))}
    nopage = collections.Counter(); weak = []
    for r in R:
        t = T.get(re.sub(r'\W+', '', re.sub(r'https?://(www\.)?', '', r['source_url'].lower())))
        if t is None: nopage[r['source_url']] += 1; continue
        w = stem(r['question']); hit = sum(x in t for x in w) / max(1, len(w)); miss = {x for x in num(r['numbers_given']) if x not in t}
        if hit < .6 or miss: weak.append((r, round(hit, 2), miss))
    print('checked', len(R) - sum(nopage.values()), 'weak', len(weak), '| no saved page', nopage.most_common(6))
    for r, h, m in weak[:15]: print('  ', h, m, r['source_url'][-45:], '|', r['question'][:110], '|', r['numbers_given'][:50])
w = csv.DictWriter(open(f'research/{S}/recalls/recalls_web.csv', 'w', encoding='utf-8'), fieldnames=H0 + ['file']); w.writeheader(); w.writerows(R)
