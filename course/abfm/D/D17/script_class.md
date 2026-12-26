# D17 · "Digging in Bills and Letters" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 1 r2: 8 / 8 / 9 / 9 · Gemini 3 r3: 8 / 8.5 / 9 / 8.5; their points mended
- Syllabus: D5.3, D5.4 — data mining, aggregation, classification, clustering, association, text mining, visualisation.
- Rule / Edition note (opening card): "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026".
- Story: Mandovi Bank and Thulir Dryers, Coimbatore: Swathi (she); Kabir (he); Mr. Ponnappa (he); see `story_D.md` and `D_status.md`.
- Figures: 1,000 customers, 200 home loans, 250 home insurance, 100 both → confidence 0.50, lift 2.0. UPI 1,200 + 1,350 + 1,150 + 1,400 + 1,400 = 6,500, average 1,300. Case: Alleppey Coir Mats (Dinesh, Annamma).
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## Goodbye, spreadsheet

N001 · Kabir's screen shows one single word. Memory. Then it goes dark. He's tried to open six million lines at once.
> 1 C: "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026"

N002 · In the evening he goes over to Swathi. How does your bank do that? he asks. You've got more than six million. Swathi takes him down into the cellar, to a man with a torch.
> 1 S: a dark bank cellar with server cabinets and a torch

N003 · The bank doesn't look at everything. It digs. That's data mining, and it was asked more than twenty times. Today, how you dig, what you find, and with which tool. Next time, what to do when it gets much too large.
> 1 C: "DATA MINING: steps · where the data lie · 5 TOOLS · letters · pictures"


## What digging means

N004 · Mining, like in a mountain. You carry away tons of stone, and you're looking for a thin vein of gold. In the heap of data you look for patterns that nobody saw before.
> 2 C: "DATA MINING: searching LARGE data sets for HIDDEN patterns, links, groups, odd cases"

N005 · Which sentence describes it best? You save data. You print reports. You find hidden patterns so that you can decide better. Or, you're guaranteed to earn more.
> 2 C: "save data / print reports / find HIDDEN PATTERNS for better decisions / GUARANTEED profit → ?" · H: 6 s

N006 · You find patterns. Nothing is guaranteed.
> 2 C: "HIDDEN PATTERNS → better decisions"

N007 · The road has six steps, and the name for it is CRISP-D-M. First you understand the business. What do we want? Then you understand the data. What do we have?
> 2 C: "CRISP-DM, 6 phases: 1 BUSINESS understanding · 2 DATA understanding"

N008 · Then you prepare the data. That's the cleaning. Then you build the model. Then you check it. And at the end?
> 2 C: "3 data PREPARATION · 4 MODELLING · 5 EVALUATION · 6 = ?" · H: 5 s

N009 · You use it. Deployment. And from every step you may go back again.
> 2 C: "6 DEPLOYMENT · loops back when needed"

N010 · Now a question that came twice, and once with a wrong key. Which one isn't a step of data mining: understanding the business, preparing data, modelling, or visualising?
> 2 C: "NOT a step: business understanding / data preparation / MODELLING / VISUALISATION ?" · H: 6 s

N011 · Visualising. Pictures help on the way, but they aren't one of the six. The printed key said modelling, and that's the fourth step.
> 2 C: "✗ VISUALISATION · MODELLING is phase 4"

N011a · There's an older road, too, with seven steps, called knowledge discovery in databases. Clean the data. Bring them together. Select what you need. Change them into the right shape. Then you mine. Then you check the patterns. And at last you show them, so that people understand. In a question about the right order, cleaning comes first, and showing comes last.
> 2 C: "KDD, 7 steps: CLEAN · INTEGRATE · SELECT · TRANSFORM · MINE · EVALUATE patterns · PRESENT"

N012 · And if the bank is looking for dirty money, and nobody can say what that looks like? Then you stay with the second step for a long time. You look and look, before you build anything.
> 2 C: "MONEY LAUNDERING: no fixed target → more time on DATA UNDERSTANDING, exploring"


## The cellar and the shop

N013 · Upstairs in the branch somebody pays in money. In that second the computer writes one line. Fast, small, all day long. The man with the torch has something else. He wants to know how the deposits of all women under thirty have grown in five years.
> 3 C: "upstairs: one quick entry at a time · downstairs: one HUGE question"

