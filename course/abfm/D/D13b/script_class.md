# D13b · "Thirty-Seven Little Screws" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 5 r2: 8.5 / 9 / 9 / 9 · Gemini 5 r3: 9.5 / 9.5 / 9.5 / 9.5 · Gemini 3 r4: 8.5 / 8.5 / 9 / 9; their points mended
- Syllabus: D4.5 — neural networks: layers, weights, learning, kinds, overfitting, black box.
- Rule / Edition note (opening card): "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026".
- Story: Thulir Dryers, Coimbatore: Yazhini (she); Kabir (he); Mr. Ponnappa (he); Swathi of Mandovi Bank (she); see `story_D.md` and `D_status.md`.
- Figures: neuron 2.0 × 0.8 − 1.0 × 0.5 − 0.3 = 0.8; network 4–5–2 = 25 + 12 = 37 numbers; 99 % at home, 60 % in Guntur. Case: Haveri Spice Eye, network 3–6–2 = 38.
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## Behind the camera

N001 · Yazhini has unscrewed the back. Everybody bends over it. There's a small green board, and on it a chip, as large as a fingernail. Where are the cells? asks Swathi. They said it has a brain.
> 1 C: "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026"

N002 · There are only numbers in there, says Yazhini. Numbers that you can turn, like little screws. In the beginning they're all set wrong.
> 1 S: a small green circuit board under a magnifying glass

N003 · Learning means, turning the screws until it's right. That's the whole secret. Today you'll calculate one of these cells yourself, and count the screws. For that you need the calculator, and nothing else.
> 1 C: "NEURAL NETWORK: what's inside? · how does it LEARN? · which KIND for what? · why does it FAIL?"


## One single cell

N004 · How do you decide whether a chilli is dry? You look at two things. How light it feels, and how dark it is. The weight tells you a lot, the colour less. So you give both a different importance.
> 2 C: "2 signs: how DRY it feels · how BRIGHT it is · not equally important"

N005 · Such a cell does exactly that. Each sign comes in as a number. Each one is multiplied by its importance. This importance is called a weight. Not kilos, importance.
> 2 C: "NEURON: each INPUT × its WEIGHT ( = importance ) → added up"

N006 · Then a small number is added, or taken off, no matter what came in. That's the bias. Think of a strict examiner who takes three marks off everybody.
> 2 C: "+ BIAS: a fixed number, always added"

N007 · Calculate it. The dryness is zero point eight, its weight is two. The brightness is zero point five, its weight is minus one, because bright speaks against dry. And the bias is minus zero point three. What comes out?
> 2 B: "0.8 × 2 = ? · 0.5 × 1 = ? to subtract · then − 0.3 → ?" · H: 18 s

N008 · One point six, minus a half, minus zero point three. Zero point eight.
> 2 B: "1.6 − 0.5 − 0.3 = 0.8"

N009 · And whoever forgets the bias gets one point one. That's the wrong option in the exam.
> 2 B: "without bias: 1.1 ✗"

N010 · Now comes a small gate. It lets through everything above zero. What's below zero, it makes zero. This gate is called an activation function, and this one here is called ReLU. What comes out for our zero point eight? And what if it had been minus zero point four?
> 2 C: "ACTIVATION FUNCTION · ReLU: above 0 passes, below 0 becomes 0 · 0.8 → ? · −0.4 → ?" · H: 7 s

N011 · Zero point eight stays. Minus zero point four becomes zero.
> 2 C: "ReLU( 0.8 ) = 0.8 · ReLU( −0.4 ) = 0"

N012 · What's the gate good for? Without it, a hundred layers in a row would only be one long sum, no cleverer than a single one. The gate lets it learn curves, and not only straight lines.
> 2 C: "without activation: many layers = one straight line"

N013 · There's an even simpler gate, a switch. The first cell that was really built had one, Rosenblatt's perceptron of nineteen fifty-eight. From a certain value on it says one, otherwise zero. Our value is zero point eight. The limit is at one half. What does it say?
> 2 C: "STEP FUNCTION: ≥ limit → 1, else 0 · 0.8, limit 0.5 → ?" · H: 5 s

N014 · One. Dry.
> 2 C: "1"


## Three rows

