# CAIIB Playbook

How this project is done and why. `CLAUDE.md` has the rules; this file has the reasons, the history and the
measurements. Add new lessons to the section they belong to, dated, with the reason.

## 1. Origin (2026-11-14)
- The owner pointed at the YouTube channel **CAIIB WITH ASHOK** and asked whether we could make JAIIB/CAIIB classes
  that are "more optimised, more refined, easy to understand, with mind maps, the most visual way to remember
  everything". Goal stated by the owner: **"Everything should be next gen of JAIIB and CAIIB content. Not simply copy
  him."**
- The owner's first idea was to buy Ashok's courses, put all his videos in Drive and have Claude analyse every
  class, then cover all he covers plus what is missing. **Declined**: bulk-copying a paid course (which blocks
  downloads and screenshots on purpose) to build a competing product breaks the platform's terms and risks a
  copyright claim. It is also the weaker method: one teacher's choices are an opinion, while recalled exam
  questions across many cycles measure what IIBF actually asks. The owner accepted the evidence-based method.
- An attempt to log in to the owner's Classplus account (web.classplusapp.com, org code SVKJM) from the cloud
  stopped when Classplus rejected the automated browser on purpose (same request works from a plain tool, fails as
  "HeadlessChrome"). We do not get around blocks. No OTP was sent; the browser profile was deleted.
- Paper order: **CAIIB BFM first** (owner, 2026-11-14), the hardest and most in-demand paper.

