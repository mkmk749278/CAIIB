# Claude's check of ABM_RESEARCH r1 (2026-12-22)

**Verdict: keep as leads; the recall bank is far too thin (312 rows) and is being rebuilt.**

## Recalls
- 18 of 18 web pages open. 211 rows come from them; every figure in `numbers_given` is on the page cited. The question wording was
  machine-compared and only the loosest matches were read by hand, so it is not a row-by-row proof.
- **Under-extracted**: the 30 Nov 2025 page lists about 27 recalled items, r1 has 10. Four pages were missed (Jan 2022,
  Nov 2022, a second June 2023 page, one previous-year page). -> RECALLS r2.
- 101 rows from 5 YouTube videos: **not checked yet** (captions needed; those five are first in `recalls/videos.tsv`).
- "8 cycles" and "verified" are Gemini's words. The Part 4 weights count rows from a few pages: do not use them for planning yet.

## Source map (Part 3)
- 34 RBI links fetched on `www.rbi.org.in` (the `m.rbi.org.in` ones return an empty shell to scripts: swap the host): 24
  Master Directions and 10 notifications / circulars exist; reference number, title and date were read for each, and the 31 Jul 2026 DoS set is real.
- Read in the text: CCO minimum tenure 3 years, not over 55 at appointment, 15 years' experience of which 5 in audit / finance / compliance / legal / risk
  (Compliance Function Directions 2026 para 58-63); red-flagged accounts of Rs 3 crore and above reported on CRILC within 7 days (Fraud
  Risk Management Directions 2026 para 22); renewable-energy limit Rs 35 crore (PSL Directions 2025 para 15).
- **Not confirmed**: "SFB PSL 60 %" (the PSL Directions give 60 % for UCBs; no SFB figure found there); "EWS / RFA threshold cut from Rs 50 crore to
  Rs 3 crore" as a 2025-26 change (only today's Rs 3 crore reporting line is read; when it changed is open).
- **Do not open from the cloud**: 2 CVC PDFs, 3 India Code PDFs (a 7 KB web page comes back, not the Act). SEBI LODR: page opens, text not read. Gemini's own `[CHECK]` items stay open.

## RECALLS r2, web pages (checked 2026-12-22): ACCEPTED as leads -> `recalls/recalls_web_r2.csv`
1,807 rows from 21 pages (the 22nd is a practice quiz: 0), 10 exam cycles, 154 of 208 sub-topics touched. All links are ours; every figure given is on its page;
16 random rows read by eye fit their page. 893 rows are only a topic name (`low`), 1,286 distinct wordings: the same exam is reported by several sites,
so do not count rows as marks until the bank is de-duplicated. 35 old-syllabus rows have no id.