N015 · One cell can't do much. So you put many next to each other, and in rows one behind the other. At the front the input signals come in, at the back the answer comes out, and the rows in between are called hidden because nobody sees them from outside.
> 3 C: "3 LAYERS: INPUT ( signs ) → HIDDEN ( calculates ) → OUTPUT ( answer )"

N016 · And if there are many hidden rows, one behind the other? What does the exam call learning with such a network?
> 3 C: "many HIDDEN layers = ?" · H: 4 s

N017 · Deep learning. That's all that's behind the big word.
> 3 C: "DEEP LEARNING"

N018 · Now count the screws. Yazhini's small network has four signs in front, five cells in the middle, and two in the back, dry and wet. Every cell in the middle is connected to all four signs. How many weights are there between the first and the second row?
> 3 B: "4 inputs × 5 cells = ?" · H: 6 s

N019 · Twenty. And every cell also has its own bias. So plus five.
> 3 B: "20 weights + 5 biases = 25"

N020 · And from the middle to the back?
> 3 B: "5 × 2 = ? · + biases ? = ?" · H: 8 s

N021 · Ten, and two biases. Twelve. Altogether thirty-seven.
> 3 B: "10 + 2 = 12 · 25 + 12 = 37"

N022 · Check it the other way round. Thirty weights, seven biases. Whoever says thirty has forgotten the biases.
> 3 B: "30 + 7 = 37 ✓ · 30 ✗"

N023 · A chat program doesn't have thirty-seven, it has many billions. But each of them is such a little screw.
> 3 C: "large models: BILLIONS of these numbers, same idea"

N024 · So what's the role of the weights in such a network? They say how strong a signal passes on from one cell to the next. And are they fixed?
> 3 C: "WEIGHTS: strength of each signal → fixed, or changed while learning?" · H: 5 s

N025 · They're changed while it learns.
> 3 C: "ADJUSTED during training"


## Turning the screws

N026 · How does it learn, then? In the beginning all the screws are set by chance. A picture comes in, a wet chilli. The network says, dry. Wrong.
> 4 C: "1 FORWARD PASS: picture in → guess out"

N027 · How wrong? For that there's a number, the loss. Large means very wrong.
> 4 C: "2 LOSS = how wrong the guess is"

N028 · And now the trick. The mistake runs backwards through the network, from the back to the front. At every screw it asks, how much are you to blame? Because the error travels backwards through the layers, the method is called back, and propagation.
> 4 C: "3 BACKPROPAGATION: the error goes BACKWARDS · the share of each weight in it"

N029 · Then each screw is turned a little, in the direction in which the mistake gets smaller. Imagine that you're standing on a hill in fog and want to get down. You feel with your foot where it slopes, and take a step. That's called gradient descent.
> 4 C: "4 GRADIENT DESCENT: small step in the direction where the loss FALLS"

N030 · How large should the step be? That size is called the learning rate. If it's huge, you jump over the valley and up the other side. If it's tiny?
> 4 C: "step size = LEARNING RATE · too large: jumps about · too small: ?" · H: 5 s

N031 · Then it takes for ever.
> 4 C: "too small: very SLOW"

N032 · And it does that for all four thousand pictures. Then it starts again from the beginning, a hundred times. Repeat the training cycle with me: guess, check how wrong, go backwards, and then?
> 4 C: "GUESS → LOSS → BACKWARDS → ?" · H: 5 s

N033 · Turn a little. And the next picture.
> 4 C: "ADJUST the weights → repeat"


## Which one for what?

N034 · There isn't only one kind. For a table with rows, for example loan applications, the simple one is enough, as you've just calculated it. The numbers run only forward, so it's called feedforward.
> 5 C: "TABLE data → simple FEEDFORWARD network"

N035 · For pictures there's a special one. It goes over the picture with a small window, piece by piece, and looks for edges, spots and wrinkles. Convolutional neural network. C-N-N.
> 5 C: "IMAGES → CONVOLUTIONAL NEURAL NETWORK ( CNN )"

N036 · For things that come one after the other there's another one. The temperature every hour, the words of a sentence, the price every day. It remembers what was just before, and it's called a recurrent neural network, R-N-N. A better kind with a longer memory is the L-S-T-M. So your phone guesses the next word while you type. Is that a network for pictures, or this one?
> 5 C: "RECURRENT NEURAL NETWORK ( RNN ): remembers what was before · phone guesses the NEXT WORD → pictures or this one?" · H: 5 s

