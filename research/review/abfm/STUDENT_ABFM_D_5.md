Listener: Gemini 2 · Model: not known

### 1. My diary

- **D13 — Can a Machine Think?**
  An hour later I still remember 1950 Turing Test, 1956 Dartmouth (John McCarthy coining AI), 1959 Arthur Samuel (machine learning), 1966 ELIZA, two AI winters, expert systems (human rules) vs ML (rules from data), Deep Blue (1997), Watson (2011), AlphaGo (2016), transformers (2017), narrow/weak AI, the four goals (act rationally today vs act humanly), and Google AI Hub vs Google Brain vs RankBrain. My mind wandered around N047 when "The shelf" metaphor for AI Hub dragged on with "Hub, a place where all roads meet". I had to hear the quick-round questions N065–N067 twice because Logic Theorist (Newell & Simon) and LISP appeared there without having been taught in the main lesson. At the end I felt entertained and grounded on AI history, though mildly tripped up by the unvoiced map detail (`2012 AlexNet`).

- **D13b — Thirty-Seven Little Screws**
  An hour later I still remember the single-neuron arithmetic (`0.8×2 + 0.5×(-1) - 0.3 = 0.8`), ReLU, Rosenblatt's perceptron (1958), parameter counting (`4-5-2` gives `20+5+10+2 = 37`, and Haveri Spice Eye `3-6-2` gives `38`), loss, backpropagation, gradient descent, learning rate, CNN/RNN/transformer/GAN/autoencoder, overfitting (99% home vs 60% Guntur) vs underfitting, dropout, train/validation/test splits, and SHAP/LIME for black-box explainability. My mind wandered around N034–N036 where network types were rattled off without naming feedforward or LSTM. I had to hear the parameter-counting arithmetic twice to keep weights and biases separate. At the end I felt genuinely proud I could count parameters by hand, even though several map terms never made it into the voiceover.

- **D14 — The Hand That Couldn't Hold an Onion**
  An hour later I still remember the D13b homework check (`5-4-1 = 29`), open vs closed loop, Norbert Wiener (1948 cybernetics), negative vs positive feedback, PID, rational agent, PEAS, the five agent types (simple reflex, model-based, goal-based, utility-based, learning), end effector, 6 degrees of freedom, inverse kinematics, SLAM, cobots, Moravec's paradox, and RPA vs intelligent automation. My mind wandered around N045 where inverse kinematics was described purely through onion-picking without naming the term clearly on the map. I had to hear the five agent types twice to keep model-based vs goal-based distinct. At the end I felt clear on control loops, agents, and RPA, and liked how Hinganghat's bale case anchored the robotics section.

- **D14b — The Toolbox With Strange Names**
  An hour later I still remember supervised (classification/regression) vs unsupervised (K-means/PCA) vs reinforcement learning, A* (`6+9=15` vs `10+3=13`), minimax, genetic algorithms, NLP/OCR/POS tagging/sentiment, forward vs backward chaining, hallucination and RAG, Bayes' theorem (`45/140 = 32%` mould alarm), Bayesian networks, fuzzy logic, TFX, containers, Kubeflow, Apriori vs FP-Growth, precision (`40/50 = 80%`), recall (`40/45 = 88.9%`), and cross-validation. My mind wandered around N042 when the harbour/steel-box analogy for containers never named Docker even though N001 opened with Docker on Swathi's paper. I had to hear the precision vs recall split twice to keep false positives vs false negatives straight. At the end I felt a bit overloaded by the toolbox tour and annoyed that AI Hub was repeated from D13 while Docker was promised and dropped.

### 2. Scores

```csv
class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps
D13,8,8,8,7,8,7
D13b,8,8,8,7,8,6
D14,8,8,8,7,8,7
D14b,7,7,7,6,8,6
```

### 3. The AI and script test

