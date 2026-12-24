#!/usr/bin/env python3
"""clean_cues.py <script_class.md>: cue lines of a Gemini draft to the house form: every picture line starts `1 C:` (a full map stays for own_pass to replace), holds only stay after a question, step numbers go."""
import re, sys
p = sys.argv[1]; L = open(p).read().split('\n'); last = ''
for i, l in enumerate(L):
    if re.match(r'^N\d', l): last = l
    m = re.match(r'^> (?:1 C: )?(?:[QABM]: )?(".*)$', l)
    if m:
        c = m[1]
        if '?' not in last[-3:]: c = re.sub(r' · H: \d+ s', '', c)
        L[i] = '> 1 C: ' + re.sub(r'^"(?:Step \d: |Case |Q\d[^:]*: |File \d: )+', '"', c).replace(' | ', ' · ')
    L[i] = re.sub(r'^## Step \d+: ', '## ', L[i])
open(p, 'w').write('\n'.join(L))
