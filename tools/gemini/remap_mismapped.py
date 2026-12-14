"""Move rows Gemini marked MISMAPPED in a past-question audit to the lesson it names.

Usage: python3 tools/gemini/remap_mismapped.py <NAME> <ID>…   (reads <lesson dir>/gemini_edits_<NAME>.md)
Row numbers are those of batch.py lesson_recalls(<ID>) at push time: run this before any other change to the bank
for these lessons. The target must be a lesson id in lessons_catalog.md.
"""
import csv, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import batch

ROOT = Path(__file__).resolve().parents[2]
BANK = ROOT / "research/bfm/recalls/bank_mapped.csv"
cat = set(re.findall(r"^## (\S+) ·", (ROOT / "research/bfm/recalls/lessons_catalog.md").read_text(encoding="utf-8"), re.M))
name, ids = sys.argv[1], sys.argv[2:]
rows = list(csv.DictReader(BANK.open(encoding="utf-8-sig")))
fields = list(rows[0].keys())
keeps = {lid: [r for r in rows if r.get("lesson", "").strip() == lid or r.get("lesson2", "").strip() == lid] for lid in ids}
for lid in ids:  # all row lists are taken first, so a move from one lesson never shifts another's numbering
    keep = keeps[lid]
    src = (batch.lesson_dir(lid) / f"gemini_edits_{name}.md").read_text(encoding="utf-8")
    n = 0
    for m in re.finditer(r"(?i)\b(?:row ?|r)0*(\d+)\b(?:(?!\b(?:row ?|r)\d)[^\n]){0,240}?MISMAPPED\s*(?:→|->)\s*([A-D]\d{2}[a-z]?|00|Module B \((?:Liquidity|Reputation)[^)]*\))", src):
        k, to = int(m[1]), m[2]
        to = {"Module B (Liquidity Risk)": "B13", "Module B (Reputation Risk)": "B01"}.get(to, to.upper() if to[0] in "abcd" else to)
        if to not in cat or not (1 <= k <= len(keep)) or to == lid:
            print(f"{lid} row {k}: skipped (target {to})"); continue
        r = keep[k - 1]
        if r["lesson"] == lid:
            r["lesson"] = to
        else:
            r["lesson2"] = to
        r["note"] = (r["note"] + " " if r["note"] else "") + f"REMAP {lid}→{to} ({name}, Gemini)"
        n += 1
    print(f"{lid}: {n} rows moved")
w = csv.DictWriter(BANK.open("w", newline="", encoding="utf-8"), fieldnames=fields)
w.writeheader(); w.writerows(rows)
