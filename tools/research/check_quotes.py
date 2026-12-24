"""Check the quotes of Gemini's fact tables (markdown or CSV) against a folder of source texts: python3 -I tools/research/check_quotes.py <folder> <answer.md> [...] [-v]
"web" = the row names a source we have no copy of. Also prints points for each sub-topic, so thin topics show."""
import csv, glob, io, re, sys, collections
a = [x for x in sys.argv[1:] if x != "-v"]; n = lambda s: re.sub(r"[^a-z0-9%₹]+", " ", re.sub(r"-\s*\n\s*", "", s).lower()).strip()
L = {g.split("/")[-1]: n(open(g, encoding="utf-8").read()) for g in glob.glob(a[0] + "/*.txt")}
for f in a[1:]:
    H = None; ok = web = 0; bad = []; ids = collections.Counter()
    for l in open(f, encoding="utf-8").read().replace("\r", "").split("\n"):
        l = l.strip()
        if "syllabus_id" in l and "quote" in l and not re.match(r"[A-D]\d+\.", l): md = l.startswith("|"); H = [c.strip() for c in (l.strip("|").split("|") if md else l.split(","))]; continue
        if l.startswith(("qid,", "```")): H = None
        if not H or not l: continue
        r = [c.strip() for c in l.strip("|").split("|")] if md else next(csv.reader(io.StringIO(l)))
        if not re.match(r"[A-D]\d+\.\d+", r[0]): continue
        if len(r) != len(H): bad.append(("MALFORMED", str(len(r)), l[:90])); continue
        d = dict(zip(H, r)); ids[d["syllabus_id"]] += 1; q = [x for x in (n(y) for y in re.split(r"…|\.\.\.|\[[^\]]*\]", d["quote"])) if x]
        if q and any(all(x in T for x in q) for T in L.values()): ok += 1
        elif any(k in d.get("source", d.get("document", "")) for k in L): bad.append((d["syllabus_id"], d.get("source", "")[:40], d["quote"][:110]))
        else: web += 1
    if ids: print(f"{f.split('/')[-1]}: {sum(ids.values())} rows, quote in our text {ok}, NOT found {len(bad)}, web {web}; sub-topics {len(ids)}, with one row only {sum(v == 1 for v in ids.values())}")
    if "-v" in sys.argv: [print("   ", b) for b in bad]