N014 · If he asks that upstairs, the counter stands still. So the bank has two houses. The shop on top for daily transactions—called O-L-T-P, Online Transaction Processing—and the warehouse below for big analytical questions—called O-L-A-P, Online Analytical Processing.
> 3 C: "OLTP: live transactions ( core banking ) · OLAP: analysis, in the DATA WAREHOUSE"

N015 · Swathi pays out four thousand rupees. The boss wants a table of all branches over five years. Upstairs or downstairs?
> 3 C: "pay out ₹4,000 = ? · 5-year table of all branches = ?" · H: 6 s

N016 · O-L-T-P upstairs, O-L-A-P downstairs.
> 3 C: "OLTP · OLAP"

N017 · Every night the lines go down. They're extracted, transformed into the right shape, and loaded. Three letters, E-T-L. Are they gone upstairs after that?
> 3 C: "ETL: EXTRACT · TRANSFORM · LOAD → deleted from the live system?" · H: 5 s

N018 · No. It's a copy.
> 3 C: "✗ only COPIED"

N019 · Bringing data together from many places and adding them up, that's data aggregation. Asked again and again. The bank doesn't look at every single payment, it looks at the sum per branch.
> 3 C: "DATA AGGREGATION: collect from many sources + SUMMARISE"

N020 · If you add up by time, by day, week or month, it's called time aggregation. In a branch they've counted the U-P-I payments of five days. Twelve hundred on Monday. Thirteen fifty. Eleven fifty. And twice fourteen hundred. How many were there in the week, and how many on average a day?
> 3 B: "TIME AGGREGATION · 1,200 + 1,350 + 1,150 + 1,400 + 1,400 = ? · ÷ 5 = ?" · H: 20 s

N021 · Six thousand five hundred, and one thousand three hundred. From five numbers you've made one. Are you telling the future with that?
> 3 B: "6,500 · 1,300 · is this a FORECAST?" · H: 4 s

N022 · No. You've only summed up the past.
> 3 C: "✗ no forecast, only a summary"

N023 · And if the credit card department has its own small corner in the warehouse, only with its own things? That's a data mart. Mart, a small shop.
> 3 C: "DATA MART: a small part of the warehouse for ONE department"


## Five tools

N024 · Now you dig. The first two tools you know from the box. How many rupees will this loan cost us? Will this customer pay, yes or no?
> 4 C: ""How many rupees will we lose?" = ? · "Will he pay, yes or no?" = ?" · H: 6 s

N025 · A number, so regression. A drawer, so classification.
> 4 C: "a NUMBER = REGRESSION · a CLASS = CLASSIFICATION"

N026 · And now the meanest name in the whole chapter. Logistic regression. It says, will he pay, yes or no. So what is it?
> 4 C: "LOGISTIC REGRESSION: answers yes or no → regression or classification?" · H: 5 s

N027 · Classification. In spite of its name. Decision trees and random forests belong there, too.
> 4 C: "LOGISTIC REGRESSION = CLASSIFICATION · also decision tree, random forest, naive Bayes"

N028 · For both, you needed old cases with a known end. The third tool, clustering, doesn't. It only puts customers together who are like each other. Pensioners, students, shopkeepers. Nobody told it those names.
> 4 C: "3 CLUSTERING ( K-means ): groups of similar cases, NO labels → customer segments"

N029 · A bank has old loans marked paid or not paid, and sorts a new one. A bank finds five groups among its customers that nobody knew before. Which is which?
> 4 C: "old loans marked, sort a new one = ? · 5 unknown groups found = ?" · H: 7 s

N030 · Classification, clustering.
> 4 C: "CLASSIFICATION · CLUSTERING"

N031 · The fourth tool is association rule mining—it finds what goes together, like whoever buys onions taking chillies too. Whoever takes a home loan, takes a home insurance?
> 4 C: "4 ASSOCIATION RULES: what goes TOGETHER? · home loan → home insurance?"

N032 · Of a thousand customers, two hundred have a home loan. A hundred of them also have the insurance. How likely is it that somebody with the loan also has the insurance?
> 4 B: "home loan 200 · both 100 → 100 ÷ 200 = ?" · H: 6 s

N033 · One half. That's called confidence. Is that a lot? You only know if you know how many have the insurance anyway. Of all thousand, it's two hundred fifty.
> 4 B: "CONFIDENCE 0.50 · insurance among ALL: 250 ÷ 1,000 = 0.25"