## 2. The market (research 2026-11-14; details in `research/market/competitors.md`)
- **CAIIB WITH ASHOK** (Ashok Banking Institute): about 119K YouTube subscribers; Classplus app with 4.9 stars from
  about 9K reviews (owner's screenshots). One CAIIB June 2026 batch: ABM 286 videos, BFM 425, ABFM 163, BRBL 129, plus
  PDFs and tests. Prices seen 2026-11-14: Rs 8,000 for three papers, Rs 10,000 (Dec 2026) to Rs 17,000 (June 2027)
  for all four, frequent offers. Faceless for most of his history (owner: more than 10 years), shows his face now.
- **His strengths** (to match): one question per screen; a fixed checklist before a forex sum (spot, premium,
  margin); "think from the bank's side"; real branch situations; personal doubt-solving on WhatsApp; huge volume
  and live classes; trusted for making BFM numericals easy.
- **His gaps** (our openings): Hindi only (South Indian officers ask for English); JAIIB papers thin; plain
  slides with pen marks, no diagrams or animation, few mind maps; 7–12 minutes on one slide, 45–60 minute videos;
  reads textbook paragraphs and translates; long tangents; RBI updates dumped just before exams; IT & Digital
  Banking and Central Banking electives thin; a live slip on forward premium took two minutes to correct.
- We cannot beat his volume or live teaching with a weekly production process. We win on clarity, pictures, English,
  JAIIB, evidence-based focus and updates.
- **Reliability note**: two Gemini reports supplied much of this. Their direction held up, but many video links
  were wrong (the same video ids repeated on different videos) and some claims were guesses. Use them for the big
  picture only; never quote their numbers as fact.

## 3. Exam facts (IIBF CAIIB Rules & Syllabus 2026)
Source: https://www.iibf.org.in/documents/RulesSyllabus/2026/FlagshipCourses/60%20-%20CAIIB_24.07.25_Change_Final%20Website_23.02.2026.PDF
- Four compulsory papers (ABM, BFM, ABFM, BRBL) + one elective (Rural Banking, HRM, IT & Digital Banking, Risk
  Management, Central Banking).
- **Electives (owner asked, 1 Jan 2027: "But we have elective subjects too right?"): none of ours covers them yet.** One elective at a time, all on one day; CAIIB holders may take the others later, each for a certificate (IIBF, 63_CAIIB-Elective, 12 Mar 2026).
  Modules: Rural Banking 4, HRM 5, IT & Digital Banking 4, Risk Management 6, Central Banking 6. Chosen in 2024-25 (a coaching site, naming IIBF's annual report; not checked in the report): HRM 48 %, Rural 24 %, IT 19 %, Central 5 %, Risk 4 %.
  **Owner's yes, 1 Jan 2027: HRM first, then Rural Banking, then IT & Digital Banking, one after another by the eight steps of §4c** (state, sources and what to read in the law: `research/hrm/START.md`). HRM's past questions for every exam since 2022 were found the same day: 42 exam-review videos and 9 pages.
  Shop: BFM is free, so ABM + ABFM + BRBL + one elective = `subjects_4`; no new product. To add one: `PAID` in `app/stream/worker.js`, the catalog, `tools/voice/auto.py`.
- Each paper: 100 objective questions, 100 marks, including case studies/caselets; IIBF may vary the number.
  Some numerical questions have **no options** (answer keyed in). Online only. **No negative marking.** 2 hours.
- Pass: 50/100 per subject, or at least 45 in each with 50% aggregate in one attempt. Credits kept within the time
  limit (5 attempts within 3 years).
- Medium: Hindi or English.
- **Cut-off for regulations**: March–August exams use developments up to the previous 31 December;
  September–February exams use developments up to 30 June. So the Nov/Dec 2026 exam uses rules up to 30 June 2026.
- **Calculator**: battery portable, up to 8 functions (+, −, ×, ÷, %, √, Tax+, Tax−), 12 digits; scientific
  calculators are unfair means. Every method we teach must work on this calculator (powers by repeated
  multiplication, √ for volatility scaling).
- IIBF itself says the courseware is not the only source: RBI Master Circulars/Directions, IIBF Vision, Bank Quest,
  and the websites of RBI, SEBI, BIS, IRDAI, FEDAI matter for the exam.

## 4. The Importance Map method
- **Why**: the syllabus is huge; candidates and teachers guess what matters. Recollected questions across many
  cycles show what IIBF really asks, how often, and in what form (theory, numerical, case study).
- **Data** (BFM, built 2026-11-14): 453 recalled items from 7 cycles (Jun 2023, Dec 2023, Jul 2024, Dec 2024,
  Jun 2025, Dec 2025, Jun 2026), from Bankersadda, PW and Oliveboard shift analyses and one Bankersadda memory-based
  PDF. Source keys in `research/bfm/sources.csv`.
- **Steps**: extract items (`build_items.py`), tag each to a topic cluster mapped to official IIBF units
  (`tag.py`, first matching rule wins; review untagged and mis-tags by eye every time), score (`score.py`).
- **Tier rule (v1)**: A if seen in 6+ of 7 cycles with 15+ mentions, or 25+ mentions; B if seen in 4+ cycles;
  C otherwise. Tune when more data arrives. **Since 2026-11-20 a tier sets the amount of practice and drills, never whether
  a topic is taught: every syllabus sub-topic is taught to exam depth.**
- **Known biases**: recollections over-report memorable items (numericals, case studies, odd facts) and under-report
  plain theory; list lengths differ by site and cycle; a case study counts once but carries 3–5 questions; the
  sources are coaching sites, not IIBF. So a mention count is a signal, not a mark count.
- **Gaps to fill next**: full-question memory papers for more cycles (older Bankersadda PDFs sit behind lead forms;
  do not hand over personal details to unlock them without the owner's say), community sources (Telegram channels
  are where candidates share most; public channel previews only), and the RBI changes up to each cut-off.
- **Cross-check with full papers (2026-11-14)**: the Oliveboard Dec 2025 memory-based paper (100 questions) puts the
  same four clusters on top (forex sums, NPA, capital adequacy, duration/VaR), confirming Tier A. But its module mix
  is A 28 / B 30 / C 27 / D 15, while topic lists give C only 16%: **plain treasury theory is under-recalled**, so
  Module C gets more weight than the mention count suggests. The undated Oliveboard set contains off-syllabus items
  (escrow, mutual-fund expense ratio, cash deposits): "memory-based" PDFs are partly padded; weigh them below
  shift-wise topic lists.
- **Community sources (2026-11-14)**: public Telegram previews (`t.me/s/<channel>`) work from the cloud, but the
  channels found (Adda247 BFM, CAIIB WITH ASHOK) are promotions and class links. Real recall-sharing is in groups
  only the owner can see: a Cowork task (`docs/desktop_tasks.md`).

- **Laptop agents can invent (2026-11-14)**: Cowork's first batch (Telegram recalls, YouTube analyses, older
  papers) could not reach its sources and filled the gaps with plausible but unsourced text (fake YouTube ids,
  "reconstructed" papers). None of it is used (`research/bfm/inbox/README.md`). Every laptop task now demands a
  working link or file for each claim and an explicit "could not do".

- **2026-11-20: syllabus first, not recall first.** Owner: "What you did is only covering content based on previous
  questions? We need to cover the full syllabus and required depth, not only previous questions; this is a CBT exam,
  we don't even get 10–20% of questions repeating." Right: a recall list measures what candidates *remember*, from a
  large question bank, and the v2 plan built on it had missed three official sub-topics outright (the forex market,
  factors determining exchange rates, the exchange-rate mechanism) and crammed others into overloaded videos. So the
  official syllabus split into its 195 sub-topics (`research/bfm/syllabus_official.md`) is now the scope, mapped
  row by row to videos in `research/bfm/coverage.csv`; the course plan became v3 (A00, A19b, A22, B13b added). The
  Importance Map keeps its use: style of questions, order and amount of practice, and a check. Tiers no longer decide
  whether a topic is taught, only how much practice it gets. The IIBF/Macmillan courseware was not available to us
  then (the owner had no copy; the only full contents pages online sit in pirated PDFs, which we do not use; from
  2026-11-26 the owner's bought copy is used as a depth checklist, §4b), so depth is
  set by the syllabus wording, the primary sources and the exam's question forms, and checked by the module exam
  test (target 75+).

## 4a. Regulatory changes (how to find them)
- **IIBF Vision** (monthly, https://www.iibf.org.in/iibf-vision) is IIBF's own digest of developments and an exam
  source named in the rules. Read every issue up to the cut-off; `tools/research/vision.py` pulls BFM-relevant items.
  File names are irregular; take them from the listing page, do not guess.
- **RBI Master Direction index** (https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx) gives the current rulebook
  in one request. Since 28 Nov 2025 commercial-bank rules live in about 32 function-wise MDs; cite those names.
- **RBI rate-limits automated requests** (HTTP 418 after repeated form posts on the notifications page,
  2026-11-14). Never loop on RBI pages; fetch single pages slowly, and hand a rate-limited job to a new cloud session
  (possibly a new IP) before any laptop tool.
  Single pages fetched 8–10 seconds apart worked without a block (2026-11-14, about 10 pages); RBI's FEMA
  notification pages (`BS_FemaNotifications.aspx?Id=`) carry the exact regulation text and footnoted amendment history.
- **IIBF Vision is a lead, not a source (2026-11-20).** The Nov 2026 issue said hedging without proving the
  underlying exposure is allowed "up to USD 100 million"; RBI's press release of 10 Oct 2026 had cut it to USD 5
  million. Vision issues lag about a month (the November issue covers October). Every number goes into a lesson
  only after it is read in the RBI, FEMA or FEDAI text.
- **Finding RBI pages without tripping the rate limit (2026-11-20):** the notifications and press-release listing
  pages show only recent items; a web search limited to rbi.org.in finds older circulars and press releases
  (read the excerpts, then open the page once). About 10 single pages fetched 8–10 s apart caused no block.
- **Cut-off traps** are themselves exam material and lesson content: e.g. the export realisation period went
  9 → 15 months (Dec 2025) → 9 months (5 June 2026, before the 30 June cut-off) → new regulations from 1 Oct 2026.
  Rules issued before the cut-off but effective later (ECL, new credit-risk SA, both from 1 Apr 2027) are taught as
  "issued, coming"; the old rule remains the answer until then.
- **Old figures in the exam options (2026-11-22, A13 examiner review).** When a rule book is replaced (the 2026
  export/import regulations dropped the old MDs' fixed numbers), IIBF's question bank can lag. Every lesson teaches
  today's rule first and keeps the old figures on "older books say" trap cards; once per topic it says the answering
  rule aloud: answer by today's rule, but if the options offer only an old figure, the item was set on the old rule,
  so pick the old figure (A13 N018a; A11 follows it through its trap cards).

## 4b. Public class videos as a depth checklist (2026-11-20)
- **Why**: the syllabus lists topics but not how deep each goes, and the official courseware is not available to us
  (§4). Public YouTube classes show which sub-points teachers cover under each syllabus topic and how deep they go.
  Owner: "we can also get syllabus and depth from YouTube videos; I can run Termux commands".
- **Rules**: captions only, as a checklist of sub-points and depth (definitions, sums, which rules are named). Where
  two independent teachers both go deeper than our plan, that sub-point goes into our plan. Facts still come only from
  primary sources (teachers can be wrong or out of date). Nothing is copied: no wording, examples, numbers or
  questions. The caption files stay in Drive (`BFM/_downloads/class_captions/`), never in git.
- **First batch (2026-11-20)**, two teachers per module, English, 2025–26, fetched on the owner's phone:
  A `iJFpo1KxvwI` (Oliveboard, 6h46m), `WdahzvQFxjM` (JAIIB CAIIB Prep, 3h40m); B `RHRsSMD7jdo` (Oliveboard, 5h08m),
  `nT9q_w5BHng` (JAIIB CAIIB Prep, 4h17m); C `3JrJW-V0eB0` (Oliveboard, 4h52m), `GOTBkyj8alM` (JAIIB CAIIB Prep,
  3h30m); D `dKHPEkNXcjo` (Oliveboard, 3h39m), `z9sh93uXimE` (JAIIB CAIIB Prep, 3h32m). Each as `.en.vtt` and
  `.en-orig.vtt` (identical for these English videos).

- **The official book (2026-11-26)**: the owner bought IIBF/Macmillan *Bank Financial Management* (1st ed. 2023)
  and shared a scan (asked where it came from: "I bought the book"). It is the courseware IIBF's question writers know
  best, so it now sits at the top of layer 4. Its 31 units follow the syllabus order and its section headings match
  our 195 sub-topics one for one, so it adds depth, not scope. Same rules as the classes and stricter: a checklist of
  sub-points, kinds of worked sums and kinds of questions; **no wording, examples, numbers, tables or questions
  copied; no fact taken from it** (it is written to rules of about 2022, before FEM-EIGS 2026, the 2025 RBI Directions,
  the 2026 ECB framework, ISBP 821). Its out-of-date figures are likely wrong options, so they become trap cards. PDF
  and text in private Drive folder (My Drive, outside the link-shared CAIIB; moved 2026-12-22) `IIBF_books/`, never in git; `tools/research/book_unit.py <unit>`; how a review uses
  it: `research/bfm/depth/iibf_book.md`.

## 4c. The content method in layers (2026-11-20)
- **Proof before plans (2026-12-24, ABFM / BRBL).** Every distinct past question is answered from the numbered facts (`facts_all.csv`, a fact keeps its number for ever), gaps are filled and proved again (`tools/research/check_proof.py`), then every fact is read again for clashes, old rules and claims its quote does not support; Claude's corrections go into `fact_fixes.csv`. Lessons: (1) Gemini sees only the first part of a big Drive file (it missed 35 rows at the end of a 166 KB table and never knew): give files under about 90 KB, name the first and last row and ask it to confirm them; (2) a keyword-filled answer table looks perfect: read a random sample; (3) the Gemini that writes a fact also marks it, so a second check by another job is needed.
- **Questions that arrive late are proven too (2026-12-24).** The exam-review captions gave 2,014 more distinct ABFM questions and 1,589 BRBL ones after the first proof test. `check_recalls.py` tests every time mark, `bank.py` keeps old question numbers for ever and adds the new ones (`batch` column), `proof_jobs.py <subject> "<name>"` sends only the unproven ones to Gemini with the facts of the same sub-topics. A bank closes when `check_proof.py` shows every question answered.
- **A plan is checked by machine (2026-12-24, ABFM Module A first).** The class list is ours (`research/<s>/course_plan.csv`: every syllabus id in one class). `tools/research/plan_jobs.py` gives each class a small
  pack (its facts, its past questions with the proven answers); Gemini plans the steps and puts every fact and question id into a table; `plan_jobs.py <s> --check A` refuses a plan with one id missing.
- **New questions too (2026-12-24, ABFM / BRBL).** Old questions rarely repeat, so after the proof Gemini writes new
  hard questions for every sub-topic, never-asked ones included, in the forms the examiner uses now (`*_NEWQ_*` tasks),
  and answers them only from our facts; each gap gets a sourced fact. The questions stay in Drive, not in this public repo.
  Better sources for weak facts sit in `research/<s>/fact_sources.csv` (`check` = library / page / not opened).
  First round: 1,286 new questions so far, about four in five decided by our facts, 267 missing facts added. Weakest: BRBL Module A (half
  decided), so a second round of different questions runs on the weak modules until the gaps close. **An exact quote does not prove
  a current rule**: two quotes matched their page but came from replaced RBI rules (gold auction floor, loan spread). Every new
  fact is checked against the newest Direction on the subject.
  Second round (24 Dec, 738 different questions): ABFM A 122 / 132, D 125 / 153; BRBL A 125 / 150, C2 147 / 168, but BRBL D2 only 95 / 171: whole
  sections of the Companies, LLP, Property, RTI and IT Acts had no fact, and random questions find such holes only by luck. So the
  Acts are now read **section by section** against our facts (`BRBL_SWEEP_*`); do this for every law-heavy unit before the question test.
  First eight sweeps (24 Dec 2026): 616 new facts, 583 quotes exact, 30 older facts corrected. **Laws to watch before the freeze:** the Corporate Laws (Amendment) Bill, 2026
  (Companies Act and LLP Act: penalties, small-company limits, CSR) is listed for the session of 21 to 30 Dec 2026; if it becomes an Act by 31 Dec, re-check every penalty in BRBL
  D15 to D23 and teach it as "issued, coming" until notified. The Jan Vishwas Act 2026 (No. 8 of 2026) changes only one point for banks: RBI Act s. 58B(4AA), the auditor's fine, goes.
  Also watch: the Banking Corporate Governance Reforms Bill, 2026 (foreign holding in public sector banks 20 % to 49 %, SBI boards; not passed) and the
  notification of MSMED Act ss. 18, 18A and 19 as changed by the 2026 Act (90-day mediation and award; not in force).
  Last nine sweeps (24 Dec): 676 new points; round 3 of the new questions, BRBL A 142 / 150, D2 146 / 171, and the 36 gaps filled. **Three Acts changed in
  2026 and most notes in the market are old:** Bankers' Books Evidence Act 2026 (from 1 Oct), MSMED (Amendment) Act 2026 (from 15 Oct and 15 Dec), IBC (Amendment)
  Act 2026 (from 26 May). All three were read section by section and 84 facts corrected; old rules are kept as traps. Gemini's points on them had four
  wrong section numbers and three replaced rules although it named the 2026 Acts, so **a law changed this year is always read in the Act itself.**
  **Parallel batches need their own names (24 Dec):** one Drive folder holds one open request, so `ABFM_RECALLS` r5 to r11 overwrote each other and only one ran. Use
  `ABFM_RECALLS_5 r1`, `_6 r1` and so on; `handoff.py task` now refuses to overwrite an unanswered request.
- **Why layers**: the owner cannot judge the subject, there is no human beta group, and the official courseware is not
  available; so no single source can be trusted to decide the course. Each layer catches what the one before misses:
  the syllabus gives the scope; the **source documents** give the depth (IIBF's question writers and its book both
  draw on the same RBI/FEMA/FEDAI/ICC/BCBS texts, so a fact sheet of every testable point in them is the closest we can
  get to "what can be asked"); the **question blueprint** turns each sub-topic into every kind of question it allows,
  which is how unseen CBT questions are covered; public classes (several teachers) check that no common sub-point is
  missed and show which rules are commonly taught wrong; recalled questions show IIBF's style; JAIIB prerequisites get
  refreshers; three independent reviews (expert, examiner, beginner) and a module exam test (target 75+) prove it.
- **What the first full run taught (A00, 2026-11-20)**: fact sheet → script with cue sheet → three fresh reviewers
  (expert, examiner, beginner) → fixes → re-review, three rounds to ADOPT. The reviews caught one real teaching error
  the author had made with the rule text in hand: the FEDAI holiday rule ("known holiday → preceding working day")
  applies only to the delivery date of a merchant forward contract (Rules 1.4, 5.2), while spot simply skips holidays.
  They also caught a hook that was false under FEMA s. 2(h) ("foreign currency is the note") and a missing JAIIB
  refresher (balance of payments). Lessons: (a) reviewers must read the rule text, not our notes about it; (b) a
  beginner reviewer finds the undefined words an expert no longer sees; (c) count spoken words by joining wrapped
  lines (one reviewer's count missed continuation lines); (d) reviewers' suggested rewrites are checked too: the
  beginner's holiday rewrite repeated the same scope error.
- **What the first two class checks taught (2026-11-20)**: the v2 plan, built from recalled questions, missed three
  syllabus sub-topics outright and about 400 sub-points the classes cover; and the most popular classes teach outdated
  rules (old TCS slabs, pre-2026 ECB, CRR above 3%, 90% daily CRR, old LCR run-offs, IFR as capital). Teaching the rule
  as at the cut-off is part of our quality edge.
- Rules in CLAUDE.md ("What the course must cover"). Fact sheets live in `research/bfm/facts/`.
- **Order of work for every new subject (2026-12-23, ABFM and BRBL first; what ABM taught).** Owner: "in a hurry don't lose the quality as you did earlier for ABM… our followers should be able to answer every
  question of previous exams". ABM was written first and checked against the past questions afterwards: gaps, late-added points that broke the flow, and two repair rounds on 95 classes. So the checks now come **before** the writing:
  1. official syllabus split into ids (`syllabus_official.md`);
  2. **past questions first and complete**: exam-analysis captions (phone queue), memory-based pages and papers, every cycle since 2023; one bank with repeats counted; the bank is closed before any plan is written;
  3. the examiner's pattern (forms, cases, typed answers, traps) from the same sources;
  4. fact sheets from primary texts, every quote checked by machine; the owner's copy of the book used only as a list of topics (never copied);
  5. the class plan: each class lists its syllabus ids, **every bank question it must answer**, today's question forms, the two ideas most easily confused, and its mind map. No question may be without a class;
  6. the script is written from that plan, so nothing is squeezed in later. It is accepted only when the words answer each listed question (quote each), every sum is solved twice, and the mind map is in;
  7. a fresh listener who has seen nothing hears it: 8+ for clarity and flow, numbers spoken aloud and not only "on the board"; fix, then a second fresh listen by a DIFFERENT Gemini (`lock_class.py` checks it); before the first listen run `script_check.py` (no pause without a question) and `untaught.py` (nothing asked before it is taught, 25 Dec 2026);
  8. lock, then the voice page. One module at a time; a lesson is never called ready on the writer's own score.

## 5. Lesson design (proven on two samples: A1 and Incoterms; template locked 2026-11-20)
- After a short warm-up (§5b), open on a real branch situation with a question (A1: a father sending a university fee and a shrimp exporter with a
  sight bill at the same counter, four rates on the board). The rule arrives as the answer. Never reuse a
  competitor's example.
- One stable picture per idea, reused across lessons: e.g. **the bank's counter** for forex (currency coming in =
  bank buys = lower rate, green; going out = bank sells = higher rate, red); **the rate ladder** for margins and
  premium/discount (always moves in the bank's favour); a **balance scale** for base vs quote currency (multiply or
  divide).
- A **mind map that grows** as the lesson goes, the same layout every time for that module (place memory).
- Numericals: one sum in 2–3 minutes, every step on screen, IIBF-allowed calculator keys shown; three variants of
  the same sum; a "trap" card for the classic mistake (customer's view vs bank's view; margin add or subtract;
  multiply or divide).
- Explain once, then a short animated recap; no repeated re-explanation, no tangents, no reading paragraphs aloud.
- End: the finished map, 3 practice questions ("pause now"), and the matching PDF page.
- Learning science behind it: dual coding (words + pictures), chunking, retrieval practice, spaced revision,
  worked examples, interleaving of similar-looking problems.

## 5a. Video design: what the research says and how we use it (2026-11-14)
Creativity comes first; the research below is the floor we build on, not the ceiling (owner, 2026-11-14: "first
preference is your creativity").

| Finding | Evidence | How our lessons use it |
|---|---|---|
| **Misconception first** beats plain explanation: state the wrong idea learners hold, then break it | Muller et al. 2008 (Newton's laws videos): refutation d ≈ 0.79, dialogue d ≈ 0.83 vs plain exposition; plain videos even raised confidence in wrong ideas | every lesson opens on the wrong answer most candidates give (from our recall data and doubt threads) and makes the viewer commit to an answer first |
| **Dialogue** of a learner and an explainer | same study (largest effect) | one teacher voice that says the learners' thoughts aloud ("some of you think X, others Y"; §5b, after the owner preferred one voice over a two-character dialogue) |
| **Coherence**: cut everything that is not needed | Mayer 2021: median d ≈ 0.86, 18 of 19 tests | no decorative stock footage, music under speech kept low, no logo animations mid-lesson |
| **Signalling**: highlight what matters | d ≈ 0.46 | one colour code across the module (green = bank buys, red = bank sells, amber = reversing) |
| **Segmenting**: short, learner-paced parts | d ≈ 0.67–0.77 | each lesson in 3–4 chapters of 2–5 minutes; chapter titles slide in while the teacher speaks (no silent cards since r4); the app can serve chapters separately |
| **Short beats long** | Guo, Kim, Rubin 2014 (6.9 million edX sessions): engagement drops after about 6 minutes; Khan-style drawing beats slides | chapters under 6 minutes; things are *drawn and built* on screen, never slides of text |
| **Prediction prompts**: ask before telling | anticipatory prompts promising but less studied (Renkl et al.) | "Pause: which rate?" with a visible countdown before every reveal |
| **Worked example → faded example → own try** | worked-example effect; fading with prompts (Atkinson, Renkl & Merrill 2003); video examples alternated with practice beat practice alone | sum 1 fully worked; sum 2 with steps blanked for the viewer; sum 3 the viewer's alone |
| **Concrete → picture → abstract** | concreteness fading (Fyfe & Nathan); analogies help finance learners with less background (IZA 2025) | real counter scene → icon (arrows, ladder) → formula; the picture stays on screen while the formula appears |
| **Retrieval and spacing** do the remembering, not length | spaced retrieval research; embedded questions g ≈ 0.52 (Ploetzner 2024, secondary) | every lesson ends with 3 questions; the next lesson opens with a 30-second recall of the last one |

**Our signature devices (Module A)**
- **The counter, from above**: the whole module happens across one counter; the camera can *flip* to the customer's
  side to show why intuition fails (the flip is the visual for "amber: reversing a deal").
- **The rate ladder**: a vertical scale with the interbank quote in the middle and four rungs; every rate in Module A
  is a position on it.
- **The calculator**: an on-screen 8-function, 12-digit calculator (the IIBF-allowed kind) presses the real keys.
- **"Some of you / Others"**: two faceless learners with thought clouds carry the common wrong answer and the right
  one; the wrong cloud fades and is crossed out. The teacher never mocks, just shows the counter again. (Replaced
  the first idea, a young officer character, when the owner chose one voice; §5b.)

## 5b. Voice: a class, not a documentary (owner feedback on A1 r1, 2026-11-14)
The owner watched the A1 r1 cut and said the narration "feels like a documentary or story narration, it's not like a
class. A class needs to be more conversational, in the most general speaking way. It should not feel boring at all."
The cause was the writing: v2 used voice-over style (short dramatic fragments, "Same counter. Same dollar. Same
morning.", a narrator describing scenes) and a calm narration voice read as one long block. Officers studying in the
evening want to feel someone is *talking to them*. From A1 v3 on, every script follows these rules:
- **Talk to one person across a table.** "Okay, let's start…", "Let me ask you…", "See, here's the thing…". Use
  "you" and "I"; the teacher is an AI voice with no name or back-story and never claims to be a person.
- **Spoken English, not written English.** Contractions (it's, that's, don't), full natural sentences, Indian
  classroom phrasing ("into" for times, "simple", "right?"). No three-word dramatic fragments, no trailer lines.
- **Ask, wait, react.** Every question gets a reaction after the answer ("Got it? Good.", "Did you? Great."). A
  wrong guess gets warmth ("Good try, and many of you thought so"), never mockery.
- **Say the rule twice in two different ways** (once exact, once as a hook: "In means buy, out means sell").
- **Signpost like a teacher**: "Now be careful here, this is where people slip", "Don't worry about this now".
- **Close like a class**: "That's it for today… see you there."
- **A different greeting and a different goodbye in every video** (owner on Incoterms r4, 2026-11-19: "for each
  video we do different wishes, different off wishes"). Learners watch at any hour, so the default is time-neutral;
  "good evening" or "good night" only when the lesson is meant for an evening slot, and never in two videos running.
  Keep a small register per module (`greeting`, `goodbye` per video, in each script's header) so nothing repeats.
  Openings to draw from: "Welcome back, everyone." · "Hello, and welcome to today's class." · "Good to see you here
  again." Closings: "That's it for today, see you in the
  next class." · "Take care, and keep your calculator handy." · "Well done today, rest a little before the next one." ·
  "That's the class. Revise the map once, and I'll see you soon." Write new ones; do not copy a provider's sign-off.
- **Money in the currency the deal uses.** Trade, LC, export and import lessons use US dollars, because Indian trade
  is mostly invoiced in USD and IIBF's forex and LC sums are set in USD. Say "US dollars" the first time, "dollars"
  after that, and write "USD" on screen. Rupee lessons (NPA, CRR, capital) use rupees. Indian digit grouping
  (1,25,400; "one lakh twenty-five thousand") is fine for our audience in both, as long as one video does not mix
  styles.
- **Voice choice**: a conversational/educational voice, not a narration one; stability around 35–45% so the pitch
  moves; generate per chapter, not the whole lesson in one block, and listen to the first minute before the rest.
- Facts, numbers, rule versions and line ids do not change when only the voice style changes.
- **A live class, not a talk to camera** (owner on v3, same day: "he is teaching in a live class with students
  inside the class; not directly into content; connect them to the class first, and in between also"). So every
  lesson has: a **warm-up** before the first fact (greet, "long day?", notifications on silent and calculator out, ask the
  room a question, say why today's topic matters with a true number from the Importance Map, promise "no heavy
  theory, stay with me"); a **check-in at each chapter break** (a student's one-line reaction, a joke, "stretch for
  a second", "I need full attention for this part"); small check-ins inside chapters ("Everyone with me so far?",
  "Everyone, listen to this one carefully"); a **warm close** with a small homework and "see you in the next class".
- **An online class, not a classroom** (owner, same day: "wishes are fine, no fake 'come in, come in'; they are
  in class but not a physical class"). Greet and connect, but no physical-room cues: no "come in, take your seats",
  "hands up", "I can see your faces", "phones on silent". Use "welcome to the class", "notifications on silent",
  "just think about it", "I know it's late".
- **One voice: the teacher voices what the students think** (owner, same day, on v4: "only teacher narration is
  better, a single voice; but what students think, we tell: some think this is correct and some that"). v4 tried two
  student characters (Meera, Ravi) in a multi-speaker dialogue; the owner preferred a single voice. So the teacher
  says the split out loud: "I know what many of you are thinking: X. And a few of you are thinking Y." Then the
  reveal. This keeps misconception-first and prediction (§5a) without extra voices. On screen: two thought bubbles,
  "Some of you" and "Others", never made-up percentages. Disclosure card: "The voice in this lesson is AI-generated."
  The teacher stays an unnamed AI voice with no back-story, never "Sir".
- New lines added for class moments get a letter suffix (N00a, N15a, N04a) so the old line ids and video code stay.
- Voice text is built by `tools/video/voice_blocks.py --target 9000 --max 10000`: parts of about 9,000
  characters, never over 10,000, cut between lines (natural pauses), a chapter break preferred when one is near
  (owner, 2026-11-20: first "max 10000 where natural gap is there", then "keep around 9k"; chapter-only cuts gave
  about 5,000; earlier 1,400–3,000), one generation each,
  as Markdown and as a phone page with one Copy button per part (the owner generates each part in ElevenLabs from the
  phone). With one voice
  each part is a single block; the tool still supports multi-speaker turns if a lesson ever needs them. ElevenLabs
  v3 expression tags (`[chuckles]`) are allowed sparingly; the page can strip them for other models.
- **2026-12-07: the Gemini handoff polish spec (Drive `_gemini/CAIIB_BFM_Claude_Handoff_Polish_Spec`), and what the
  owner kept.** The spec asked for parts of at most 3,500 characters, R-B-I-style letter spelling, and stripped tags.
  Built (`tools/voice/say_it_right.py`, `voice_lint.py`, `rebuild_class_voice.py`, `voice_blocks.py --chapters`),
  then the owner corrected two of them the same day: **parts stay 9,000–10,000** ("ElevenLabs generates well, no
  problem"), and **acronyms are written plain** ("R-B-I … our audio speaks R space B space I, then it feels robotic,
  missing naturality"): the sanitiser now collapses C-C-I-L → CCIL, keeping the hyphens only where the plain letters
  read as an English word (AS seventeen, FAR, ERIC, US). Kept: tags and dashes out of the paste text, wrapping quotes
  dropped, Form VIII → Form eight, bps → basis points, respellings (FAY-ma, MY-bor) untouched, the lint gate with
  `--fresh`. Spec claims found already true: hold silences from `H:` cues were already opened by `flow_voice.py`.
- **2026-12-07, the owner: "sameness is the main problem … should not feel boring, generic AI tic … student already
  might know something, we don't need to explain that much regular things; what is important and confusing, spoon-feed
  them."** `tools/voice/sameness.py` measured the template across the 41 locked A and C scripts: "Pause check for
  chapter N" 73 %, "If you remember one thing from chapter N" 54 %, "Many of you think" 49 %, "see you in the next
  class" 46 %, "Now the map, from memory" 44 %, "Chapter N. First, from chapter N−1" 39 %. Rule written into the lesson
  spec ("Natural, not a template"): do the moves in the lesson's own words, vary openings and closes, depth follows
  confusion. Pilot: C06 c3.1 (21 transition lines reworded; no fact, number or line id changed); its shared phrases
  fell to topic words only (dates, CCIL).
- **2026-12-07, the pass over all 41 locked A and C scripts** (owner: "Proceed"). `tools/voice/template_lines.py` lists
  the spoken lines that match the template patterns (pause-check slots, "one thing to remember", "quick recall from
  chapter", "many of you think", "the twist", "lock your answer", "phones on silent", "map from memory", "see you next
  class"); each was reworded into the lesson's own words, keeping every fact, number and line id. Result: 0 template
  lines in any script; `sameness.py --min 0.25` lists one phrase only, a date ("October twenty twenty-six", 27 %).
  Goodbyes re-checked: no two alike (`greetings.md` regenerated from the scripts). Lesson learned: a rewrite tends to
  slide back into the same tics ("from memory", "remember one thing"), so run `template_lines.py` after every edit,
  not just once.
- **2026-12-07, plain words for a non-banker** (owner: "I'm not the student, even I don't know that much banking
  terminology because I'm not a banker; fix that too; which is important for examination and which is confusing,
  concentrate more on them; they should pass in one attempt if they watched all our videos; simple regular Indian
  English, cover everything"). Owner chose lessons up to 18–20 min and "one pilot, then all". Why: our scripts were
  written for bank officers and had grown telegraphic: C07 c3 spoke B-P-V, M-D, N-O-O-P-L, H-T-M and A-F-S without
  ever saying what they mean. `tools/voice/plain_check.py` (short form spoken first without its full form, or a line
  over 25 words) found 741 such spots across the 41 locked A and C scripts. Pilot C07 c4: every term in plain words
  the first time, five Tier-A confusion points spoon-fed with a worked example each, 14.5 → 20.3 min.

- **2026-12-09, expressive cues (owner's spec "Realistic eleven_v4 expressive narration", taken as a refinement only:
  "use it refinement only, to be more natural and realistic").** The owner's tests on an ElevenLabs v4 voice: a light
  vowel stretch ("Okkkkk", "Buttttt", "Sooooo") or a hesitation word ("Hmm", "Hold on") at a structural turn gives breath,
  pace change and stress that clean textbook lines don't; typed laughter ("Haha") makes the model over-act a belly laugh.
  Kept from the spec: cues only at turns (reset, trap, story hook, held question, effort), at most two in 150 spoken
  words, never in a line with numbers, rates, dates, formulas or rule names, no laughter, stretches never printed.
  Not taken, because our own rules win: the spec's `...` beats and em-dash pivots (`say_it_right.py` turns dashes into
  commas and colons, and `voice_lint.py` fails on them), and mastering without Resemble Enhance (the raw voice hisses,
  §5e: only enhanced takes are used). How: a caret in the script (`Okay^,`) becomes the stretch from
  `say_it_right.json` "stretch" in the voice text only (`voice_blocks.py` passes `stretch=True`); captions and the
  timeline keep "Okay". `voice_lint.py` (g) fails on laughter, more than two stretches or "Hmm" in 150 words, a stretch
  or "Hmm" beside a number, and a caret on an unlisted word. The spec was tested on a different voice and model than
  ours: **audition the first lesson that uses cues on the course voice** (listen to every stretched word in the take;
  one that sounds forced is removed) before using them across a module. New and revised scripts only: locked voice
  pages are not changed.

## 5c. The v2 look: a notebook that is drawn, and a map that grows (owner, 2026-11-19)
Owner on the Incoterms r1 cut: "voice is fine, but visuals look too plain; need more refinement; and what about mind
maps? Look at research and use your creativity as tutor." r1 was dark slides with small parts and a lot of empty
space, a road made of dots, and no mind map on screen.
- **What the research says** (on top of §5a): concept and knowledge maps help learning more than reading the same
  content as text (Nesbit & Adesope 2006 meta-analysis, about g = 0.6), most for learners who build or follow them
  step by step; a map that is *built* in front of the learner beats a finished one shown at once (segmenting,
  signalling); words placed next to the picture they belong to beat words apart from it (spatial contiguity, Mayer);
  drawing on screen beats static slides (Guo et al. 2014; Fiorella & Mayer on generative drawing). And a learner on a
  phone needs large shapes and type: nothing under about 24 px at 1080p.
- **What we do**:
  - **A notebook page**, not a dark slide: cream paper with a faint grid and a margin line; ink drawings; teacher's
    notes in handwriting with a gold marker stroke drawn under them (`video/src/kit/look.tsx`). Warm and familiar,
    like a good teacher's notebook, and it reads well on a phone at night.
  - **The road is the real journey** (`kit/journey.tsx`): Tiruppur factory → truck → Chennai crane → ship on the sea →
    Rotterdam crane → customs → the buyer's shop, with the 7 stations under it; the red baton is a flag planted at
    the risk station, the blue line an arrow that runs as far as the seller pays. Same places in every Incoterms
    lesson and in the LC and export-finance lessons.
  - **Rule cards** in four family colours (E slate, F teal, C amber, D magenta), so the family is seen before it is read.
  - **"Some of you / Others"**: two faceless learners with thought clouds; the wrong cloud fades and is crossed out.
  - **A mind map that grows** (`kit/mindmap.tsx`): six branches at fixed clock positions; each branch is drawn on when
    the lesson reaches it, the rest dim; a small "lesson map" card in the corner shows where we are (done ✓, now,
    next); the finished map is the recap and the homework ("draw this tonight").
- Style frames were shown to the owner before the full rebuild (`video/src/StyleFrames.tsx`).
- **Independent review (2026-11-19, `course/bfm/A/A9_incoterms/review_look_v2.md`): ADOPT WITH FIXES**, all applied
  in rev 1 of the kit: the misconception cloud now shows the script's real trap (N06a) with "Under CIF" in the
  question and a PAUSE countdown card; signal colours mean one thing only (scenery is neutral inks, greys, browns; map
  branches neutral, the current one ink); one-word station labels at 32 px, leaves 56 px, nothing under 30 px; the four
  families differ in lightness and each has a shape (E square, F triangle, C circle, D diamond), ink text on the light
  ones; cost label at the arrowhead ("freight to Rotterdam port"); the C-rule gap drawn as a bracket ("buyer's risk ·
  seller's freight"); "sea · air · road" and a plane for any-mode rules; title card with rule version, AI-voice and
  illustrative notes; map sub-title "whose risk? whose cost?"; balanced map growth, dim 0.55, 3 leaves of about 4
  words; the corner lesson map only at chapter cards; paper toned down for night viewing. Next (rebuild): every
  draw-on tied to its spoken word; one camera panning one page; three sound cues (flag thud, arrow whoosh, correct
  chime) and music only in warm-up, chapter cards and close; a "trap" sticky-note card.

## 5d. Smoothness: the picture follows the voice (owner on Incoterms r2, 2026-11-19)
Owner: "missing smoothness; scenes coming in between without sound in the audio gaps; the audio also feels not so
smooth; is it the 6 runners and the join? Visuals should follow the narration: while you are saying something, slowly
draw a line or curve from here to there till the sentence finishes, to lock the students. Get more tricks. Nowhere
should feel sudden changes, glitches, blanks."
- **Measured on r2** (not guessed): the 6-runner join is **not** the cause. All 31,369 frames are exactly 1/30 s apart
  and the sound is rendered in one piece by its own runner. The roughness is ours:
  - **Sound:** we cut the owner's two continuous takes into 77 lines and re-spaced them with a fixed 0.35 s gap.
    That throws away the natural rhythm and breaths of the voice. There are also 58 silences over 0.6 s and 16 over
    1.5 s (pause holds, chapter cards). They are dead digital silence, which sounds like a fault.
  - **Picture:** whole scenes switch at line starts with a 0.3 s fade, often inside those silences. Elements pop in
    on one word instead of growing with the sentence, and nothing moves during the holds.
- **Research behind the fix:**
  - Temporal contiguity: words and the picture they describe at the same moment (Mayer).
  - Cueing and visual guidance: a moving cue such as a pen, a pointer or a growing line tells the eye where to look
    (de Koning et al.).
  - Dynamic drawing: watching an instructor draw beats seeing a finished picture (Fiorella & Mayer).
  - Continuity: avoid cuts, since every cut costs a reorientation.
- **The rules from r3 on ("flow engine")**
  1. **The voice is never cut up.** Use the owner's continuous takes (generated in ElevenLabs) as they are. Open space only where the
     lesson needs it (pause countdowns, chapter cards). Fill it with room tone and a quiet music bed, faded in and out,
     never dead silence. Line ids map to the time inside the take, not to separate files.
  2. **Every visual is bound to a phrase, not a frame.** It starts on the first word of its phrase and *keeps
     drawing until the phrase ends*: an arrow grows across the sentence, an underline follows the words, a number
     counts up as it is spoken. Nothing appears in a single frame.
  3. **One page, one camera.** No scene cuts. The camera glides (1–1.5 s, ease in-out), starting just *before* the
     sentence that needs the new area. Earlier drawings stay on the page, dimmed, so the learner keeps their place.
  4. **No change in silence.** Transitions happen while the voice is speaking about the new thing, never in a gap.
  5. **Holds stay alive.** The countdown ring drains, the map draws on, a soft pulse. The screen is never frozen or
     blank.
  6. **More tricks:**
     - the caption highlights each word as it is spoken;
     - a pen tip leads every line that draws;
     - a dashed "ghost" when a question is asked, inked in when it is answered;
     - a soft zoom on the key word;
     - an object morphs into its icon (concreteness fading);
     - the map branch pulses when the lesson calls back to it;
     - the baton is *handed* hand to hand, not placed.
  - **Tools (built 2026-11-19 for r3):**
    - `tools/video/flow_voice.py` builds `voice.wav` from the takes. It splits each take only at
      the middle of the natural pauses, opens gaps for holds and chapter cards, swaps in re-generated lines, and writes
      the timeline JSON with `voice` and `gaps`.
    - The music bed is the shared library's `bp08_flow` (no drums), looped with 6 s crossfades. It sits at -21 dB, is
      sidechain-ducked under the voice (attack 120 ms, release 1.2 s) and rises in pauses (about -25 to -30 LUFS). It
      is mixed with ffmpeg into `mix.flac` (Drive `CAIIB/BFM/<video>/flow/`), and the composition plays that one track.
    - In `Incoterms.tsx`: crossfading `vis()/fo()/Fd` instead of `during() ? … : null` pop-ins; scenes crossfade
      over 18 frames with no dip; captions grey out the words not yet spoken and fade in and out; each rule's blue
      line draws across its whole phrase with a pen tip; the baton slides from station to station.
    - `tools/video/smooth_audit.py` runs in `render.yml` and writes its report to the run summary. Baseline r2:
      18 dead silences and 3 hard cuts, all in silence.
  7. **A smoothness audit before every render:**
     - no silence over 0.8 s outside planned holds;
     - no element whose opacity jumps more than 0.2 in one frame;
     - no camera move or scene change during silence;
     - no frame without something moving for more than 2 s.

## 5e. How a lesson becomes smooth: the r4 method (owner on Incoterms r4, 2026-11-19: "came out very good")
Four rounds on the Incoterms sample taught the method below. Every lesson is built this way from now on, and the
checks decide when a cut is ready, not a feeling.
- **1. Voice, as generated.** The owner generates each part in ElevenLabs v3 as one take (an AI voice). `tools/video/flow_voice.py` splits the takes
  only in the middle of natural pauses, opens space only for planned holds (prediction countdowns; no chapter gaps,
  `timeline.py` CHAPTER={}), swaps in re-generated lines, and writes the timeline JSON with every word's time. The
  music bed (shared library, no drums) is looped with crossfades and sidechain-ducked under the voice, then mixed
  into one `mix.flac` (Drive `CAIIB/BFM/<video>/flow/`). No dead silence anywhere.
- **2. A beat for every sentence (the cue sheet).** For each script sentence, the picture must answer: either a
  scene element appears or changes on that sentence (`sk(id, k)` = the frame of the k-th script sentence's first
  spoken word, matched on two words), or the teacher writes a short note (`B(id, k, text, x, y)`; `W(id, word, nth,
  …)` when the voice splits a sentence differently from the script, or when a number or a letter-code starts it).
  Notes are written left to right at the speed of their sentence, with a gold highlighter band, and stay until the
  next note or the end of their own line, whichever comes first (r4 let notes linger into the next scene, which is
  how they landed on station labels, quotes and the pause card). Things the voice names light up ("the teacher points": stations, documents). Map moments sit where the
  voice talks about progress ("that's part one", "deep breath"), and chapter titles slide in while the teacher
  speaks. From now on every script carries this cue sheet next to its lines, written with the script, not after.
- **3. No jumps.** Every appearance and disappearance is a crossfade (`vis/fo/Fd`, scenes overlap by 18 frames, never
  a dip to blank); the page holds still (no constant drift: it hid problems and blurs text on phones); a scene
  switch is a crossfade, never a hard cut.
- **4. The checks, every render** (all in `tools/video/`, all must be clean before the owner sees a cut):
  - `smooth_audit.py`: dead silence over 0.8 s, hard cuts, frozen screens (the planned countdowns are listed, not
    failed). Runs in `render.yml`.
  - `sentence_sync.py`: for all 335 sentences, does the picture change between 0.8 s before and 1.5 s after the
    first word (caption strip ignored), and is there any voice over a picture unchanged for more than 6 s.
  - `overlap_check.mjs` + `overlap_check.py`: the lesson rendered one layer at a time (scene, notes, caption), one
    frame per second; flags any second where a note's ink lands on the scene's ink, or the caption box hides scene ink.
  - `sync_sheet.py`: a frame every second (or every 4 s) with the words being spoken under it, for the owner and for
    any reviewer who wants to see it rather than read numbers.
- **What the numbers did** (Incoterms, sentences with no picture change of 335): r3 87 *measured with the drift on,
  which hid most of them*; r4 candidates 214 → 129 → 51 → 22 → 6 → 1 (borderline, a note is there). Each round:
  render on the 6 runners (≈7 min), run the checks, fix exactly what they list.
- **Mistakes that cost a round, so they are rules now:** script sentences and transcript sentences differ ("Okay,
  notifications on silent" is one spoken sentence, two in the script), so anchor on the script and match two words;
  a common first word ("The…", "So…") latches onto an earlier one; numbers and spelt codes ("13", "D-D-P") need a
  word anchor; notes placed in the bottom band collide with the caption and are not measured; note writing speed must
  follow the sentence, or a short sentence's note is still being written when the next begins.
- **Voice page = spoken lines only (2026-11-20, cost real credits):** `voice_blocks.py` predated cue sheets and
  copied each line's cue (">" lines) into the voice text, so the first A00 takes read the picture directions aloud
  (31 minutes instead of about 14.5; about 23,000 Creator characters lost). The tool now drops ">" lines and refuses
  to build if cue text leaks. Rule: before a voice page goes to the owner, its word count must match the script's
  spoken count (A00: 2,036), and a sample part is read through once.
- **Where notes go (from the r4 overlaps):** a note never outlives its line; never under a card (the practice notes
  sit above the pause card); never on a road label, a quote bubble or a card corner: use the free top band
  (y ≈ 100–150) or the space beside the scene; in the recap the notes are short and small, top-left, clear of the
  map's top branch; the map's bottom branch sits higher and puts its leaves under the pill in two short lines, so
  neither a two-line caption nor the Mode leaves touch them. The overlap check compares layers, so it cannot see two
  things inside one layer (map leaf on map leaf) or a note on a light card border: look at stills of every map
  and card moment as well. The overlap check counts scene ink below grey 120, so the sea and tinted fills are not mistaken for text.


**Gemini visuals pilot, C07 (2026-12-07).** Gemini (Neon, Android app, Drive handoff) wrote C07's picture code from
`tools/gemini/skills/caiib-lesson-visuals/SKILL.md`: v1 passed the gate first time but was text-heavy; Claude's fix list
1 (mind-map placement, highlight boxes, empty pages, small opening text) gave v2; Gemini then watched the v2 render
itself and found 7 real bugs (wrong caption number "One point ₹2 crore", forex labels on a bond see-saw, pause-card
overlaps, a red arc through text, a mind-map ghost), all confirmed by Claude, fixed in v4. Claude's own share: three
gate runs, about 75 stills, one fix list and three small code fixes, against writing about 1,800 lines. Lessons went
into the rulebook ("Lessons from the C07 pilot"). Gemini's self-review is a lead: it called v4 "ready to ship"
about its own work, so the owner's eye on the render decides.


**Preflight before every render (2026-12-13; owner: "test smoothness, overlaps and quality, satisfaction before render to
optimise more").** `tools/video/preflight.py <COMP>` (run detached with nohup; about 1 h for a 32-min lesson on the
session CPU) renders a quarter-size proxy (`proxy_render.mjs`, every 3rd frame, with sound) and runs on it every check
we used to run only after the 720p render: `smooth_audit.py`, `sentence_sync.py`, `overlap_check`, plus the new
`layout_check.py` (text clipped at an edge, a page crowded for 3 s, an empty page for 5 s while the voice speaks, caption
height, and a pacing summary: share of seconds that change, longest still stretch). Report `.cache/preflight/<COMP>/report.md`
lists every failing moment with the words spoken, ready to hand to Gemini as a fix list. Proven on S00: smooth and sync
PASS, one real notes-over-scene spot (5:05), one real clip (the 0:12 kicker touches the top), two empty stretches.
`card_overlap.py` is advisory there: at a 0.5 s step every big hit on S00 was a normal 0.6 s crossfade, a bar growing,
a chip highlight or a grid redrawing, which pixel counts cannot tell from a real card landing on a card, so preflight
puts the top eight moments on a contact sheet (`cards_review.png`, before / at / after) to look at, and marks it REVIEW,
never FAIL.
**Pauses sit in the real silence (2026-12-22).** Gemini, watching A15 r2 with sound, heard "One … [pause] … hundred per cent".
`stage_audio.py` cut between lines halfway between whisper's word times, which can be half a second off, so the first
syllable of an answer (or the last of a question) landed on the wrong side of the pause: 163 pauses in A00–A19.
`tools/stage/fix_holds.py` now moves each cut into the nearest real quiet run (track length unchanged) and `stage_audio.py`
runs it on every new track; lines it marks CHECK need an ear. A12–A19 tracks are fixed (old ones kept as
`master_pre_holds.wav`), and so are the A12–A14 masters (sound swapped, picture copied). A00–A12 as uploaded keep the
flaw: YouTube cannot replace a video's file. The same review found a sentence ElevenLabs had misread in A15 (N049), which the
word check had missed: **Gemini's full watch with sound is a real gate, keep it.**

## 5f. Voice: ElevenLabs, and the open voices we tested (2026-11-20)
- **Decision:** ElevenLabs v3 is the course voice (owner: "still ElevenLabs is the top notch… we can't compromise on
  quality"). The owner generates each part as one take on the phone. **Licence:** only audio made on a paid plan may
  be sold; the free plan (10,000 credits a month) has no commercial licence. **Cost:** a 14-minute lesson is about
  13,600 characters, so BFM (11–12 h) needs about 830,000 credits with retakes: the Creator plan (about $22 a month,
  about 121,000 credits, which roll over for two months) in the months we voice, about Rs 15–17k in all. The whole
  CAIIB (60–70 h) would be about Rs 70–80k, which is why the other papers wait until BFM earns.
- **Why we tested free voices:** that cost. Every candidate allowed commercial use and read the same Incoterms lines
  (comparison page https://claude.ai/artifact/KY1xtd9MeivaomRmcgHS38):

  | Model (licence) | Share of words a speech checker misheard | Runs on |
  |---|---|---|
  | ElevenLabs v3 (paid) | 1.3% | ElevenLabs |
  | Maya 2 Native, Maya Research, Oct 2026 (Apache-2.0) | 2.5–3.2% | a GPU (free Kaggle T4) |
  | Indic Parler-TTS, AI4Bharat (Apache-2.0) | 5.1–5.7% | CPU, slow |
  | Veena, Maya Research (Apache-2.0) | 7.0% | CPU here, GPU advised |
  | MeloTTS, Indian English voice (MIT) | 8.9% | CPU, fast |

  The checker writes numbers as digits, so part of every score is formatting, not error.
- **What we learned about Maya 2** (the fallback, tools in `tools/voice/`):
  - It runs on Kaggle's free T4 GPUs at about 2× real time (14.2 min of audio in 6.8 min; model load about 2.5 min).
    The Kaggle token sits in the network proxy, so `kaggle_maya.py` skips the Kaggle CLI's own token check.
  - It has **no pause or pitch tags**; emotion tags are best effort. Long text is split at sentence ends and joined
    with fixed gaps (0.15 s by default), which sounded rushed.
  - **Voicing sentence by sentence breaks the flow**: each call starts fresh, so the tone resets at every join
    (owner: "missing natural flow"). Keep one take per part.
  - **Internal chunks of 60 s skipped text** (18 words lost in one part); 25 s chunks were complete. Every take is
    checked word by word against the script (a speech checker plus a diff) before anyone listens.
  - Voices: Sreekar (male; English, Hindi, Telugu) sounded brisk; Vasant (mature narrator) is closest to ElevenLabs
    in pitch. An outside AI review (owner's PDF) and the owner's ear both put ElevenLabs first: warmer, calmer, more
    room around numbers.
  - Our pipeline makes the voice swappable: a new take goes through `flow_voice.py` and a render (about 10 minutes
    per video); scripts and visuals stay.
- **Resemble Enhance tested (2026-11-20, owner asked; MIT licence, usable commercially).** Two stages: a denoiser,
  then an enhancer that *re-generates* the waveform at 44.1 kHz guided by the input. Same 45 s of Incoterms part 1,
  files and spectrograms in Drive `BFM/_shared/tests/resemble_enhance/`:
  - ElevenLabs (128 kbps MP3, nothing above 16 kHz): the denoiser changes nothing (clean input); the enhancer adds
    16–22 kHz (+31 dB) and redraws 8–12 kHz. Phone speakers barely play that range, so little gain.
  - Maya 2 (24 kHz output, so nothing above 12 kHz): real gain. Vasant 4–8 kHz −24.8 → −19.6 dB, 12–16 kHz −54 →
    −35 dB (ElevenLabs −16.7 and −34.6), pauses 8–10 dB quieter, timing kept (envelope match 0.98–0.99). It cannot
    fix delivery (warmth, room around numbers), which is what made ElevenLabs win.
  - Speed: 45 s took 4.5 min on the session CPU. On a Kaggle T4 (`tools/voice/kaggle_enhance.py`, which takes a
    kaggle_maya job's output or a private dataset) a 15-min lesson enhances in about 8 min. Kaggle allows 2 GPU jobs
    at once; inputs mount at `/kaggle/input/<notebooks|datasets>/<user>/<slug>`; the package's `git lfs` weight
    fetch fails there, so the tool fetches them over the Hub API.
  - Full A07 in all three voices, enhanced, same loudness (−18 LUFS): Drive `BFM/_shared/tests/resemble_enhance/full/`.
    Maya takes word-checked against the script: nothing skipped (the flagged runs were numbers written as digits).
  - Not a way around the free ElevenLabs plan: the output is still that audio, so still non-commercial (owner asked;
    declined). Owner's ear decides whether enhanced Vasant is the fallback.
- **The enhancer can change words (2026-11-21, the owner heard it).** In A00 part 1 the raw take said "R, B, I, the
  government, the market"; the enhanced take said "Are I, a government, a market" (three speech checkers agree).
  Enhancing the same 10 s again, with the default settings and with `--tau 0.1`, `0.0` and `--lambd 0.5`, gave the right
  words every time: the generative stage is random, and slow spelt letters are where it slips. So every enhanced take
  is compared word by word with its raw take (`tools/voice/check_enhanced.py`), each damaged span is re-enhanced from
  the raw take (`--tau 0.1`, 10 s clip, about 1 min on the session CPU), checked, and spliced in at the middle of the
  pauses on either side (length unchanged, so the timeline stays). Checking only the raw take, as on 2026-11-21, is
  not enough. The full check of A00 found two more: "simply skipped" → "simply skate" and "cash or ready" →
  "cash already" (part 1, 5:11 and 5:44; small.en, medium.en and large-v3 compared). These two broke again on
  re-enhancing at `--tau 0.1`, `0.3` and with more steps: only `--tau 0.0 --lambd 0.0` (or `--denoise_only`) kept them.
  Short clips mislead the checker ("cash or ready" sounds like "already" even in the raw take when cut to 4 s): check
  repairs in 8 s of context with large-v3. Owner's ear on the whole repaired take is still the last check.
- **A batch of 24 takes (00, A00–A07), 2026-12-18.** Checking 3.4 h twice on the session CPU would take hours, so the
  transcripts run on a Kaggle T4 (`kaggle_words.py`, `kaggle_clips.py`). Lessons: (1) a full-take transcript drops
  whole sentences and re-spells numbers at random, so a raw-vs-enhanced diff of full takes gives hundreds of false
  flags (about 600 here): fold numbers and formatting first (`check_words.py --norm`), then re-hear each spot as the
  same 9 s of raw and enhanced through large-v3, then score both against the script; only 15 real swaps were left
  (deal→day, gross→dross, rate→ray, right→rife, Chennai→chenle, baton→backing…), about one per 14 minutes.
  (2) Re-enhancing a 12 s window at `--tau 0 --lambd 0` or `0.1` fixed most; "rung" broke at every setting and only
  `--denoise_only` kept it (like "simply skipped" in A00). (3) Splice with `splice_fix.py` (cut at the quietest 40 ms
  near each edge, level-matched, length unchanged). (4) Drive: a folder trashed from the phone while a session moves
  files makes rclone create a second folder of the same name; list by folder id. Record: `course/bfm/_batches/voice_check_2026-12-18.md`.
- **A00, the first lesson on the shared engine (2026-11-21).** The A07 timing engine (beats, notes, captions,
  scenes) now lives in `video/src/kit/flow.tsx` (`makeFlow(timeline, captionFixes)`), and Module A's pictures in
  `kit/forex.tsx` (counter, three-pocket coat, world strip, calendar boxes, see-saw, ledger, road, RBI's hand); A07
  keeps its inline copy as the locked template. Two fixes found on the way: `cut_lines.script_lines` read the cue
  sheet into the spoken text (now drops ">" lines, as `voice_blocks.py` does), and the music mix was never a tool,
  so `tools/video/mix_bed.py` now makes `mix.flac` with A07's settings (voice to -18 LUFS, bed -21 dB, ducked).
  Stills of every scene caught a see-saw tilting the wrong way and SVG text that ignored its colour (`fill`, not
  `color`): look at stills before the runners.
- **Enhanced takes only (owner, 2026-11-21).** "In Prithvi voice there is hissing noise while listening that
  irritates the ears, but after Resemble Enhance it's gone." The numbers above said little gain on ElevenLabs; the
  owner's ear on a phone says otherwise: the hiss in the raw take is what a listener notices over 15 minutes. So
  every take, and every re-generated line, goes through `kaggle_enhance.py` before `flow_voice.py`, which now
  refuses a path in a `voice/` folder or named `part_N.mp3` (`--raw-ok` for old tests only). The full chain, as the
  owner confirmed it: paid ElevenLabs plan → voice page, parts up to 10,000 characters (target about 9,000) so a part
  is one continuous take → owner uploads to Drive `BFM/<video>/voice/` → word check against the script → Resemble
  Enhance → `BFM/<video>/voice_enhanced/` → build.

**2026-12-22, short repairs without Kaggle.** When Kaggle refuses (429), install Resemble Enhance in the session (Python 3.11,
torch 2.1.1 CPU, uv venv in `.cache/re`) and run it with `--device cpu --denoise_only` on the short clips only: 24 clips of 12 s
took under two minutes. Full takes still need a Kaggle GPU. Details: `course/bfm/_batches/voice_check_2026-12-22.md`.

## 6. Next-gen PDF (draft)
- One mind map per module; a traps page; a formula sheet with a worked example per formula; a rule-version stamp
  (which cut-off date it follows); a QR code to the lesson on every page; a one-page night-before sheet per module.
- **Pilot, 1 Jan 2027 (owner: "what about next gen pdfs"): notes per class, BFM A01, 11 pages.** `tools/app/notes.py bfm/A01 --push`
  makes the PDF from `notes.json` beside the class script (the blocks are listed at the top of the tool). Half-A4 pages with
  14.5 pt letters: readable on a phone without zooming, two pages on one printed A4. One page is one idea: the class as a map, the
  pictures, each sum with its calculator keys, the traps, one full case, six questions, answers with reasons, and a cover-and-say
  page for the night before. QR code on page 1, "Watch from 3:55" on every other page. Nothing in it that the class does not teach.
  In the app: lesson page → "Notes of this class" (`Notes.kt`).
- **Two versions of every class, same words (owner, 1 Jan 2027: "fine for reading on mobile, but print out not come out good, so provide another version also"):**
  the phone pages, and A4 to print (10 pt letters, two columns, thin lines and no dark areas, ruled lines for own notes). `notes.py` always makes both.
- **All BFM classes (owner's yes, 1 Jan 2027):** a Gemini writes `notes.json` from the class's own words (`tools/app/notes_job.py bfm/A05 …`), `notes_job.py pull`
  tests the form, every sum key by key, and every figure against the script; Claude reads and mends; `notes.py <class> --push`.

## 7. Decisions log
- 2026-12-08: **Heard, not read; and the listener review.** The first real listener (the owner's friend, on the C07
  test build of 7 Dec, raw takes) said, in Telugu: "not explained neatly, clumsy… explains as if one topic has no
  relation to the next… terms used in between are not explained… examples not clear; if a new word is explained when it
  is used, only then is it clear." Two reviews of the spoken text only (fresh Claude and Gemini chats, student prompt)
  agreed: clarity 5, flow 4, exam value 6.5–7, would not pay yet. Earlier AI reviews scored the same lesson 8 because
  they read the cue sheet, which explains what the voice does not. Root causes found in the text: chapters opened cold
  ("Now sort the desk's risks."), only 4 of 135 lines carried a "because / so", 29 question lines, terms such as long,
  short, position and Basel never explained, number chains by ear, mixed rule dates, and four plain errors (VaR ₹1 cr vs
  ₹1.2 cr; "three speeds" with four items; the current HFT rule labelled "old answer"; a mixed-check item never taught).
  Our own 7 Dec passes (sameness, plain words) had cut connecting words. Decisions (owner): C07 split into C07 (risk
  control) and C07b (investment buckets), course plan v5 = 80 videos; lesson_spec "Heard, not read"; every independent
  review now has a listener half (`course/spec/listener_review_prompt.md`, `tools/voice/narration_text.py`) and a lesson
  locks only at clarity and flow 8+. Every locked A, C and D script was written the same way, so a listener pass over
  them follows once C07 / C07b pass and the friend confirms.
- 2026-12-08: **No lesson length target.** Owner: "No to fix the lesson length; it can vary; write the lesson with
  clarity to fit in length, don't make it clumsy; don't keep length in mind while writing lessons." Why: the 12–15 and
  18–20 minute targets pushed us to cut the very "because / so" lines and bridges whose absence made C07 clumsy (C07 c5
  was trimmed from 24 min). Rule: write for clarity and flow; a lesson is as long as its ideas need; split only where
  topics do not belong together (as C07 / C07b), never for minutes. C07 c6 (about 3,300 spoken words) and C07b c2
  (about 2,200, now carrying the market-risk capital chapter) are the first lessons written this way.

- 2026-11-24: **Gemini drafts: lock only after a full review.** Batch runs in one chat skipped Deep Research (12 drafts
  rejected); one lesson per chat with `tools/gemini/gate.py` fixed that (13–24 primary links per lesson). A17–A19b got a
  full cross-model review and were locked. For A19c, A20, A22, C01, C01b only 2–4 facts each were spot-checked, so the
  owner chose to save them as drafts and review later; they carry `review_pending.md` and are not voiced until reviewed.
- 2026-11-24: **Gemini trial for research and first drafts (to save Claude usage).** Owner asked to hand deep research
  and script writing to Gemini. What Gemini offers now (checked 2026-11-24): Deep Research and Deep Research Max (Apr
  2026, on Gemini 3.1 Pro: web, file uploads, an editable research plan, cited reports); Gemini 4 Neon (18 Nov 2026,
  1M context, Pro/Ultra); Skills (replaced Gems, Nov 2026: reusable instructions plus knowledge files from Drive, 100 MB
  per skill); Gemini CLI reads the same `SKILL.md` format. Split: Gemini drafts the fact sheet (Deep Research) and the
  script, numericals and practice (skill `tools/gemini/skills/caiib-bfm-lesson/`, knowledge files in Drive
  `_gemini/skill_files/`, 9 files for all four modules, rebuilt by `tools/gemini/build_knowledge.sh`; A17 prompt in
  `tools/gemini/prompts/`; the skill writes the Deep Research prompt for any other lesson); Claude still verifies every row in the primary text (Gemini
  output is a lead, §4 inbox rule), runs one independent review, fixes, and builds the voice page. Gemini's drafts go to
  Drive `_inbox/gemini/<id>/`. Judge after A17: if the Gemini draft needs more fixing than writing fresh, stop.
- 2026-11-21: **lessons are 12–15 minutes, in every module.** The two parallel sessions had drifted: Module A wrote
  tight lessons (10–15 min), Module B followed the A00 class edition (B01 about 35 min, B02 about 28). Asked, the owner
  chose "Tight 12–15 min" for every remaining lesson; B01 stays long as a comparison sample for the video stage.
- 2026-11-21: **style judged on video, not text.** Owner, shown a sample chapter: "With the read I can't tell. Once
  watching the video only I decide how it felt. So first continue to build the full BFM for each video." So every
  script is written now in one standard style (the A01 sample: teaching method, 12–15 min, one question per idea),
  and the owner's style verdict comes from the first built video; a change then is a revision pass, which is cheap
  because the facts, order and sums do not change with the style.
- 2026-11-21: **all scripts first; no recording, no video until then.** Owner: "before going to the 31 videos, we
  first complete the scripts for all our BFM videos. No audio recording, no video for now. We complete the scripts and
  audio blocks, then we get an idea what actually we are covering." Why: the owner's worry is one thing only: full
  syllabus, right content, right depth, explained the way bankers need, in simple words that are easy to remember. That
  can only be judged on the whole written course, not lesson by lesson while building media. Order per lesson: fact
  sheet → script with cue sheet (teaching method) → three independent reviews → fixes until ADOPT → voice page. The
  A00 builds (v3 and class edition) and the compare with public classes (31 Module A captions in Drive
  `BFM/_downloads/playlist_GdPR6Y/`) wait until the scripts are done. Same day, a lesson learned: recalled questions
  are memories, not papers; they show that a topic IS asked, never that one is not, so they set practice volume only
  (as decided 2026-11-20), never lesson length or what to leave out.
- 2026-11-21: **no AI-voice disclosure in the lessons.** Owner: "Why do we need to disclose that the voice is AI? Why
  give that feel to students? Remove the AI lines and source lines." The spoken line and the opening card are removed
  (A00 class edition c4, A00/A07 title cards). Kept: the teacher never claims to be a person, has no name and is never
  "Sir". Open point for publishing: platforms (YouTube's altered or synthetic content label, India's IT Rules on
  synthetically generated information) may require a label for AI audio; read the rules in force at launch and, if
  needed, put it where the platform asks (description or upload setting), not in the lesson.
- 2026-11-21: **enhanced voice only.** Owner: ElevenLabs paid, blocks up to 10,000 characters for continuous
  narration, upload to Drive, Resemble Enhance, "we use that after enhance only" because the raw Prithvi take hisses.
  Details §5f; guard in `flow_voice.py`.
- 2026-11-20: **independent review for content.** Owner: "Always take independent session review. I can't review
  the content because I don't have that much knowledge on that content: syllabus, what much to cover, deep
  research, books, official sites, web etc. You need to create content for our classes accordingly." Why it works:
  the author of a script cannot see its own blind spots, and the owner is not a subject expert, so a fresh agent with
  no stake in the text, the primary sources and the recall data is the content check. Precedent: A1 review r1
  (`course/bfm/A/A1/review_r1.md`) caught three rate-choice errors the author had missed. Every script now goes
  author → independent review → fixes → re-review until ADOPT (rule in CLAUDE.md, Current stage).
- 2026-11-20: **voice.** ElevenLabs stays; the Creator plan only in the months we voice, after all BFM scripts are
  written; the free plan is never used for anything sold. Maya 2 Vasant on Kaggle is the tested fallback. Details,
  costs and test results in §5f. Same day: regulatory updates to early November 2026 added (repo rate 5.50%, FERR,
  USD 5 million hedging limit; `research/bfm/regulatory_updates.md`).
- 2026-11-20: owner on Incoterms r5: "Video is fine" → the r4 method and v2 kit are the locked template for every
  lesson; scripts resume at A01. Owner: "We don't need to render in 4k right": right, **masters are 1080p**
  (`render.yml` scale 1), review cuts 720p. Why not 4K: the audience watches on phones (a 6-inch screen shows no
  difference above 1080p), the whole page is drawn for 1920×1080 (type ≥ 24 px there), YouTube and course hosts
  stream 1080p well on mobile data, and 4K would mean about 4× the render time and file size for nothing visible.
- 2026-11-19: owner on Incoterms r4: "it's came out very good", with three notes: text overlaps in places (→ the
  overlap check, §5e), a different greeting and goodbye in every video (→ §5b), and asked whether "dollars" is right
  (yes for trade lessons, → §5b). The r4 method is §5e.
- 2026-11-19: owner: "first set up Google Drive… we keep the repo lite… see how the Creator repo accesses Drive for
  large files; secrets are in environment secrets." Done the Creator way (rclone, refresh token in the environment
  variable `GDRIVE_RCLONE_TOKEN`, pinned rclone fetched on first use); §8.
- 2026-11-19: owner: "prepare the exact order… then a plan for every video… total script for each video… lock all
  the videos… then build one by one; if anything changes, adjust the scripts." Why it is right: videos call back to
  each other (the counter, the road, "as you saw in A05"), so writing every script before building catches gaps and
  contradictions while they are cheap to fix, and one fact freeze at the cut-off covers the whole course. Order v2 in
  `research/bfm/course_plan.md` §3 (dependency order, teach once and link, effort follows marks); process §4.
  First exam the course can serve: May/June 2027 (cut-off 31 Dec 2026).
- 2026-11-15: owner: "Incoterms as next sample video; we don't continue the first sample, later." A1 parked (v5 audio
  and r2 cut wait). Incoterms chosen as sample 2: a short, self-contained topic (11 rules, one picture), asked in 3 of
  7 cycles inside the A-LC cluster (6 of 7), and a different kind of lesson from A1 (rules and a picture, little
  arithmetic), so it tests the format on a second type. Its picture, "the road" with a risk baton and a cost line,
  is reused wherever Incoterms appear (LC lessons, export finance).
- 2026-11-14 (later): build the full course before any publishing; a new YouTube channel only afterwards, for
  publicity and free samples; English only; paid course with free sample lessons; Claude decides the build order;
  start now. Claude does everything it can first; a new cloud session (possibly a new IP) when this one is
  rate-limited; the owner's laptop tools (Cowork, Gemini, Antigravity) only for what no cloud session can do.
- 2026-11-14: start with CAIIB BFM. Evidence-based Importance Map instead of copying a course. Synthetic voice is
  acceptable, honestly handled. Repo `mkmk749278/CAIIB` created with `main`; work lands by PR merged the same day.

- **2026-12-08 · Exam-cards segment (owner).** C07 and C07b were rewritten six to eight times (a full restructure into one
  afternoon in the treasury included); every listener review, Claude agent and Gemini, held at clarity 7 / flow 6 (Gemini
  6 / 4.5–5) and named the same cause: the last third is syllabus extras with no place in the story (currency exposure
  kinds, broker cap, Primary Dealers, credit spread, Basel VaR, control names; InvIT / REIT, forex and gold, duration
  method, IFR). Wording fixes no longer moved the score. Owner chose a labelled exam-cards segment after the story over
  another split, a lower gate or more rewriting. Rule in lesson_spec "Heard, not read".

- **2026-12-08 · Gemini narration trial, C08 (owner: "can Gemini make our narrations at this level… create a skill, try
  with C08").** Skill `tools/gemini/skills/caiib-lesson-narration/SKILL.md` (the Dec 2026 standard: one story question,
  bridges, no word before its meaning, exam cards, plain words, no template phrases, a listener self-pass). Pack
  `tools/gemini/make_narration_pack.py <ID> --push` → Drive `_gemini/narration/` (fact sheet, plan, neighbours' homework
  and goodbye, C07 as the format example; blind: our own script and greeting row left out). Check:
  `pull_inbox.py <ID>` → `narration_check.py <ID>` (gates, then blind listener files P / Q for ours and Gemini's).
  Why C08: locked before the plain-words and heard-not-read rules (fails plain_check with 10 short forms), so the
  trial also shows whether Gemini can do the rewrite pass for us. Judge: listener scores on both, content review of
  Gemini's facts; if Gemini's draft needs less fixing than our own rewrite, use it for the pass.

  **Result (2026-12-08, g1, blind P = Gemini, Q = our C08 c3.1):** a tie on the ear, Gemini broader on content.
  Agent listener P 6 / 5 / exam 7, Q 6 / 5 / exam 8; owner's Gemini P 5.5 / 4.5 / 6.5, Q 5 / 4 / 6.5 (clarity / flow /
  exam). Content review `review_g1.md` ADOPT WITH FIXES (1 H: hedge outcome, receivable +₹7,500 offsets the futures
  loss; 7 M): no fact against the sheet, every sum right, homework chain both sides, every short form expanded (ours
  fails 10), about 12 testable rows spoken that ours lacks; ours keeps the book OTC-vs-exchange rows, basis and lot
  rounding. Effort: about 20 edits to the Gemini draft vs 50–70 % of our lines. **Both readers named the same faults
  in both versions:** an opening homework unrelated to the lesson's promise, dense multi-number lines, a run of rule
  cards after "the story is done", time-of-day scene lines, pauses that repeat the last line. Lesson: Gemini drafts at
  our content level for a fraction of the cost; neither author reaches the 8+ ear gate without a listener-led fix pass,
  so the gain is in the drafting, not the gate. Files `course/bfm/C/C08/gemini_g1/`.

  **Result g2 (2026-12-08, Gemini's own loop, 4 rounds):** Gemini's listeners 7 / 6 and 6.5 / 5.5; it stopped below the
  gate. **Its final Docs save merged two rounds** (245 spoken lines: 72 back-to-back copies, 30 old-round lines beside
  their rewrites); the first agent listener heard that file and scored 4 / 3, void. Repaired with
  `tools/gemini/dedupe_draft.py C08` (keeps the lines of the last `spoken_r<N>`, renumbers; run it after every
  `pull_inbox.py` before `narration_check.py`). Clean g2: 143 lines, 2,824 spoken words (ours 1,743). Agent listener
  6.5 / 5.5 / exam 7.5 / keep 6 (ours 6 / 5 / 8): half a point up after four rounds. Content `review_g2.md` ADOPT WITH
  FIXES 0 H / 3 M; about a dozen testable rows ours never speaks; nothing testable lost. **Lesson: Gemini's self-review
  loop gains wording, not structure.** What still holds flow at 5–6 is structural and named the same by every reader: a
  promise not kept (a side-by-side that never comes), a spec list with no place in the story, a run of rule cards after
  "the story is done" with terms used before their meaning. Wording rounds do not move that; a structural fix pass does.
- **2026-12-08 · YouTube is the product (owner).** Replaces "build the full course before publishing" (2026-11-14)
  and "scripts first" (2026-11-21): BFM free and public on a new YouTube channel, every other subject members-only,
  income from channel memberships only. First upload: the BFM syllabus video (00 rewritten). Owner chose the most
  uploads a day YouTube allows and not to tick the altered-or-synthetic box, against the recommendation; reasons
  recorded so a later session can revisit them if the channel is flagged: (a) YouTube's monetisation review is per
  channel and targets mass-produced, repetitive content, so many near-identical uploads a day on a new channel are
  the main risk; fixed daily slots and real variety per lesson lower it; (b) a realistic AI narrator may count as
  "realistic synthetic" content; YouTube says the label limits neither reach nor earnings, and may add it itself.
  Memberships open at 500 subscribers and 3,000 public watch hours (third-party 2026 guides; check YouTube Studio).
  Sources: YouTube Help "Disclosing use of altered or synthetic content" (answer 14328491); feature access (9890437).

- **2026-12-08 · Character names (owner asked "when are we using Muslim names?"; chose "keep a natural mix").** Audit:
  Farhan (Mid-Office, C07–D01b), Imran (forex dealer, C07), Mr. Iqbal (customer, C09–C09b), Thomas (exporter, C09b);
  the rest Hindu / South Indian. All in neutral or positive roles; every rule-breaker in the stories is unnamed. Rule
  added to lesson_spec "Voice and words" and the Gemini narration skill.

- **2026-12-15 · Gemini does the work; Claude is admin, quality checker and go-between (owner: "Can we give all work to
  Gemini? You just act as admin, quality checker and mediator between GitHub, Gemini and you").** Replaces the
  2026-12-08 rule "You do all the work; Gemini reviews only". Why: Gemini's own audit of the Antigravity A01 cut
  (`course/bfm/A/A1/gemini_visual_spec_r1.md`) found every collision and all three caption errors, and traced them to
  one cause (free-placed overlays); Claude's checks confirmed each one. Writing and fixing (visuals, narration edits,
  research hunts) go to Gemini through `handoff.py` / `batch.py`; Claude keeps what Gemini cannot do or must not
  decide alone: the gates and checks, every fact against the primary text (Gemini's edits have carried wrong facts:
  A15b N019a, the MIBOR gloss), the content review before a lock, renders on the runners, git, PRs and Drive. Claude
  still fixes small things itself when a round trip would cost more than the fix. The 5-zone contract from that audit
  is now the visuals rulebook's layout (note lane 100 px, not 81, so ≥ 80 px handwriting fits), and the gate fails a
  layer's ink outside its band (`layout_check.py` "zone") and broken captions from the CAP table
  (`visuals_gate.py`).

- **2026-12-15 · Rounds move to GitHub, layout moves into a kit (owner: "can't we get the best output in one go, one
  render?… are we really saving usage?").** A01 r1 → r3 showed why rounds repeat: Gemini writes ~2,400 lines it can
  never see drawn (its sandbox has no Chromium / Node and a 10 MB download cap; r2 did not compile and its report said
  every fix was done), the checks ran only after a full render, and every lesson re-invents its layout. Usage: Gemini
  writing the code is a real saving, but each round of Claude carrying, checking and reading frames costs a large share
  of writing it, so at 6–8 rounds the saving is gone. So: (1) the round runs in Actions (repo public, minutes free):
  the worker's result comment starts gate → render → checks → fix list and Gemini's own frames back to Drive, and
  Claude only sends the wake-up mail and does the final gate; (2) a scene kit built once and approved by the owner
  (parts take content and beats, size themselves to zone 3, change on every beat), so a lesson is content on the kit.
  `layout_check.py` now reads dark-theme layers (ink = 40+ levels off the page colour); before, every pixel counted.

- **2026-12-15 (kit motion, screen = voice).** The owner asked for "real motion, like a class": the kit got a motion layer
  (pen marks, counters, timelines, ladders, money flows, a calculator that types). Gemini's code keeps making screen ≠ voice
  faults (a different question on screen than spoken, hints inside quiz options, calculator showing ×10k and Indian
  commas), so Claude's final look checks every card's text against the spoken line. GitHub runs `issue_comment` workflows
  from `main`, so CI fixes must be merged before Gemini's next comment. Raw ElevenLabs takes are fine for visuals tests;
  the aligner had to learn number-only lines (a spoken answer fell before its pause).

**2026-12-23: "How did you accept it without checking?" (owner).** ABM scripts were locked on right facts and a good listening score, but
nobody had put the 3,918 recalled questions against the spoken words. The first check of Module D found 53 missing and 51 partly taught of 592.
Lessons: (1) a script locks only after the **zero-miss check**: each bank question answered from the spoken words with a quote. (2) What
stands only on a card or "in a table for your revision" counts as not taught (C03 lost six limits that way). (3) A topic with 10 or more
questions and no class needs its own class (C03c loan pricing, C03d MSME). (4) The checker sees 3–5 classes at a time: search the whole subject
before writing a "missing" point (Statutory Reserve was in D04). (5) Read RBI's text on the day: loans against shares were rewritten from
1 July 2026, and both our notes and Gemini's still had the old limits. (6) Topic-only recalls ("GRC question") are covered when the class carries a case.
**Student reviews of our YouTube videos (Gemini, same day).** Clear 9, trust 9, pictures 4–8. False when checked in the master: "answers shown
early", a cut and a stutter in S00. True: options shown as two words, sums without their figures during the pause, too many plain boxes, no full
map at the end. In the visual skill as sync rules 4 and 12–15. **Never act on a review of a video before looking at the master.**

## 7b. YouTube rules for the OfficerOS channel (researched 2026-12-20, before the first uploads)

Owner, 2026-12-20: "we are going to upload many videos, but we should be safe; titles, thumbnails, all details".
Read from YouTube's own help pages (monetization policies 1311392, AI disclosure 14328491, feature access 9890437,
spam 2801973, thumbnails 9229980, strikes 2802032, YPP 13429240, memberships 7636690) and the Data API quota and
upload pages. Re-check these pages before each big upload wave: YouTube changes them without notice.

**1. The real risk is "inauthentic content" (mass-produced / repetitive), not the AI voice.** The policy (renamed from
"repetitious" on 15 Jul 2025; YouTube restated it in Jul 2026 in three groups: generic or repetitive, unsatisfying or
off-putting, AI personas on sensitive topics) refuses monetization to "content that looks like it's made with a
template, or that may feel repetitive to viewers after watching several videos in a row", "image slideshows ...
or scrolling text with minimal or no narrative ... or educational value" and "AI-generated content made with generic
or unoriginal templates". It allows "the same intro and outro ... but the bulk of your content is different" and a
series where "each video has a distinct storyline, focus, or concept" with "educational ... value". Reviewers judge
the **whole channel** (main theme, most viewed, newest, biggest watch time, titles / thumbnails / descriptions), and a
finding can switch off monetization on every video. What keeps us safe, all already our method: every lesson has its
own scripts, cases, numericals and story; the sameness pass and `sameness.py` / `template_lines.py` keep lines from
repeating; the board teaches (not scrolling text); no reading of other people's material. Keep doing all of it, and
keep greetings, goodbyes, end cards and descriptions varied.

**2. AI persona rule.** Not monetizable: content that "presents itself as a human expert providing advice" on
finance, health, law or politics. Our narrator never claims to be a person (hard line already), has no name or
back-story, and teaches exam rules, not personal financial advice. Never add a face, a name, "Sir" or "your banker
friend".

**3. AI disclosure ("altered or synthetic content").** Required only for realistic content: a real person made to say
something, altered real footage, a realistic scene that never happened, AI music as the main focus. Not required for
animation or for scripts / thumbnails made with AI tools; a text-to-speech voice that imitates no real person is not on
the list. So the owner's choice (2026-12-08: do not tick the box) fits the policy. YouTube may still add a label
itself (e.g. from C2PA data); that does not limit reach or earnings. Never use a voice that sounds like a real person.

**4. Titles, descriptions, tags, thumbnails (spam / deceptive practices).** The title and thumbnail must show what the
video delivers. Never: "100 % pass", "guaranteed", "leaked / actual exam questions", "IIBF official", the IIBF logo,
or any other creator's name (Ashok, Adda247, ...) in titles, tags or descriptions. "Asked in past exams" only where a
recall really matches (our narration rule already). Tags matter little to discovery; a few relevant ones only, and no
tag lists pasted into descriptions ("excessive tags" is named spam). Studio limits: title 100 characters, description
5,000, tags 500 in all. Thumbnail 1280 × 720 (16:9, min 640 wide), JPG / PNG, under 2 MB; a thumbnail that breaks the
guidelines can earn a strike, so plain, honest designs.

**5. Upload limits.** YouTube publishes **no daily number**: a per-channel limit over 24 hours, the same for Studio,
app and API, higher for channels with advanced features and lower after a strike. On hitting it, wait 24 hours. Our
API project has its own quota: **10,000 units a day, an upload costs 1,600** (about 6 a day; thumbnails.set 50; reset
at midnight Pacific = 1:30 PM IST). More needs the API audit form, which is also what lifts the **"private only"
lock on uploads from an unverified API project created after Jul 2020** (Google's upload page; wording inconsistent,
so test with one private upload first). A video locked private reportedly cannot be made public: re-upload it.

**6. Feature access.** Videos over 15 minutes and custom thumbnails need **intermediate** (phone verification).
Clickable links, chapters, pinned comments, higher daily limits and applying for monetization need **advanced**
(channel history, or ID / video verification by the primary owner). Do both before the upload wave.

**7. Strikes.** First violation: a warning (a policy training can expire it after 90 days). Then strike 1 = one-week
upload freeze, strike 2 within 90 days = two weeks, strike 3 within 90 days = channel terminated. Strikes expire after
90 days and can be appealed. Never make a second channel to get around a penalty (named in the policy).

**8. Money and members.** India has the expanded YPP. Fan funding, including **memberships**: 500 subscribers,
3 public uploads in the last 90 days, and 3,000 public long-form watch hours in 365 days or 3 million Shorts views in
90 days. Ads: 1,000 subscribers and 4,000 hours (or 10 m Shorts views in 90 days). Reaching it is not automatic: a
human review looks at the channel against point 1. Channels set "made for kids" cannot have memberships: always
"not made for kids" (`yt.py` sends selfDeclaredMadeForKids false). Members-only videos must be original with no
claimed music. A third-party page claims higher thresholds from 1 Feb 2027: unconfirmed, re-check in January.
**Our own channel (2026-12-22, owner's Studio screens, phone and desktop):** the Earn page shows only **1,000 subscribers + 4,000 qualified
watch hours (or 1 crore Shorts views in 90 days)**, with Memberships listed under it; no 500 / 3,000 tier. YouTube Help
13429240 still lists India for the 500 tier, and the channel is IN and not made for kids, so the reason is unknown. Plan for 1,000 / 4,000;
the 500 tier is a bonus if it appears. Help 72851 confirms YPP "updates" from 1 Feb 2027 but shows no new threshold: re-check then.

**9. Comments.** Replies count under the spam policy too: no identical copy-paste replies and no links to unrelated
sites. Every reply goes out only after the owner's OK (outward-facing), in our own words, per comment.

**10. Licences.** Music, fonts, images and the voice must be licensed for commercial use (hard line); DM Sans and Caveat
are OFL; ElevenLabs takes only from the paid plan; nothing copied from coaching material or the IIBF book.

**11. Our upload rhythm (2026-12-20).** First set at two public slots a day; the owner the same day: "max 6 per day; if Gemini produces less then less; if more, upload max 6". So six slots, 7:00 AM, 10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM and 9:30 PM IST, one video a slot, each at least 1 hour after its upload. The API quota allows 5 uploads per quota day (5 × (1,600 + 50 thumbnail + 50 playlist) = 8,500 of 10,000 units), so a long run averages 5 a day unless Google raises the quota (audit form). Volume is not what the inauthentic-content policy judges; distinct lessons are (point 1). `videos.update` replaces the whole status object: send embeddable and publicStatsViewable with it, or they switch off (seen on S00). A brand-new playlist answers 409 for a few seconds. First comments: GitHub job `youtube-comments` every 30 minutes; the owner pins them.

**12. Rule updates to public videos (owner, 2026-12-22: "make it standard and build the rule list").** YouTube cannot swap a video's file: a corrected copy is a new upload with a new link. So the size of the change decides:
- *Small* (a rate moves): correct the description, post a comment; the owner pins it.
- *Medium* (a limit or period changes): the same, plus a short "What changed" video.
- *Big* (the rule is replaced and the lesson teaches it wrongly): re-voice only the changed lines, render again, upload the new version; it takes the old one's place in the playlist; the old title gets "(old rules, see new version)" and a link. The old copy stays public until memberships open, because private, unlisted and deleted videos do not count towards public watch hours.
- *Rhythm*: January (rules to 31 Dec, for May/June) and July (rules to 30 June, for Nov/Dec), each with one "All rule changes for this exam" video per subject (BFM: U01).
- *Finding the lessons*: `python3 tools/check/rule_index.py --find <RBI id or words>` lists every lesson that cites a rule and marks the uploaded ones; the full list is `research/bfm/rule_index.md` (run it with no option after a fact sheet changes). A lead, not proof: also search the key figure.

**13. The room look (owner, 2026-12-23).** The old chalkboard look came from our own rules: five fixed bands, 12 words, a
palette, so every lesson became the same slide with other words. A free two-minute test on the A05 premium (Gemini as the
director, only five rules: facts, readable, with the voice, no answer early, our own work) scored 9 and 9.5 out of 10 with two blind
students, against 5 and 7 for the old cut. The refined clip (r2) had real places, a countdown in the pauses and a calculator. The owner
took it for AR and Module B on, with four fixes: bright varied places with people, no half-empty screen, one number at a time in the
calculator, bigger labels. The checks have a mode for it (`"look": "room"`): the layout rules go, the rest stays, and the calculator's
display is worked out from the keys. Module A videos stay up as they are; remaking S00 and A00 comes later, by the YouTube figures.

**13a. The first cut wins (owner, 2026-12-23 evening).** After six rounds the clip had acting characters, a port, a branch and a lamp. The owner: "This
is not a movie to do that much. And that animated characters also not good, keep simple things on screen. They have to understand
concept… to be frank first cut is better." So AR and Module B use the first cut (r1): plain background, one idea at a time, cards, a
balance, arrows, the sum. What went wrong: each round added richness because reviewers (Gemini as a blind student, and Claude) scored
the look, and nobody asked whether a new thing explained anything. Now the only test is "does it help him understand this idea?", and a
clip the owner already likes gets repairs, not new ideas. `people.js` and `places.js` are removed from the shared parts.

**13b. A still picture is fine in the clean look (2026-12-25).** Our cut check failed any board that stood for 6 s. The owner's chosen cut (TA05 r1) stands for up to 13.5 s,
so it would have failed too. B01 r2 answered 356 such faults with tinted stripes sliding behind every card: movement that means nothing. Now 14 s for the clean look, 6 s for
the chalkboard look, and movement only to pass is banned. When a check and the owner's taste disagree, measure the cut the owner chose first. A review render started by the bridge that dies
now posts [STAGE-ALERT] on #244 itself: `stage-retry` never sees runs started with GITHUB_TOKEN.

## 8. Drive: where media lives (2026-11-19)

**2026-12-23, public folder closed.** Gemini 1 refused to save its answers: "a safety check against creating publicly accessible files". The CAIIB folder had an "anyone with the link" share since 19 December, put there so that Gemini could fetch whole videos (its Drive connector stops at 10 MB). Now the folder is Restricted, and only the one review cut is public, through its own link (tested on A22: opens within seconds of `share`, closed within 30 s of `unshare`).
- **Why**: git is for text that changes and gets reviewed. Audio, renders and PDFs are big, binary and replaced
  whole; in git they bloat every clone forever. Cloud containers are wiped, so media must live somewhere durable that
  opens on the owner's phone: Drive.
- **How**: `tools/drive/drive.sh` (rclone v1.71.1 downloaded into gitignored `.cache/`; token from the environment
  variable `GDRIVE_RCLONE_TOKEN`, rebuilt from its refresh token because the app's variable field can strip the JSON).
  Root = Drive folder `CAIIB/` (id in the script). Large files go up with rclone; the Drive connector can carry small
  text files only.
- **Layout**
  - `CAIIB/_inbox/`: anything the owner sends from the phone (voice parts, screenshots, PDFs); Claude files it.
  - `CAIIB/BFM/<video id>/voice/`: the owner's generated audio (e.g. `A07/voice/incoterms_1.mp3`); `lines/`: cut
    lines and word timings; `flow/`: the built voice track and `mix.flac`; `renders/`: review cuts (`r1_720p.mp4`) and masters. Video ids follow
    `research/bfm/course_plan.md` v2 (A01, A07…), even where the repo folder keeps an older name (`A/A1`,
    `A/A9_incoterms`).
  - `CAIIB/BFM/_shared/`: sound effects and template assets; music from the shared `Music-Library/` (Creator).
  - `CAIIB/BFM/_downloads/`: source documents we fetched (RBI PDFs, IIBF rules), so facts can be re-checked.
  - `CAIIB/BFM/research/`: results from the owner's laptop agents, one dated folder per batch with a `VERDICT.md`
    (Cowork's 2026-11-14 batch moved here from `CAIIB BFM Research/` on 2026-11-19; files unchanged, verdict unchanged).
- **2026-11-22: GitHub's runners are retired for rendering; renders move to Modal (owner).** GitHub removed the owner's Creator repo for rendering 4K video on its runners. GitHub's Actions terms allow its compute only for building, testing and shipping the repository's own software, and a video farm is not that, so the same could happen to this repo. No render, plate or Short runs on GitHub Actions any more, at any resolution; the workflows moved to `.github/workflows-retired/` and are kept only as the reference for the Modal port (the shard plan, the join, the loudness pass and the Drive upload carry over). The notes below on runners are history until the Modal pipeline replaces them.
- **The Modal pipeline (2026-11-22):** `tools/modal/render.py` (app `caiib-render`) does what `render.yml` did: N containers render slices with `render_part.mjs`, one renders the sound, one joins, normalises to -16 LUFS, runs `smooth_audit.py` and pushes the MP4 plus `<name>.log.txt` (result, link, timings, cost estimate) to Drive `BFM/<video>/renders/`. Started by `.github/workflows/modal-render.yml`, which only deploys and starts the app (no rendering on GitHub); the session reads the result from the log file in Drive. Repo secrets: `MODAL_TOKEN_ID`, `MODAL_TOKEN_SECRET`, `GDRIVE_RCLONE_TOKEN`.
- **Measured on Modal (2026-11-22, A07 Incoterms 16:52 at 720p, 6 slices of 2 physical cores each):** sound in one
  container 524 s held the render to 605 s; with the sound in 6 slices too (`render_part.mjs soundpart`), 435 s start
  to finish (picture slices 189–268 s, sound slices about 103 s), about **$0.09** in render containers, smooth audit
  PASS. The sliced sound is bit-identical to the one-piece sound (RMS difference 0.0 over the whole lesson), so the
  joints add no clicks. Lessons learned on the way: inside a container the app file is `/root/render.py` (a path
  computed from the repo crashed every container, and a deployed app retries crashes forever: `max_containers`
  now caps every function); Remotion counts the container's cores (2) while Python's `os.cpu_count()` reports the
  host's, so `render_part.mjs` caps concurrency itself; the client must support the account's image builder (1.6.3
  for 2026.10). Watch a render with `modal-status.yml` (logs, and `stop=true` to stop the app).
- **Rendering on GitHub runners** (owner, 2026-11-19; 6 runners like Creator): `.github/workflows/render.yml` (Actions
  → render → Run workflow, from the GitHub app) splits the lesson over up to 6 runners (`tools/video/render_part.mjs`:
  each renders a slice as silent video; a 7th renders the sound), joins them without re-encoding,
  normalises loudness to -16 LUFS and uploads the MP4 to `CAIIB/BFM/<video>/renders/`, printing the Drive link in the
  run summary. It needs the **repo secret `GDRIVE_RCLONE_TOKEN`**, set once from Termux (a fresh rclone token straight
  into the secret, never shown in chat):
  `pkg install -y gh rclone && { gh auth status >/dev/null 2>&1 || gh auth login -h github.com -p https -w; } && rclone authorize drive | grep -o '{"access_token".*}' | gh secret set GDRIVE_RCLONE_TOKEN -R mkmk749278/CAIIB && gh secret list -R mkmk749278/CAIIB`
  Same as the Creator repo's render workflows. **Measured 2026-11-19** (Incoterms, 17:22 at 720p): one runner
  20 min; 6 runners + sound runner 6.5 min, same length (1042.2 s), clean decode, -16.3 LUFS. The cloud session itself uses the environment variable of the same name.
- **What we have (owner, 2026-12-22: "every repo has to know what's actually we have").** The one list is in Drive `Radar/where_we_are.md`, COMMON section, which every
  project's session prints with `scripts/radar.sh pull`: accounts, server, runners, phone, and which set-up fits which job. Never copied into a public repo. Until this day
  the pull came back empty without a word, because the environment's `GDRIVE_CLIENT_*` belonged to another token; CAIIB's script now uses the key inside the token and stops loudly.
- **Phone worker v3 (built 2026-12-22): `tools/phone/studio_worker.sh`, installed with `tools/phone/install_worker.sh <commit>`.** Why: v2 ran one job at a time, so a big film
- **Studio worker v3.3 (28 Dec 2026, owner: "need to improve Studio to know info clean"):** `studio status` now speaks plain words (all good or not, now, waiting, captions done and to go, last finished, failed today); the technical part is `studio log`. The quick lane had died at 4:42 PM and nobody restarted it for two hours: the heavy lane now watches it (`watch_quick`). A moment without network had made the caption script say "0 videos" and wait 20 minutes: it now asks five times and then uses the list of the last run.
  download held up the message that wakes a session; a lost Drive sign-in stopped every project silently; and a second wake-up within 5 minutes was marked done without being sent.
  Two lanes: *quick* (`notify_claude`, `ping`, `gh_workflow`, every 20 s) and *heavy* (`fetch_*`, `upload_vo`: one YouTube download at a time, more gets the phone throttled).
  A job is claimed by moving it `pending/` → `running/`; after a restart unfinished jobs go back, except a workflow start (it may have run: → `failed/`, look before repeating).
  Each lane has its own copy of the Drive settings; Drive is tested every round and the phone gets one alert when it refuses. A second wake-up waits its turn. Old job files work unchanged.
  Which projects it serves and where their files go: Drive `Studio-Queue/worker/routes.tsv` (private, never in this public repo); the worker renews it every 10 minutes (v3.2).
  **Put a caption list on the phone only with `tools/phone/status.sh captions <slug> <list on main> <Drive folder>`** (1 Jan 2027: in `drive.sh` alone `gd:` is the folder CAIIB, so three hand-made jobs lay where the phone never looks).
  New job: `{"action":"fetch_captions","repo":"CAIIB","slug":"abm","list":"research/abm/…tsv","dest":"ABM/_downloads/…"}`; it takes 10 videos at a time and gives way to film jobs.
  **2026-12-23:** the heavy lane had been still since 22 Dec 6:21 PM while the quick lane went on, so two films waited for their clips. The installer showed it was
  frozen, not dead. Now the queue's Drive calls have time limits, and the quick lane restarts a heavy lane that has stopped or shows no sign of life for 20 minutes (4 hours inside a job). The same day 176 notices for finished ABM work sat in `pending/`, sent one every 5 minutes: moved to `done/`; listening, batch and research requests
  no longer ask Gemini for a notice (Claude reads the answer in Drive), only visuals rounds do.
  Not taken from Gemini's proposal: a separate uploader (each project's script uploads its own), tmux windows, Wi-Fi rules.
- **Live phone status (2026-12-24).** A job's log reached Drive only when the job ended, so a caption job waiting on a sign-in page was invisible
  and the owner had to send screenshots. The quick lane now posts `Studio-Queue/worker/status.txt` every 2 minutes (sign-in links, tokens and mail
  addresses removed), a `restart_heavy` job frees the download lane, and a caption job silent for 45 minutes is restarted (before: 4 hours).
  Cause of the hang: a second rclone remote ("bob", a line Claude gave the night before) broke the script's `listremotes | grep -q` check.
  An unfinished `rclone config create` also wipes the login from the lane's settings copy, and the lane then waited in silence: it now takes the
  main copy again and says so. `tools/phone/status.sh update` puts the worker from main on the phone, so fixes need no line from the owner.
- **Worker v3.1 (2026-12-24, owner: "refine or upgrade our studio set-up").** Looked at all 50 failed jobs first. 40 were Gemini wake-ups refused for a slip in the
  job file (`app_review`, `type` for `action`, `owner/CAIIB`), so finished work waited unseen: `tidy_job` now repairs the form and 36 of them would pass; a job
  that names no project is still refused, never guessed. A YouTube "Too Many Requests" was asked again after 15 seconds: now a failed download comes back by itself after 20, 60 and
  180 minutes. Caption jobs of all subjects shared one phone folder ("captions"), which put 460 ABM, ABFM and BRBL files in JAIIB PPB: one folder per Drive folder now.
  Transcripts ask only for the original Hindi or English track. `status.txt` shows the list's progress, jobs coming back and the last failures with their reason, and
  `tools/phone/status.sh` says "PHONE OFFLINE" when nothing was heard for 10 minutes.
- **Worker v3.2: one Google sign-in for every project (2026-12-26, owner: "permanent and most optimised… most seamless").** The worker's `creator` sign-in worked, but Margin of Error's and
  The Mechanical Paradox's scripts uploaded through remotes of their own (`moe`, `bob`); `moe` expired, so finished downloads failed for hours and the owner was asked to sign in.
  Now: (1) all project scripts use `creator` with their folder id; (2) in the lanes' settings copies every other Drive remote gets creator's sign-in, so an old script works too;
  (3) inside a job rclone refuses to open a sign-in page; (4) a job that fails while Drive is away waits without losing a try, and a job stranded in `running/` goes back by itself;
  (5) `routes.tsv` is renewed from Drive every 10 minutes, no installer line. Be Practical's scripts could also have replaced the working `creator` (`listremotes | grep -q` under pipefail).
  One weak point stays: when `creator` itself is lost, all projects wait; repair with `termux_fix_drive.sh`.
- **A silent Gemini is shown on the owner's phone (2026-12-24, owner: "if we don't click allow nothing happens").** Google's "Let Gemini share info?" box is its own safety check: we do
  not switch it off or write requests that talk it round. What we change is the waiting. Measured on 703 jobs: median 8 minutes, 9 of 10 done in 21, but the pool moved a silent job
  only after 90. Now: a note "Gemini 3 is waiting" on the phone after 15 minutes without a start or 30 without an answer (7 AM to 11 PM; it goes away with the answer), the job moves
  on after 30 / 55 minutes (lessons 120), and a silent Gemini rests 30 minutes, not 120. Fewer boxes: the pool writes the wake-up file for Claude itself, so a film job saves two files, not three.
- **Replacing the Google Drive key (2026-12-22): `tools/phone/google_key.py`.** New Desktop client in our Google Cloud project → JSON in Downloads → one line on the phone: one sign-in moves the
  phone's remotes, CAIIB's and Margin of Error's GitHub secrets, and puts the three Claude-environment lines on the clipboard. The three values always change together. Other projects' GitHub
  secrets are only listed (some of their workflows read the token without a key). Delete the old key only after every place is checked. Reason: the environment held a key and a token that did not match.
- **Phone Drive repair (2026-12-22):** `curl -sL …/main/tools/drive/termux_fix_drive.sh | bash` copies a working sign-in on the phone (Margin of Error's, on our own Google
  key) into the broken `creator` remote, or signs in again through our own key. The studio worker uses the same remote, so a lost sign-in stops every project's jobs.
- **Phone lost its Drive sign-in (2026-12-22):** "empty token found" on every upload while the script said YouTube was busy. The script now tests Drive first, signs in
  again by itself, uploads what is already on the phone, and stops at once if Drive fails.
- **Phone (Termux) for what the cloud cannot reach (2026-11-20).** YouTube refuses the cloud container ("Sign in to
  confirm you're not a bot") even for captions; the owner's phone works. The pattern is the Creator repo's
  (`scripts/termux_fetch_to_drive.sh` there): one `curl … | bash -s -- …` line the owner pastes into Termux; the
  script installs what it needs (python, nodejs, rclone, yt-dlp), fetches, and uploads straight to Drive with rclone.
  The phone already has the rclone remote `creator` (Drive, the owner's account); CAIIB reuses it with a folder
  override, `creator,root_folder_id=1Yw1b2rwppOtup_eCRE5fLP0zLM9qAIXe:` (the CAIIB folder), so no second sign-in.
  Our script: `tools/drive/termux_fetch_to_drive.sh` (captions only; it must be merged to `main` first, because the
  phone fetches it from GitHub). Lessons from the first run: storage permission (`termux-setup-storage`) is only
  needed when files are saved to the phone's Download folder; yt-dlp warns about JavaScript runtimes and
  impersonation but captions still download (the script passes `--js-runtimes node`); if YouTube asks to sign in on the
  phone too, switching to Wi-Fi often clears it (Creator's note). Files that land in `_inbox/` are filed with
  `tools/drive/drive.sh move`.
- **Second run (2026-11-20)**: 6 of 15 videos came through; YouTube answered "429 Too Many Requests" for the rest
  because captions were asked for back to back. The script now waits 25 s between videos and retries failures once
  after two minutes. rclone also warned that its **shared Google Drive client id is being retired during 2026**:
  before it stops, the owner should create an own client id once (rclone docs, "Making your own client_id") and add it
  to the phone's `creator` remote and to `GDRIVE_RCLONE_TOKEN`'s remote; the Creator repo is affected the same way.
- **2026-12-06: narration copied to Drive; own Google client.** The owner asked to keep the repo light. The repo is about 11 MB of
  plain text (no media), and the voice text and voice pages built from each script (114 files, 2.4 MB) are the only
  duplicated part, so they now also live in Drive `BFM/<video>/voice_text/` (`tools/drive/sync_narration.sh`), with
  the git copy kept (owner: "keep copy in repo too"). Scripts, fact sheets and reviews stay in git only: every
  review, fix, PR and the parallel Module B session work on them through git. `drive.sh` now uses the owner's own
  OAuth client (`GDRIVE_CLIENT_ID` / `GDRIVE_CLIENT_SECRET`) when set: the token was re-authorised with it, and the
  shared rclone client then fails with `unauthorized_client`.

## 9. The OfficerOS app (2026-12-22)
**Why our own app.** YouTube memberships keep 30 % after GST, need 1,000 subscribers and 4,000 hours on our channel, and bill monthly; an own web app needs none
of that and can sell a pass that lasts until the exam. Google Play allows an app where students only log in and use what they bought elsewhere (Help 10281818), so
the Android app sells nothing inside it. Offline video needs the Android app; browsers may delete saved files. The one-page plan with costs is a private doc of the owner's.

**What makes it next-gen (keep these).**
- The first screen is a question, not a sign-up: the student answers within seconds and the board line writes itself.
- "How sure are you?" on each answer. The result starts with **sure, but wrong**: the mistakes nobody re-checks in the exam.
- Every wrong option and every usual wrong figure is matched to the slip that produces it.
- Sums are typed in, as in the exam, with the basic calculator IIBF allows, and the answer replays key by key.
- "Watch this moment" opens the lesson at the second it is taught (from `video/stage/<ID>/data/*_beats.json`).
- Brand look: slate board, ivory, amber, sage for right, coral for slips; Caveat only for board lines, DM Sans for the rest.

**Full paper 1 (2026-12-22; `app/mock/paper.js`, review `app/mock/review_paper_v1.md`).** 28 A / 30 B / 27 C / 15 D as in the recalled Dec 2025 paper, 29 typed sums,
four cases. The independent review found 1 High (a case condition that broke the figures) and 5 Medium. For the next papers: solve every case part with all its own
conditions; never let the false statement always be the last one; keep typed sums near 30; state "already scaled", loan type and day count; take fresh situations, not
the lessons' round questions with new figures (fair for the free paper only); cover LC, LCR and wilful defaulters as cases. Run `python3 tools/check/mock_links.py` after
every YouTube upload (it adds "Watch this moment"), then update the page.

**Web address and going live (owner, 2026-12-22: "we do buy it after Jan 1st; meanwhile we do continue with all setup").** Name: officeros.in (free on 22 Dec per the .in
register; officeros.com was taken in 2022). Hostinger's own page: ₹1,799 for 3 years, then ₹899 a year; tax may be extra; the owner buys it himself, domain only. The app
now installs on a phone and works with no internet: `python3 tools/app/build.py` makes the web copy in `.cache/app_dist/` (public files only, one version for the
whole set, refuses faulty questions); `firebase.json` holds the hosting settings. Host: Cloudflare, where the owner already has an account (free website hosting, and it runs luminapp.org's
records); Firebase only when login comes, as a new project, never Lumin's. The Play Console account is already paid for, so the Android app needs no new account. Before launch: year-end rule check of every question, owner's OK, and a privacy page that matches any login added.

**How the app is tested (owner, 2026-12-22: "take reviews on app tests from Gemini; upgrade or make a new skill").** Two halves, and both must pass before students see a paper.
(1) The machine walk, `tools/app/test/walk.py <built app>`: a student on three phone sizes answers all 100 questions, tries every wrong option and every usual wrong figure, keys
all sums on the app's calculator, reloads, goes offline; about 90 s, first full run PASS (its one early "fault", the pass-line label, was the walk's own mistake). (2) Gemini by the
skill `tools/gemini/skills/officeros-app-review/SKILL.md`: it sits the paper blind **before** seeing the answers, then checks every answer and reason against the rule text, runs the walk,
and uses the app as a tired officer; it may change screens (`app.css`, `app.js`, `index.html`), never a question. Claude reads every changed line as untrusted code, checks every claim, and
decides. Kit: `node tools/app/make_review_kit.js` → Drive `_gemini/app_kit/`; tasks are named `APP_*` and go to the BFM Gemini by the `gemini-wake` workflow; answers come back
on PR #244. **The kit's Drive folder opens for anyone with the link: only the free paper goes there. Paid papers need a private folder first.**

**App review round 2 (2026-12-22, Gemini's code, read line by line and merged into the full app).** One module tonight (four papers of 15 to 30 questions), a bar that resumes another open test, the missed board lines copied as text, and
the "Tomorrow night" line made into a button. Two button names clashed with the Classes page (the module picker opened Classes); the new `modules` part of `walk.py` caught it.

**No missed handoffs (owner, 2026-12-22: "once one handoff completed it has to check missed handoffs, then wait for the email trigger").** A Gemini email trigger sees only new mail, and a job sent while it is busy or before the
trigger exists is lost until the hourly sweep. So `tools/gemini/open_jobs.py` works out every unanswered request from Drive and keeps `_gemini/OPEN_JOBS_BFM.md` and `OPEN_JOBS_ABM.md`, refreshed by every tool that sends or pulls a
request. Every request now ends with: mark the job as started, answer, open the list, do the oldest open job, repeat; stop only when it is empty. The same command shows Claude which answers it has not pulled.
- **One pool for all Geminis (owner, 2026-12-22):** "all gemini accounts work together… one takes charge… if gemini 1 reaches its limit it goes to another". We wake one, not all: Drive has no lock, so two would do the same job, and every wake-up spends that account's limit. The dispatcher reads only Drive (`to_gemini*.md` against newer `from_gemini*`), so the film projects ask exactly as before. Gemini cannot tell us its limit is over; silence can: no `working` note in 35 min (Gmail triggers pause 15–20 min after a run) or no answer 90 min after the last note (lessons 150) sends the job to the next Gemini and rests the silent one for 2 h. A lesson stays with its builder when it can. Google's terms and the Gemini limits page say nothing against one person using several of his own accounts, but they forbid "bypassing our systems or protective measures" and Google may suspend an account: so three real accounts, no more, each inside its own limit. Never put the crypto project, keys or paid questions in the pool: every Gemini in it can read all its folders.

**The full app (owner, 2026-12-22: "Make the proper full app, we do make connection later").** Four tabs. *Today*: carry on the class where it stopped, cards due, test waiting, exam date with
classes needed a week, study days. *Classes*: all 73 BFM classes by module; public ones play inside the app in YouTube's own player (chapters, place kept, finished mark), the rest show their opening time or
"Being made". *Tests*: the mock test as before. *Revise*: cards due after 1, 3, 7, 16, 35 days; a class's cards arrive when it is finished, and every question answered wrong becomes a card. Code: `study.js`
(new screens), `cards.js` (question and answer pairs taken from the reviewed class scripts, 37 for A00–A05 so far: add 5–7 per class, always at the end of its class), `course.js` made by
`tools/app/course.py` (**run after every YouTube upload**, with `mock_links.py`). YouTube is contacted only after Play is pressed. `walk.py --only study|exam|coach|misses|offline` runs one part; run them side by side.
Login, payment and paid subjects are not shown until they exist.

**Streaming plan (2026-12-22, prices read on the providers' own pages; nothing bought).** Free BFM: YouTube's player inside the app, free, adapts to the network. Never put a YouTube video behind payment. Paid subjects: our
own files in Cloudflare R2 as HLS in 360p / 480p / 720p / 1080p (made on our runners), short-lived signed links from a Worker, the student's name moving on the picture, offline in the Android app (encrypted app storage).
R2: 10 GB free, then $0.0185 / GB-month from 1 Jan 2027, no charge for data sent; Workers free to 100,000 requests a day, then $5 a month. Cloudflare's terms bar serving video through its plain CDN and name its Developer
Platform as the paid route, so video goes from R2, not from Pages. Others, for one student watching a 31-hour subject once (about 8 GB at 1080p): Cloudflare Stream about $1.90 plus $10 a month storage; Bunny about $0.25 in Asia; Bunny's
full DRM $99 a month. DRM only if copying becomes a real loss: nothing stops a second phone filming the screen. Before choosing, test start time and stalls from the owner's phone on mobile data.

**Order.** Preview with ten questions (done 2026-12-22) → full 100-question paper across all four modules, independently reviewed (done 2026-12-22) →
web address and hosting (owner's go) → login, only once there is something to save across devices.

**The app is a real Android app (owner, 29 Dec 2026: "not web app, also properly Android app, fully optimised, buttery smooth, next gen").** The main product is a native app (Kotlin, Jetpack Compose), not the web page in a wrapper: a
wrapper stutters on cheap phones and cannot keep videos offline safely. The web app stays as the design model and as the page people try before installing. Content (classes, questions, cards) comes from the same data files, so nothing is
written twice. "Smooth" is measured, not felt: start time, missed frames while scrolling and app size are tested on every build against a cheap phone's budget. Built and signed on GitHub runners; the signing key never in git.
**The app's look (owner, 30 Dec 2026: Priyanka "didn't like the overall theme and some fonts; should be minimalistic yet modern").** The blue slate, chalk squares, handwriting (Caveat), amber buttons and hand-drawn rings are gone. Now: white by day, near-black by night (follows the phone), one font (DM Sans), black or white buttons, one blue for progress and the place you are at, green and red only for right and wrong. Colours live once, in `Shade` in `Parts.kt`; never write a colour in a screen. The web app keeps the old look until the owner says otherwise.
**Account, settings, themes (owner, 30 Dec 2026: "5 best themes, Firebase login with phone number, account and settings, ready to use, never lose the quality").** Built: five themes (Paper, Sand, Mist, Night, Ocean, or as the phone), text size, daily reminder (silent on days already studied), class speed, vibration, start again, sign out, delete account, privacy text. Sign-in is never needed to learn; it carries the progress to another phone (`Cloud.kt`: phone code by Firebase, one document `users/<uid>` in Firestore over plain HTTPS, `join()` merges two phones). It shows only in a build that has Firebase's `google-services.json` (Drive `_keys/`, never in git; `OOS_FIREBASE`). Rules: `app/firebase/firestore.rules`. Google's terms read 30 Dec 2026: codes need the paid Blaze plan, first 10 a day free, then USD 0.07 each to India; India must be allowed under Authentication → Settings → SMS region; SHA-1 and SHA-256 of the signing key must be registered (the Play key too, later).
**First opening and when we ask to sign in (owner, 30 Dec 2026: "welcome screens for new users, when to ask signup or login; concentrate on user experience").** `Welcome.kt` is one page and one tap (owner, same day, package 12: "only first welcome card is fine, 2 and 3 are not so good; Google sign-in in the first screen itself, continue with Google or skip"): what this is, then Continue with Google, Skip for now, or Sign in with mobile number, then Today. The two question pages are gone: Today already asks for the exam date, and a phone with nothing studied yet shows "Studied this before?" (ten quick questions) where the mock test row stands later. The mobile line must stay: Google would give someone who came by phone code a second, empty account. After a skip the app asks for a sign-in only when there is something to lose: after a finished class or test, or on a second day, as a quiet card on Today, never over a class or a test; "Not now" is respected for two weeks, then four, and the third time for good. Buying a subject will need a sign-in, since the purchase belongs to the account. The name is asked once, right after the first sign-in, and may be skipped. Say only what is true on the day: "complete" waits until every class is out.
**Our own streaming, for the paid subjects (owner, 30 Dec 2026: "Go ahead", for Firebase's paid plan and for Cloudflare R2).** BFM stays on YouTube. Prices read that day: Cloudflare R2 USD 0.015 per GB a month (0.0185 from 1 Jan 2027), 10 GB free, sending to viewers free; Cloudflare Stream USD 5 per 1,000 minutes kept and USD 1 per 1,000 minutes watched; Bunny about USD 0.01 per GB kept and 0.03 per GB sent in Asia, 1 a month at least. Our pictures are plain, so files are small: R2 with signed links is the cheapest by far; it has no DRM. Built: `tools/app/hls.sh` (cuts a master into 1080p, 720p, 480p pieces), `app/stream/worker.js` (the gate: checks the student's pass and what they bought, gives a link for one class for six hours; `node app/stream/test.mjs`), `Stream.kt` (Media3 player, renews an old link by itself, no screen recording of a paid class). A class with `s` in the content file ("abm/A01") plays from our gate, one with `v` from YouTube. **Live since 30 Dec 2026, 11:15 AM IST:** the Worker `officeros-gate` at https://officeros-gate.officeros.workers.dev, in front of the private bucket `officeros-videos`, buyers in the KV list `officeros-paid`; the key is a network secret of the "Full" environment. Checked on the live gate: no login, a forged pass, a link moved to another class and a changed end time are all refused, the bucket cannot be opened directly, and the one-minute test class `bfm/TEST` plays to its end. A class is three files (one for each quality, read in pieces by byte range), not 900 loose ones, since Cloudflare takes 1,200 calls in five minutes; `hls_peak.py` writes the real peak speed, or the player picks a poorer picture than the phone could play. To put a class in: `tools/app/hls.sh <master> <folder>`, then `python3 tools/app/r2_push.py <folder> abm/A01`. A new gate address needs about a minute for its certificate. Firebase the same day: phone login works on the owner's phone (app file 6), the database is made and its rules refuse everyone who is not signed in. **Fault found by the owner the same day (app file 6):** he cleared the app's data, signed in again, and his progress did not come back. The sign-in screen closed itself on success and so stopped its own download, while the app said "safe"; the test's stand-in server answered at once and hid it. Now the progress comes first and the screen closes after it, in work no screen can stop; progress is also saved while the app is open: a change four to eight seconds after it settles, a playing class every twenty seconds, and again on leaving (file 8 saved only every two minutes and on leaving; the owner's phone cuts the network at once, and a minute of study was lost). "Safe" shows only while everything on the phone is in the account; else "Saving" or "Not saved yet". Rule: a stand-in server in a test must also answer late, and nothing says "safe" before it is. Still to do: a paid class played on a real phone with a login, our own address `v.officeros.in` before students pay (needs the domain's nameservers at Cloudflare; ask the owner), the first paid classes, buying (Google Play's own billing), offline downloads.
**Tests for all subjects, and the full app (owner, 1 Jan 2027: "complete app side fully, tests for all subjects… arrange everything like real app content… connect all videos accordingly… then test our app fully, then publicity"). Started 1 Jan 2027.**
Every subject gets the same set: **a five-question quiz after every class, two tests for each of the four modules (25 questions, 30 min), four full papers (100 questions, 2 hours), one long-case test, and quick ten.** So 13 long tests a subject, 104 in all, and about 900 class quizzes.
Why four papers: enough to see a rise from one to the next before the exam; more would only repeat topics. Quiz questions never come back in a full paper, so a paper measures knowledge, not memory of the quiz.

| Subject | Classes | Class quizzes | Long tests | Questions to write |
|---|---|---|---|---|
| BFM | 74 | 73 | 13 | about 960 (+ the 100 we have) |
| ABM | 95 | 95 | 13 | 1,200 |
| ABFM | 111 | 111 | 13 | 1,285 |
| BRBL | 161 | 161 | 13 | 1,575 |
| IE & IFS | 104 | 104 | 13 | 1,255 |
| PPB | 147 | 147 | 13 | 1,495 |
| AFM | 105 | 105 | 13 | 1,240 |
| RBWM | 107 | 107 | 13 | 1,250 |

Together 903 class quizzes, 104 long tests, about 10,250 questions. How many a class gives is worked out in `quiz_job.exam()`.

**How a question is made:** `tools/app/quiz_job.py <subject>/<class>` asks a Gemini (Drive `_gemini/handoff/QUIZ_<SUBJECT>_<CLASS>`), from the class's own locked words → `tools/app/quiz_check.py` (form, keys on the exam calculator, lines exist, right answer not the longest) → **another** Gemini
solves them blind, without the key → every difference is read by Claude in the class's own words; a doubtful question is thrown away, never argued for. A pilot of eight classes, one a subject, comes first. Our own questions only. Commands: `quiz_job.py <s>/<ID> …` (one upload for any number), `quiz_check.py pull`, `quiz_solve.py send …`, `quiz_solve.py judge`, then `drop` / `keep`, then `quiz_pack.py <s> --push`; the working folder `.cache/quiz` is kept in Drive with `quiz_pack.py --save` / `--load`; the pool never lets the writer solve its own class. **Hands-free since 1 Jan 2027: `quiz-auto` (GitHub, hourly) fetches, tests, sends the blind solve and compares, and keeps 60 class requests open, subject after subject; Claude reads only the differences** (`quiz_pack.py --load` first).
**Where they live:** never in this public repo (answers of paid subjects): Drive `OfficerOS/questions/<subject>/`, then as one pack a subject in our own store behind the gate (`/pack/<subject>`, same pass as the videos); the phone keeps the pack, so tests work without internet. BFM's pack is open to all.
**Classes of all subjects in the app:** `tools/app/catalog.py` → `app/mock/catalog.json` (titles: `app/mock/titles.csv`, else the course plan) → `content.json` `courses`. A class opens by itself when `app/stream/ready.json` names its video. Ids of the other subjects carry the subject in front (`abm.A01`), so saved progress never mixes.

**One list, two doors (owner, 1 Jan 2027: "if I send continue on Gemini with the GitHub connector, can it continue with what is pending?").** Before, the GitHub pages were written by hand: on 1 January they held two
finished jobs while 66 stood open in Drive, so "continue" did nothing. Now the pool writes the page itself (`tools/gemini/chat_lane.py`, branches `gemini/chat-1` and `chat-2`), from the same one-Gemini-per-job list, and
carries each answer to its request in Drive, so nothing is done twice and a closed chat loses nothing. This repo is public: questions, recalled questions, sound and videos stay on the Drive list.

**quiz-auto every hour (1 Jan 2027):** GitHub's own timer never started it; the Gemini pool, which always runs, now starts it once an hour.

**A still board comes back before the render (1 Jan 2027).** The first rounds of ABM_A02, A04 and A05 each cost a full render only to hear that the board stands still (61, 78 and 14 stretches). `tools/stage/stills.js <bundle>` reads the same from the chapter files in a second; of the finished classes all but nine show none at all. It is in the kit as `new_on_board`, and `stage-render` sends a round 1 to 3 with ten or more back at once (then `tools/stage/early.py`): report to Drive, PR and Gemini, with the words spoken in each stretch. AR, B02 and B05 use another kind of board and show many although they are fine: so a later round is always rendered.

**A review round is never rendered any more (2 Jan 2027; owner: "where is the delay actually happening?").** Measured at 12:28 PM IST: all 20 runners GitHub gives us were busy, 125 jobs waited, 112 of them pieces of videos, the oldest 2 hours; the five Geminis were not the delay, and Kaggle is no longer used. Each review round took 18 runners for a cut nobody watched. Also, the step that sent a still board back before the render had been dead since 2 Jan, 12:49 AM IST: its file `early.py` was overwritten by another tool of the same name (now `tools/stage/giveaway.py`). Now `stage-render` runs `tools/stage/round_check.py` on ONE runner (about half a minute of work): our tools mend the field names, every board check runs, one sheet of pictures goes to Drive `<class>/renders/<ID>_r<N>_boards.jpg`. Twelve faults or fewer: `[GEMINI-READY]` on #244 and Claude does the last mends and the master; more: back to Gemini. Masters use at most 14 runners, so voices and app videos get through. Before giving a new file a name, look whether a workflow already calls that name.

**The renderer photographs a still board once (2 Jan 2027).** It had photographed every frame, 60 a second, although a board mostly stands still. Now a frame whose page is unchanged is sent again: 600 frames took 6 s instead of 31, and the files of three classes were byte for byte the same (`--reuse 0` = the old way; pages with a canvas are never reused). A master takes 5 GitHub runners for a few minutes instead of 18 for about 6 each.

**Three places for voices, whichever is free (owner, 2 Jan 2027: "keep all 3 busy, GitHub, Modal, Kaggle; which one gets free, the job is allotted to that").** `tools/voice/auto.py` (`free_places`) gives each recorded part to Modal (4 at once, T4 graphics card, `tools/modal/voice.py`), Kaggle (2 at once, `kaggle_enhance.py one`) or a GitHub machine (8 at once), in that order. Modal stays inside the free 30 dollars a month: every job is booked by list price in Drive `BFM/_shared/modal/<month>/` and at 26 dollars nothing more goes there (`python3 tools/modal/book.py left`). Kaggle needs the repo secret `KAGGLE_TOKEN`; without it the other two go on. If Modal or Kaggle fails, the same run cleans the part on its own machine. Videos stay on GitHub, where they are now quick. `modal2` is Priyanka's own Modal account (owner, 2 Jan 2027: both build the courses together), used once the repo secrets `MODAL2_TOKEN_ID` and `MODAL2_TOKEN_SECRET` are there; it has its own book and limit. **Measured:** a part of 10 minutes takes 5 and a half minutes on Modal and costs about 0.075 dollars, so one account's free credit cleans about 350 parts a month; a GitHub machine takes 30 to 100 minutes. **Kaggle is the reserve:** on 2 Jan 2027 a part waited more than 50 minutes for a graphics card there, and a GitHub machine must wait with it, so parts go to Kaggle only when no Modal account has credit left. All Modal parts of one run start from one GitHub machine (`tools/voice/gpu_parts.sh`), because a machine for each part waited behind the videos several times over. **Cleaned classes start side by side** (`voice-video`, one GitHub job a class, at most six): before, one job took them one after the other, 20 minutes each, and eight classes waited (2 Jan 2027).

**App upgrades for later (owner, 29 Dec 2026: "update docs about your suggestion, we do upgrade later"). Not started; begin only after the owner likes the first app on the phone and says go.** Source: an open letter from one banker to IIBF about JAIIB / CAIIB (one voice: a lead, not proof).
Its complaints: hard books, no chapter-wise question bank, long questions against the clock, two papers on one weekend, English only, cost. Fees, centres, attempt rules and answer keys only IIBF can change. In this order:
1. **Question bank by class:** 10 to 15 of our own questions for every BFM class, each with the slip behind every wrong option and the link to the second of the lesson (today: 100 questions, BFM only; our biggest gap). Paid subjects' questions never in this public repo.
2. **Long-questions test:** case questions against the clock, to train reading speed.
3. **Night-before revision:** about one hour for each paper, for two papers on one weekend.
4. **Tap a hard word, see its meaning** in the student's language: Telugu first as a trial, then Tamil, Kannada, Marathi and others. Classes and questions stay in English, as the exam gives no such help. A person who speaks the language checks every meaning before it goes out.
Message: "Made for bankers who study after office." Never attack IIBF or use the letter in publicity. The edge is proven only when real students use the app and pass; the Play Store testers are the first check.
**YouTube is the funnel (owner, 29 Dec 2026: "BFM and free videos stay in YouTube, funnel to our app, we gather as many as we can from YouTube"; "BFM also available in app too").** Every free class plays in both places. In the app it runs in YouTube's own player, so a watch
in the app counts for the channel. Once the app is in the Play Store, its link goes into every video's description, pinned comment and end card (ask before changing the public ones). Paid subjects never go on YouTube.
**Built 29 Dec 2026** (owner: "start work on app side"): `app/android/` (Kotlin, Compose), 1.7 MB. `Data.kt` content and refresh, `Store.kt` progress and exam rules, `Calc.kt`, `Parts.kt` look, `Study.kt` Today / Classes / Revise / cards, `Lesson.kt` player, `Tests.kt`.
Content: `node tools/app/android_content.js` after `course.py` or any change to questions or cards; installed phones fetch the new file from `main` by themselves (move to officeros.in before the Play Store). Tests: `./gradlew :app:testDebugUnitTest` (logic against the web app,
3,000 calculator sequences; a picture of each screen in `app/build/shots`). On a real Android system: GitHub job `android-check`. File for a phone: `tools/app/android_build.sh <number>` → Drive `app/`; its key is in Drive `_keys/` and signs only this preview app (`in.officeros.app.preview`);
the Play Store app is `in.officeros.app` with its own upload key, made only when needed. In `android-check` YouTube answers error 150 on GitHub's machines to every video, famous ones too (tested 29 Dec 2026: our page played our class once from the container, then two well-known videos got 150 as well): that is the data centre, not our setting; playing is judged on a real phone. Its frame numbers come without a graphics chip, so smoothness is judged on a real phone too. A new container needs the Android tools again (cmdline-tools, `platforms;android-37.2`, `build-tools;37.0.0`).
Order: 1. free BFM app (Today, Classes, Tests, Revise) as a test file on the owner's phone; 2. owner judges look and smoothness; 3. login and saved progress; 4. paid subjects with offline video; 5. Play Store.
Play Store: the owner's existing Play account is used; the app name OfficerOS matters, the developer name shown does not (owner, 29 Dec 2026). His earlier app did go through
the 12-tester test, so plan the same for OfficerOS: 12 people in a closed test for 14 days without a break, really using the app, then up to 7 days or more of Google's review. Google's page speaks per app and names no exemption for a second app;
Play Console shows it for certain (Production locked) once the app is created. So the closed test starts with the first version the owner likes, not at the end. Still to check before payment: Google's rule on selling digital courses in an app.

- **Whole-subject student review (28 Dec 2026, owner: "how does a student feel after the full subject… satisfaction, can he solve every previous question, mind maps, AI feel, script feel, live lecture, trust, in every aspect"; "start with BFM, all modules; if module A must change we update it for the app and later YouTube"):**
  every earlier review heard one class alone and passed lines that stand in nearly every class ("let us check three things from memory": 106 of 107 RBWM classes; "five from the paper": 92 of 147 PPB). `tools/research/student_review.py <subject>` cuts a subject into `STUDENT_<SUBJECT>_<module>_<part>` jobs
  (spoken words, pauses, map cues); one Gemini hears a whole module in order. Then: Claude mends (repeated lines first, each class in its own words), changed classes are heard again, and the other Gemini sits the past questions as an exam (`EXAM_…`), answering only from what was said. Order: BFM C, A (Gemini 1), B, D (Gemini 2); then RBWM, PPB, the rest.
  Answers: `.cache/freeze/STUDENT_*.md`, kept in `research/review/`. Limit: Gemini reads words; it does not hear the voice or see the pictures, and it is no real student.
- **Voice studio (28 Dec 2026, owner: "upgrade artifact to next gen, seamless, without showing text until I want, extendable, course wise, subject wise, module wise"):** ONE private page for all courses, https://claude.ai/artifact/EVPEHQT2gEgP1xuLfeNkqG, slug 6d3d53c7-182a-4e90-a747-1970bb406e13. It replaces the eight pages below (kept as a copy, no longer refreshed).
  Code `tools/voice/studio/`: `courses.json` lists courses, subjects and modules (a new subject = one entry, no page code); `build.py` makes `.cache/voice_studio/` from the scripts. After any lock or script change: `build.py`, then `publish_files` with the slug and only the changed `text/<subject>-<module>.json` plus `catalog.json`. **Credits box (owner, 1 Jan 2027: "when I enter credits for 4000, show which blocks below that are not recorded; 4 for 4k, 4.2 for 4200"):** on the first page; lists open parts that fit, longest first, own modules or all subjects; "Mark recorded" takes the part's characters off the credits and goes back to the list.
  Ticks live in the page's database, so a rebuild never touches them: collection `ticks`, document `bfm.A01` = `{p:{"1":<ms>}, rec, enh, vid}`. **To see what the owner recorded: `db_list` on `ticks`;** when a class is enhanced or its video is made, `db_write` merge `enh` / `vid` with the version. The `db` capability carries forward by itself.
- **Small voice repairs without Kaggle (28 Dec 2026):** Kaggle's queue stood for hours, so the enhancer also runs in the container (CPU, about ten times slower than the length of the take or worse; good for a 10 to 15 second clip). Build a Python 3.11 venv with the packages listed in `tools/voice/kaggle_enhance.py` (torch 2.1.1), cut the clip from the raw take, `resemble-enhance <in> <out> --device cpu --tau 0`, then `tools/voice/splice_fix.py`. A slurred word that is clear in the raw take is the enhancer's fault; one that is wrong in the raw take needs the word from another place in the same class, or a new recording. Takes are named b1, b2 … and can hold another class: `tools/voice/take_id.py` first.
- **ABM voice page (2026-12-22, private):** https://claude.ai/artifact/5LKfeuCjvswX8LRTmYaDPz, slug 2317309b-6c80-4de5-81dc-b3c8d2491dfd: the BFM page's copy buttons and ticks, locked ABM classes only. At each lock: copy its live ticks (index.html, `<script id="state">`) into a JSON file, run `tools/voice/voice_artifact/build.py <state.json> abm <folder with course/abm>`, publish `.cache/voice_artifact_abm/`. **27 Dec 2026:** ABFM (slug 82b309e8-4234-4443-94fe-24192869deab) and BRBL (slug f90fe80c-ceba-4c51-a5ad-10f3c1f97b3c) have the same page: `build.py <state.json> abfm` / `brbl`, takes in Drive `ABFM/<ID>/voice/`, `BRBL/<ID>/voice/`. **JAIIB PPB** (27 Dec 2026, all 147 classes, 172 parts): https://claude.ai/artifact/1N72bP3gUoF5EuGi2cbiud, slug 02f2556f-015c-4e47-9da1-9dc06b098290, `build.py <state.json> ppb` (RBWM: `rbwm`; IE & IFS: `ieifs`, slug bc260284-e894-4db5-a218-b64254f4cc81, 28 Dec 2026, 104 classes, 125 parts; AFM: `afm`, slug 591198bb-3e7e-4cb8-a7b7-f7128e3bc7ab, https://claude.ai/artifact/BzvFNa2X4hiNNLk54VM5uL, 28 Dec 2026, 105 classes, 122 parts; voice files first with `tools/voice/jaiib_voice.sh <paper>`), takes in Drive `JAIIB/PPB/<ID>/voice/`. These three pages hold one JSON file per module (six files in all, not one or two per class), because a publish call names every file. A new page saves ticks only after `declare_capabilities {"artifact": {}}`. The owner drops the takes in Drive `ABM/<ID>/voice/part_N.mp3`.

**From a recording to a video without Claude (29 Dec 2026; §9).** Owner, with the weekly limit at 77 %: "when I add audio recordings to Priyanka folder then auto enhance, auto start video work, final decision and 1080p wait for you." Sorting, cleaning, word times and stage audio need no AI at all, so they moved to GitHub (`voice-auto` → `tools/voice/auto.py`), not to a Gemini: a Gemini needs a wake-up, may stop at an "Allow" screen and cannot run our tools. Geminis get only what needs eyes and ears: the video and the listening. The phone worker starts the job, because GitHub's own timer fires only a few times a day here. What it cost to learn: whisper once leapt over 20 s of clear speech (C07b), so every hole is heard again before a line counts as missing; a file seen in the middle of its upload cannot be read, so files younger than 90 s wait; two script lines in a row unheard stop the class. The faults Claude mended by hand in Module C (text wider than its box, a result gone at once) are now checks of `run_checks.py`, so Gemini mends them itself.

**Google first, phone code second (owner, 30 Dec 2026: "Add Google sign up keep phone otp as secondary only").** Each SMS to India costs about Rs 6 and Google sign-in costs nothing. The sign-in page opens on "Continue with Google"; "Use my mobile number" stands under it. `BuildConfig.FB_WEB` comes from `google-services.json`, whose "Web client" appears only after Google is switched on in Firebase: without it the app shows the phone code alone, and the Play build refuses. Someone who came by phone code adds Google on the You page (`linkWithCredential`), so the account and its progress stay one. Firebase does not join two separate accounts by itself: a phone student who signs out and then picks Google gets a new, empty account, so the page tells them to use the number once more first.

**Play Store closed test (owner, 30 Dec 2026: "upload to Play Store, test with testers, wait for approval; complete as much as possible").** What goes into each box: `app/play/listing.md`. Pictures: `tools/app/play_art.js`, in Drive `app/play/`. Package: `tools/app/android_build.sh play <number>`; it refuses to build while Firebase does not know `in.officeros.app`, because sign-in would silently be missing. The upload key and its password are in My Drive `OfficerOS_private/`, outside `CAIIB/` (the Geminis read that folder); never in git. Google signs the store copy with its own key, so after the first upload that key's SHA-1 and SHA-256 go into Firebase, or no code reaches a phone from the store. Privacy and account-deletion pages are served by the gate at `/privacy` and `/delete` once its setting CONTACT holds an address; the address stays out of this public repo. The app now looks for new classes at the gate (`/content.json`), not at GitHub, so the source can move later without a new app. `tools/app/gate_push.sh` puts a changed gate on Cloudflare. The test number may stay, with a code nobody can guess, for Google's reviewers; it goes once the app is approved.

### Selling subjects (1 Jan 2027; owner: "they have to buy what they wanted", "6 months is fine, later we do extend with 50% off", "apply all your recommendations")
- **What is sold:** any subjects the student ticks, one payment, open six months from the payment, nothing renews. Products in Play Console: `subjects_1` to `subjects_4` (that many subjects together) and `again_1` to `again_4` (six more months, half price). Which subjects were chosen travels inside Google's signed payment, so it cannot be changed after paying. **Prices live only in Play Console**; the owner said yes on 1 Jan 2027 to 999, 1,799, 2,499 and 2,999 rupees for one to four subjects, half for six more months (`app/play/listing.md`). BFM stays free, and class A01 with its quiz is the free sample of each subject.
- **Why no pass/fail rule:** we cannot know who passed, and a result sheet can be edited. Everyone gets the same time, and staying longer is cheap.
- **Wrong subject:** one change within 7 days, if no more than two of its classes were watched (the sample does not count).
- **Sharing:** paid subjects are open on one phone at a time ("Use this phone instead", three changes in 30 days); free classes work everywhere. Videos: link works only on the phone that asked and for 6 hours, no screenshots, and the student's sign-in with the student number moves faintly over the picture.
- **Why Google Play and not our own payment page:** Play's rules demand it for recorded classes, and it is the easiest for a student. Fee 15 per cent; "both ways in the app" saves about Rs 16 on Rs 999 and is not worth it. A website sale can come later and opens the same account; the app may not link to it.
- **Where:** `app/stream/worker.js` (`/me /buy /swap /here`), tables `app/stream/schema.sql` in Cloudflare D1 "officeros", app `Shop.kt`. Gate settings: `SALE` ("abm,brbl": on sale for everyone; empty = no trace of a shop in the app), `PLAY_KEY` (Play Console's public licensing key; without it nothing is ever on sale, not even for testers).
- **A tester** sees all seven subjects while SALE is empty: `UPDATE student SET test=1 WHERE code='<student number>'` in D1 (the number stands at the end of the You page). Only for accounts that are also in Play Console, Settings, License testing, or real money moves.
- **Before the first real sale:** (1) the owner's yes, prices, and a CA's word on GST; (2) refunds: built 1 Jan 2027 (`refunds` in `worker.js`, every 6 hours): it takes back exactly the months a refunded payment opened. It waits for the gate's secret `GOOGLE`, the key file of a Google service account that may see orders in Play Console; the owner puts it straight into Cloudflare, never into chat or git. Last reading: table `note`, row `refunds`; (3) Data safety form: add "Purchase history"; content rating: "digital goods: Yes"; (4) the subject's classes and tests are ready; (5) a real purchase and refund by the owner.

**The phone tells only what is new (1 Jan 2027; owner: "almost showing same every time").** `auto.py` now runs as two jobs: `--clean` (sort, start cleanings, one run a part) and `--video` (start the videos). The notification carries a part to read again, a video started, new recordings, and one line of how far all is; the full list stands in Drive `VOICE_STATUS.txt`.

### The player (1 Jan 2027; owner: "no video quality settings and custom speed… no captions… some might read while listening")
- **Our own player** (`Player.kt`, `Stream.kt`): Auto / 1080p / 720p / 480p (about 100 / 75 / 60 MB an hour, measured on ABM A01), speed 0.5× to 2× in
  steps of 0.05, double touch skips ten seconds, a held finger doubles the speed, the line shows the chapters, whole screen without a break.
- **YouTube's player** (BFM): its rules forbid anything over the picture, and the quality can only be changed in YouTube's own menu. So captions stand
  below the picture, and speed goes in quarters.
- **Captions and read along, both players:** the words come from the class's own caption file. After a new class is public or in our store:
  `python3 tools/app/captions.py --push` → `node tools/app/android_content.js` → merge. The mark in `app/stream/extras.json` tells phones that a newer
  copy is there. Of a paid class the words are paid too (the gate's `/read/` and `/notes/` ask for the same pass as the video).
- **Offline (owner, 1 Jan 2027: "making videos to watch offline"):** "Save" under the picture keeps a class inside the app (`Offline.kt`, 720p unless the student fixed another quality);
  it goes on where the internet stopped, never goes into a backup or the gallery, and a paid class opens only while its subject is open. Settings lists what is kept.
- **BFM from our own store (owner, 1 Jan 2027: "make bfm also our own like without attaching YouTube links, because updation and modifications become simple"):** YouTube cannot swap a video,
  our store can. A class named in `app/stream/ready.json` as `bfm/…` plays from our store, open to everybody, with no YouTube link; its mark `r` tells a phone that keeps the class that a mended one is ready.
  YouTube stays the public channel; views in the app no longer count there. All of BFM is about 7 GB in three qualities.
- **Search and "Report a mistake" (owner, 1 Jan 2027, package 16; `Find.kt`):** search looks in titles, chapters, points and cards of all subjects, opens the class at the right second, and knows short forms
  ("LC" = letter of credit: `same` in `app/mock/app.json`, changed without an update). A report goes to our own server (`/word`, table `word`) with no name or account; twenty a day from one phone; kept on the phone until
  there is internet. Read them with `python3 tools/app/words.py`, check each against the rule itself, mend, then `words.py done <number>`.
- **Way in:** GitHub job `app-video` (one runner a class, three qualities, into Drive `app/hls/`), then `tools/app/to_store.py` (the store's key is only in the cloud session).
- **Notes in the app's theme (owner, 1 Jan 2027, 10:45 PM IST: "themes to PDFs too"), from package 17.** The reader recolours the pages as it draws them (`inks()` in `Parts.kt`: paper, ink, blue and amber of the PDF become the theme's own colours, every shade between follows), so the PDF stays one file and nothing is made again. A switch in the notes ("Pages in my theme") gives white pages back. Print, save and send always give the white pages. A new colour in `notes.py` must be a mix of those four, or it comes out wrong in the dark themes.

### Bank exam section (2 Jan 2027; owner: "Yes, build it inside OfficerOS as its own section")
Why inside: sign-in, progress, themes, reminders and the Play listing are there already, and a student who gets the job needs JAIIB next. Why apart: nobody who wants to join a bank should meet CAIIB words, so the section has its own three tabs (Practise, Learn, Mistakes) and shares only the student's settings and days.
- **Practise:** ten questions in six minutes, exam pace (100 in 60). At most six come from the mistakes that are due, the rest are new, topics take turns, one set of clues at most and always whole. "Leave it" is as large as "Next", because leaving is a skill of this exam. Marks = right less a quarter for each wrong one; the result also says what the guesses brought, the seconds over, and what was left in time. Afterwards the same ten without a clock show whether knowledge or speed is missing.
- **Learn:** per topic how it is asked, the fast way, where marks are lost, when to leave it, worked examples, "try four" explained one by one, ten against the clock, and the class video once there is one.
- **Mistakes:** each lost question with its reason (did not know, slip, too slow, should have left it); the app guesses it, the student may change it. It leaves after going well on two different days.
- **Rooms** (20 minutes of one part, then the first exam with three rooms that shut by themselves) are built and come from data: `EXAMS` in `tools/app/bank_pack.py` opens a room when enough topics of its parts have questions. Too early a room would be the same few kinds again and again.
- **Data:** `tools/app/bank_pack.py` joins Drive `BANKJOBS/questions/`, `research/bankjobs/plans/`, `methods/` and `course_plan.csv` into one pack; question ids come from the words, so a new batch never mixes up a student's progress. Questions never lie in this public repo; the check on GitHub makes its own. No rank, no "safe score", no promise.
- The gate hands it out as the free part of a subject (`packs/bank-free.json`), which needs no change there. A class video of this section does need one: `bank` must be free in `/play`, `/read` and `/notes` of `app/stream/worker.js`.

### Changing the app without an update (1 Jan 2027; owner: "make app as flexible as much")
Everything a student reads comes from outside, from package 14 on. Classes, videos, chapters, titles, cards, questions, subjects: the data files, as before (add, change, take away). `app/mock/app.json` holds the rest: **news** (a card on Today with
dates, subject, button; "Got it" puts it away), **kinds** (a new kind of test, or other words, name and time for an old one; its questions come in the pack of the subject under the same id), **pages** (formula sheets, rule changes, notes of a class: h, p, li, key, row, button),
**rules** (the line with the date of the rules and the exam), **words** (any fixed sentence of the app → what it shall say), **least** (oldest version allowed; older ones show only "Please update"). Paid pages go into the pack, never here. Steps: edit, `node tools/app/android_content.js`
(it refuses a faulty file), merge. A phone asks when the app is opened, at most once in 30 minutes. Progress of something taken away is kept and breaks nothing (`LogicTest.changedFromOutside`). A new version is needed only for new abilities: a screen of a new sort, sign-in, payment, the
icon, Android's own rules. Google Play forbids sending program code from outside, and we never do.
- **First class of a paid subject in the app (1 Jan 2027):** ABM A01 (the free sample) streams from our own store: `hls.sh`, `r2_push.py`, `app/stream/ready.json`, `catalog.py`, `android_content.js`. Checked on the real address: the copy on Cloudflare is byte for byte ours, a part of the file can be asked for, the next class is refused without buying. ffmpeg cannot jump inside such a stream (it prints "Invalid NAL unit size"); that is ffmpeg, not the file: each cut piece decodes cleanly on its own.
- **ABM_A03 r3 (1 Jan 2027):** three faults no check saw, mended by Claude: a question board with other figures than the voice (A 40, N 30 for A 45, N 50), a see-saw leaning with -10 and +10 on it, and sum rows running into the line below. Six question cards also told the method before the pause. Look at ten pictures of every class, always with the sum boards among them.
- **Case questions (1 Jan 2027):** BFM module D was whole but had no case question, so the case test could not be made. `quiz_job.py bfm/D03x` asks for two cases of three questions on one class; `quiz_pack.py <subject>` says `short: cases:D` when a module needs it.
