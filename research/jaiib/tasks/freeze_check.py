#!/usr/bin/env python3
"""freeze_check.py <FREEZE_nn.md …>: open every source page named in a year-end sweep and look for its quote there, word for word (28 Dec 2026)."""
import csv, html, io, re, subprocess, sys, hashlib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
C = Path('.cache/freeze/pages'); C.mkdir(parents=True, exist_ok=True)
norm = lambda s: re.sub(r'[^a-z0-9]+', ' ', html.unescape(s).lower()).strip()
def page(u):
    f = C / (hashlib.md5(u.encode()).hexdigest() + '.txt')
    if not f.exists():
        r = subprocess.run(['curl', '-sL', '-m', '45', '-A', 'Mozilla/5.0', u.replace('//m.rbi', '//www.rbi')], capture_output=True).stdout
        if r[:4] == b'%PDF':
            p = C / 'x.pdf'; p = p.with_name(f.stem + '.pdf'); p.write_bytes(r); t = subprocess.run(['pdftotext', str(p), '-'], capture_output=True).stdout.decode('utf-8', 'replace')
        else: t = re.sub(r'<[^>]+>', ' ', re.sub(r'(?is)<(script|style).*?</\1>', ' ', r.decode('utf-8', 'replace')))
        if len(t) < 500: return ''
        f.write_text(u + '\n' + html.unescape(t))
    return f.read_text()
for a in sys.argv[1:]:
    t = re.sub(r'\\([`_*])', r'\1', Path(a).read_text()); m = re.search(r'```csv\n(.*?)```', t, re.S)
    if not m: print(a, 'no table'); continue
    R = list(csv.DictReader(io.StringIO('\n'.join(x for x in m[1].split('\n') if x.strip())), skipinitialspace=True))
    with ThreadPoolExecutor(4) as ex: P = list(ex.map(lambda r: page((r['source'] or '').strip()), R))
    for r, p in zip(R, P):
        ok = 'NO PAGE' if not p else 'exact' if norm(r['quote'] or 'x?') in norm(p) else 'QUOTE NOT FOUND'
        print(f"{Path(a).stem[-2:]}.{r['no']:3}{ok:16}{r['subject'][:80]} | {r['new rule'][:150]}")
