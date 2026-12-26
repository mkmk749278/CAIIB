#!/usr/bin/env python3
"""Machine check of an ABM lesson script. Usage: python3 script_check.py <script.md or .txt>
Prints PASS or the list of faults. A script that does not print PASS is not finished."""
import re, sys
HINT = 60  # a hint only: the owner allows no word limit (clarity decides)
BAN = ["lock in", "lock down", "lock these", "trap number", "golden rule", "deadliest", "pure gold", "master the", "stop right here",
       "calculator ready", "seal", "crisp", "sacred", "gold standard", "look at the card", "on your card", "option a", "option b", "option c", "option d",
       "lesson c zero", "lesson b zero", "lesson a zero", "chapter one", "chapter two", "punch it in", "exact match", "exact same", "biggest trap"]
def main(p):
    t = open(p, encoding="utf-8").read().replace("\\", "").replace("Kudla Crisp", "Kudla snacks")
    out = []; hints = []
    rows = re.split(r"(?m)^(?=N\d+\w* ·)", t)[1:]
    if not rows: print("FAIL: no line of the form 'N001 · text'"); return 1
    long = 0; miss = 0; prev = 0; quiet = []
    for r in rows:
        head, *rest = r.split("\n")
        nid, txt = head.split(" ·", 1); txt = txt.strip(); low = txt.lower()
        cues = [x for x in rest if x.startswith(">")]
        n = len(txt.split())
        if n > HINT: long += 1; hints.append(f"{nid} ({n})")
        if re.search(r"\d", txt): out.append(f"{nid}: a digit in the voice: write it in words")
        if "!" in txt: out.append(f"{nid}: exclamation mark")
        if re.search(r"\*\*|\[H|\[C|\(pause", txt): out.append(f"{nid}: a mark or tag inside the voice")
        for b in BAN:
            if b == "golden rule" and ("treat others" in t.lower() or "did it to me" in t.lower()): continue  # the exam's own name in an ethics class (JAIIB PPB D03b)
            if re.search(r"\b" + re.escape(b) + r"\b", low.replace("common seal", "").replace("crisp-d-m", "")): out.append(f"{nid}: '{b}'")
        if len(re.findall(r",", txt)) >= 7: out.append(f"{nid}: a list read aloud ({txt.count(',')} commas): put it on the card, say what the items share")
        if not cues: out.append(f"{nid}: no cue line '> …' under it")
        if txt.endswith("?") and not any(re.search(r"H: ?\d+", c) for c in cues): miss += 1
        if any(re.search(r"· H: ?\d+", c) for c in cues) and not txt.endswith("?"): quiet.append(nid)
        if re.search(r"\b[A-Z] [A-Z]\b(?! [a-z])", txt) and re.search(r"\b(?:[A-Z] ){2,}[A-Z]\b", txt): out.append(f"{nid}: letters spaced out: write the short form plain (EBITDA, CAIIB)")
    # a listener has no screen: the figures of a case must be spoken, not only stand on its card (25 Dec 2026)
    num = r"\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|\w+ty|hundred|thousand|lakh|crore|half|quarter)\b"
    raw, said = open(p, encoding="utf-8").read().split("\n"), ""
    for x in raw:
        if x.startswith("##"): said = ""
        elif re.match(r"[NRM]\d", x): said += " " + re.sub(r"(?i)five marks", "", x)
        elif x.startswith(">") and '"Case ·' in x:
            n = len(re.findall(r"\d[\d,.]*", x.split("Case ·")[1]))
            if n >= 4 and len(re.findall(num, said, re.I)) < 0.6 * n: out.append(f"case card has {n} figures and the voice does not say them")
    if miss > 6: out.append(f"{miss} lines end with a question and have no pause '· H: 5 s' in their cue: a question to the learner needs one")
    words = sum(len(r.split("\n")[0].split()) - 2 for r in rows)
    print(f"{len(rows)} lines, {words} spoken words, average {words/len(rows):.0f} a line, {long} lines over {HINT} words")
    if hints: print("Hint, not a fault: long lines, read them aloud once: " + ", ".join(hints))
    if quiet: print("Hint: a pause after a line that asks nothing (say what to find, the listener only hears): " + ", ".join(quiet))
    if out: print(f"FAIL: {len(out)} faults"); print("\n".join(out)); return 1
    print("PASS"); return 0
sys.exit(main(sys.argv[1]))
