# Blind listening review: ABFM lesson D17b ("A Hundred Small Machines")


## Part 1: the student


### 1. What I remember after one listen (and what is fuzzy)
- **What stuck clearly:**
  - **Big data idea:** Instead of buying one giant computer, split data across a hundred small cheap machines (like a temple festival kitchen with 100 small pots). Five thousand dryers × 1 reading/min = **72 lakh** readings a day.
  - **5 Vs of Big Data:** **Doug Laney (2001)** started with three — **Volume** (how much), **Velocity** (how fast), **Variety** (many types). Two added later — **Veracity** (Latin *verus*, how true/trustworthy) and the fifth asking what you actually get out of it. Data types: **structured** (tables), **unstructured** (video), **semi-structured** (labelled messages without a table).
  - **Hadoop & Spark:** **Hadoop** cuts data into blocks stored on multiple cheap machines (usually 3 copies, so a dead machine loses nothing). Three helpers: **NameNode** (keeps the book of where blocks sit), **DataNode** (stores and serves actual blocks), and **YARN** (allocates machines/resources). **Spark** keeps data in working memory (on the table) instead of writing back to disk every step, making it up to 100× faster for real-time fraud or ML; **NoSQL** handles non-tabular data.
  - **Storage:** **Data warehouse** (clean, filtered bottle — **ETL**), **Data lake** (raw rain/leaves/fish, cleaned when needed — **ELT**), **Lakehouse** (combines both), **Data swamp** (neglected, uncatalogued lake).
  - **Cloud & use cases:** Renting machines by the hour = **cloud**; keeping core customer accounts in-house while using rented machines for festival peaks = **hybrid cloud** (flexible + safe). Big data worries include bad data, cost, silos, talent shortage, and privacy ("limited privacy concerns" is a wrong exam option). Don't confuse tools (Hadoop) with use cases (fraud detection, supply chain, customer service).
- **What felt fuzzy:**
  1. **The fifth V word ("Value"):** The voice said `"And the fifth asks, what do I get out of it?"` and never actually spoke the word **Value**—so at the end when it asked `"Which V is missing?"` for unused phone photos, I had to guess the word myself.
  2. **NameNode, MapReduce, Spark, and "schema on read":** None of these exact words were spoken before the voice quizzed me on them! They may have been on the slide, which left me briefly confused on audio.


### 2. Connected class or separate points? Where it jumps
Feels like one wonderfully connected class. The temple-festival kitchen metaphor carries smoothly from the 5 Vs through Hadoop/Spark, data lake vs bottle, hybrid cloud, and the Konkan Fish Links case study with zero awkward topic jumps.


### 3. Where I got lost or confused
- **Missing fifth V name:** `"And the fifth asks, what do I get out of it? If it's nothing, then you've only got a full disk."` — It never says the word **value**, even though the lesson promised "five words with V."
- **Untaught term quizzed (stop/rewind moment):** `"One has a book in which it says which block's lying where. She doesn't cook at all. ... Who knows where the block is? Who has it? Who shares out the machines? (pause 8 seconds) NameNode, DataNode, YARN."` — "NameNode" was never spoken before this question.
- **Untaught name quizzed (stop/rewind moment):** `"The first kitchen was slow. ... The new one keeps everything on the table. Table, that's the working memory. Which one's faster? (pause 4 seconds) Spark, sometimes a hundred times."` — Neither **MapReduce** (tested later in Case Q3) nor **Spark** was spoken before `"Which one's faster?"`, so a listener on a phone can only say "the new one," not "Spark."
- **Untaught jargon in rapid-fire (stop/rewind moment):** `"Five. Schema on read, lake or warehouse? (pause 4 seconds) Lake."` — The word "schema" and the phrase "schema on read" were never mentioned earlier in the lesson; I stopped wondering if I had missed it.


### 4. Where it feels clumsy, robotic, choppy, or repetitive aloud
Nothing felt clumsy or robotic. The metaphors (temple kitchen, water bottle vs lake vs swamp, kitchen vs meal) are vivid, crisp, and effortless to listen to after office.


### 5. Questions and pauses
Almost every question is well-crafted and keeps you engaged—especially the 72-lakh calculation, the Velocity/Veracity/Variety check, the overnight-interest vs live-card-payment comparison, and the Konkan Fish Links 5-mark case study.
- **Keep:** All of them.
- **Fix:** Speak **value**, **NameNode**, **MapReduce**, **Spark**, and **schema on read** aloud in the teaching sentences before quizzing them.


### 6. How the teacher could say the problem spots better
- Name the fifth V: `"And the fifth is value, which asks, what do I get out of it?"`
- Name NameNode: `"One, called the NameNode, has a book in which it says which block's lying where. She doesn't cook at all."`
- Name MapReduce and Spark: `"The first kitchen, MapReduce, was slow. After every step the cook put everything into the cupboard, and took it out again. The new one, Spark, keeps everything on the table."`
- Introduce "schema on read": `"You clean it only when you want to drink, which is called schema on read."`


### 7. Scores out of 10 and buying verdict
- **Clarity:** 7 / 10 (capped at 7 only because *Value*, *NameNode*, *Spark/MapReduce*, and *schema on read* were missing from the spoken teaching lines before being quizzed; the metaphors themselves are 9/10)
- **Flow between topics:** 9 / 10
- **Exam preparation:** 8 / 10
- **Likelihood to keep watching:** 9 / 10
- **Would I pay for a course like this?** Yes. Making Hadoop, YARN, Spark, ELT vs ETL, and hybrid cloud feel as intuitive as a temple kitchen and a water bottle is genuinely impressive for a non-IT branch officer. Speak those four missing terms aloud and this is a 9/10 class.


---


## Part 2: the fixes


1.
OLD: "And the fifth asks, what do I get out of it?"
NEW: "And the fifth is value, which asks, what do I get out of it?"
Why: The lesson promises five V words and later asks which V is missing, but never actually speaks the word "value".


2.
OLD: "One has a book in which it says which block's lying where. She doesn't cook at all."
NEW: "One, called the NameNode, has a book in which it says which block's lying where. She doesn't cook at all."
Why: The quiz five lines later expects `"NameNode, DataNode, YARN"`, so NameNode must be spoken aloud first.


3.
OLD: "The first kitchen was slow. After every step the cook put everything into the cupboard, and took it out again. The new one keeps everything on the table."
NEW: "The first kitchen, MapReduce, was slow. After every step the cook put everything into the cupboard, and took it out again. The new one, Spark, keeps everything on the table."
Why: The very next pause expects `"Spark"` and Case Study Q3 asks `"MapReduce or Spark?"`, neither of which was spoken earlier.


4.
OLD: "You clean it only when you want to drink."
NEW: "You clean it only when you want to drink, which is called schema on read."
Why: Rapid-fire question five tests `"Schema on read, lake or warehouse?"`, which was never introduced earlier in the lesson.


---


## Part 3: the pauses


1. `"Who knows where the block is? Who has it? Who shares out the machines? (pause 8 seconds) NameNode, DataNode, YARN."` — Unanswerable for the first helper because `"NameNode"` was never spoken before this pause.
2. `"Which one's faster? (pause 4 seconds) Spark, sometimes a hundred times."` — The listener cannot name `"Spark"` because it was never mentioned before this pause (only called `"the new one"`).
3. `"Five. Schema on read, lake or warehouse? (pause 4 seconds) Lake."` — The phrase `"schema on read"` was never introduced earlier in the narration, making 4 seconds tight for a non-IT candidate to decode unfamiliar jargon.
