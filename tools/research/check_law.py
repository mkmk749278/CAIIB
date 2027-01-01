"""Check the quotes of Gemini's law tables against our own copies of the Acts, word for word.
python3 -I tools/research/check_law.py <folder of Act .txt files> <answer.md> [...] [-v]
The Act texts are in Drive CAIIB/BRBL/_law/. "elsewhere" = the quote is from a page we have no copy of (RBI, Rules, judgments)."""
import csv, glob, io, re, sys, collections
a = [x for x in sys.argv[1:] if x != "-v"]
n = lambda s: re.sub(r"[^a-z0-9%₹]+", " ", s.lower()).strip()
law = {g.split("/")[-1][:-4]: n(open(g, encoding="utf-8").read()) for g in glob.glob(a[0] + "/*.txt")}
KEY = {"negotiable": "negotiable", "contract act": "contract_act", "transfer of property": "transfer_of", "sale of goods": "sale_of", "partnership act": "partnership_act",
       "limited liability": "llp_act", "llp act": "llp_act", "companies act": "companies_act", "right to information": "rti_act", "rti act": "rti_act", "information technology": "it_act", "it act": "it_act",
       "prevention of corruption": "prevention_of", "limitation": "limitation", "sarfaesi": "sarfaesi", "recovery of debts": "rdb", "rdb act": "rdb", "insolvency": "ibc", "ibc": "ibc", "consumer protection act": "consumer",
       "legal services": "legal_services", "bankers": "bankers_books", "payment and settlement": "pss", "pss act": "pss", "msmed": "msmed", "money-laundering act": "pmla", "pmla": "pmla",
       "foreign exchange management act": "fema", "fema": "fema", "banking regulation act": "banking_regulation", "reserve bank of india act": "rbi_act", "rbi act": "rbi_act"}
for p in a[1:]:
    rows, H = [], None
    for l in open(p, encoding="utf-8").read().replace("\r", "").translate({c: None for c in [0xFEFF, *range(0xE000, 0xF8FF)]}).split("\n"):
        l = l.strip()
        r = [c.strip() for c in l.strip("|").split("|")] if l.startswith("|") else (next(csv.reader(io.StringIO(l)), []) if "," in l else [])
        if "quote" in r and "syllabus_id" in r: H = r; continue
        if H and len(r) > len(H) and re.match(r"[A-F]\d", r[0]):  # a quote with commas and no quotation marks (HRM D1): the extra pieces belong to it
            k = H.index("quote"); z = len(H) - k - 1; r = r[:k] + [", ".join(r[k:len(r) - z])] + r[len(r) - z:]
        if H and len(r) == len(H) and re.match(r"[A-F]\d", r[0]): rows.append(dict(zip(H, r)))
    ok = miss = web = 0; bad = []
    for r in rows:
        q = n(r["quote"]); d = (r.get("document") or r.get("source", "")).lower()
        parts = [x for x in (n(y) for y in re.split(r"…|\.\.\.|\[[^\]]*\]", r["quote"])) if x]
        if q and any(all(x in t for x in parts) for t in law.values()): ok += 1; continue
        k = next((v for w, v in KEY.items() if w in d and "rules" not in d and "regulation," not in d and "directions" not in d and "amendment" not in d), None)
        if k and any(f.startswith(k) for f in law): miss += 1; bad.append(r)
        else: web += 1
    print(f"{p.split('/')[-1]}: {len(rows)} rows, in our Act text {ok}, not found {miss}, elsewhere {web}; sub-topics {len({r['syllabus_id'] for r in rows})}")
    if "-v" in sys.argv:
        for r in bad: print("  ", r["syllabus_id"], "|", (r.get("document") or r.get("source", ""))[:40], "|", r.get("section", "")[:30], "|", r["quote"][:120])
