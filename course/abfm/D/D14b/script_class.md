# D14b · "The Toolbox With Strange Names" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 5 r2: 8 / 8 / 9 / 8.5 · Gemini 3 r5: 8 / 8 / 9 / 9; their points mended
- Syllabus: D4.9 — tools and techniques of AI: machine learning, search, language, probability, pipelines, testing a model.
- Rule / Edition note (opening card): "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026".
- Story: Thulir Dryers, Coimbatore: Yazhini (she); Kabir (he); Mr. Ponnappa (he); Swathi of Mandovi Bank (she); see `story_D.md` and `D_status.md`.
- Figures: 1,000 trays: 50 mouldy, 45 flagged; 950 clean, 95 flagged; 45 ÷ 140 = 32.1 %. Precision 40 ÷ 50 = 80 %, recall 40 ÷ 45 = 88.9 %. Case: Yavatmal Cotton Eye 45 / 5 / 15.
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## Eleven words

N001 · Swathi has eleven words on her paper, and she understands two of them. Supervised. A star. Bayes. Fuzzy. Docker. What am I supposed to write in the credit file? she asks.
> 1 C: "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026"

N002 · Mr. Ponnappa fetches the iron toolbox from the shelf and tips it out. Hammer, pliers, spirit level. Nobody learns the names by heart, he says. You ask, what's it for?
> 1 S: an iron toolbox tipped out onto a workbench

N003 · So today we go through the box. What's each tool for? And at the end you test Thulir's camera with two numbers that every banker should know.
> 1 C: "TOOLS of AI: LEARN · SEARCH · READ · GUESS · RUN · TEST → what is each one for?"


## Three kinds of pupils

N004 · A machine can learn in three ways. Think of three pupils. The first gets exercises with the solutions. That's supervised learning. Four thousand pictures, and under each one it says dry or wet.
> 2 C: "1 SUPERVISED learning: examples WITH the answer ( labels )"

N005 · The second gets a heap without any solutions. That's unsupervised learning. Nobody tells him anything. He simply groups together items that look alike.
> 2 C: "2 UNSUPERVISED learning: no labels → finds groups, odd ones"

N006 · The third gets neither. He tries something. If it's good, there's a sweet, if it's bad, there isn't. How does a dog learn to sit?
> 2 C: "3 = ? · tries, gets REWARD or PENALTY" · H: 4 s

N007 · By reward. Reinforcement learning.
> 2 C: "3 REINFORCEMENT learning"

N008 · A bank has ten thousand old loans, and it knows which of them went bad. It has a million customers, and it wants to find groups that are alike. A program plays against itself and gets points. Which is which?
> 2 C: "old loans, result known = ? · groups of customers = ? · plays for points = ?" · H: 10 s

N009 · Supervised, unsupervised, reinforcement.
> 2 C: "SUPERVISED · UNSUPERVISED · REINFORCEMENT"

N010 · In the first kind there are again two. Is the answer a word, or a number? Dry or wet, that's classification. How many hours until it's dry? That's regression.
> 2 C: "SUPERVISED: a class = CLASSIFICATION · a number = REGRESSION"

N011 · How high will the price of onions be next month? Will this customer pay, yes or no?
> 2 C: "onion price = ? · pays, yes or no = ?" · H: 6 s

N012 · Regression, classification.
> 2 C: "REGRESSION · CLASSIFICATION"

N013 · Two names belong to unsupervised learning—the one without labelled answers—and the exam likes to swap them. K-means makes groups. P-C-A, principal component analysis, makes many columns into a few.
> 2 C: "UNSUPERVISED: K-MEANS = groups ( clusters ) · PCA = fewer columns"


## Looking for a way

N014 · The next tool searches. The cart has to get from the gate to the dryer, through a hall full of crates. It can try out everything, one way after the other. That's blind search. Or it uses its head.
> 3 C: "SEARCH: BLIND ( tries all: breadth-first, depth-first ) · INFORMED ( with an estimate )"

N015 · The clever one is called A star. For every step it adds up two numbers. How far have I come? And how far is it still, roughly?
> 3 C: "A* ( "A star" ): cost SO FAR + ESTIMATE of the rest"

N016 · Two ways. On the first it's gone six metres and has about nine to go. On the second it's gone ten and has about three to go. Which one does it follow?
> 3 B: "way 1: 6 + 9 = ? · way 2: 10 + 3 = ? → smaller = ?" · H: 9 s

N017 · The second. Thirteen is less than fifteen.
> 3 B: "15 v. 13 → WAY 2"

N018 · And if somebody plays against you, like in chess? Then the machine assumes that you always make the best move. That's called minimax.
> 3 C: "against an OPPONENT: MINIMAX"

