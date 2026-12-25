#!/usr/bin/env python3
"""taught_check.py <script_class.md ...>: words that are first SPOKEN in the paper questions or the memory round (question or answer), so the class may ask what it never taught aloud (listeners of A17, A17b, A18, 25 Dec 2026). A list to read, not a verdict."""
import re, sys
STOP = set('''which what who whom whose where when how many much does do did is are was were the and for not only also from with without into than then them they their there here this that these those have has had can may must will would could should about after before again always never any all some one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore per cent first second third last example instance right wrong true false short quick paper question questions answer memory notes class things thing tell say name give your you his her its our out off over under up down most least more less very too own same other another each every both none nothing nobody somebody anybody anything something it he she we me my in of on at to by or if as an a be so no yes'''.split())
norm = lambda t: re.findall(r"[a-z]+(?:-[a-z]+)*", re.sub(r"'s\b", '', t.lower()))
stem = lambda w: re.sub(r'(ies|es|s|ed|ing|d|ly|al|ion|ment)$', '', w)[:9]
for f in sys.argv[1:]:
    t = open(f).read().split('\n---\n', 1)[-1]; S = re.split(r'(?m)^## ', t); q = [i for i, s in enumerate(S) if re.match(r'(Five questions|From memory|Four from|Quick)', s)]
    if not q: continue
    sp = lambda s: ' '.join(re.findall(r'(?m)^N\d+\w* · (.*)$', s)); early = {stem(w) for w in norm(sp('\n'.join(S[:q[0]])))}
    out = []
    for i in q:
        L = re.findall(r'(?m)^(N\d+\w*) · (.*)$', S[i])
        for n, l in L[:-3] if 'memory' in S[i][:15].lower() else L:
            new = [w for w in norm(l) if w not in STOP and len(w) > 3 and stem(w) not in early]
            if new: out.append(f'{n} {",".join(dict.fromkeys(new))}')
    print(f.split('/')[-2], '|', ' · '.join(out))
