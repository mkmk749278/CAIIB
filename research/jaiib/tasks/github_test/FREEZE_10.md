# FREEZE_10: Laws: what changed, up to 31 December 2026?

Save your answer as `research/jaiib/tasks/github_test/answers/FREEZE_10.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Our seven courses for the bank officers' exams JAIIB and CAIIB (May / June 2027) must teach the rules as they stand on **31 December 2026**. The classes were written from September to December 2026.
Your work: find every rule or figure in this field that an official body **changed, issued or withdrew from 1 August 2026 until today**, and the older changes that take effect up to 1 April 2027.

**The field:** Companies Act and the Corporate Laws (Amendment) Bill 2026 (is it passed? notified?), Banking Laws (Amendment) Act 2025, Insolvency and Bankruptcy Code amendment, SARFAESI, debt recovery tribunals and limits, Negotiable Instruments Act, Consumer Protection Act limits, PMLA and its Rules, Digital Personal Data Protection Act and Rules, labour codes, LLP Act, Limitation, Registration, Stamp, Jan Vishwas Acts, Bharatiya criminal laws as far as banks need them.

## How
1. Search the web and open the official pages: rbi.org.in (Notifications, Master Directions, Press Releases), sebi.gov.in, irdai.gov.in, pfrda.org.in, incometax.gov.in, cbic-gst.gov.in, gstcouncil.gov.in, mca.gov.in, indiacode.nic.in, egazette.gov.in, pib.gov.in, dea.gov.in, npci.org.in, ifsca.gov.in, or the scheme's own site.
   Go through the list of notifications month by month: August, September, October, November, December 2026. News sites and coaching sites only tell you where to look; they prove nothing.
2. If you cannot open web pages in this chat, write only `NO WEB` under the first line, save, and go to the next job. **Never write a change from memory.**
3. Write only what an exam could ask: a number, a limit, a date, a name, who may do what, a new or ended scheme. Skip pure reporting formats.
4. A row without an official page that you opened does not count: leave it out. If a figure stayed the same although people believe that it changed, say so in the last part.

## Output
One ```csv block, first row exactly: `no,subject,old rule,new rule,issued,in force from,document,source,quote`
- `old rule` and `new rule`: one plain sentence each, with the figures. If there was no older rule, write `new`.
- `issued`, `in force from`: like 2026-12-04.
- `document`: name and number of the circular, direction, notification or act. `source`: the full address of the page that you opened.
- `quote`: 5 to 20 words copied exactly, in one unbroken piece, from that page. We check it by machine.
- Put quotation marks round every field with a comma in it.

After the block, two short lists: **Not changed** (figures that you looked up and found the same, with the page) and **Announced but not in force on 31 December 2026**.
