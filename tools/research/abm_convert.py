#!/usr/bin/env python3
"""Turn a Gemini ABM draft with inline tags ([VISUAL: …], [C: …], [H: 5 s]) into our numbered script form.
abm_convert.py <draft.md> <first heading> → (body lines, count); imported by one-off edit scripts."""
import re
SEC = re.compile(r'\s*Take (?:five|six|seven|eight|ten) seconds(?: on your calculator)?(?: and |\.)', re.I)
def convert(body):
    out, n = [], 0
    body = body.replace('**', '').replace('percent', 'per cent').replace('per centage', 'percentage')
    for p in [x.strip() for x in body.split('\n') if x.strip()]:
        if p.startswith('#'): out.append(p); continue
        h = re.search(r'\[H: ?(\d+) s\]', p); v = re.search(r'\[(?:VISUAL|C): (.*?)\](?=\s|$)', p)
        s = re.sub(r'\[(?:VISUAL|C): .*?\](?=\s|$)', '', re.sub(r'\[H: ?\d+ s\]', '', p)).replace('*', '')
        s = re.sub(r'\s+', ' ', re.sub(r'\s*Take (five|six|seven|eight|ten) seconds\.', '', s)).strip()
        if not s:
            if h and out: out[-1] += f' · H: {h[1]} s'
            continue
        n += 1
        out += [f'N{n:03d} · {s}', '> 1 N: "' + (v[1] if v else 'the board stays').replace('"', "'") + '"' + (f' · H: {h[1]} s' if h else '')]
    return out, n
