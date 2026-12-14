"""Write digits in spoken lines as words (Indian English), in place. Cue lines and headers are untouched.
  python3 tools/voice/spell_numbers.py <script_class.md> [--dry]
Handles ₹ amounts (crore / lakh), per cents, decimals, ordinals in dates, years, ranges, T+1, 3-year. Read the diff
afterwards: odd cases (formulas, ids, tables) need a hand edit. Added 2026-12-14 for the Module B drafts."""
import re, sys
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
MONTHS = "January February March April May June July August September October November December".split()
def w99(n):
    if n < 20: return ONES[n]
    t, o = divmod(n, 10); return TENS[t] + ("-" + ONES[o] if o else "")
def w999(n):
    h, r = divmod(n, 100)
    if not h: return w99(r)
    return ONES[h] + " hundred" + (" and " + w99(r) if r else "")
def words(n):
    if n == 0: return "zero"
    out = []
    for unit, size in (("crore", 10**7), ("lakh", 10**5), ("thousand", 1000)):
        q, n = divmod(n, size)
        if q: out.append(words(q) + " " + unit)
    if n: out.append(("and " if out and n < 100 else "") + w999(n))
    return " ".join(out)
def year(y):
    if 2000 <= y <= 2009: return "two thousand" + (" and " + ONES[y-2000] if y > 2000 else "")
    a, b = divmod(y, 100)
    return w99(a) + " " + (w99(b) if b >= 10 else ("hundred" if b == 0 else "oh " + ONES[b]))
ORD = {1:"first",2:"second",3:"third",5:"fifth",8:"eighth",9:"ninth",12:"twelfth",20:"twentieth",30:"thirtieth"}
def ordinal(n):
    if n in ORD: return ORD[n]
    if n < 20: return ONES[n] + "th"
    t, o = divmod(n, 10)
    return (TENS[t] + "-" + ordinal(o)) if o else TENS[t][:-1] + "ieth"
def num(s):
    s = s.replace(",", "")
    if "." in s:
        a, b = s.split(".")
        return (words(int(a)) if a and int(a) else ("zero" if a == "0" and False else "")) .strip() + (" point " + " ".join(ONES[int(d)] for d in b) if b else "")
    return words(int(s))
def fix_point(t): return re.sub(r"^ ?point", "point", t).strip()
N = r"(?:\d{1,3}(?:,\d{2,3})+|\d+)(?:\.\d+)?"
def spoken(t):
    for a, b in ((" × ", " times "), ("×", " times "), (" ÷ ", " divided by "), (" = ", " equals "), ("≤", "up to "), ("≥", "at least "),
                 (" − ", " minus "), ("−", "minus "), (" + ", " plus "), ("(", ", "), (")", ","), (" — ", ". "), ("—", ". ")):
        t = t.replace(a, b)
    t = re.sub(r"(?<![\w])\+(?=\d)", "plus ", t)
    t = re.sub(r"\s+,", ",", t); t = re.sub(r",,", ",", t)
    t = re.sub(r"\b(\d{1,2}) (" + "|".join(MONTHS) + r") ((?:19|20)\d\d)\b", lambda m: f"the {ordinal(int(m[1]))} of {m[2]}, {year(int(m[3]))}", t)
    t = re.sub(r"\b(the|our|on the) the ", r"\1 ", t)
    t = re.sub(r"\b(" + "|".join(MONTHS) + r") ((?:19|20)\d\d)\b", lambda m: f"{m[1]} {year(int(m[2]))}", t)
    t = re.sub(r"\b((?:19|20)\d\d)\b(?![\d%])", lambda m: year(int(m[1])), t)
    t = re.sub(r"\bT\+(\d)\b", lambda m: "T plus " + ONES[int(m[1])], t)
    t = re.sub(r"₹\s?(" + N + r")\s?(crore|lakh|cr)\b", lambda m: f"{fix_point(num(m[1]))} {'crore' if m[2]=='cr' else m[2]}", t)
    t = re.sub(r"₹\s?(" + N + r")", lambda m: f"{fix_point(num(m[1]))} rupees", t)
    t = re.sub(r"\b(" + N + r")\s?[–-]\s?(" + N + r")\s?%", lambda m: f"{fix_point(num(m[1]))} to {fix_point(num(m[2]))} per cent", t)
    t = re.sub(r"(?<![\w.])(" + N + r")\s?%", lambda m: fix_point(num(m[1])) + " per cent", t)
    t = re.sub(r"(?<![\w.])(\.\d+)\b", lambda m: fix_point(num("0" + m[1]).replace("zero", "")), t)
    t = re.sub(r"(?<![\w-])(" + N + r")(?![\w])", lambda m: fix_point(num(m[1])), t)
    t = re.sub(r"(?<=[a-z])-(\d+)\b", lambda m: "-" + words(int(m[1])), t)
    t = re.sub(r"\b(\d+)-(?=[a-z])", lambda m: words(int(m[1])) + "-", t)
    t = re.sub(r"\b(our|by|from|as at|on|till|until|before|after) the (\w+(?:-\w+)? of )", r"\1 the \2", t)
    t = re.sub(r"([.?!] )([a-z])", lambda m: m[1] + m[2].upper(), t)
    return t[:1].upper() + t[1:]
if __name__ == "__main__":
    p = sys.argv[1]; L = open(p, encoding="utf-8").read().split("\n"); n = 0
    for i, l in enumerate(L):
        m = re.match(r"^(N\d+[a-z]* · )(.*)$", l)
        if m and re.search(r"\d|₹|[×÷=+−≤≥—()]", m[2]):
            new = m[1] + spoken(m[2])
            if new != l:
                n += 1
                if "--dry" in sys.argv: print(new)
                L[i] = new
    if "--dry" not in sys.argv: open(p, "w", encoding="utf-8").write("\n".join(L))
    print(f"{n} lines changed", file=sys.stderr)
