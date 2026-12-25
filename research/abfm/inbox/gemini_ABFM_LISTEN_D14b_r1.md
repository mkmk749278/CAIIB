# Blind listening review: ABFM lesson D14b ("The Toolbox With Strange Names")


## Part 1: the student


### 1. What I remember after one listen (and what is fuzzy)
- **What stuck clearly:** Instead of memorising AI buzzwords, ask what each tool is for:
  - **Learning (3 types):** **Supervised** (with labelled solutions — **classification** for categories like dry/wet or default yes/no; **regression** for numbers like onion price), **unsupervised** (no solutions — **K-means** groups similar items, **PCA** shrinks many columns into a few), and **reinforcement learning** (trial and reward).
  - **Search & optimisation:** Blind search tries everything; **A\*** adds distance covered so far + estimated distance left (picks the lower total, e.g. 13 < 15); **minimax** assumes an opponent plays their best move (chess); **genetic algorithm** evolves solutions by keeping the best, mixing, and mutating.
  - **Language & rules:** **NLP** (Natural Language Processing), including **POS tagging** (nouns/verbs) and **sentiment analysis** (spotting angry customer complaints). **Expert systems** have rules + an inference engine running **forward** (symptoms → diagnosis) or **backward** (suspicion/goal → check signs). **RAG** stops chat programs from **hallucinating** by checking the bank's own circulars first.
  - **Uncertainty:** **Bayes' theorem** updates prior belief with new evidence (rare-event trap: 90% accurate mould detector with 10% false alarms on 50 mouldy / 950 clean trays rings 140 times, only 45 real = **32%**, just like bank fraud alarms); **Bayesian network** links many such guesses. **Fuzzy logic** handles degrees of truth ("rather warm = 0.6"), unlike probability (chance of rain).
  - **Running at scale (MLOps):** A **pipeline** chains fetching, checking, training, testing, and deploying (**TFX / TensorFlow Extended** covers the full chain). **Containers** package each step so it runs anywhere; **Kubeflow Pipelines** orchestrates them (portable, reproducible, scalable). **AI Hub** offers Google's public components plus a private drawer to share inside your own firm (not free courses or hardware).
  - **Association rules:** **Apriori** lists all candidate pairs first then counts; **FP-Growth** builds a compressed tree without candidate generation.
  - **Testing:** **Precision** = of the times it said yes, how many were right (matters when false positives are costly, like wet chillies marked dry). **Recall** = of all actual positives, how many it caught (matters when missing a case is costly, like serious illness). **Cross-validation** splits data into 5 heaps and rotates the test heap so results aren't luck.
- **What felt fuzzy:**
  1. `"Same result every time. Which of the three words was that? (pause 4 seconds) Reproducible."` — I had no idea what "three words" the teacher was referring to because **portable, reproducible, and scalable** were never spoken aloud before that line! It clearly relied on text shown on the screen.
  2. When the three pupils were introduced, `"supervised"` and `"unsupervised"` were never named—only `"reinforcement learning"` was named—so when the quiz immediately asked `"Which is which?"`, I only knew the third term.
  3. `"Three letters, R-A-G."` — It never expanded what R-A-G stands for, though I understood what it does.


### 2. Connected class or separate points? Where it jumps
Because the premise is "unpacking a toolbox of eleven strange words", moving from one tool to the next makes sense—each tool is tied to Thulir or the bank. Only one transition felt slightly sudden:
- **Small jump:** `"Thulir sells through a shop. Yazhini wants to know what people buy together."` — Coming right after Google's AI Hub and Kubeflow containers, jumping straight into market-basket pairs (Apriori / FP-Growth) felt a bit abrupt, though it's still manageable as the next tool in the box.


### 3. Where I got lost or confused
- **Audio-blind reference to unspoken words (stop/rewind moment):** `"What do you gain by boxes? You can carry them elsewhere. You get the same result every time. And if you need more, you put more boxes there. Same result every time. Which of the three words was that? (pause 4 seconds) Reproducible."` — None of the three words (*portable*, *reproducible*, *scalable*) were spoken! Without looking at the screen, `"Which of the three words was that?"` makes no sense, and Case Study Q4 later expects all three exact words.
- **Untaught terms quizzed immediately (stop/rewind moment):** `"The first gets exercises with the solutions... The second gets a heap without any solutions... A bank has ten thousand old loans... Which is which? (pause 10 seconds) Supervised, unsupervised, reinforcement."` — "Supervised" only appeared once in Swathi's opening word list without a meaning, and "unsupervised" never appeared at all before the quiz expected both terms.
- **Untaught acronym in rapid-fire:** `"Four. Reading the number off a photographed cheque, what's that part of vision called? Optical character? (pause 4 seconds) Recognition. O-C-R."` — Easy enough to complete because the prompt gives "Optical character?", though OCR wasn't actually taught earlier in the lesson.


