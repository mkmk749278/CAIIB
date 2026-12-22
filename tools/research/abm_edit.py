#!/usr/bin/env python3
"""Edit an ABM script by line id: abm_edit.py B02 edits.json
edits: {"set": {"N010": ["spoken", "cue or null"]}, "drop": ["N011"], "move": {"N023": "N020"}, "hold": {"N019": 7},
        "insert": {"N076a": ["N076", "spoken", "cue"]}}
move = put the line (with its cue) after the given line."""
import json, re, sys
les, f = sys.argv[1:3]
p = f'course/abm/{les[0]}/{les}/script_class.md'
head, body = open(p).read().split('\n---\n', 1)
L = [l for l in body.split('\n') if l.strip()]
blocks = []
for l in L:
    if l.startswith('>') and blocks and blocks[-1][0]: blocks[-1][2] += '\n' + l
    else:
        m = re.match(r'(N\d+\w*) · (.*)', l)
        blocks.append([m[1], m[2], ''] if m else [None, l, ''])
e = json.load(open(f)); ids = [b[0] for b in blocks]
for k in list(e.get('set', {})) + e.get('drop', []) + list(e.get('hold', {})) + list(e.get('move', {})):
    assert k in ids, k
for b in blocks:
    if b[0] in e.get('set', {}):
        t, c = e['set'][b[0]]; b[1] = t or b[1]
        if c: b[2] = '> ' + c
    if b[0] in e.get('hold', {}): b[2] = re.sub(r'H: \d+ s', f"H: {e['hold'][b[0]]} s", b[2])
blocks = [b for b in blocks if b[0] not in e.get('drop', [])]
for k, after in e.get('move', {}).items():
    b = next(x for x in blocks if x[0] == k); blocks.remove(b)
    blocks.insert(next(i for i, x in enumerate(blocks) if x[0] == after) + 1, b)
for k, (after, t, c) in e.get('insert', {}).items():
    blocks.insert(next(i for i, x in enumerate(blocks) if x[0] == after) + 1, [k, t, '> ' + c])
out = [(f'{b[0]} · {b[1]}\n' + b[2].strip()) if b[0] else b[1] for b in blocks]
open(p, 'w').write(head + '\n---\n\n' + '\n\n'.join(out) + '\n')
print(len(blocks), 'blocks')
