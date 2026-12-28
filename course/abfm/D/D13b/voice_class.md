# Voice parts from `course/abfm/D/D13b/script_class.md`

One teacher voice. Paste each part into ElevenLabs text to speech and generate it in one go;
same voice and settings for every part.

## part_1.mp3 · Behind the camera + One single cell + Three rows + Turning the screws + Which one for what? + Ninety-nine percent + Why did you say no? + Pepper and turmeric + The quick round + Screwed shut (N001–N084) (1 turns, 9803 chars)

**1. Teacher** (N001–N084)
```
Yazhini has unscrewed the back. Everybody bends over it. There's a small green board, and on it a chip, as large as a fingernail. Where are the cells? asks Swathi. They said it has a brain. There are only numbers in there, says Yazhini. Numbers that you can turn, like little screws. In the beginning they're all set wrong. Learning means, turning the screws until it's right. That's the whole secret. Today you'll calculate one of these cells yourself, and count the screws. For that you need the calculator, and nothing else. How do you decide whether a chilli is dry? You look at two things. How light it feels, and how dark it is. The weight tells you a lot, the colour less. So you give both a different importance. Such a cell does exactly that. Each sign comes in as a number. Each one is multiplied by its importance. This importance is called a weight. Not kilos, importance. Then a small number is added, or taken off, no matter what came in. That's the bias. Think of a strict examiner who takes three marks off everybody. Calculate it. The dryness is zero point eight, its weight is two. The brightness is zero point five, its weight is minus one, because bright speaks against dry. And the bias is minus zero point three. What comes out? One point six, minus a half, minus zero point three. Zero point eight. And whoever forgets the bias gets one point one. That's the wrong option in the exam. Now comes a small gate. It lets through everything above zero. What's below zero, it makes zero. This gate is called an activation function, and this one here is called ReLU. What comes out for our zero point eight? And what if it had been minus zero point four? Zero point eight stays. Minus zero point four becomes zero. What's the gate good for? Without it, a hundred layers in a row would only be one long sum, no cleverer than a single one. The gate lets it learn curves, and not only straight lines. There's an even simpler gate, a switch. The first cell that was really built had one, Rosenblatt's perceptron of nineteen fifty-eight. From a certain value on it says one, otherwise zero. Our value is zero point eight. The limit is at one half. What does it say? One. Dry. One cell can't do much. So you put many next to each other, and in rows one behind the other. At the front the input signals come in, at the back the answer comes out, and the rows in between are called hidden because nobody sees them from outside. And if there are many hidden rows, one behind the other? What does the exam call learning with such a network? Deep learning. That's all that's behind the big word. Now count the screws. Yazhini's small network has four signs in front, five cells in the middle, and two in the back, dry and wet. Every cell in the middle is connected to all four signs. How many weights are there between the first and the second row? Twenty. And every cell also has its own bias. So plus five. And from the middle to the back? Ten, and two biases. Twelve. Altogether thirty-seven. Check it the other way round. Thirty weights, seven biases. Whoever says thirty has forgotten the biases. A chat program doesn't have thirty-seven, it has many billions. But each of them is such a little screw. So what's the role of the weights in such a network? They say how strong a signal passes on from one cell to the next. And are they fixed? They're changed while it learns. How does it learn, then? In the beginning all the screws are set by chance. A picture comes in, a wet chilli. The network says, dry. Wrong. How wrong? For that there's a number, the loss. Large means very wrong. And now the trick. The mistake runs backwards through the network, from the back to the front. At every screw it asks, how much are you to blame? Because the error travels backwards through the layers, the method is called back, and propagation. Then each screw is turned a little, in the direction in which the mistake gets smaller. Imagine that you're standing on a hill in fog and want to get down. You feel with your foot where it slopes, and take a step. That's called gradient descent. How large should the step be? That size is called the learning rate. If it's huge, you jump over the valley and up the other side. If it's tiny? Then it takes for ever. And it does that for all four thousand pictures. Then it starts again from the beginning, a hundred times. Repeat the training cycle with me: guess, check how wrong, go backwards, and then? Turn a little. And the next picture. There isn't only one kind. For a table with rows, for example loan applications, the simple one is enough, as you've just calculated it. The numbers run only forward, so it's called feedforward. For pictures there's a special one. It goes over the picture with a small window, piece by piece, and looks for edges, spots and wrinkles. Convolutional neural network. CNN. For things that come one after the other there's another one. The temperature every hour, the words of a sentence, the price every day. It remembers what was just before, and it's called a recurrent neural network, RNN. A better kind with a longer memory is the LSTM. So your phone guesses the next word while you type. Is that a network for pictures, or this one? This one. Recurrent means, it keeps coming back. And for language today people use the transformer. It doesn't read word by word, it looks at the whole sentence at once. Thulir's camera. The hourly temperature in the dryer. The chat with the farmers. Which one for each? CNN, RNN, transformer. Two more, with nice stories. In the first one, two networks play against each other. One paints false banknotes, the other has to spot them. Both get better and better, until the pictures look real. That's a GAN, a generative adversarial network. The other packs a suitcase. It squeezes a picture down to a few numbers and unpacks it again. If what comes out doesn't look like before, something was odd. An autoencoder. A bank wants to find payments that don't look like all the others. The forger or the suitcase? The suitcase, the autoencoder. Whatever cannot be rebuilt well is odd. Yazhini laughs. Shall I tell you about my greatest disgrace? The first camera got ninety-nine percent right. I bought cake for everybody. Then we sent it to Guntur. In Guntur it got sixty right out of a hundred. The chillies there are longer and darker. What had it learned here, then? It had learned our chillies by heart. Not what dry means. That's overfitting. Like a pupil who learns the answers of last year's paper. And if it's bad at home and bad in Guntur as well? Underfitting. It hasn't understood anything yet, it's too simple. What helps against learning by heart? More pictures, from Guntur, from Byadgi. Stopping in time. A penalty for weights that grow too large, regularisation. And the one that the exam likes. It's called dropout. During practice, you switch off some of the cells by chance, each time different ones. Why does that help? No cell can rely on its neighbour, so all of them must learn something. And how do you notice it in time? You divide the pictures into three heaps. With the first, the training set, it learns. With the second, the validation set, you set the size of the steps. The third, the test set, it doesn't see until the very end. Why? Because it has to be new. Otherwise you test only its memory. Now there is one big worry for banks using these networks, so over to you, Swathi. Suppose your bank wants such a network to decide on loans. A tailor gets a no. He stands at your counter and asks, why? You don't know. In there are a million numbers, and none of them is called, too little income. That's why it's called a black box. There are tools that explain its decision afterwards. They say, in your case the income weighed most, then the old arrears. Their names are SHAP and LIME. Or you take something simpler, a decision tree that everybody can read. For loans that's often wiser. A case, five marks. Haveri Spice Eye builds a camera for spices. A second program monitors the moisture in the store every hour for thirty days. Its small network has three signs in front, six cells in the middle, two in the back. At home it's right ninety-eight times out of a hundred, in Hubballi only sixty-one. One. Which kind of network for the spice camera, and which for the hourly moisture? CNN, and RNN. Two. How many numbers does the small network have to learn? Twenty-four and fourteen, thirty-eight. Three. What's wrong, and name one remedy. Overfitting. More pictures from Hubballi, or dropout, or stop earlier. Four. A buyer asks why the machine rejected his lot. What makes it hard to explain, and what helps? The black box. SHAP or LIME. Five. Which heap of pictures must nobody touch until the end? The test set. Six short ones. One. McCulloch and Pitts drew the first model of a nerve cell in nineteen forty-three, on paper. Which one did Rosenblatt really build, in nineteen fifty-eight? The perceptron. Two. The mistake runs backwards. Name? Backpropagation. Three. The middle rows? Hidden layers. Four. ReLU of minus seven? Zero. Five. How large the step is, what's that called? Learning rate. Six. Forger against detective? GAN. Yazhini screws the back on again. One screw is left over. Before you go, how does a cell calculate, how does the whole thing learn, and what do you do if it learns by heart? Times weight, plus bias, through the gate. Guess, measure, go back, turn. And more examples, or switch cells off. Calculate at home. Five signs in front, four cells in the middle, one in the back. How many screws? The leftover screw lies on the bench. Kabir looks at it. The dryer switches itself off when it's dry, that's fine, he says. But who tells it to? Is there somebody in there? In a way, says Yazhini. And next week it's going to walk.
```