N034 · So a quarter have it anyway. Among people with the loan it's a half. How many times as often?
> 4 B: "0.50 ÷ 0.25 = ?" · H: 6 s

N035 · Twice. That's called lift. Above one they belong together. And exactly one?
> 4 B: "LIFT = 2.0 · above 1: they go together · exactly 1 = ?" · H: 5 s

N036 · Then the two have nothing to do with each other.
> 4 C: "LIFT 1: no link"

N037 · The fifth tool is anomaly detection—it spots the odd one that fits nowhere, like a payment at three in the morning.
> 4 C: "5 ANOMALY DETECTION: the case that fits nowhere"

N038 · And classification, regression, clustering, are these ways of data aggregation, or of data mining?
> 4 C: "classification, regression, clustering = techniques of AGGREGATION or MINING?" · H: 5 s

N039 · Of mining.
> 4 C: "DATA MINING"


## One screw or several

N040 · Kabir has a model for the price of a dryer. He asks, what if only the steel gets ten percent more expensive? He turns one screw and looks at what happens.
> 5 C: "change ONE input, watch the result = SENSITIVITY ANALYSIS"

N041 · And if the steel gets dearer, and the wages, and the farmers buy less? Bad year, normal year, good year. Several at once.
> 5 C: "change SEVERAL together: worst, base, best = SCENARIO ANALYSIS"

N042 · Only the interest rises by one percent. Everything goes wrong at the same time. Which one is the sensitivity?
> 5 C: "only the interest rate +1% · everything goes wrong → SENSITIVITY = ?" · H: 5 s

N043 · The first. One screw.
> 5 C: "ONE INPUT"

N044 · In a neural network, the same idea asks which input feature mattered most for the final result. The income, the age, the arrears? You turn each one by itself, and look.
> 5 C: "in a MODEL: which input matters MOST? = importance of variables · slow when there are many"


## Letters

N045 · Not all data sits in neat tables—here is a heap of four hundred customer letters, in Tamil and English. The machine is not working, sir. A table can't be made out of that, can it? It can. That's text mining.
> 6 C: "TEXT MINING: UNSTRUCTURED text → STRUCTURED data"

N046 · First it cuts the letter into words. Then it marks what's a noun, what's a verb. Then it finds names and places. You remember what the marking was called.
> 6 C: "cut into words → mark nouns, verbs = ? TAGGING → names, places" · H: 4 s

N047 · Part of speech, P-O-S tagging. And then it says, this letter's angry. Sentiment.
> 6 C: "PART-OF-SPEECH ( POS ) TAGGING · SENTIMENT: positive, negative, neutral"

N048 · Why is that harder than a table with numbers?
> 6 C: "text harder than numbers → because ?" · H: 5 s

N049 · Because people write in a muddle. Spelling mistakes, half sentences, jokes. Very cool, your dryer. Is that praise?
> 6 C: "NOISE · AMBIGUITY · no fixed structure"


## One picture

N050 · At the end the boss should understand it, and he has two minutes. If you show data by charts, plots and infographics, what's that called?
> 7 C: "data shown by charts, plots, infographics, animation = ?" · H: 5 s

N051 · Data visualisation. But not every picture fits. How sales run through the year, take a line. Four branches side by side, take bars.
> 7 C: "DATA VISUALISATION · TIME → line · COMPARE → bars"

N052 · Two things that perhaps belong together, for example age and savings, take dots. That's a scatter plot. And if you want to see how often each amount occurs, you take a histogram. The balances of a thousand accounts, how many lie between ten and twenty thousand. Which picture?
> 7 C: "two quantities → SCATTER · how OFTEN → HISTOGRAM · accounts between ₹10,000 and ₹20,000 → ?" · H: 5 s

N053 · The histogram.
> 7 C: "HISTOGRAM"

N054 · And there's a way to lie with a true picture. The bars don't begin at zero, they begin at ninety. Then ninety-two against ninety-four looks like a mountain beside a hill.
> 7 C: "axis cut off at 90: 92 v. 94 looks huge ✗ · start at ZERO"

N055 · And what comes next year? A time-series curve has four parts: the long-term trend rising over years, the seasonal pattern like harvest months, the business cycle of good and bad times, and random chance.
> 7 C: "FORECASTING, 4 parts: TREND · SEASON · CYCLE · RANDOM · tools: moving average, exponential smoothing, ARIMA"

