#!/usr/bin/env python3
"""Which lessons use which rule? Reads the fact sheets and scripts, so an RBI change points straight at the lessons (and public videos) to check.

  python3 tools/check/rule_index.py                 # rebuild research/bfm/rule_index.md
  python3 tools/check/rule_index.py --find 13146    # lessons + the lines that cite it (an RBI id, RBI/DOR/..., FEMA 23(R), or any words)

Leads, not proof: a lesson can state a rule without citing it, so also search the key figure ("ninety per cent", "90 %").
"""
import collections, glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PAT = [
    ("RBI Directions and circulars", r"RBI/(?:DOR|DoR|DOS|DoS|FMRD|FIDD|DPSS|CEPD|FED)/20\d\d-\d\d/\d+|RBI/20\d\d-\d\d/\d+"),
    ("RBI Master Direction page ids", r"BS_ViewMasDirections\.aspx\?id=\d+"),
    ("FEMA notifications", r"FEMA \d+(?:\(R\))?(?:[/ ]?\([\dR]+\))*(?:\(\d+\))?/20\d\d-RB"),
    ("A.P. (DIR Series) circulars", r"A\.P\. \(DIR(?: Series)?\)(?: Circular)?(?: No\.?)? ?\d+(?:/20\d\d)?"),
    ("Market bodies and trade rules", r"FEDAI|FIMMDA|FBIL|ECGC|UCP 600|URR 725|URC 522|URF 800|ISBP \d+|ISP98|Incoterms|IFSCA|CCIL"),
    ("Acts", r"Income-tax Act,? \d{4}|FEMA,? 1999|SARFAESI|IBC\b|Payment and Settlement Systems Act|Factoring Regulation Act|Banking Regulation Act|RBI Act|Finance Act,? \d{4}"),
]


def sources():
    """lesson id -> [(file, lines)] : its fact sheet and its class script"""
    out = collections.defaultdict(list)
    for f in glob.glob(f"{ROOT}/research/bfm/facts/*.md"):
        out[os.path.basename(f)[:-3].split("_")[-1]].append(f)
    known = set(out)
    for f in glob.glob(f"{ROOT}/course/bfm/*/*/script_class.md"):
        d = os.path.basename(os.path.dirname(f))
        i = {"A1": "A01", "A9_incoterms": "A07"}.get(d, d)
        out[i].append(f); known.add(i)
    return {k: [(f, open(f, encoding="utf-8").read().splitlines()) for f in v] for k, v in sorted(out.items())}


def public():
    d = json.load(open(f"{ROOT}/tools/youtube/schedule.json", encoding="utf-8"))
    v = d.get("videos", d)
    return {k for k, x in v.items() if isinstance(x, dict) and x.get("videoId")}


def norm(s):
    return re.sub(r"^RBI/(DoR|DoS)", lambda m: "RBI/" + m[1].upper(), re.sub(r"\s+", " ", s)).replace("BS_ViewMasDirections.aspx?id=", "id ")


def main():
    S, pub = sources(), public()
    if "--find" in sys.argv:
        q = " ".join(sys.argv[sys.argv.index("--find") + 1:])
        n = 0
        for i, files in S.items():
            hits = [(os.path.relpath(f, ROOT), k, l) for f, L in files for k, l in enumerate(L, 1)
                    if re.search(rf"(?<![\d/]){re.escape(q)}(?!\d)", l, re.I)]
            if hits:
                n += 1
                print(f"\n{i}{'  ** ON YOUTUBE **' if i in pub else ''}  ({len(hits)} lines)")
                for f, k, l in hits[:6]:
                    p = l.lower().find(q.lower()); print(f"  {f}:{k}: {l[max(0, p - 90):p + 170].strip()}")
        print(f"\n{n} lessons cite '{q}'")
        return
    idx = {g: collections.defaultdict(set) for g, _ in PAT}
    for i, files in S.items():
        text = "\n".join(l for _, L in files for l in L)
        for g, p in PAT:
            for m in re.findall(p, text):
                idx[g][norm(m)].add(i)
    o = ["# Rule index: which lessons cite which rule", "",
         "Built by `tools/check/rule_index.py` from the fact sheets and class scripts; do not edit by hand. **Bold** = already uploaded to YouTube.",
         "For the exact lines: `python3 tools/check/rule_index.py --find <id or words>`. A lead, not proof: also search the key figure.", ""]
    for g, d in idx.items():
        o += [f"## {g}", "", "| Rule | Lessons |", "|---|---|"]
        for k, v in sorted(d.items(), key=lambda x: (-len(x[1]), x[0])):
            o.append(f"| {k} | {', '.join(f'**{i}**' if i in pub else i for i in sorted(v))} |")
        o.append("")
    open(f"{ROOT}/research/bfm/rule_index.md", "w", encoding="utf-8").write("\n".join(o))
    print(f"{len(S)} lessons ({sum(len(v) for v in S.values())} files), {sum(len(d) for d in idx.values())} rules; uploaded: {len(pub)}")


main()