```csv
class,line,words,what gives it away,better
D13,N047,"The shelf. Yazhini didn't build everything herself. She took ready-made parts from a shelf on the internet, parts of programs that others had already tested. That was AI Hub. Hub, a place where all roads meet.","Fragmented staccato opener plus dictionary-style etymology tag ('Hub, a place where all roads meet') sounds scripted rather than spoken.","Yazhini didn't build everything from scratch—she pulled tested components from Google AI Hub, a shared catalogue of ready-made models and pipelines."
D13,N080,"The one with the spelling mistake is mine, says Mr. Ponnappa. The machine doesn't make any. Good, says Swathi. It learns from pictures. But what is there inside, that learns? Yazhini unscrews the back of the camera. Now it gets difficult, she says.","Short, stagey storybook narration ('says Mr. Ponnappa... says Swathi... she says') reads like translated fiction rather than a live teacher.","Mr. Ponnappa jokes that the typo is his, not the machine's. Swathi asks what is actually inside that learns from pictures—and Yazhini opens the camera housing to show them."
D13b,N034,"There isn't only one kind. For a table with rows, for example loan applications, the simple one is enough, as you've just calculated it.","Avoids the actual exam term 'feedforward' and uses stiff phrasing ('as you've just calculated it').","There isn't just one architecture. For tabular data like loan applications, a simple feedforward network—like the one we just calculated—is enough."
D13b,N050,"What helps against learning by heart? More pictures, from Guntur, from Byadgi. Stopping in time. A penalty for screws that are turned too far. And the one that the exam likes. It's called dropout. During practice, you switch off some of the cells by chance, each time different ones. Why does that help?","Over-metaphorical ('screws that are turned too far') while skipping the exam term 'regularisation' that sits on the mind map.","How do we stop overfitting? More diverse data from Guntur and Byadgi, early stopping, regularisation to penalise oversized weights, and the exam favourite: dropout, where you randomly switch off some neurons during training. Why does that help?"
D14,N027,"It blocks everybody. Then no thief gets through, and no customer either. It does what you measure, not what you mean.","Punchy aphorism omits the actual term 'reward hacking' that appears on the mind map.","It blocks everyone—no fraud gets through, but neither does any genuine customer. That's reward hacking: the agent optimises what you measure, not what you meant."
D14,N045,"If you know all the angles of the joints, you can easily work out where the hand is. The other way round it's hard. The onion lies there, so at what angles should the joints be set? There are many answers, or none at all.","Describes inverse kinematics cleanly in prose but leaves the technical term hanging instead of naming it outright.","Knowing the joint angles tells you where the hand is easily; going the other way—inverse kinematics, working out the joint angles needed to reach the onion—is much harder, with many solutions or none."
D14,N051,"Nowhere. They're programs. They copy numbers from one screen to the next, check K-Y-C papers, compare accounts. Robotic process automation, R-P-A.","One-word rhetorical snap ('Nowhere.') followed by clipped fragment cadence feels overly rehearsed.","They aren't physical robots at all—they're software scripts that copy numbers between screens, check KYC documents, and reconcile accounts. That's robotic process automation, or RPA."
D14b,N001,"Swathi has eleven words on her paper, and she understands two of them. Supervised. A star. Bayes. Fuzzy. Docker. What am I supposed to write in the credit file? she asks.","Sets up a dramatic hook naming 'Docker', then the script forgets to ever explain Docker.","Swathi has eleven terms on her sheet and only recognises two—supervised learning, A-star, Bayes, fuzzy logic, containers. 'What do I write in the credit file?' she asks."
D14b,N042,"The second tool comes from the harbour. Imagine that every step of the chain sits in its own steel box, like on a ship. In the box is everything it needs. You can put it on any ship, it always works the same. Such a box is called a container.","Extended shipping-crate fable ('comes from the harbour... Such a box is called') never connects back to Docker from N001.","The second tool borrows a shipping idea: pack each pipeline step with everything it needs inside a portable container—using tools like Docker—so it runs identically on any server."
D14b,N059,"And so that you don't test by luck, you divide the pictures into five heaps. Four for learning, one for testing. Then you swap, until every heap has had its turn. Cross-validation.","Calls folds 'heaps' and omits 'k-fold' even though the mind map prints 'k-fold'.","To avoid testing by luck, split the dataset into five folds—train on four, test on one, and rotate until every fold has been tested. That's k-fold cross-validation."
```