N056 · Every November the dryers sell better. Which of the four?
> 7 C: "every November more = ?" · H: 4 s

N057 · Season.
> 7 C: "SEASONALITY"


## Mats from Alleppey

N058 · A case, five marks. Alleppey Coir Mats sends mats to forty countries. Dinesh looks after the data, Annamma from the bank after the loan. They take old export bills, on each one it says, paid on time or late. A model sorts the new ones.
> 8 C: "ALLEPPEY COIR MATS: old bills marked "on time" or "late" → model sorts new bills, by LOGISTIC REGRESSION"

N059 · One. Which tool is that?
> 8 C: "Q1. = ?" · H: 5 s

N060 · Classification.
> 8 C: "CLASSIFICATION"

N061 · Two. Of a hundred buyers, forty take the thick mat. Twenty of these also take the brush. Of all buyers, a quarter take the brush. How high's the lift?
> 8 B: "Q2. 20 ÷ 40 = ? · ÷ 0.25 = ?" · H: 11 s

N062 · Two. They belong together.
> 8 B: "0.50 ÷ 0.25 = 2.0"

N063 · Three. Dinesh wants to put his great question straight to the system in which the orders are running. A good idea?
> 8 C: "Q3. big question on the LIVE system?" · H: 5 s

N064 · Better not. Into the warehouse, otherwise the orders stand still.
> 8 C: "✗ OLAP on OLTP → use the DATA WAREHOUSE"

N065 · Four. They have six hundred complaints by mail. What's the first thing that turns them into a table?
> 8 C: "Q4. = ?" · H: 4 s

N066 · Text mining.
> 8 C: "TEXT MINING"

N067 · Five. Annamma asks, what if only the dollar falls by three rupees?
> 8 C: "Q5. = ?" · H: 4 s

N068 · Sensitivity analysis.
> 8 C: "SENSITIVITY ANALYSIS"


## The quick round

N069 · Six short ones. One. How many phases has CRISP-D-M, and what's the first?
> 9 C: "Q1. = ?" · H: 5 s

N070 · Six, and the first is understanding the business.
> 9 C: "6 · BUSINESS UNDERSTANDING"

N071 · Two. The small shop for one department?
> 9 C: "Q2. = ?" · H: 4 s

N072 · Data mart.
> 9 C: "DATA MART"

N073 · Three. The T in E-T-L?
> 9 C: "Q3. = ?" · H: 4 s

N074 · Transform.
> 9 C: "TRANSFORM"

N075 · Four. A bank forms groups of customers without labels. Which tool is that?
> 9 C: "Q4. = ?" · H: 4 s

N076 · Clustering.
> 9 C: "CLUSTERING"

N077 · Five. The share of loan customers who also have insurance, what's that number called?
> 9 C: "Q5. = ?" · H: 4 s

N078 · Confidence.
> 9 C: "CONFIDENCE"

N079 · Six. A line, bars or dots, for sales over twelve months?
> 9 C: "Q6. = ?" · H: 4 s

N080 · A line.
> 9 C: "LINE"


## Up the stairs

N081 · The man with the torch locks up. Kabir's got it now. Tell him once more, the six steps, the two houses, and the five tools.
> 10 C: "6 STEPS · 2 HOUSES · 5 TOOLS" · H: 24 s

N082 · You understand the business and the data, and prepare them. Then you model, check and use it. There's the shop and the warehouse. And you find a number, a drawer or a group. Or what goes together, and the odd one.
> 10 M: "CRISP-DM: business, data, prepare, MODEL, evaluate, deploy ( no visualisation ) | WHERE: OLTP live · ETL copy · warehouse, OLAP · data mart | AGGREGATE: collect, summarise · by time: day → month | TOOLS: regression number · classification class ( LOGISTIC ) · clustering groups · association: confidence, lift · anomaly | WHAT IF: one = sensitivity, several = scenario | TEXT: POS, sentiment | PICTURE: line, bar, scatter, histogram"

N083 · Look at the next chart in the newspaper. Where does its axis begin?
> 10 C: "Your task: 1 chart → does the axis start at zero?"

N084 · On the stairs Kabir stops. Six million lines, he says, all right. But in the autumn it'll be six thousand million, with pictures, and all day long. The man with the torch laughs. Then you don't need a cellar any more, he says. You need a hundred cellars that work together.
> 10 C: "Next time: BIG DATA: 5 Vs and a hundred machines"