N019 · A third search method is borrowed from nature. You take a hundred timetables, keep the best ones, mix two of them, and change something by chance. After many rounds you've got a good one. Genetic algorithm.
> 3 C: "GENETIC ALGORITHM: SELECT the best · MIX two · small random CHANGE → good answers to huge puzzles"


## Reading and rules

N020 · Then there's a tool for language, natural language processing, N-L-P. A letter from a farmer comes in. The machine cuts it up into words. It marks the nouns and the verbs. It finds names and places. And at the end it notices the farmer's mood. My dryer has broken for the third time, he writes. What does it find?
> 4 C: "NATURAL LANGUAGE PROCESSING ( NLP ): cuts into words · marks nouns, verbs · finds names · and at the end ?" · H: 5 s

N021 · He's angry.
> 4 C: "the MOOD"

N022 · And if the letter's only a photo, another tool reads the letters off the picture first. That's optical character recognition, O-C-R. Marking the parts of speech has been asked as a separate exam question—it is called POS tagging. And finding the mood is called sentiment analysis. A bank lets it run over its complaints. What does it want to find?
> 4 C: "POS TAGGING = noun, verb, adjective · SENTIMENT ANALYSIS on complaints → finds ?" · H: 5 s

N023 · Which customers are furious, and have to be called back first.
> 4 C: "the ANGRY ones first"

N024 · You know the old doctor with his rules already. An expert system. It has two parts inside: the rules, and a piece of software that applies them, called the inference engine. This inference engine can run in two directions.
> 4 C: "EXPERT SYSTEM: KNOWLEDGE BASE ( rules ) + INFERENCE ENGINE"

N025 · Forwards, there's fever and a rash, so what is it? Backwards, the doctor thinks of one illness first, and then looks whether the signs fit. A program suspects a broken fan, and checks one sign after the other. Which direction is that?
> 4 C: "signs → conclusion · suspicion → check the signs · BACKWARD = ?" · H: 6 s

N026 · Backward. It begins with the goal.
> 4 C: "FORWARD: from facts · BACKWARD: from the goal"

N027 · Now, moving from rule-based systems to modern AI chat programs—these chat programs have a habit of inventing things. That's called hallucination. A bank doesn't want that. So before it answers, the program has to look it up in the bank's own circulars. Three letters, R-A-G, retrieval-augmented generation.
> 4 C: "RAG ( retrieval-augmented generation ): first look up TRUE papers, then answer → fewer inventions"


## How sure are you?

N028 · Now a tool for uncertainty. A camera looks for mould. If there's mould, it notices it ninety times out of a hundred. If the tray's clean, it's wrong ten times out of a hundred. It rings the bell. How likely is it that there's really mould? Just say your feeling.
> 5 C: "camera rings: MOULD → really mould, how likely? guess" · H: 6 s

N029 · Most say ninety percent. Let's count. Take a thousand trays. Mould is rare, only fifty have it. For how many of these does it ring?
> 5 B: "1,000 trays · 50 with mould · 90% found = ?" · H: 6 s

N030 · Forty-five. And of the nine hundred fifty clean ones, for how many does it ring by mistake?
> 5 B: "950 clean × 10% = ?" · H: 6 s

N031 · Ninety-five. So altogether it rings a hundred forty times, and only forty-five of them are real. If you work out forty-five divided by one hundred forty, what percentage is that?
> 5 B: "45 ÷ ( 45 + 95 ) × 100 = ?" · H: 16 s

N032 · Thirty-two. Only every third alarm is real. Because mould is rare. The same thing happens in your bank with fraud alarms.
> 5 B: "45 ÷ 140 = 32.1%"

N033 · This way of counting is called Bayes' theorem. With new information, you correct what you believed before. A net of many such guesses is a Bayesian network.
> 5 C: "BAYES' THEOREM: old belief + new evidence → corrected chance · BAYESIAN NETWORK"

N034 · Now to an idea that sounds like chance, and is something else. Is this customer tall? Yes and no don't fit here. He's rather tall, let's say zero point seven. That's fuzzy logic.
> 5 C: "FUZZY LOGIC: truth in DEGREES, 0 to 1 ( "rather high risk" = 0.7 )"

N035 · Will it rain tomorrow, with thirty percent? Is the water rather warm, zero point six? Which one is fuzzy?
> 5 C: ""rain, 30%" · "water rather warm, 0.6" → FUZZY = ?" · H: 6 s

N036 · The water. For rain it's chance, for the water it's a matter of degree.
> 5 C: "chance = PROBABILITY · degree = FUZZY"

N037 · Before we see how to run these tools at scale, here is a favourite exam question. Which of these belong to the tools of artificial intelligence? Search and optimisation, logic, probability, classifiers?
> 5 C: "TOOLS OF AI: search and optimisation / logic / probability / classifiers → ?" · H: 5 s