N037 · This one. Recurrent means, it keeps coming back.
> 5 C: "SEQUENCES, time series → RNN, and its sister LSTM"

N038 · And for language today people use the transformer. It doesn't read word by word, it looks at the whole sentence at once.
> 5 C: "LANGUAGE → TRANSFORMER: whole sequence at once, "attention""

N039 · Thulir's camera. The hourly temperature in the dryer. The chat with the farmers. Which one for each?
> 5 C: "camera = ? · hourly temperature = ? · farmers' chat = ?" · H: 8 s

N040 · C-N-N, R-N-N, transformer.
> 5 C: "CNN · RNN · TRANSFORMER"

N041 · Two more, with nice stories. In the first one, two networks play against each other. One paints false banknotes, the other has to spot them. Both get better and better, until the pictures look real. That's a G-A-N, a generative adversarial network.
> 5 C: "GAN ( generative adversarial network ): a FORGER against a DETECTIVE → makes new, real-looking data"

N042 · The other packs a suitcase. It squeezes a picture down to a few numbers and unpacks it again. If what comes out doesn't look like before, something was odd. An autoencoder.
> 5 C: "AUTOENCODER: squeeze, then rebuild → smaller data, finds ANOMALIES"

N043 · A bank wants to find payments that don't look like all the others. The forger or the suitcase?
> 5 C: "find odd payments → GAN or AUTOENCODER?" · H: 5 s

N044 · The suitcase, the autoencoder. Whatever cannot be rebuilt well is odd.
> 5 C: "AUTOENCODER"


## Ninety-nine percent

N045 · Yazhini laughs. Shall I tell you about my greatest disgrace? The first camera got ninety-nine percent right. I bought cake for everybody. Then we sent it to Guntur.
> 6 S: a cake in a workshop, one slice missing

N046 · In Guntur it got sixty right out of a hundred. The chillies there are longer and darker. What had it learned here, then?
> 6 C: "at home 99% · in Guntur 60% → what happened?" · H: 7 s

N047 · It had learned our chillies by heart. Not what dry means. That's overfitting. Like a pupil who learns the answers of last year's paper.
> 6 C: "OVERFITTING: learns the examples BY HEART · good in training, bad on new data"

N048 · And if it's bad at home and bad in Guntur as well?
> 6 C: "bad in training AND on new data = ?" · H: 5 s

N049 · Underfitting. It hasn't understood anything yet, it's too simple.
> 6 C: "UNDERFITTING: model too simple"

N050 · What helps against learning by heart? More pictures, from Guntur, from Byadgi. Stopping in time. A penalty for weights that grow too large, regularisation. And the one that the exam likes. It's called dropout. During practice, you switch off some of the cells by chance, each time different ones. Why does that help?
> 6 C: "against OVERFITTING: more, varied data · EARLY STOPPING · REGULARISATION · DROPOUT ( switch off random cells ) → why?" · H: 5 s

N051 · No cell can rely on its neighbour, so all of them must learn something.
> 6 C: "DROPOUT: no cell relies on its neighbour"

N052 · And how do you notice it in time? You divide the pictures into three heaps. With the first, the training set, it learns. With the second, the validation set, you set the size of the steps. The third, the test set, it doesn't see until the very end. Why?
> 6 C: "3 HEAPS: TRAINING · VALIDATION ( settings ) · TEST = kept unseen → why?" · H: 6 s

N053 · Because it has to be new. Otherwise you test only its memory.
> 6 C: "TEST = honest check on NEW data"


## Why did you say no?

N054 · Now there is one big worry for banks using these networks, so over to you, Swathi. Suppose your bank wants such a network to decide on loans. A tailor gets a no. He stands at your counter and asks, why?
> 7 C: "network refuses a loan → customer asks WHY → you?" · H: 5 s

N055 · You don't know. In there are a million numbers, and none of them is called, too little income. That's why it's called a black box.
> 7 C: "BLACK BOX: the answer can't be explained from the weights"

N056 · There are tools that explain its decision afterwards. They say, in your case the income weighed most, then the old arrears. Their names are SHAP and LIME.
> 7 C: "EXPLAINABLE AI: SHAP, LIME → which factor counted most"

N057 · Or you take something simpler, a decision tree that everybody can read. For loans that's often wiser.
> 7 C: "or a simpler, readable model · networks also need much DATA and computing power"


## Pepper and turmeric

