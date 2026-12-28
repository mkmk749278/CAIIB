# Voice parts from `course/abfm/D/D14b/script_class.md`

One teacher voice. Paste each part into ElevenLabs text to speech and generate it in one go;
same voice and settings for every part.

## part_1.mp3 · Eleven words + Three kinds of pupils + Looking for a way + Reading and rules + How sure are you? + From the laptop to a thousand dryers + Onions and chillies in one bag + Two honest numbers (N001–N059) (1 turns, 9000 chars)

**1. Teacher** (N001–N059)
```
Swathi has eleven words on her paper, and she understands two of them. Supervised. A star. Bayes. Fuzzy. Docker. What am I supposed to write in the credit file? she asks. Mr. Ponnappa fetches the iron toolbox from the shelf and tips it out. Hammer, pliers, spirit level. Nobody learns the names by heart, he says. You ask, what's it for? So today we go through the box. What's each tool for? And at the end you test Thulir's camera with two numbers that every banker should know. A machine can learn in three ways. Think of three pupils. The first gets exercises with the solutions. That's supervised learning. Four thousand pictures, and under each one it says dry or wet. The second gets a heap without any solutions. That's unsupervised learning. Nobody tells him anything. He simply groups together items that look alike. The third gets neither. He tries something. If it's good, there's a sweet, if it's bad, there isn't. How does a dog learn to sit? By reward. Reinforcement learning. A bank has ten thousand old loans, and it knows which of them went bad. It has a million customers, and it wants to find groups that are alike. A program plays against itself and gets points. Which is which? Supervised, unsupervised, reinforcement. In the first kind there are again two. Is the answer a word, or a number? Dry or wet, that's classification. How many hours until it's dry? That's regression. How high will the price of onions be next month? Will this customer pay, yes or no? Regression, classification. Two names belong to unsupervised learning, the one without labelled answers, and the exam likes to swap them. K-means makes groups. PCA, principal component analysis, makes many columns into a few. The next tool searches. The cart has to get from the gate to the dryer, through a hall full of crates. It can try out everything, one way after the other. That's blind search. Or it uses its head. The clever one is called A star. For every step it adds up two numbers. How far have I come? And how far is it still, roughly? Two ways. On the first it's gone six metres and has about nine to go. On the second it's gone ten and has about three to go. Which one does it follow? The second. Thirteen is less than fifteen. And if somebody plays against you, like in chess? Then the machine assumes that you always make the best move. That's called minimax. A third search method is borrowed from nature. You take a hundred timetables, keep the best ones, mix two of them, and change something by chance. After many rounds you've got a good one. Genetic algorithm. Then there's a tool for language, natural language processing, NLP. A letter from a farmer comes in. The machine cuts it up into words. It marks the nouns and the verbs. It finds names and places. And at the end it notices the farmer's mood. My dryer has broken for the third time, he writes. What does it find? He's angry. And if the letter's only a photo, another tool reads the letters off the picture first. That's optical character recognition, OCR. Marking the parts of speech has been asked as a separate exam question: it is called POS tagging. And finding the mood is called sentiment analysis. A bank lets it run over its complaints. What does it want to find? Which customers are furious, and have to be called back first. You know the old doctor with his rules already. An expert system. It has two parts inside: the rules, and a piece of software that applies them, called the inference engine. This inference engine can run in two directions. Forwards, there's fever and a rash, so what is it? Backwards, the doctor thinks of one illness first, and then looks whether the signs fit. A program suspects a broken fan, and checks one sign after the other. Which direction is that? Backward. It begins with the goal. Now, moving from rule-based systems to modern AI chat programs: these chat programs have a habit of inventing things. That's called hallucination. A bank doesn't want that. So before it answers, the program has to look it up in the bank's own circulars. Three letters, RAG, retrieval-augmented generation. Now a tool for uncertainty. A camera looks for mould. If there's mould, it notices it ninety times out of a hundred. If the tray's clean, it's wrong ten times out of a hundred. It rings the bell. How likely is it that there's really mould? Just say your feeling. Most say ninety percent. Let's count. Take a thousand trays. Mould is rare, only fifty have it. For how many of these does it ring? Forty-five. And of the nine hundred fifty clean ones, for how many does it ring by mistake? Ninety-five. So altogether it rings a hundred forty times, and only forty-five of them are real. If you work out forty-five divided by one hundred forty, what percentage is that? Thirty-two. Only every third alarm is real. Because mould is rare. The same thing happens in your bank with fraud alarms. This way of counting is called Bayes' theorem. With new information, you correct what you believed before. A net of many such guesses is a Bayesian network. Now to an idea that sounds like chance, and is something else. Is this customer tall? Yes and no don't fit here. He's rather tall, let's say zero point seven. That's fuzzy logic. Will it rain tomorrow, with thirty percent? Is the water rather warm, zero point six? Which one is fuzzy? The water. For rain it's chance, for the water it's a matter of degree. Before we see how to run these tools at scale, here is a favourite exam question. Which of these belong to the tools of artificial intelligence? Search and optimisation, logic, probability, classifiers? All of them. The camera runs on Yazhini's laptop. Now it's supposed to run in a thousand dryers, and get better every week. Fetching the pictures, checking them, learning, testing, sending out. That's a chain, and it's called a pipeline. Google has a ready-made one for that. You know TensorFlow, the tool of the Google Brain team. Around it there's TensorFlow Extended, TFX. Does that one only train the model, or does it do more? It does more, it runs the whole chain, from the data to sending it out. The second tool comes from the harbour. Imagine that every step of the chain sits in its own steel box, like on a ship. In the box is everything it needs. You can put it on any ship, it always works the same. Such a box is called a container, and the best-known tool for it is Docker, the word on Swathi's paper. And Kubeflow puts these boxes into the right order. What do you gain by boxes? You can carry them elsewhere, so they're portable. You get the same result every time, so they're reproducible. And if you need more, you put more boxes there, so they're scalable. A year later the auditor runs the same step again. Which of the three words does he need? Reproducible. He must get the same result. And the third is a shelf, you know it already, AI Hub. Two advantages of it were asked four times. On the shelf lies good material that Google built itself, open for everybody. And there's a locked drawer in it. For whom? For your own firm. You can share your parts among yourselves, and nobody else sees them. Free courses, or hardware? No. That's what the wrong options say. Next is a tool for spotting shopping patterns in sales bills. Thulir sells through a shop, and Yazhini wants to know what people buy together. Whoever takes onions often takes chillies too. For that you need a tool that finds such pairs in a mountain of bills. The old way is called Apriori. It writes down all possible pairs first, and then counts them. With a thousand goods that's half a million pairs. The clever way packs all the bills into one tree, and reads the pairs off it. It makes no list of candidates. FP-Growth. Now both ways side by side, Apriori and FP-Growth. One makes a list of candidates, round after round. The other builds a compressed tree, without any candidates. Which one is faster when there are millions of bills? FP-Growth. Apriori has to read all the bills again for every new list. The tree only needs two readings. And now test the camera. A hundred trays. Fifty times it said, dry. Forty of these really were dry, and ten were still wet. How often is it right when it says dry? Eighty percent. That's called precision. Can I trust you when you say yes? But it also missed five that were dry. It said, wet. So altogether forty-five were really dry. Out of those forty-five, roughly what percentage did it find? Eighty-eight point nine percent. That's recall. Have you found everybody? Which one is more important? If wet chillies get into the sack as dry, everything goes mouldy. So every positive prediction has to be right. That's which one? Precision. And with a serious illness it's the other way round. There you don't want to miss anybody. And so that you don't test by luck, you divide the pictures into five heaps. Four for learning, one for testing. Then you swap, until every heap has had its turn. Cross-validation, with five heaps five-fold, with k heaps k-fold.
```