N038 · All of them.
> 5 C: "ALL"


## From the laptop to a thousand dryers

N039 · The camera runs on Yazhini's laptop. Now it's supposed to run in a thousand dryers, and get better every week. Fetching the pictures, checking them, learning, testing, sending out. That's a chain, and it's called a pipeline.
> 6 C: "PIPELINE: fetch data → check → train → test → send out, again and again"

N040 · Google has a ready-made one for that. You know TensorFlow, the tool of the Google Brain team. Around it there's TensorFlow Extended, T-F-X. Does that one only train the model, or does it do more?
> 6 C: "TENSORFLOW EXTENDED ( TFX ) → only for training?" · H: 4 s

N041 · It does more, it runs the whole chain, from the data to sending it out.
> 6 C: "✗ the WHOLE production pipeline"

N042 · The second tool comes from the harbour. Imagine that every step of the chain sits in its own steel box, like on a ship. In the box is everything it needs. You can put it on any ship, it always works the same. Such a box is called a container, and the best-known tool for it is Docker, the word on Swathi's paper.
> 6 C: "CONTAINER ( DOCKER ): a step packed with all it needs · runs the same everywhere"

N043 · And Kubeflow puts these boxes into the right order. What do you gain by boxes? You can carry them elsewhere, so they're portable. You get the same result every time, so they're reproducible. And if you need more, you put more boxes there, so they're scalable.
> 6 C: "KUBEFLOW PIPELINES: containers on KUBERNETES → PORTABLE · REPRODUCIBLE · SCALABLE"

N044 · A year later the auditor runs the same step again. Which of the three words does he need?
> 6 C: "auditor runs it again a year later → which word?" · H: 5 s

N045 · Reproducible. He must get the same result.
> 6 C: "REPRODUCIBLE"

N046 · And the third is a shelf, you know it already, AI Hub. Two advantages of it were asked four times. On the shelf lies good material that Google built itself, open for everybody. And there's a locked drawer in it. For whom?
> 6 C: "AI HUB: 1 good ML parts BUILT BY GOOGLE, public · 2 a PRIVATE, secure place for ?" · H: 5 s

N047 · For your own firm. You can share your parts among yourselves, and nobody else sees them. Free courses, or hardware? No. That's what the wrong options say.
> 6 C: "2 your own ORGANISATION shares inside · ✗ free training · ✗ hardware"


## Onions and chillies in one bag

N048 · Next is a tool for spotting shopping patterns in sales bills. Thulir sells through a shop, and Yazhini wants to know what people buy together. Whoever takes onions often takes chillies too. For that you need a tool that finds such pairs in a mountain of bills.
> 7 C: "which items are bought TOGETHER? = FREQUENT ITEMSETS"

N049 · The old way is called Apriori. It writes down all possible pairs first, and then counts them. With a thousand goods that's half a million pairs.
> 7 C: "APRIORI: writes out all CANDIDATES, then counts, again and again"

N050 · The clever way packs all the bills into one tree, and reads the pairs off it. It makes no list of candidates. F-P-Growth.
> 7 C: "FP-GROWTH: packs the data into a FREQUENT PATTERN TREE · NO candidate list"

N051 · Now both ways side by side, Apriori and F-P-Growth. One makes a list of candidates, round after round. The other builds a compressed tree, without any candidates. Which one is faster when there are millions of bills?
> 7 C: "compressed tree, no candidate generation = ?" · H: 7 s

N052 · F-P-Growth. Apriori has to read all the bills again for every new list. The tree only needs two readings.
> 7 C: "F-P-GROWTH: 2 scans, a TREE, no candidates · APRIORI: many scans, CANDIDATE lists"


## Two honest numbers

N053 · And now test the camera. A hundred trays. Fifty times it said, dry. Forty of these really were dry, and ten were still wet. How often is it right when it says dry?
> 8 B: "says dry: 50 · really dry: 40 → 40 ÷ 50 = ?" · H: 7 s

N054 · Eighty percent. That's called precision. Can I trust you when you say yes?
> 8 B: "PRECISION = 40 ÷ ( 40 + 10 ) = 80%"

N055 · But it also missed five that were dry. It said, wet. So altogether forty-five were really dry. Out of those forty-five, roughly what percentage did it find?
> 8 B: "really dry: 40 + 5 = 45 · found 40 → 40 ÷ 45 = ?" · H: 12 s

N056 · Eighty-eight point nine percent. That's recall. Have you found everybody?
> 8 B: "RECALL = 40 ÷ ( 40 + 5 ) = 88.9%"

N057 · Which one is more important? If wet chillies get into the sack as dry, everything goes mouldy. So every positive prediction has to be right. That's which one?
> 8 C: "a false "dry" spoils the sack → watch PRECISION or RECALL?" · H: 6 s