### 4. The same again

- **Mind-map terms that never get spoken aloud**: Every single class in this batch puts exam-grade terminology on the mind map that the voiceover never says—`2012 AlexNet` in `D13` (`N023` vs `N078`), `feedforward`, `LSTM`, and `regularisation` in `D13b` (`N034`, `N036`, `N050` vs `N082`), `reward hacking` in `D14` (`N027` vs `N081`), and `k-fold` in `D14b` (`N059` vs `N084`).
- **Quick-round trivia smuggling**: Both `D13` (`N065` Logic Theorist / Newell & Simon; `N067` LISP) and `D13b` (`N069` McCulloch & Pitts 1943) slip untaught historical facts into the premise of quick-round questions. Even when the question asks for a year or name already taught, hearing brand-new names during a rapid recall drill feels like a trap.
- **Over-simplified homely nouns replacing exam words**: "screws" for weights (`D13b`), "heaps" for folds (`D14b`), "steel box, like on a ship" for containers (`D14b`), and "shelf" for AI Hub (`D13`) are vivid once, but when the script hides the real syllabus term to protect the metaphor, exam readiness suffers.
- **Storybook dialogue tags**: `D13 · N080` and `D14b · N001` rely on `"says Mr. Ponnappa"`, `"says Swathi"`, `"she asks"`, which gives the narration a translated-storybook feel instead of a live classroom voice.

### 5. Trust

- **Unkept opening promise (`D14b · N001` vs `N042`)**: Swathi's paper in `D14b · N001` explicitly names `Docker` as one of the confusing words she needs for her credit file, yet `Docker` is never mentioned or explained in `N042`–`N043` (which only defines a generic `container`). A listener waiting for Docker gets left hanging.
- **Unvoiced mind-map facts across all four classes**:
  - `D13 · N078` prints `2012 AlexNet`, while `N023` only says `"Twenty twelve, pictures. A program recognised cats, ships and mushrooms much better than all before."`
  - `D13b · N082` prints `feedforward`, `LSTM`, and `regularisation`, none of which are spoken in `N034`, `N036`, or `N050`.
  - `D14 · N081` prints `reward hacking`, whereas `N027` never names it.
  - `D14b · N084` prints `k-fold`, whereas `N059` only says `"five heaps"` and `"Cross-validation"`.
- **Untaught names smuggled into quick rounds**: `D13 · N065` introduces Newell and Simon's Logic Theorist, `D13 · N067` introduces LISP, and `D13b · N069` introduces McCulloch and Pitts (1943) for the first time inside the revision drill rather than the lesson body.
- **Redundant re-teaching (`D13` vs `D14b`)**: `AI Hub` is already taught in `D13` (`N047`) and then taught again inside `D14b`'s MLOps toolbox without acknowledging we already met it.

### 6. From class to class

The four-class arc (`D13` AI history & basics -> `D13b` neural networks & parameter math -> `D14` control loops, agents, robotics & RPA -> `D14b` ML algorithms, search, NLP, Bayes/fuzzy, MLOps & metrics) is well ordered and builds logically, especially the homework bridge from `D13b` (`5-4-1 = 29`) into the opening of `D14`. None of the four classes is skippable—every one carries heavy CAIIB ABFM Module D exam material—though `D14b` tries to cram too many distinct toolboxes (ML paradigms, search, NLP, expert systems, Bayes, fuzzy logic, MLOps, association rules, precision/recall/cross-validation) into one sitting and could easily drop the repeated `AI Hub` explanation from `D13` to buy breathing room.

### 7. Fixes