## part_2.mp3 · Torn cotton + The quick round + Back in the box (N060–N086) (1 turns, 1816 chars)

**1. Teacher** (N060–N086)
```
A case, five marks. Yavatmal Cotton Eye looks for torn bales. In a test it shouted torn fifty times, and forty-five times it was right. Fifteen torn bales it overlooked. Every step of the program sits in a container. One. The precision? Ninety percent. Two. And the recall? Seventy-five. Three. It learned from pictures on which somebody had written torn or whole. Which kind of learning, and is it classification or regression? Supervised, classification. Four. Which tool puts the containers in order, and what are the three advantages? Kubeflow Pipelines. Portable, reproducible, scalable. Five. The owner wants to share his parts only within his own firm. On which shelf can he do that? AI Hub. The tools, quickly. Six questions. One. A star adds up the way so far and what? The estimate of the rest. Two. Select, mix, change by chance? Genetic algorithm. Three. K-means, with or without solutions? Without. Unsupervised. Four. A machine reads the number off a photographed cheque. What's that called, in three letters? OCR, optical character recognition. Five. Truth in degrees? Fuzzy logic. Six. Which one writes out all candidates, Apriori or FP-Growth? Apriori. Mr. Ponnappa packs everything in again. For each tool, tell me what it's for. Learn, search, read, guess, run, test. With solutions, without, by reward. A star. NLP. Bayes. A pipeline. And precision, together with recall. Think of the last ten people who called you with a tip. How many did you believe, and how many of them turned out right? You've just calculated precision. Swathi has written one single sentence into the credit file. The camera is right in eight out of ten cases when it says dry. Good, says Mr. Ponnappa. That's worth more than eleven words. And what do your own colleagues do with all this? He means the people in the bank.
```