N058 · Precision. And with a serious illness it's the other way round. There you don't want to miss anybody.
> 8 C: "false YES is costly → PRECISION · a MISS is costly → RECALL"

N059 · And so that you don't test by luck, you divide the pictures into five heaps. Four for learning, one for testing. Then you swap, until every heap has had its turn. Cross-validation, with five heaps five-fold, with k heaps k-fold.
> 8 C: "K-FOLD CROSS-VALIDATION: k heaps · train on k − 1, test on 1 · take turns"


## Torn cotton

N060 · A case, five marks. Yavatmal Cotton Eye looks for torn bales. In a test it shouted torn fifty times, and forty-five times it was right. Fifteen torn bales it overlooked. Every step of the program sits in a container.
> 9 C: "YAVATMAL COTTON EYE: shouts "torn" 50 ×, right 45 × · overlooked 15 · steps in CONTAINERS"

N061 · One. The precision?
> 9 B: "Q1. 45 ÷ 50 = ?" · H: 5 s

N062 · Ninety percent.
> 9 B: "90%"

N063 · Two. And the recall?
> 9 B: "Q2. 45 ÷ ( 45 + 15 ) = ?" · H: 8 s

N064 · Seventy-five.
> 9 B: "45 ÷ 60 = 75%"

N065 · Three. It learned from pictures on which somebody had written torn or whole. Which kind of learning, and is it classification or regression?
> 9 C: "Q3. = ? · = ?" · H: 6 s

N066 · Supervised, classification.
> 9 C: "SUPERVISED · CLASSIFICATION"

N067 · Four. Which tool puts the containers in order, and what are the three advantages?
> 9 C: "Q4. = ? · 3 advantages" · H: 10 s

N068 · Kubeflow Pipelines. Portable, reproducible, scalable.
> 9 C: "KUBEFLOW · PORTABLE · REPRODUCIBLE · SCALABLE"

N069 · Five. The owner wants to share his parts only within his own firm. On which shelf can he do that?
> 9 C: "Q5. = ?" · H: 4 s

N070 · AI Hub.
> 9 C: "AI HUB, private part"


## The quick round

N071 · The tools, quickly. Six questions. One. A star adds up the way so far and what?
> 10 C: "Q1. = ?" · H: 4 s

N072 · The estimate of the rest.
> 10 C: "ESTIMATE of the rest"

N073 · Two. Select, mix, change by chance?
> 10 C: "Q2. = ?" · H: 4 s

N074 · Genetic algorithm.
> 10 C: "GENETIC ALGORITHM"

N075 · Three. K-means, with or without solutions?
> 10 C: "Q3. = ?" · H: 4 s

N076 · Without. Unsupervised.
> 10 C: "UNSUPERVISED"

N077 · Four. A machine reads the number off a photographed cheque. What's that called, in three letters?
> 10 C: "Q4. = ?" · H: 4 s

N078 · O-C-R, optical character recognition.
> 10 C: "OCR"

N079 · Five. Truth in degrees?
> 10 C: "Q5. = ?" · H: 4 s

N080 · Fuzzy logic.
> 10 C: "FUZZY LOGIC"

N081 · Six. Which one writes out all candidates, Apriori or F-P-Growth?
> 10 C: "Q6. = ?" · H: 4 s

N082 · Apriori.
> 10 C: "APRIORI"


## Back in the box

N083 · Mr. Ponnappa packs everything in again. For each tool, tell me what it's for. Learn, search, read, guess, run, test.
> 11 C: "LEARN · SEARCH · READ · GUESS · RUN · TEST → one tool each" · H: 22 s

N084 · With solutions, without, by reward. A star. N-L-P. Bayes. A pipeline. And precision, together with recall.
> 11 M: "LEARN: supervised ( classification, regression ) · unsupervised ( K-means, PCA ) · reinforcement | SEARCH: blind, A*, minimax, genetic | READ: NLP, POS tagging, sentiment · expert system, forward, backward · RAG | GUESS: Bayes, fuzzy | RUN: TFX whole chain · Kubeflow containers: portable, reproducible, scalable · AI HUB: Google's parts + private sharing | MINE: FP-Growth tree v. Apriori candidates | TEST: precision = right ÷ said yes · recall = right ÷ really yes · k-fold"

N085 · Think of the last ten people who called you with a tip. How many did you believe, and how many of them turned out right? You've just calculated precision.
> 11 C: "Your task: work out the PRECISION of one of your own guesses"

N086 · Swathi has written one single sentence into the credit file. The camera is right in eight out of ten cases when it says dry. Good, says Mr. Ponnappa. That's worth more than eleven words. And what do your own colleagues do with all this? He means the people in the bank.
> 11 C: "Next time: AI in the BANK and in trading"
