# JAIIB_PPB_SOURCES_{K} r1: the rules behind PPB units {U}, point by point

JAIIB Principles & Practices of Banking. Our students are beginners, but every question IIBF can ask must have its answer in our fact sheet. This job builds the fact sheet from **primary texts only**.

## Input (Drive, read only)
- `CAIIB/JAIIB/PPB/_downloads/web_recalls/syllabus_official.md`: do every sub-topic of units **{U}**, and no other unit.
- Acts as plain text: `CAIIB/BRBL/_law/` (one Act per file; line 2 is the source page).
- RBI Directions as plain text: `CAIIB/ABM/_downloads/rbi_text/` (folders B, C, C9, D; the file name starts with the RBI id).
- Not in those folders: open the official page itself: rbi.org.in, npci.org.in, dicgc.org.in, nabard.org, sebi.gov.in, indiacode.nic.in, the ministry's own site, iccwbo.org.

## Where to look (leads, not facts)
{L}

## Rules
1. **Every testable point**, one row each: definition, purpose, who, how much, time limit, form, condition, exception, penalty, right and duty, difference between two things. A sub-topic with fewer than three points needs a reason in the coverage table.
2. `quote` = 5 to 15 words copied exactly, in one unbroken piece, from the text you opened. We check each quote by machine. **Never a quote from memory.** No text opened = no row; put the sub-topic under "No source yet" with the address you tried.
3. Every figure in `point` must stand in `quote`. If not, make the quote longer (up to 30 words) or use two rows.
4. Rules as at **31 December 2026**. RBI replaced most old Master Directions and Circulars from November 2025: use the text in force and give its id and date. Put the old figure or old name in `trap` ("old: ..."), because students still meet it in old papers.
5. Coaching sites, Wikipedia, news and books are never a source, and never copy a book's sentences. For a textbook idea with no law behind it write kind = `concept`, `document` = "none", empty quote, your own plain words in `point`; we check those separately.
6. `trap`: the wrong belief or look-alike option for this point, when there is a real one. Otherwise empty.

## Output
Part 1: a coverage table, one line for every sub-topic: id, rows, documents used, still open. Then "No source yet", and "Text older than today's law" (say which amendment each text has reached).
Then all rows in ```csv blocks with this header, every field with a comma in double quotes:
`syllabus_id,document,section,point,quote,kind,trap`
`document` = file name for a text from Drive; RBI id and title for an RBI page; full address for any other site.
kind = define / purpose / who / amount / time / condition / exception / penalty / compare / calculate / concept.
Too long: continue in `..._part2`, `..._part3` with the header repeated, and say in part 1 how many parts there are.
