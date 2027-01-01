#!/usr/bin/env python3
"""Texts of vtt_to_text.py -> folders of about 430 KB for one Gemini each; a long video is cut at a time mark into _part1of3 files (check_recalls.py reads them as one video).

  python3 -I tools/research/caption_batches.py <text dir> <out dir> [first number]"""
import math, re, sys
from pathlib import Path
src, out, n0 = Path(sys.argv[1]), Path(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 1
KB, PART = 430_000, 48_000; size = lambda s: len(s.encode()); files = []
for f in sorted(src.glob('*.txt')):
    head, body = f.read_text(encoding='utf-8').split('\n', 1); k = math.ceil(size(body) / PART); want = size(body) / k; parts = ['']
    for p in re.split(r'(?=^\[\d+:\d\d\])', body, flags=re.M):
        if size(parts[-1]) >= want and len(parts) < k: parts.append('')
        parts[-1] += p
    files.append((f.stem, head, parts))
groups = [[] for _ in range(max(1, round(sum(size(p) for _, _, P in files for p in P) / KB)))]
for x in sorted(files, key=lambda x: -sum(map(size, x[2]))): min(groups, key=lambda g: sum(size(p) for _, _, P in g for p in P)).append(x)
for i, g in enumerate(groups, n0):
    d = out / f'recall_captions_txt_{i}'; d.mkdir(parents=True, exist_ok=True); idx = []
    for v, head, P in sorted(g):
        for k, p in enumerate(P, 1):
            name = f'{v}.txt' if len(P) == 1 else f'{v}_part{k}of{len(P)}.txt'; (d / name).write_text(head + '\n' + p, encoding='utf-8')
            m = re.findall(r'^\[(\d+:\d\d)\]', p, flags=re.M); idx.append(f'{name} | {m[0]} to {m[-1]} | {head.split(" | ", 2)[2]}')
    (d / '_index.txt').write_text('\n'.join(idx) + '\n', encoding='utf-8'); print(d.name, len(g), 'videos', len(idx), 'files', sum(size(p) for _, _, P in g for p in P) >> 10, 'KB')
