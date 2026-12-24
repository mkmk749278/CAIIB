#!/usr/bin/env python3
"""answer_check.py FILE… : words in the answer after a pause that were never spoken before it.

The fault fresh listeners report most (24 Dec 2026): a class asks "which kind is this?" and answers "semantic", but the
word was only on the card, never spoken. This lists, for each pause, the answer's words that the ear has not met yet.
A hint, not a gate: numbers that come out of a sum and plain words are dropped where possible; judge the rest by eye.
"""
import re, sys
PLAIN = set("""a an and the of in on at to for by with from up it is are was were be been not no yes he she they we you i his her its their
our your my this that these those who whom which what when where how why than then so but or as if only also too all both each one
two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty
thirty forty fifty sixty seventy eighty ninety hundred thousand lakh lakhs crore crores rupee rupees per cent point half quarter first
second third fourth fifth sixth seventh eighth ninth tenth nothing nobody everybody somebody something there here now again right wrong
true false more less least most never always once twice day days month months year years january february march april may june july
august september october november december does do did has have had can could will would must should out off into over under after
before between because still already even just much many few some any other others same himself herself itself pays pay gets get
takes take gives give comes come goes go says say stays stay needs need wants want both neither none enough together apart back
long short high low big small good bad well better worse him them us me""".split())
def stem(w):
    w = w.lower().replace("’", "'").split("'")[0]
    for s in ("ingly", "ations", "ation", "ing", "ies", "ed", "es", "ly", "al", "s", "y", "e"):
        if w.endswith(s) and len(w) - len(s) >= 4: return w[:-len(s)]
    return w
def words(t): return [w for w in re.findall(r"[A-Za-z][A-Za-z'’]*(?:-[A-Za-z]+)*", t)]
def common():
    """word stems spoken in many classes are everyday words, not exam terms"""
    import collections, pathlib
    c = collections.Counter(); n = 0
    for f in pathlib.Path(__file__).resolve().parents[2].glob("course/*/*/*/script_class.md"):
        s = set()
        for ln in open(f, encoding="utf-8"):
            m = re.match(r"^[NRM]\d+[a-z]* · (.*)", ln)
            if m: s |= {stem(w) for w in words(m.group(1))}
        c.update(s); n += 1
    return {w for w, k in c.items() if k > max(6, n * 0.06)}
COMMON = common()
def check(p):
    heard, wait, out = set(), None, []
    for ln in open(p, encoding="utf-8"):
        m = re.match(r"^[NRM]\d+[a-z]* · (.*)", ln)
        if m:
            t = m.group(1); ws = [x for w in words(t) for x in ([w] + w.split("-") if "-" in w else [w])]
            if wait:
                new = [w for w in ws if w.lower() not in PLAIN and stem(w) not in heard and stem(w) not in COMMON and len(w) > 2]
                if new: out.append((ln.split(" ")[0], wait[:70], t[:90], new))
            wait = None; last = t
            heard |= {stem(w) for w in ws}
        elif re.search(r"H: \d+ s", ln): wait = last
    return out
if __name__ == "__main__":
    for p in sys.argv[1:]:
        o = check(p); print(f"== {p}: {len(o)}")
        for i, q, a, n in o: print(f"  {i} {q} → {a}   NEW: {', '.join(n)}")