## Line order (for the edit)
- N001: Yazhini has unscrewed the back. Everybody bends over it. There's a sma
- N002: There are only numbers in there, says Yazhini. Numbers that you can tu
- N003: Learning means, turning the screws until it's right. That's the whole 
- N004: How do you decide whether a chilli is dry? You look at two things. How
- N005: Such a cell does exactly that. Each sign comes in as a number. Each on
- N006: Then a small number is added, or taken off, no matter what came in. Th
- N007: Calculate it. The dryness is zero point eight, its weight is two. The 
- N008: One point six, minus a half, minus zero point three. Zero point eight.
- N009: And whoever forgets the bias gets one point one. That's the wrong opti
- N010: Now comes a small gate. It lets through everything above zero. What's 
- N011: Zero point eight stays. Minus zero point four becomes zero.
- N012: What's the gate good for? Without it, a hundred layers in a row would 
- N013: There's an even simpler gate, a switch. The first cell that was really
- N014: One. Dry.
- N015: One cell can't do much. So you put many next to each other, and in row
- N016: And if there are many hidden rows, one behind the other? What does the
- N017: Deep learning. That's all that's behind the big word.
- N018: Now count the screws. Yazhini's small network has four signs in front,
- N019: Twenty. And every cell also has its own bias. So plus five.
- N020: And from the middle to the back?
- N021: Ten, and two biases. Twelve. Altogether thirty-seven.
- N022: Check it the other way round. Thirty weights, seven biases. Whoever sa
- N023: A chat program doesn't have thirty-seven, it has many billions. But ea
- N024: So what's the role of the weights in such a network? They say how stro
- N025: They're changed while it learns.
- N026: How does it learn, then? In the beginning all the screws are set by ch
- N027: How wrong? For that there's a number, the loss. Large means very wrong
- N028: And now the trick. The mistake runs backwards through the network, fro
- N029: Then each screw is turned a little, in the direction in which the mist
- N030: How large should the step be? That size is called the learning rate. I
- N031: Then it takes for ever.
- N032: And it does that for all four thousand pictures. Then it starts again 
- N033: Turn a little. And the next picture.
- N034: There isn't only one kind. For a table with rows, for example loan app
- N035: For pictures there's a special one. It goes over the picture with a sm
- N036: For things that come one after the other there's another one. The temp
- N037: This one. Recurrent means, it keeps coming back.
- N038: And for language today people use the transformer. It doesn't read wor
- N039: Thulir's camera. The hourly temperature in the dryer. The chat with th
- N040: CNN, RNN, transformer.
- N041: Two more, with nice stories. In the first one, two networks play again
- N042: The other packs a suitcase. It squeezes a picture down to a few number
- N043: A bank wants to find payments that don't look like all the others. The
- N044: The suitcase, the autoencoder. Whatever cannot be rebuilt well is odd.
- N045: Yazhini laughs. Shall I tell you about my greatest disgrace? The first
- N046: In Guntur it got sixty right out of a hundred. The chillies there are 
- N047: It had learned our chillies by heart. Not what dry means. That's overf
- N048: And if it's bad at home and bad in Guntur as well?
- N049: Underfitting. It hasn't understood anything yet, it's too simple.
- N050: What helps against learning by heart? More pictures, from Guntur, from
- N051: No cell can rely on its neighbour, so all of them must learn something
- N052: And how do you notice it in time? You divide the pictures into three h
- N053: Because it has to be new. Otherwise you test only its memory.
- N054: Now there is one big worry for banks using these networks, so over to 
- N055: You don't know. In there are a million numbers, and none of them is ca
- N056: There are tools that explain its decision afterwards. They say, in you
- N057: Or you take something simpler, a decision tree that everybody can read
- N058: A case, five marks. Haveri Spice Eye builds a camera for spices. A sec
- N059: One. Which kind of network for the spice camera, and which for the hou
- N060: CNN, and RNN.
- N061: Two. How many numbers does the small network have to learn?
- N062: Twenty-four and fourteen, thirty-eight.
- N063: Three. What's wrong, and name one remedy.
- N064: Overfitting. More pictures from Hubballi, or dropout, or stop earlier.
- N065: Four. A buyer asks why the machine rejected his lot. What makes it har
- N066: The black box. SHAP or LIME.
- N067: Five. Which heap of pictures must nobody touch until the end?
- N068: The test set.
- N069: Six short ones. One. McCulloch and Pitts drew the first model of a ner
- N070: The perceptron.
- N071: Two. The mistake runs backwards. Name?
- N072: Backpropagation.
- N073: Three. The middle rows?
- N074: Hidden layers.
- N075: Four. ReLU of minus seven?
- N076: Zero.
- N077: Five. How large the step is, what's that called?
- N078: Learning rate.
- N079: Six. Forger against detective?
- N080: GAN.
- N081: Yazhini screws the back on again. One screw is left over. Before you g
- N082: Times weight, plus bias, through the gate. Guess, measure, go back, tu
- N083: Calculate at home. Five signs in front, four cells in the middle, one 
- N084: The leftover screw lies on the bench. Kabir looks at it. The dryer swi
