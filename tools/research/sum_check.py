#!/usr/bin/env python3
"""Recalculate every 'expression = result' in Markdown files: python3 -I tools/research/sum_check.py FILE...
Prints each one that does not come out (tolerance: the rounding of the printed result). Reads Indian commas, x / ÷, %, sqrt, ^."""
import re, sys, math
num = r'\d[\d,]*(?:\.\d+)?%?'
E = re.compile(r'(?<![\w.])([(\[√\-]*' + num + r'(?:[\s()\[\]×÷*/+\-−–^√]|' + num + r')*?)\s*(=|≈)\s*(?:₹\s*)?(-|−|\()?(' + num + r')')
def clean(l):
    l = l.replace('\\%', '%').replace('\\times', '×').replace('\\div', '÷').replace('\\approx', '≈').replace('\\,', '').replace('\\$', '')
    for _ in range(3): l = re.sub(r'\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)÷(\2))', l)
    l = re.sub(r'\\text\{[^{}]*\}', ' ', l)
    l = re.sub(r'\*\*|[`$₹]|Rs\.?', '', l); l = re.sub(r'(?<=\d) ?(cr(?:ore)?|lakhs?|L|units?|years?|days|times|x|hrs?|hours|kg|months?|weeks)\b\.?(?= *[)×÷+=≈−–-]|$)', '', l)
    return l.replace('{', '(').replace('}', ')').replace('\\', ' ')
def ev(s):
    s = s.replace('[', '(').replace(']', ')').replace(',', '').replace('×', '*').replace('÷', '/').replace('−', '-').replace('–', '-').replace('^', '**')
    s = re.sub(r'(\d+(?:\.\d+)?)%', r'(\1/100)', s); s = re.sub(r'√\s*(\([^()]*\)|\d+(?:\.\d+)?)', r'math.sqrt(\1)', s)
    s += ')' * (s.count('(') - s.count(')')) if s.count('(') > s.count(')') else ''
    if not re.fullmatch(r'[\d.+\-*/() mathsqr]*', s) or re.search(r'\d\s+\d|\)\s*\d|\d\s*\(|\)\s*\(', s): raise ValueError
    return eval(s, {'__builtins__': {}, 'math': math})
n = bad = 0
for f in sys.argv[1:]:
    for k, raw in enumerate(open(f, encoding='utf-8'), 1):
        l = clean(re.sub(r"^\s*[-*] ", "", raw))
        for part in re.split(r'[|;→]|, (?=[A-Za-z])', l):
            sides = re.split(r'\s*(?:=|≈)\s*', part)
            for a, b in zip(sides, sides[1:]):
                a = re.search(r'[(\[√\-−\d][\d,.%\s()\[\]×÷*/+\-−–^√]*$', a); b = re.match(r'\(?[-−–]?\s*(\d[\d,]*(?:\.\d+)?)(%?)', b)
                if not a or not b or not re.search(r'[×÷*/+−–^√-]', a[0].strip()[1:]): continue
                try: v = ev(a[0].strip())
                except Exception: continue
                x = re.match(r'[-−–]?[\d,.%\s()\[\]×÷*/+\-−–^√]+', b.string)  # the next step may itself be a sum
                try: w = ev(re.sub(r'[\s(×÷+−–\-]+$', '', x[0]))
                except Exception: w = None
                if w is not None and abs(w - v) <= max(abs(v) * 2e-3, .006): n += 1; continue
                r = float(b[1].replace(',', '')); d = len(b[1].split('.')[1]) if '.' in b[1] else 0; n += 1
                if isinstance(v, complex): continue
                tol = max(.6 * 10 ** -d, abs(r) * 2e-4)
                if not any(abs(abs(x) - r) <= tol for x in (v, v * 100, v / 100, v * 100000, v / 100000, v * 1e7, v / 1e7)):
                    bad += 1; print(f'{f.split("/")[-1]}:{k}  {a[0].strip()} = {b[0]}   (I get {v:.6g})')
print(n, 'sums read,', bad, 'to look at')
