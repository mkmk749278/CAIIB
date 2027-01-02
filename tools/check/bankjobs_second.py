#!/usr/bin/env python3
"""Second look at the puzzles of bankjobs_kinds_reason.py: the maker and the solver there share one reading of each clue,
so this file reads every clue again with its own words, on the order that the explanation gives.  bankjobs_second.py DIR"""
import json, pathlib, re, sys
NUM = 'zero one two three four five six seven eight nine ten'.split(); DAYS = 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split()
n_ = lambda w: int(w) if w.isdigit() else NUM.index(w.lower())
def order(cls, work):                           # rows as plain lists, in reading order
    if cls == 'R03': p = [x.split() for x in work.split(': ', 1)[1].split(', ')]; return [x[0] for x in p], [x[1] for x in p]
    if cls == 'R07': return [x.split()[0] for x in work.split(': ', 1)[1].split(', ')], [' '.join(x.split()[1:]) for x in work.split(': ', 1)[1].split(', ')]
    if cls == 'R10': a, b = re.search(r'upper row (.*), lower row (.*)', work).groups(); return a.split(), b.split()
    if cls == 'R12': t = work.split(': ', 1)[1].split(' (')[0].split(); return [x[0] for x in t], [x[0] for x in t if '↑' in x]
    return work.split(': ', 1)[1].split(), None
def hand(cls, A, B, x, side, k=1):              # who sits k places to the left or right of x: walk one seat at a time
    if cls == 'R10': row = A if x in A else B; right = -1 if x in A else 1; i = row.index(x) + k * (right if side == 'right' else -right); return row[i] if 0 <= i < 5 else None
    right = 1 if x in B else -1; return A[(A.index(x) + k * (right if side == 'right' else -right)) % 6]
W = {'just': 1, 'second': 2, 'third': 3}
def clue(c, t, A, B, head):
    pos = A.index if c != 'R10' else (lambda x: (A if x in A else B).index(x)); m = lambda p: re.fullmatch(p, t); L = r'(?:[Bb]ox )?([A-Z])'
    if g := m(rf'{L} sits (just|second|third) to the (left|right) of {L}\.') or m(rf'{L} is (just|second|third) to the (left|right) of {L}\.'): return hand(c, A, B, g[4], g[3], W[g[2]]) == g[1]
    if g := m(rf'{L} (?:lives|is) somewhere above {L}\.'): return A[A.index(g[2]) + 1:].count(g[1]) == 1
    if g := m(rf'{L} is just above {L}\.'): return (g[2] + g[1]) in ''.join(A)
    if g := m(rf'{L} comes some time before {L}\.'): return g[2] in A[A.index(g[1]):]
    if g := m(rf'{L} comes the day before {L}\.') or m(rf'{L} comes just before {L}\.'): return (g[1] + g[2]) in ''.join(A)
    if g := m(rf'(\w+) (floors?|boxe?s?|people|person|days) (?:are|is|comes?|lie) between (?:the day of )?{L} and (?:the day of )?{L}\.'):
        s = ''.join(A); z = re.search(f'{g[3]}(.*){g[4]}|{g[4]}(.*){g[3]}', s); z = z[1] or z[2] or ''; return len(z if g[2] == 'days' else z.replace('–', '')) == n_(g[1])
    if g := m(rf'{L} is neither at the top nor at the bottom\.') or m(rf'{L} comes neither on Monday nor on Sunday\.'): return g[1] not in (A[0], A[-1])
    if g := m(rf'As many boxes are above {L} as below {L}\.'): return len(A[A.index(g[1]) + 1:]) == len(A[:A.index(g[2])])
    if g := m(rf'{L} does not touch {L}\.') or m(rf'{L} does not live next to {L}\.') : s = ''.join(A); return g[1] + g[2] not in s and g[2] + g[1] not in s
    if g := m(rf'{L} comes on (\w+)\.'): return A[DAYS.index(g[2])] == g[1]
    if g := m(rf'{L} comes after the free day\.'): return g[1] in A[A.index('–'):]
    if g := m(rf'{L} has a birthday in a month with (\d+) days\.'): return (30 if B[A.index(g[1])].split()[1] in 'April June September November' else 31) == int(g[2])
    if g := m(rf'The birthday of {L} is in (\w+)\.'): return B[A.index(g[1])].endswith(g[2])
    if g := m(rf'{L} and {L} have a birthday in the same month\.'): return B[A.index(g[1])].split()[1] == B[A.index(g[2])].split()[1]
    if g := m(rf'{L} and {L} have a birthday on the same date of different months\.'): return B[A.index(g[1])].split()[0] == B[A.index(g[2])].split()[0]
    if g := m(r'([A-Z]) likes (\w+)\.'): return dict(zip(A, B))[g[1]] == g[2]
    if g := m(r'([A-Z]) does not like (\w+)\.'): return dict(zip(A, B))[g[1]] != g[2]
    if g := m(r'([A-Z]) lives just (above|below) the one who likes (\w+)\.'): o = A[B.index(g[3])]; return (o + g[1] if g[2] == 'above' else g[1] + o) in ''.join(A)
    if g := m(r'([A-Z]) lives on floor (\d+)\.'): return A[int(g[2]) - 1] == g[1]
    if g := m(r'The one who likes (\w+) lives on the (lowest|highest) floor\.'): return B[0 if g[2] == 'lowest' else -1] == g[1]
    if c == 'R10':
        opp = {**dict(zip(A, B)), **dict(zip(B, A))}
        if g := m(r'([A-Z]) faces ([A-Z])\.'): return opp[g[1]] == g[2]
        if g := m(r'([A-Z]) does not face ([A-Z])\.'): return opp[g[1]] != g[2]
        if g := m(r'The one who faces ([A-Z]) sits just to the left of ([A-Z])\.'): return hand(c, A, B, g[2], 'left') == opp[g[1]]
        if g := m(r'([A-Z]) sits at one of the ends\.'): return g[1] in A[::4] + B[::4]
        if g := m(r'([A-Z]) sits in the middle of the row\.'): return g[1] in (A[2], B[2])
    if c == 'R12':
        if g := m(r'([A-Z]) sits opposite ([A-Z])\.'): return A[A.index(g[1]) - 3] == g[2]
        nb = lambda x: {hand(c, A, B, x, 'left'), hand(c, A, B, x, 'right')}
        if g := m(r'([A-Z]) does not sit next to ([A-Z])\.'): return g[1] not in nb(g[2])
        if g := m(r'([A-Z]) sits next to ([A-Z])\.'): return g[1] in nb(g[2])
    raise ValueError(t)