N058 · A case, five marks. Haveri Spice Eye builds a camera for spices. A second program monitors the moisture in the store every hour for thirty days. Its small network has three signs in front, six cells in the middle, two in the back. At home it's right ninety-eight times out of a hundred, in Hubballi only sixty-one.
> 8 C: "HAVERI SPICE EYE: camera · hourly damp, 30 days · network 3 – 6 – 2 · home 98%, Hubballi 61%"

N059 · One. Which kind of network for the spice camera, and which for the hourly moisture?
> 8 C: "Q1. camera = ? · hourly damp = ?" · H: 6 s

N060 · C-N-N, and R-N-N.
> 8 C: "CNN · RNN"

N061 · Two. How many numbers does the small network have to learn?
> 8 B: "Q2. 3 × 6 + 6 = ? · 6 × 2 + 2 = ? · sum = ?" · H: 20 s

N062 · Twenty-four and fourteen, thirty-eight.
> 8 B: "24 + 14 = 38"

N063 · Three. What's wrong, and name one remedy.
> 8 C: "Q3. 98% v. 61% = ? · remedy?" · H: 7 s

N064 · Overfitting. More pictures from Hubballi, or dropout, or stop earlier.
> 8 C: "OVERFITTING → more data, dropout, early stopping"

N065 · Four. A buyer asks why the machine rejected his lot. What makes it hard to explain, and what helps?
> 8 C: "Q4. hard because ? · helps ?" · H: 6 s

N066 · The black box. SHAP or LIME.
> 8 C: "BLACK BOX → SHAP, LIME"

N067 · Five. Which heap of pictures must nobody touch until the end?
> 8 C: "Q5. = ?" · H: 4 s

N068 · The test set.
> 8 C: "TEST SET"


## The quick round

N069 · Six short ones. One. McCulloch and Pitts drew the first model of a nerve cell in nineteen forty-three, on paper. Which one did Rosenblatt really build, in nineteen fifty-eight?
> 9 C: "Q1. 1943 McCULLOCH and PITTS · 1958 ROSENBLATT = ?" · H: 5 s

N070 · The perceptron.
> 9 C: "PERCEPTRON"

N071 · Two. The mistake runs backwards. Name?
> 9 C: "Q2. = ?" · H: 4 s

N072 · Backpropagation.
> 9 C: "BACKPROPAGATION"

N073 · Three. The middle rows?
> 9 C: "Q3. = ?" · H: 4 s

N074 · Hidden layers.
> 9 C: "HIDDEN LAYERS"

N075 · Four. ReLU of minus seven?
> 9 C: "Q4. ReLU( −7 ) = ?" · H: 4 s

N076 · Zero.
> 9 C: "0"

N077 · Five. How large the step is, what's that called?
> 9 C: "Q5. = ?" · H: 4 s

N078 · Learning rate.
> 9 C: "LEARNING RATE"

N079 · Six. Forger against detective?
> 9 C: "Q6. = ?" · H: 4 s

N080 · G-A-N.
> 9 C: "GAN"


## Screwed shut

N081 · Yazhini screws the back on again. One screw is left over. Before you go, how does a cell calculate, how does the whole thing learn, and what do you do if it learns by heart?
> 10 C: "CELL → ? · LEARNS → ? · BY HEART → ?" · H: 22 s

N082 · Times weight, plus bias, through the gate. Guess, measure, go back, turn. And more examples, or switch cells off.
> 10 M: "CELL: Σ input × weight + bias → activation ( ReLU ) | LAYERS: input, hidden, output · many hidden = deep · count: weights + one bias per cell | LEARN: forward, loss, backpropagation, gradient descent, learning rate | KINDS: table feedforward · images CNN · sequence RNN, LSTM · language transformer · GAN forger · autoencoder suitcase | FAIL: overfitting → data, dropout, regularisation, early stop · underfitting · 3 heaps | BANK: black box → SHAP, LIME"

N083 · Calculate at home. Five signs in front, four cells in the middle, one in the back. How many screws?
> 10 B: "Your task: network 5 – 4 – 1 → how many numbers to learn?"

N084 · The leftover screw lies on the bench. Kabir looks at it. The dryer switches itself off when it's dry, that's fine, he says. But who tells it to? Is there somebody in there? In a way, says Yazhini. And next week it's going to walk.
> 10 C: "Next time: CONTROL, AGENTS and ROBOTS"
