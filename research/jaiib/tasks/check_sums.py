#!/usr/bin/env python3
"""check_sums.py <csv> <column> [-v]: work out every "left = right" in worked sums again by machine (only + - x / ^ % and brackets).
Prints the ones whose two sides differ by more than rounding. A line it cannot read is counted, not passed."""
import csv, re, sys, ast, operator as o
OP = {ast.Add: o.add, ast.Sub: o.sub, ast.Mult: o.mul, ast.Div: o.truediv, ast.Pow: o.pow, ast.USub: o.neg, ast.UAdd: o.pos}
def ev(n):
    if isinstance(n, ast.Expression): return ev(n.body)
    if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)): return n.value
    if isinstance(n, ast.BinOp):
        a, b = ev(n.left), ev(n.right)
        if isinstance(n.op, ast.Pow) and abs(b) > 400: raise ValueError
        return OP[type(n.op)](a, b)
    if isinstance(n, ast.UnaryOp): return OP[type(n.op)](ev(n.operand))
    raise ValueError
NUM = r'\d[\d,]*(?:\.\d+)?|\.\d+'
def clean(s):
    s = re.sub(r'(?:₹|Rs\.?|\$|USD|INR)\s*', '', s); s = re.sub(r'(?<=\d),(?=\d)', '', s)
    s = s.replace('×', '*').replace('÷', '/').replace('−', '-').replace('–', '-').replace('^', '**').replace('[', '(').replace(']', ')')
    s = re.sub(r'(?<=[\d) ])[xX](?=[\d( ])', '*', s); s = re.sub(r'(\d(?:[\d.]*))\s*%', r'(\1/100)', s)
    s = re.sub(r'\s*(crores?|cr|lakhs?|years?|months?|days?|p\.a\.|units?|times|per unit|hours?|kg)\b\.?', '', s, flags=re.I)
    return s
def tail(s):  # longest run of arithmetic at the end of a left side, balanced
    m = re.search(r'[\d.+\-*/() ]+$', s); t = m[0].strip() if m else ''
    while t and (t.count('(') != t.count(')') or t[0] in '+*/)'): t = t[1:].strip()
    return t
def head(s):
    m = re.match(r'\s*[\d.+\-*/() ]+', s); t = m[0].strip() if m else ''
    while t and (t.count('(') != t.count(')') or t[-1] in '+-*/(.'): t = t[:-1].strip()
    return t
def val(t): return ev(ast.parse(t.strip(), mode='eval'))
good = bad = unread = 0; rows = 0
for r in csv.DictReader(open(sys.argv[1])):
    parts = re.split(r'\s*(?:=|≈)\s*', clean(r[sys.argv[2]]))
    if len(parts) < 2: continue
    rows += 1
    for a, b in zip(parts, parts[1:]):
        l, h = tail(a), head(b)
        if not l or not h or not re.search(r'\d', l + h): continue
        if not (re.search(r'[+\-*/]', l.lstrip('-')) or re.search(r'[+\-*/]', h.lstrip('-'))): continue
        try: x, y = val(l), val(h)
        except Exception: unread += 1; continue
        near = lambda p, q: abs(p - q) <= max(0.006, 0.0012 * max(abs(p), abs(q)))
        if near(x, y) or near(x * 100, y) or near(x, y * 100): good += 1
        else:
            bad += 1
            if '-v' in sys.argv: print(r.get('fid') or r.get('qid'), '|', l[:90], '=', h[:60], '| worked out', round(x, 4), round(y, 4))
print('rows with sums', rows, '| equal', good, '| differ', bad, '| not readable', unread)