## Line order (for the edit)
- N001: Swathi has eleven words on her paper, and she understands two of them.
- N002: Mr. Ponnappa fetches the iron toolbox from the shelf and tips it out. 
- N003: So today we go through the box. What's each tool for? And at the end y
- N004: A machine can learn in three ways. Think of three pupils. The first ge
- N005: The second gets a heap without any solutions. That's unsupervised lear
- N006: The third gets neither. He tries something. If it's good, there's a sw
- N007: By reward. Reinforcement learning.
- N008: A bank has ten thousand old loans, and it knows which of them went bad
- N009: Supervised, unsupervised, reinforcement.
- N010: In the first kind there are again two. Is the answer a word, or a numb
- N011: How high will the price of onions be next month? Will this customer pa
- N012: Regression, classification.
- N013: Two names belong to unsupervised learning, the one without labelled an
- N014: The next tool searches. The cart has to get from the gate to the dryer
- N015: The clever one is called A star. For every step it adds up two numbers
- N016: Two ways. On the first it's gone six metres and has about nine to go. 
- N017: The second. Thirteen is less than fifteen.
- N018: And if somebody plays against you, like in chess? Then the machine ass
- N019: A third search method is borrowed from nature. You take a hundred time
- N020: Then there's a tool for language, natural language processing, NLP. A 
- N021: He's angry.
- N022: And if the letter's only a photo, another tool reads the letters off t
- N023: Which customers are furious, and have to be called back first.
- N024: You know the old doctor with his rules already. An expert system. It h
- N025: Forwards, there's fever and a rash, so what is it? Backwards, the doct
- N026: Backward. It begins with the goal.
- N027: Now, moving from rule-based systems to modern AI chat programs: these 
- N028: Now a tool for uncertainty. A camera looks for mould. If there's mould
- N029: Most say ninety percent. Let's count. Take a thousand trays. Mould is 
- N030: Forty-five. And of the nine hundred fifty clean ones, for how many doe
- N031: Ninety-five. So altogether it rings a hundred forty times, and only fo
- N032: Thirty-two. Only every third alarm is real. Because mould is rare. The
- N033: This way of counting is called Bayes' theorem. With new information, y
- N034: Now to an idea that sounds like chance, and is something else. Is this
- N035: Will it rain tomorrow, with thirty percent? Is the water rather warm, 
- N036: The water. For rain it's chance, for the water it's a matter of degree
- N037: Before we see how to run these tools at scale, here is a favourite exa
- N038: All of them.
- N039: The camera runs on Yazhini's laptop. Now it's supposed to run in a tho
- N040: Google has a ready-made one for that. You know TensorFlow, the tool of
- N041: It does more, it runs the whole chain, from the data to sending it out
- N042: The second tool comes from the harbour. Imagine that every step of the
- N043: And Kubeflow puts these boxes into the right order. What do you gain b
- N044: A year later the auditor runs the same step again. Which of the three 
- N045: Reproducible. He must get the same result.
- N046: And the third is a shelf, you know it already, AI Hub. Two advantages 
- N047: For your own firm. You can share your parts among yourselves, and nobo
- N048: Next is a tool for spotting shopping patterns in sales bills. Thulir s
- N049: The old way is called Apriori. It writes down all possible pairs first
- N050: The clever way packs all the bills into one tree, and reads the pairs 
- N051: Now both ways side by side, Apriori and FP-Growth. One makes a list of
- N052: FP-Growth. Apriori has to read all the bills again for every new list.
- N053: And now test the camera. A hundred trays. Fifty times it said, dry. Fo
- N054: Eighty percent. That's called precision. Can I trust you when you say 
- N055: But it also missed five that were dry. It said, wet. So altogether for
- N056: Eighty-eight point nine percent. That's recall. Have you found everybo
- N057: Which one is more important? If wet chillies get into the sack as dry,
- N058: Precision. And with a serious illness it's the other way round. There 
- N059: And so that you don't test by luck, you divide the pictures into five 
- N060: A case, five marks. Yavatmal Cotton Eye looks for torn bales. In a tes
- N061: One. The precision?
- N062: Ninety percent.
- N063: Two. And the recall?
- N064: Seventy-five.
- N065: Three. It learned from pictures on which somebody had written torn or 
- N066: Supervised, classification.
- N067: Four. Which tool puts the containers in order, and what are the three 
- N068: Kubeflow Pipelines. Portable, reproducible, scalable.
- N069: Five. The owner wants to share his parts only within his own firm. On 
- N070: AI Hub.
- N071: The tools, quickly. Six questions. One. A star adds up the way so far 
- N072: The estimate of the rest.
- N073: Two. Select, mix, change by chance?
- N074: Genetic algorithm.
- N075: Three. K-means, with or without solutions?
- N076: Without. Unsupervised.
- N077: Four. A machine reads the number off a photographed cheque. What's tha
- N078: OCR, optical character recognition.
- N079: Five. Truth in degrees?
- N080: Fuzzy logic.
- N081: Six. Which one writes out all candidates, Apriori or FP-Growth?
- N082: Apriori.
- N083: Mr. Ponnappa packs everything in again. For each tool, tell me what it
- N084: With solutions, without, by reward. A star. NLP. Bayes. A pipeline. An
- N085: Think of the last ten people who called you with a tip. How many did y
- N086: Swathi has written one single sentence into the credit file. The camer