def ask(c, t, A, B):
    m = lambda p: re.fullmatch(p, t); s = ''.join(A); opp = {**dict(zip(A, B)), **dict(zip(B, A))} if c == 'R10' else {}
    if t in ('Which box is at the top?', 'Who lives on the highest floor?', 'Who comes last in the week?', 'Who has the last birthday of the six?'): return s.strip('–')[-1]
    if t in ('Which box is at the bottom?', 'Who lives on the lowest floor?', 'Who comes first in the week?', 'Who has the first birthday of the six?'): return s.strip('–')[0]
    if g := m(r'Which box is just (above|below) box (\w)\?'): return re.search(f'{g[2]}(.)' if g[1] == 'above' else f'(.){g[2]}', s)[1]
    if g := m(r'Who comes just after (\w)\?'): return s.split(g[1])[1][0]
    if g := m(r'How many (?:boxes|people|floors) (?:are|come|sit|live) between (?:box )?(\w) and (?:box )?(\w)\?'): r_ = s if g[1] in s else ''.join(B); z = re.search(f'{g[1]}(.*){g[2]}|{g[2]}(.*){g[1]}', r_); return str(len((z[1] or z[2] or '').replace('–', '')))
    if g := m(r'How many (?:boxes are above box|people come after|people live above) (\w)\?'): return str(len(s.split(g[1])[1].replace('–', '')))
    if g := m(r'On which day does (\w) come\?'): return DAYS[A.index(g[1])]
    if g := m(r'Who comes on (\w+)\?'): return A[DAYS.index(g[1])]
    if g := m(r'When is the birthday of (\w)\?'): return B[A.index(g[1])]
    if g := m(r'Who has a birthday in the same month as (\w)\?'): mo = [x.split()[1] for x in B]; return next(x for x, y in zip(A, mo) if y == mo[A.index(g[1])] and x != g[1])
    if g := m(r'Which fruit does (\w) like\?'): return dict(zip(A, B))[g[1]]
    if g := m(r'Who likes (\w+)\?'): return dict(zip(B, A))[g[1]]
    if g := m(r'On which floor does the one who likes (\w+) live\?'): return str(B.index(g[1]) + 1)
    if g := m(r'On which floor does (\w) live\?'): return str(A.index(g[1]) + 1)
    if t == 'Which fruit does the person on the lowest floor like?': return B[0]
    if t == 'Who sits in the middle of the upper row?': return A[2]
    if g := m(r'Who faces (\w)\?'): return opp[g[1]]
    if g := m(r'Who sits (just|second) to the (left|right) of (\w)\?'): return hand(c, A, B, g[3], g[2], W[g[1]])
    if g := m(r'Who faces the person just to the left of (\w)\?'): return opp[hand(c, A, B, g[1], 'left')]
    if g := m(r'Who sits opposite (\w)\?'): return A[A.index(g[1]) - 3]
    raise ValueError(t)
bad = n = k = 0
for c in 'R03 R05 R06 R07 R10 R12'.split():
    for q in json.loads((pathlib.Path(sys.argv[1]) / f'{c}.json').read_text()):
        A, B = order(c, q['work']); h, *cs = q['set'].split('\n'); n += 1; k += len(cs); x = [z for z in cs if not clue(c, z, A, B, h)]; v = ask(c, q['q'], A, B)
        if c == 'R06' and DAYS[A.index('–')] not in h or c == 'R12' and sorted(B) != sorted(re.findall(r'\b[A-Z]\b', h.split('. ')[1])) or x or v != q['options'][q['answer']]: bad += 1; print(c, x, q['q'], v, q['options'][q['answer']], q['work'])
print(f'{n} puzzle questions and {k} clues read again: {bad} faults'); sys.exit(bad > 0)