`D14b · N042`
```
OLD: The second tool comes from the harbour. Imagine that every step of the chain sits in its own steel box, like on a ship. In the box is everything it needs. You can put it on any ship, it always works the same. Such a box is called a container.
NEW: The second tool comes from shipping. Imagine each step of the pipeline packed in its own steel box with everything it needs, so it runs identically on any server. That box is called a container, and Docker—one of the words on Swathi's list—is the standard tool for building and running them.
```

`D13 · N023`
```
OLD: Twenty twelve, pictures. A program recognised cats, ships and mushrooms much better than all before. With it, deep learning began. And in twenty sixteen a machine called AlphaGo won at Go, a game that's much larger than chess.
NEW: Twenty twelve, pictures. A neural network called AlexNet recognised cats, ships and mushrooms far better than anything before it, launching modern deep learning. And in twenty sixteen, DeepMind's AlphaGo won at Go, a game far larger than chess.
```

`D13b · N034`
```
OLD: There isn't only one kind. For a table with rows, for example loan applications, the simple one is enough, as you've just calculated it.
NEW: There isn't only one kind of network. For a table with rows, such as loan applications, a simple feedforward network—like the one you just calculated—is enough.
```

`D13b · N036`
```
OLD: For things that come one after the other there's another one. The temperature every hour, the words of a sentence, the price every day. It remembers what was just before, and it's called a recurrent neural network, R-N-N. So your phone guesses the next word while you type. Is that a network for pictures, or this one?
NEW: For sequences—hourly temperatures, words in a sentence, or daily prices—we use a recurrent neural network, or R-N-N, including variants like L-S-T-M that remember earlier steps. When your phone guesses the next word as you type, is that a picture network or this one?
```

`D13b · N050`
```
OLD: What helps against learning by heart? More pictures, from Guntur, from Byadgi. Stopping in time. A penalty for screws that are turned too far. And the one that the exam likes. It's called dropout. During practice, you switch off some of the cells by chance, each time different ones. Why does that help?
NEW: What stops a network from learning by heart? More varied pictures from Guntur and Byadgi, early stopping, regularisation—a penalty on weights turned too far—and the exam favourite, dropout, where you randomly switch off some neurons during training. Why does that help?
```

`D14 · N027`
```
OLD: It blocks everybody. Then no thief gets through, and no customer either. It does what you measure, not what you mean.
NEW: It blocks everybody—no thief gets through, and no customer either. That's reward hacking: the system optimises what you measure, not what you mean.
```

`D14 · N045`
```
OLD: If you know all the angles of the joints, you can easily work out where the hand is. The other way round it's hard. The onion lies there, so at what angles should the joints be set? There are many answers, or none at all.
NEW: If you know all the joint angles, working out where the hand sits is easy. Going the other way—inverse kinematics, finding the joint angles needed to reach that onion—is hard, with many solutions or none at all.
```

`D14b · N059`
```
OLD: And so that you don't test by luck, you divide the pictures into five heaps. Four for learning, one for testing. Then you swap, until every heap has had its turn. Cross-validation.
NEW: And so you don't test by luck, you split the pictures into five folds—four for training, one for testing—and rotate until every fold has had its turn. That's k-fold cross-validation.
```

`D13 · N065`
```
OLD: Six short ones. One. In Dartmouth, Newell and Simon showed the first program that could prove theorems, the Logic Theorist. Dartmouth, which year was that?
NEW: Six short ones. One. The Dartmouth workshop where John McCarthy coined the name artificial intelligence—which year was that?
```

`D13b · N069`
```
OLD: Six short ones. One. McCulloch and Pitts drew the first model of a nerve cell in nineteen forty-three, on paper. Which one did Rosenblatt really build, in nineteen fifty-eight?
NEW: Six short ones. One. What was the name of the first real single-neuron machine that Rosenblatt built in nineteen fifty-eight?
```

`D13 · N047`
```
OLD: The shelf. Yazhini didn't build everything herself. She took ready-made parts from a shelf on the internet, parts of programs that others had already tested. That was AI Hub. Hub, a place where all roads meet.
NEW: Yazhini didn't build everything herself. She pulled tested, ready-made components from an online catalogue called Google AI Hub.
```
