#!/usr/bin/env python3
"""Check a Gemini recalls reply against the caption texts it read, then write it as csv.
  check_recalls.py <reply.md[,part2.md...]> <caption folder> <out.csv> [sample size] [subject: abm|abfm|brbl]
A long video cut into _part1of3 ... files is read as one video.
Faults: unknown video, a time mark that is not in the file, a wrong syllabus id, a repeated row, a video without rows and no reason.
It prints a random sample with the caption text at each mark, to be read by eye."""
import csv, glob, io, os, random, re, sys, collections
reply, folder, out = sys.argv[1:4]; n = int(sys.argv[4]) if len(sys.argv) > 4 else 12
COL = "cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence".split(",")
SUB = sys.argv[5] if len(sys.argv) > 5 else "abm"
t = "\n".join(open(f, encoding="utf-8").read() for f in reply.split(","))
ids = set(re.findall(r"\b([A-D]\d+\.\d+)\b", open(f"research/{SUB}/syllabus_official.md", encoding="utf-8").read()))
cap = {}
for f in sorted(glob.glob(folder + "/*.txt")):
    if os.path.basename(f) == "_index.txt": continue
    x = open(f, encoding="utf-8").read(); parts = re.split(r"\[(\d+:\d\d(?::\d\d)?)\]", x)
    cap.setdefault(re.sub(r"_part\d+of\d+$", "", os.path.basename(f)[:-4])[-11:], []).extend([(parts[i], parts[i+1]) for i in range(1, len(parts)-1, 2)])
sec = lambda s: sum(int(v)*60**i for i, v in enumerate(reversed(s.split(":"))))
rows, bad, seen = [], [], set()
for line in t.splitlines():
    if "https://youtu.be/" not in line or line.startswith("|"): continue
    r = next(csv.reader(io.StringIO(line)))
    if len(r) != len(COL): bad.append(("columns", len(r), line[:110])); continue
    d = dict(zip(COL, (v.replace("\\_", "_").strip() for v in r))); vid = d["source_url"].split("youtu.be/")[-1][:11]; m = d["timestamp"].strip("[]\\")
    if vid not in cap: bad.append(("video", vid, line[:90])); continue
    s = sec(m); starts = [sec(a) for a, _ in cap[vid]]
    if m not in [a for a, _ in cap[vid]]: bad.append(("mark", vid, m, "beyond the end" if s > starts[-1]+40 else "between marks"))
    if d["syllabus_id"] not in ids and d["syllabus_id"] != "OLD_SYLLABUS": bad.append(("id", vid, d["syllabus_id"], d["question"][:60]))
    k = (vid, m, d["question"].lower())
    if k in seen: bad.append(("repeat", vid, m, d["question"][:60])); continue
    seen.add(k); d["timestamp"] = f"[{m}]"; rows.append(d)
for b in [x for x in bad if x[0] == "video"][:3]: print("  ", *b)
print("rows", len(rows), "| videos", len({r['source_url'] for r in rows}), "of", len(cap), "| faults", dict(collections.Counter(b[0] + (":" + b[3] if b[0] == "mark" else "") for b in bad)))
for b in bad[:12]: print("  ", *b)
print("no rows:", sorted(set(cap) - {r["source_url"][-11:] for r in rows}))
print("confidence", dict(collections.Counter(r["confidence"].split(",")[0].split(" (")[0][:24] for r in rows).most_common(8)))
print("cycles", dict(collections.Counter(r["cycle"] for r in rows).most_common(30)))
print("module", dict(sorted(collections.Counter(r["syllabus_id"][:1] for r in rows).items())))
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, COL); w.writeheader(); w.writerows(rows)
random.seed(7)
for r in random.sample([x for x in rows if not x["confidence"].startswith("low")], n):
    c = cap[r["source_url"][-11:]]; i = max([j for j, (a, _) in enumerate(c) if sec(a) <= sec(r["timestamp"].strip("[]"))] or [0])
    print(f"\n# {r['source_url'][-11:]} {r['timestamp']} {r['question']} | {r['numbers_given']} | {r['claimed_answer']} | {r['syllabus_id']}\n  > {' '.join(c[i][1].split())[:480]} || {' '.join(c[i+1][1].split())[:200] if i+1 < len(c) else ''}")
