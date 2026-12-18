"""Word checks for a batch of takes from word-timing JSONs (kaggle_words.py output), 2026-12-18.

Two checks per take:
  enh  : enhanced take vs raw take (Resemble Enhance sometimes swaps a word; same rule as check_enhanced.py).
         Every difference is listed with its time in the raw take.
  script: raw take vs the voice text the owner pasted (missing / extra stretches: a skipped or doubled line).
         Spans where either side holds digits are left out (the recogniser writes numbers as digits, the
         script spells them), and so are 1-2 word spans (recogniser noise); longer spans are listed.

Usage: python3 tools/voice/check_words.py <raw.json> [--enh <enh.json> [--norm]] [--text <voice text file>]
--norm folds numbers (digits / words) and formatting words, so only word swaps are left; check those clip by clip.
Exit 1 if the enh check finds a difference.
"""
import argparse, difflib, json, re, sys


def toks(text):
    return re.findall(r"[a-z0-9]+", text.lower().replace("'", "").replace("’", ""))


NUM = set("zero oh one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
          "seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh "
          "lakhs crore crores million point".split())
FILLER = {"x": "times", "percent": None, "per": None, "cent": None, "and": None, "a": None, "the": None,
          "uh": None, "um": None, "s": None}


def norm(words):
    """Numbers (digits or words) -> one '#'; formatting words dropped. Keeps the original index for timing."""
    out = []
    for i, (w, t) in enumerate(words):
        if w in FILLER:
            w = FILLER[w]
            if w is None:
                continue
        if w.isdigit() or w in NUM:
            if out and out[-1][0] == "#":
                continue
            w = "#"
        out.append((w, t))
    return out


def fmt(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


def diff(a, b, at, min_len=1, skip_digits=False):
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    out = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            continue
        sa, sb = a[i1:i2], b[j1:j2]
        if skip_digits and any(re.search(r"\d", x) for x in sa + sb):
            continue
        if max(len(sa), len(sb)) < min_len:
            continue
        out.append((at(i1), " ".join(a[max(0, i1 - 3):i2 + 3]), " ".join(b[max(0, j1 - 3):j2 + 3]), op, len(sa), len(sb)))
    return out, sm.ratio()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("raw"); ap.add_argument("--enh"); ap.add_argument("--text")
    ap.add_argument("--min", type=int, default=3)
    ap.add_argument("--norm", action="store_true", help="enh check: fold numbers and formatting words")
    a = ap.parse_args()
    ap_norm = a.norm
    raw = json.load(open(a.raw))
    if ap_norm:
        raw = norm(raw)
    rt = [w for w, _ in raw]
    at = lambda i: raw[min(i, len(raw) - 1)][1] if raw else 0
    bad = 0
    if a.enh:
        enh = json.load(open(a.enh))
        enh = [w for w, _ in (norm(enh) if ap_norm else enh)]
        d, r = diff(rt, enh, at)
        bad = len(d)
        print(f"ENH {len(d)} difference(s), match {r:.4f}, raw {len(rt)} / enh {len(enh)} words")
        for t, x, y, *_ in d:
            print(f"  {fmt(t)}  raw: {x!r}\n         enh: {y!r}")
    if a.text:
        exp = toks(open(a.text, encoding="utf-8").read())
        sm_at = lambda i: at(i)
        d, r = diff(rt, exp, sm_at, min_len=a.min, skip_digits=True)
        print(f"SCRIPT match {r:.4f}, raw {len(rt)} / script {len(exp)} words, {len(d)} span(s) of {a.min}+ words")
        for t, x, y, op, la, lb in d:
            print(f"  {fmt(t)}  [{op} take {la} / script {lb}]\n         take:   {x!r}\n         script: {y!r}")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