### 4. Where it feels clumsy, robotic, choppy, or repetitive aloud
Nothing felt robotic or choppy—the spoken flow is lively, concrete, and very easy to listen to after office. The Bayes' theorem counting walkthrough (45 real out of 140 alarms = 32%) and the precision/recall examples are especially crisp.


### 5. Questions and pauses
Almost every question genuinely helps lock the tools in—especially the A\* sum (13 vs 15), the step-by-step Bayes' count, fuzzy vs probability, precision/recall math, and the Yavatmal Cotton Eye 5-mark case study.
- **Keep:** All the numerical walkthroughs, classification/regression check, fuzzy vs rain, Apriori vs FP-Growth, Yavatmal case study, and final recap.
- **Fix:**
  - Name *supervised* and *unsupervised* before quizzing `"Which is which?"`.
  - Speak `"Three words: portable, reproducible, scalable"` before asking `"Which of the three words was that?"`.
  - `"The whole field? (pause 5 seconds) Natural language processing, N-L-P."` — A first-time listener who doesn't know AI terms won't guess "Natural language processing" in 5 seconds if it wasn't named before.


### 6. How the teacher could say the problem spots better
- Name supervised and unsupervised while introducing the first two pupils:
  - `"The first gets exercises with the solutions, that's supervised learning."`
  - `"The second gets a heap without any solutions, that's unsupervised learning."`
- Speak the three container words right before describing them:
  - `"What do you gain by boxes? Three words: portable, reproducible, scalable."`


### 7. Scores out of 10 and buying verdict
- **Clarity:** 7 / 10 (capped at 7 because `"Which of the three words was that?"` makes no sense without the screen, and `"supervised"` / `"unsupervised"` are quizzed before being taught—otherwise the explanations are 9/10)
- **Flow between topics:** 8 / 10
- **Exam preparation:** 9 / 10
- **Likelihood to keep watching:** 9 / 10
- **Would I pay for a course like this?** Yes. Covering Bayes' theorem, fuzzy logic, TFX/Kubeflow, FP-Growth, and precision vs recall in one clear evening session—and actually making me compute 32%, 80%, 88.9%, 90%, and 75%—is exactly what I need to pass CAIIB ABFM in one attempt. Fix those two unspoken-term slips and it is a 9/10 class.


---


## Part 2: the fixes


1.
OLD: "The first gets exercises with the solutions."
NEW: "The first gets exercises with the solutions, that's supervised learning."
Why: Teaches the term "supervised learning" before the quiz three lines later asks the listener to name it.


2.
OLD: "The second gets a heap without any solutions."
NEW: "The second gets a heap without any solutions, that's unsupervised learning."
Why: Teaches the term "unsupervised learning" before the quiz three lines later asks the listener to name it.


3.
OLD: "What do you gain by boxes?"
NEW: "What do you gain by boxes? Three words: portable, reproducible, scalable."
Why: Without speaking the three words aloud, `"Which of the three words was that?"` makes no sense without the screen and Case Study Q4 expects all three words.


---


## Part 3: the pauses


1. `"A bank has ten thousand old loans, and it knows which of them went bad. It has a million customers, and it wants to find groups that are alike. A program plays against itself and gets points. Which is which? (pause 10 seconds) Supervised, unsupervised, reinforcement."` — Unanswerable for a first-time listener because "supervised" and "unsupervised" were not defined before this pause (only "reinforcement learning" was taught).
2. `"The whole field? (pause 5 seconds) Natural language processing, N-L-P."` — Too short (5 seconds) for a fresh candidate to guess the unmentioned technical name "Natural language processing" from the description alone.
3. `"Same result every time. Which of the three words was that? (pause 4 seconds) Reproducible."` — Unanswerable on audio because none of the three words (*portable*, *reproducible*, *scalable*) were spoken before this pause.
