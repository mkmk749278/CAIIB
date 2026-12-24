# ABFM_PLAN_D4 r1 — Part 1 (Classes D13, D14, and D15 — Complete)

## Input CSV Verification (Row Counts & Last IDs)

All six CSV files in `ABFM_PLAN_D4/` were read in full and match the expected counts and last IDs:

- `D13_facts.csv`: **28 rows**, last ID `D4.5f7` (matches expected 28 / `D4.5f7`)
- `D13_questions.csv`: **24 rows**, last ID `D5.1-14` (matches expected 24 / `D5.1-14`)
- `D14_facts.csv`: **32 rows**, last ID `D4.9f8` (matches expected 32 / `D4.9f8`)
- `D14_questions.csv`: **20 rows**, last ID `D4.9-14` (matches expected 20 / `D4.9-14`)
- `D15_facts.csv`: **24 rows**, last ID `D4.10f7` (matches expected 24 / `D4.10f7`)
- `D15_questions.csv`: **15 rows**, last ID `D4.9-7` (matches expected 15 / `D4.9-7`)

Per the instructions ("Save in parts of two or three classes"), all three classes of this pack (**D13, D14, and D15**) are delivered in full in this single self-contained file.

---

# D13 — Artificial intelligence: the story, the uses, the neural network (`D4.1`, `D4.2`, `D4.5`)

## 1. Goal & Opening

- **Goal**: Trace AI's history and real-world applications without confusing landmark names or years, and explain how an Artificial Neural Network learns, computes outputs, counts parameters, and avoids overfitting.
- **Opening (from `story.md`)**: Swathi (Mandovi Bank officer) visits **Thulir Dryers Private Limited** in Coimbatore (sales ₹6 crore, loss ₹0.50 crore, 10 lakh founder shares, seeking ₹10 crore). Yazhini opens the solar dryer's lid and points to the tiny camera watching chillies and turmeric dry in one day instead of five. "Our investors call this 'Artificial Intelligence,'" Yazhini laughs, "and Kabir says half of them cannot tell a neural network from a calculator." Mr. Ponnappa asks Swathi first: "When a camera learns on its own when a chilli is dry — without Yazhini writing ten thousand rigid IF-THEN rules — how did machines get here, and what is actually happening inside that little brain?"

## 2. Steps & 3. Depth

1. **Step 1 — How AI Was Born: 1950 to 2026 as One Chronological Story (`D4.1f1`, `D4.1f2`, `D4.1f3`, `D4.1f4`, `D4.1f5`, `D4.1f6`, `D4.1f10`)**
   - *Link*: Before opening Yazhini's camera code, Mr. Ponnappa walks Swathi through the 76-year journey from Turing's question to modern deep learning.
   - *Content (taught as an ordered timeline story with memory hook **T-D-S-W-E-B-G** — **T**uring 1950, **D**artmouth 1956, **S**ymbolic/ML 1958–66, **W**inter 1974, **E**xpert Systems 1980s, **B**lue/Watson 1997/2011, **G**PU Deep Learning/Transformers 2012–2017)*:
     - **1950**: **Alan Turing** publishes *Computing Machinery and Intelligence* in *Mind*, proposing the **Imitation Game (Turing Test)** — an operational behavioral test of indistinguishable conversation (not a proof of consciousness).
     - **1956**: **Dartmouth Summer Research Project** — organized by **John McCarthy** (**Father of AI**, who coined "Artificial Intelligence" and later built LISP in 1958), Marvin Minsky, Nathaniel Rochester, and Claude Shannon; Newell & Simon demo *Logic Theorist*.
     - **1956–1974 (Golden Years & Symbolic AI)**: Newell & Simon's GPS, **Frank Rosenblatt's Perceptron (1958)**, **Arthur Samuel coins "Machine Learning" (1959)** with self-learning checkers, **Joseph Weizenbaum's ELIZA (1966)** (pattern-matching Rogerian therapist without understanding), Shakey the Robot; Minsky & Papert (1969) show single-layer perceptrons cannot solve XOR.
     - **1974–1980 (First AI Winter)** (after 1973 Lighthill Report) \$\rightarrow\$ **1980–1987 (Expert Systems Boom)**: hand-crafted IF-THEN rules (knowledge base + inference engine, e.g., MYCIN, XCON/R1; NOT statistical ML) \$\rightarrow\$ **Second AI Winter (1987–1993)**.
     - **1993–2011 (Statistical ML & Milestones)**: Backpropagation revival (Rumelhart, Hinton, Williams 1986); **IBM Deep Blue** beats Kasparov in chess (**1997**, alpha-beta search + heuristics, NOT deep neural nets); **IBM Watson** wins *Jeopardy!* (**2011**).
     - **2012–2026 (Deep Learning & Generative AI)**: **AlexNet (2012)** sparks GPU deep learning (CNN); DeepMind **AlphaGo** beats Lee Sedol (**2016**); **Vaswani et al. Transformer** (*Attention Is All You Need*, **2017**) powers modern LLMs & Agentic AI; **AlphaFold** (2020/2024 Nobel Prize in Chemistry) solves 3D protein folding.
   - *Depth*: **Asked often** (Turing 1950, McCarthy/Dartmouth 1956, Samuel 1959) — teach slowly as one chronological story.
2. **Step 2 — What AI Actually Does: Four Capabilities, Russell & Norvig's 4 Quadrants, and Real-World Uses (`D4.2f1`, `D4.2f2`, `D4.2f3`, `D4.2f4`, `D4.2f5`, `D4.2f6`)**
   - *Link*: Swathi asks: "So what makes Thulir's camera 'AI' instead of ordinary software?" — Mr. Ponnappa maps the four cognitive jobs AI does across industries.
   - *Content*:
     - **Four cognitive capabilities (`D4.2f1`)**: **Perception** (computer vision — like Thulir's camera seeing chilli colour — and speech), **Reasoning & Planning**, **Learning** (predictive ML), and **Natural Language Interaction** (NLP/LLMs). Today's deployments are **Weak/Narrow AI (ANI)**, not AGI.
     - **Russell & Norvig's 4-Quadrant Grid (`D4.2f6`)**: Thinking Humanly (cognitive modeling), Acting Humanly (Turing Test), Thinking Rationally (logic), **Acting Rationally (rational agents — dominant modern paradigm)**.
     - **Sector uses carried through real stories (never read as a dry list)**:
       - *Agriculture, Transport & Energy (`D4.2f4`)*: precision agriculture (Thulir's crop-drying camera, drone crop-health imaging, yield prediction), autonomous driving (ADAS/LIDAR; SAE Levels 0 to 5), smart-grid forecasting.
       - *Manufacturing & Retail (`D4.2f3`)*: **computer vision** for quality control/object perception in automated factories, predictive maintenance on IoT sensors, demand forecasting, dynamic pricing, recommendation engines.
       - *Healthcare & Science (`D4.2f2`)*: radiology/pathology imaging, drug discovery & **AlphaFold** protein folding (human-supervised; HIPAA/DPDP privacy gates).
       - *Enterprise & Cybersecurity (`D4.2f5`)*: intrusion detection, contract review, HR screening (watch algorithmic bias!), 24×7 multilingual agents (plus financial trading previewed here and deepened in D15).
   - *Depth*: **Asked often** (computer vision in manufacturing, medical/scientific discovery, 4 quadrants) — teach with Thulir's camera + 1 crisp example per sector.
3. **Step 3 — Google's Landmark AI Trio: AI Hub vs. Google Brain vs. Google RankBrain (`D4.1f9`, `D4.2f7`, `D4.2f8`)**
   - *Link*: Kabir mentions Yazhini wanted to reuse ready-made vision components from Google — Mr. Ponnappa warns Swathi not to mix up three Google names that the examiner loves to test.
   - *Content*:
     - **Google Cloud AI Hub (`D4.1f9`)**: A hosted **repository** of plug-and-play reusable AI components, ML pipelines, notebooks, and private enterprise sharing (NOT a deep-learning framework like TensorFlow).
     - **Google Brain (`D4.2f8`)**: Deep-learning **research team** formed in **2011** (Jeff Dean, Greg Corrado, Andrew Ng); created **TensorFlow**, improved Google Translate, and merged with DeepMind on **20 April 2023** to form **Google DeepMind**.
     - **Google RankBrain (`D4.2f7`)**: Machine-learning **Google Search ranking system** launched in **2015** that maps unfamiliar/complex queries to concepts for better search results.
   - *Depth*: **Asked often** (recalled in 8+ exam questions!) — teach slowly with a sharp 3-row contrast card ("Repository vs. Research Team vs. Search Ranker").
4. **Step 4 — Inside Thulir's Camera: Artificial Neural Networks, Layers, Activations & Parameter Count (`D4.5f1`, `D4.5f2`, `D4.5f8`, `D4.5f9`)**
   - *Link*: Now Yazhini opens her laptop to show Swathi the actual network inside the dryer camera.
   - *Content*:
     - **ANN (`D4.5f1`)**: Biologically inspired interconnected nodes ("neurons" — first modeled mathematically by McCulloch & Pitts 1943, built as Perceptron by Rosenblatt 1958) that learn patterns by adjusting numeric **connection weights** directly from data.
     - **Three-Layer Architecture (`D4.5f2`)**: **Input Layer** (raw features \$x_i\$, e.g., moisture & colour) \$\rightarrow\$ **Hidden Layer(s)** (weighted sum + bias \$z = \sum w_i x_i + b\$, passed through a **non-linear activation function** — without non-linearity, stacking layers collapses into one linear equation; *Deep Learning* = many hidden layers) \$\rightarrow\$ **Output Layer** (prediction/classification).
     - **Activations (`D4.5f8`)**: \$\text{ReLU}(z) = \max(0, z)\$; Binary step outputs \$1\$ if \$z \ge \text{threshold}\$ else \$0\$ (also Sigmoid, Tanh, Softmax). Never forget to add bias \$b\$ before applying activation!
     - **Trainable Parameter Count (`D4.5f9`)**: Dense network parameters \$= \sum_{\text{layers}} (n_{\text{prev}} \times n_{\text{curr}} + n_{\text{curr}})\$ — adding 1 bias per hidden and output neuron.
   - *Depth*: **Asked often** — teach slowly with two calculator sums (weighted sum + ReLU, and parameter count).
5. **Step 5 — How the Network Learns: Backpropagation, Gradient Descent & Specialized Architectures (`D4.5f3`, `D4.5f4`, `D4.5f10`)**
   - *Link*: Swathi asks: "How did the camera discover the right weights in the first place — and do all neural networks look the same?"
   - *Content*:
     - **Training Loop (`D4.5f3`)**: **Forward pass** computes output & Loss \$\rightarrow\$ **Backpropagation** computes partial derivatives of loss w.r.t. every weight via chain rule (Rumelhart, Hinton, Williams 1986) \$\rightarrow\$ **Gradient Descent** updates \$w_{\text{new}} = w_{\text{old}} - \eta \frac{\partial L}{\partial w}\$ (learning rate \$\eta\$: too high = oscillation/divergence; too low = slow convergence).
     - **Specialized Architectures (`D4.5f4`, `D4.5f10`)**:
       - **Feedforward / MLP**: tabular data (loan tables).
       - **CNN (Convolutional Neural Network)**: images & spatial grids (Thulir's chilli camera!).
       - **RNN / LSTM (Recurrent Neural Network)**: sequential & time-series data (daily temperature logs, speech).
       - **Transformer**: self-attention processing sequences in parallel (NLP & LLMs).
       - **GAN**: generator vs. discriminator (synthetic generation).
       - **Autoencoder (`D4.5f10`)**: unsupervised compression into low-dimensional latent space + reconstruction (dimensionality reduction & anomaly detection).
   - *Depth*: **Asked often** (RNN full form, CNN vs. RNN matching, role of weights) — teach with Thulir's camera (CNN) vs. drying-temperature time series (RNN).
6. **Step 6 — Overfitting, Dropout & the Banking Black-Box Limit (`D4.5f5`, `D4.5f6`)**
   - *Link*: Yazhini confesses her first camera model scored 99% on Coimbatore chillies but failed on Guntur chillies — why?
   - *Content*:
     - **Overfitting vs. Underfitting (`D4.5f5`)**: **Overfitting** = memorizing training noise (high train accuracy, poor test accuracy); prevented by **Dropout**, **L1/L2 Regularization**, **Early Stopping**, and larger/augmented datasets. **Underfitting** = model too simple (poor on both train and test). Always split data into **Training**, **Validation** (hyperparameter tuning), and **Test** (unbiased final evaluation).
     - **Banking Limitation (`D4.5f6`)**: Deep neural nets are **"black boxes"** (millions/billions of weights), GPU/data-hungry, and hard to explain when a bank rejects a loan — requiring post-hoc **Explainable AI (XAI)** tools like **SHAP** or **LIME** (or simpler interpretable models).
   - *Depth*: **Asked often** (Dropout tested directly) — teach cleanly with the Coimbatore-vs-Guntur chilli overfitting story.

## 4. Confusions (5 Pairs)

1. **1950 Turing Test vs. 1956 Dartmouth Conference vs. 1959 Machine Learning**: *Test* — 1950 = Alan Turing (*Imitation Game*); 1956 = John McCarthy (Father of AI, coined "Artificial Intelligence" at Dartmouth); 1959 = Arthur Samuel (coined "Machine Learning").
2. **Google Cloud AI Hub vs. Google Brain vs. Google RankBrain**: *Test* — AI Hub = **repository** of reusable ML components; Google Brain = 2011 **research team** (built TensorFlow, merged into Google DeepMind Apr 2023); RankBrain = 2015 **Search ranking** ML algorithm.
3. **CNN vs. RNN vs. Transformer vs. Autoencoder vs. GAN**: *Test* — CNN = images; RNN/LSTM = sequences/time-series; Transformer = parallel self-attention LLMs; Autoencoder = unsupervised compress/reconstruct (anomaly detection); GAN = generator vs. discriminator.
4. **Overfitting vs. Underfitting**: *Test* — Overfitting = high train accuracy, poor test accuracy (fix with Dropout, L1/L2, early stopping); Underfitting = poor on BOTH train and test.
5. **Neural Network Weights Only vs. Total Trainable Parameters**: *Test* — Always add **1 bias per hidden and output neuron**: \$\sum (n_{\text{prev}} \times n_{\text{curr}} + n_{\text{curr}})\$.

## 5. Mind Map

- **Centre**: AI Story, Uses & Neural Nets
  - **History Timeline**
    - 1950 Turing Test
    - 1956 McCarthy Dartmouth
    - 1959 Samuel (ML)
    - 1974/87 AI Winters
    - 1997 Deep Blue / 2011 Watson
    - 2012 AlexNet / 2017 Transformer
  - **Uses & Google Trio**
    - 4 capabilities (Vision/NLP)
    - 4 quadrants (Act Rationally)
    - Medical, Science, Factory
    - AI Hub (reusable repo)
    - Brain (2011) vs RankBrain (2015)
  - **Neural Net Core**
    - Input → Hidden → Output
    - z = Σ(w·x) + b; ReLU
    - Params = weights + biases
    - Backprop + Gradient Descent
  - **Architectures & Limits**
    - CNN (images), RNN (time)
    - Transformer, GAN, Autoencoder
    - Overfitting → Dropout, L1/L2
    - Black box → SHAP / LIME

## 6. Sums (Story Numbers, Basic Calculator, Worked Twice)

### Sum 1 — Thulir Dryer Neuron Output with ReLU

- *Question*: A neuron in Thulir's camera takes moisture index \$x_1 = 0.8\$ (weight \$w_1 = 2.0\$) and colour index \$x_2 = 0.5\$ (weight \$w_2 = -1.0\$), with bias \$b = -0.3\$. Compute pre-activation \$z\$ and \$\text{ReLU}(z)\$. *(Pause)*
- *Calculator*: `2.0 × 0.8 = 1.6`; `1.0 × 0.5 = 0.5`; `1.6 − 0.5 − 0.3 = 0.8`; \$\text{ReLU}(0.8) = \max(0, 0.8) = \mathbf{0.8}\$.
- *Answer*: \$z = 0.8\$, \$\text{ReLU}(z) = \mathbf{0.8}\$ (if \$z\$ had been negative, say \$-0.4\$, \$\text{ReLU}\$ would output \$0\$).
- *Meaning*: The neuron fires positively (0.8), signalling the crop is closer to dry.
- *Second check*: Sum positive terms `1.6`, subtract total negatives `0.5 + 0.3 = 0.8` → `1.6 − 0.8 = 0.8`.
- *When this road leads you wrong*: Forgetting the bias term \$b = -0.3\$ (wrongly giving \$1.1\$).

### Sum 2 — Trainable Parameter Count of Thulir's Dense Network

- *Question*: Thulir's dense feedforward network has **4** input features, **5** hidden neurons, and **2** output neurons (with biases). How many trainable parameters does it have? *(Pause)*
- *Calculator*:
  - Layer 1 (4 to 5): `4 × 5 = 20`, plus `5` biases = `25`.
  - Layer 2 (5 to 2): `5 × 2 = 10`, plus `2` biases = `12`.
  - Total: `25 + 12 = 37`.
- *Answer*: **37 trainable parameters**.
- *Meaning*: Every weight and bias is tuned during backpropagation — more parameters need more training data to avoid overfitting.
- *Second check*: Total weights `(4 × 5) + (5 × 2) = 20 + 10 = 30`; total biases `5 + 2 = 7`; `30 + 7 = 37`.
- *When this road leads you wrong*: Counting only weights (`30`) and forgetting the `7` biases!

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Belagavi Cold-Sort Diagnostics Private Limited (Belagavi, Karnataka)

**Belagavi Cold-Sort Diagnostics Private Limited** (founder **Prashant Kulkarni**, data scientist **Meera Deshmukh**) builds AI grading lines for spice warehouses. The grading belt uses cameras to inspect grain defects and a separate sensor model to track hourly warehouse humidity over 30-day sequences. Their prototype dense classifier has **3** input features, **6** hidden neurons, and **2** output neurons (with biases). During testing, the deep model achieves 98% accuracy on Belagavi warehouse samples but drops to 61% on unseen Hubballi samples. To speed up deployment, Meera pulls reusable ML pipelines from a hosted Google Cloud repository, while Prashant pitches their AI to a lender who asks why the model rejected a batch.

**Questions (1 mark each)**:

1. Which neural network architecture best fits (a) the grain-defect camera images and (b) the 30-day hourly humidity sequence?
   - *Answer*: (a) **Convolutional Neural Network (CNN)** for images/spatial grids; (b) **Recurrent Neural Network (RNN / LSTM)** for sequential time-series data.
2. Compute the total number of trainable parameters (including biases) in Belagavi's 3–6–2 dense network.
   - *Answer*: Layer 1 \$= (3 \times 6) + 6 = 24\$; Layer 2 \$= (6 \times 2) + 2 = 14\$; Total \$= 24 + 14 = \mathbf{38\text{ parameters}}\$.
3. What problem explains the 98% training accuracy vs. 61% unseen accuracy, and name two techniques to fix it?
   - *Answer*: **Overfitting**; fixed using **Dropout**, **L1/L2 Regularization**, **Early Stopping**, or larger/augmented datasets.
4. Name the hosted Google Cloud repository of reusable AI components and ML pipelines that Meera used.
   - *Answer*: **Google Cloud AI Hub**.
5. Why is it hard to explain a deep neural network's rejection directly, and name two post-hoc Explainable AI (XAI) tools Meera can add?
   - *Answer*: Deep neural networks act as **"black boxes"** (many numeric weights); post-hoc XAI tools include **SHAP** and **LIME**.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Father of AI vs. Machine Learning**: Who coined the term "Artificial Intelligence" (1956 Dartmouth Workshop) and who coined "Machine Learning" (1959)?
   - *Answer*: **John McCarthy** coined "Artificial Intelligence" (1956); **Arthur Samuel** coined "Machine Learning" (1959).
2. **Google Brain vs. RankBrain**: Distinguish Google Brain from Google RankBrain.
   - *Answer*: **Google Brain** (2011) was a deep-learning research team (built TensorFlow; merged with DeepMind on 20 Apr 2023 into Google DeepMind); **Google RankBrain** (2015) is a machine-learning Google Search ranking system.
3. **Russell & Norvig's Dominant Paradigm**: Which of Russell & Norvig's four AI quadrants is the dominant modern paradigm?
   - *Answer*: **Acting Rationally** (the rational-agent approach).
4. **Autoencoder vs. GAN**: Which neural network compresses inputs into a low-dimensional latent space and reconstructs them for anomaly detection?
   - *Answer*: **Autoencoder** (whereas GAN pits a generator against a discriminator for synthetic data).
5. **Deep Blue & ELIZA**: Did IBM Deep Blue (1997) use deep neural networks, and did ELIZA (1966) genuinely understand human language?
   - *Answer*: **No to both** — Deep Blue used alpha-beta search + domain heuristics, and ELIZA used simple pattern-matching rules without real understanding.

## 8. Homework

- **Question**: Once Thulir's camera *sees* that a tray of chillies is dry, how does the dryer automatically adjust heat, vent fans, and a sorting arm — and what AI tools and pipelines sit behind that loop? *(Answered inside D14's opening story.)*

## Machine-Check CSV (D13)

```
lesson,step,fids,qids
D13,1,D4.1f1 D4.1f2 D4.1f3 D4.1f4 D4.1f5 D4.1f6 D4.1f10,D4.1-2 D4.1-5 D4.2-12
D13,2,D4.2f1 D4.2f2 D4.2f3 D4.2f4 D4.2f5 D4.2f6,D4.2-2 D4.2-3 D4.2-8 D4.2-9 D4.2-14 D4.2-17 D4.2-25 D5.1-14
D13,3,D4.1f9 D4.2f7 D4.2f8,D4.1-1 D4.1-3 D4.2-1 D4.2-4 D4.2-5 D4.2-6 D4.2-11 D4.2-20 D4.2-23
D13,4,D4.5f1 D4.5f2 D4.5f8 D4.5f9,D4.5-2
D13,5,D4.5f3 D4.5f4 D4.5f10,D4.5-3 D4.5-5
D13,6,D4.5f5 D4.5f6,D4.5-1
D13,SAME,D4.1f7 D4.1f8 D4.5f7,
```

*Note on `SAME`*: `D4.1f7` repeats `D4.1f1` (Turing Test), `D4.1f8` repeats `D4.1f2` (Dartmouth Workshop), and `D4.5f7` repeats `D4.5f1` (McCulloch–Pitts neuron).

---

# D14 — How a machine senses, decides and moves: agents, control and the tools (`D4.6`, `D4.7`, `D4.8`, `D4.9`)

## 1. Goal & Opening

- **Goal**: Explain how cybernetic feedback loops, rational agents, physical robotics vs. RPA, and the core AI/ML toolset (ML paradigms, search, NLP, Bayesian/expert systems, Kubeflow/TFX, AI Hub, FP-Growth, evaluation metrics) work together.
- **Opening (from `story.md`)**: Answering Swathi's homework question from D13, Yazhini switches on Thulir's solar dryer vent controller. "The camera is only the eye," Yazhini says. "When humidity rises, a sensor tells the controller to open the vent — that is a feedback loop. Next year, suppose we add a small robotic tray-shifter." Mr. Ponnappa turns to Swathi: "To judge whether a tech startup is real engineering or buzzwords, you must know four building blocks: **control loops**, **rational agents**, **robotics vs. software bots**, and the **AI toolbox**."

## 2. Steps & 3. Depth

1. **Step 1 — Cybernetics & Control Theory: Feedback Loops (`D4.6f1`, `D4.6f2`, `D4.6f3`, `D4.6f4`, `D4.6f5`, `D4.6f6`)**
   - *Link*: How does Thulir's dryer keep temperature steady at 55°C without overheating the turmeric?
   - *Content*:
     - **Norbert Wiener (1948)** (`D4.6f1`): founded **cybernetics** (*Control and Communication in the Animal and the Machine*, from Greek *kybernetikos* = good at steering; NOT cybersecurity!).
     - **Closed-Loop vs. Open-Loop (`D4.6f2`)**: Monitor (sensor) measures state \$\rightarrow\$ compares to setpoint \$\rightarrow\$ sends feedback to controller \$\rightarrow\$ adjusts actuators (closed-loop = thermostat/dryer; open-loop = timed toaster with NO feedback).
     - **Negative vs. Positive Feedback (`D4.6f3`)**: **Negative feedback** is **GOOD / stabilizing** (counteracts deviation to restore homeostasis — thermostat, central bank inflation targeting); **Positive feedback** is **destabilizing / runaway** (amplifies deviation — audio screech, bank runs!).
     - **Classical vs. Modern Control & Banking (`D4.6f4`, `D4.6f5`, `D4.6f6`)**: Classical = SISO linear frequency domain using **PID** (**Proportional–Integral–Derivative**) controllers; Modern = MIMO non-linear state-space; connects directly to **Reinforcement Learning** and banking closed-loop systems (algo execution, automated ALM rebalancing, live credit-limit monitoring; excessive lag causes oscillation).
   - *Depth*: **Never asked in CSV but in syllabus** — tight 1-minute story through Thulir's thermostat + bank-run positive-feedback warning.
2. **Step 2 — Intelligent & Rational Agents: PEAS, Five Agent Types & Environments (`D4.7f1`, `D4.7f2`, `D4.7f3`, `D4.7f4`, `D4.7f5`, `D4.7f6`)**
   - *Link*: Move from a dumb thermostat to a smart decision-maker inside Thulir's dryer or Mandovi Bank's fraud desk.
   - *Content*:
     - **Rational Agent & PEAS (`D4.7f1`, `D4.7f5`, `D4.7f6`)**: Perceives via **Sensors**, acts via **Actuators**, maximizes **expected Performance** given percept sequence (rationality \$\neq\$ omniscience!). **PEAS** = **P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors. **Autonomy** = behavior shaped by own experience/learning (zero learning = brittle automation). Banking PEAS trap: mis-specifying the performance metric causes *reward hacking*.
     - **Five Agent Types in Rising Order (`D4.7f2`, `D4.7f3`)** — memory hook **S-M-G-U-L** (*Simple, Model, Goal, Utility, Learning*): (1) **Simple Reflex** (current percept only; fails in partially observable worlds), (2) **Model-Based Reflex** (keeps internal state), (3) **Goal-Based** (binary goal reached/not), (4) **Utility-Based** (ranks trade-offs like speed vs. safety continuously), (5) **Learning Agent** (4 internal parts: Learning element, Performance element, Critic, Problem generator).
     - **Task Environment Dimensions (`D4.7f4`)**: Fully/Partially Observable, Deterministic/Stochastic, Episodic/Sequential, Static/Dynamic, Discrete/Continuous, Single/Multi-agent. (Chess = fully observable, deterministic, static, discrete; Financial markets = partially observable, stochastic, sequential, dynamic, continuous, multi-agent.)
   - *Depth*: **Never asked in CSV but in syllabus** — crisp S-M-G-U-L ladder + PEAS card for Mandovi Bank's fraud agent.
3. **Step 3 — Robotics, Physical Manipulation vs. Banking RPA (`D4.8f1`, `D4.8f2`, `D4.8f3`, `D4.8f4`, `D4.8f5`, `D4.8f6`)**
   - *Link*: Suppose Yazhini adds a physical arm to sort dried onions — how does physical robotics differ from the "bots" Swathi hears about at Mandovi Bank?
   - *Content*:
     - **Vision + Robotics (`D4.8f1`)**: AI uses **Computer Vision** to perceive/conceptualize physical objects and **Robotics** to move (locomotion/navigation) and manipulate (grasp/assemble) them via sensors & actuators (directly tested 3 times in 2025!).
     - **DoF, Kinematics & Motion Planning (`D4.8f2`, `D4.8f3`)**: Rigid body in 3D has **6 Degrees of Freedom (DoF)** (3 translational X/Y/Z + 3 rotational roll/pitch/yaw). Forward kinematics (angles \$\rightarrow\$ position) is easy; **Inverse kinematics** (target \$\rightarrow\$ angles) is hard. **C-Space** path planning uses A*, RRT, PRM; **SLAM** (Simultaneous Localization and Mapping) lets mobile robots map unknown spaces while tracking position.
     - **Cobots & Moravec's Paradox (`D4.8f5`, `D4.8f6`)**: End-effectors grasp; **cobots** use force-limiting sensors (ISO 10218 / ISO/TS 15066) to work safely beside humans. **Moravec's Paradox**: high-level math/chess is easy for AI, but toddler-level sensorimotor grasping is hard.
     - **RPA vs. Physical Robotics (`D4.8f4`)**: Banking **RPA** = software bots running deterministic UI/back-office scripts (KYC, reconciliation) — does **NOT** learn unless paired with AI/ML (**Intelligent Automation / Hyperautomation**).
   - *Depth*: **Asked often** (Computer Vision + Robotics fill-in-the-blank recalled 3 times!) — hammer the Vision/Robotics pair and RPA vs. physical robotics.
4. **Step 4 — Core AI Tools: Machine Learning Paradigms, Search, NLP, Probability & Expert Systems (`D4.9f1`, `D4.9f2`, `D4.9f3`, `D4.9f4`, `D4.9f5`, `D4.9f6`)**
   - *Link*: Swathi asks Kabir for the plain-English glossary of all the AI "tools and techniques" listed in Thulir's investor deck.
   - *Content*:
     - **Three ML Paradigms (`D4.9f1`)**: **Supervised** (labeled data — Linear/Logistic Regression, Decision Trees, Random Forests, SVM), **Unsupervised** (unlabeled — K-means clustering, PCA, anomaly detection), **Reinforcement Learning** (rewards/penalties).
     - **Search & Optimization (`D4.9f2`, `D4.9f6`)**: Uninformed (BFS, DFS), Informed/Heuristic (**A*** using \$f(n) = g(n) + h(n)\$, optimal if \$h(n)\$ admissible), Adversarial (Minimax + Alpha-Beta Pruning), **Genetic Algorithms** (selection, crossover, mutation for NP-hard problems).
     - **NLP (`D4.9f3`)**: Tokenization, Stemming/Lemmatization, **POS tagging** (parts of speech — tested in Dec 2026!), NER, Sentiment Analysis, Transformer LLMs.
     - **Probabilistic Reasoning vs. Fuzzy Logic (`D4.9f4`)**: **Bayesian Networks** (DAG updated via Bayes' Theorem \$P(A|B) = \frac{P(B|A)P(A)}{P(B)}\$ for event uncertainty) vs. **Fuzzy Logic** (degrees of truth 0 to 1 for vague sets like "moderately high risk").
     - **Expert Systems & Knowledge Graphs (`D4.9f5`)**: Knowledge Base + Inference Engine (**Forward Chaining** = data-driven; **Backward Chaining** = goal-driven) + UI; modern **RAG** grounds LLMs. Open-source stack: Python, TensorFlow, PyTorch, Scikit-learn, NLTK/spaCy, Hugging Face (`D4.9f6`).
   - *Depth*: **Asked often** (tools & techniques recalled 6+ times, ML paradigms 3 times) — teach cleanly with Thulir examples + one A* and Bayes' check.
5. **Step 5 — Production ML Pipelines & Data Mining: AI Hub, TFX, Kubeflow & FP-Growth (`D4.9f7`, `D4.9f8`, `D4.9f11`, `D4.9f12`)**
   - *Link*: Building one camera model on Yazhini's laptop is easy; running it reliably across 1,000 farmer dryers requires production pipelines — and four exact Google/mining tools the examiner tests heavily.
   - *Content*:
     - **Google Cloud AI Hub — Two Main Advantages (`D4.9f11`)**: (1) makes high-quality ML resources built by Google Cloud AI / Google Research **publicly available**, and (2) provides a **private, secure internal hub** for enterprises to share ML resources (pipelines, notebooks, TF modules). *(Trap distractors: NOT free worldwide training sessions, NOT hardware collections, NOT guaranteed instant production deployment!)*
     - **TensorFlow Extended (TFX) (`D4.9f12`)**: Google's end-to-end production ML pipeline platform (orchestrable on Airflow, Beam, or Kubeflow) — components: ExampleGen, StatisticsGen, SchemaGen, ExampleValidator, Transform, Trainer, Tuner, Evaluator, InfraValidator, Pusher, BulkInferrer (libraries: TFDV, TFT, TFMA).
     - **Kubeflow Pipelines (`D4.9f7`)**: Runs end-to-end ML workflow steps as isolated **Docker containers on Kubernetes**, ensuring **portability, reproducibility, and scalability**.
     - **FP-Growth Algorithm (`D4.9f8`)**: Frequent Pattern Growth (Han et al.) mines frequent itemsets by compressing transactions into an **FP-tree WITHOUT explicit candidate generation** (unlike **Apriori**, which repeatedly generates huge candidate sets).
   - *Depth*: **Asked often** (AI Hub advantages asked 4 times, TFX/Kubeflow 3 times, FP-Growth tested directly!) — drill each tool's exact distinguishing phrase.
6. **Step 6 — Validating AI Models: k-Fold Cross-Validation, Precision & Recall (`D4.9f9`, `D4.9f10`)**
   - *Link*: Before Mandovi Bank funds Thulir's ₹10 crore round, Swathi asks: "How do you prove the camera's accuracy honestly?"
   - *Content*:
     - **k-Fold Cross-Validation (`D4.9f9`)**: Splits data into \$k\$ folds, trains on \$k-1\$ and validates on 1 fold iteratively to estimate out-of-sample performance (keep final held-out test set separate!).
     - **Confusion Matrix Metrics (`D4.9f10`)**: \$\text{Precision} = \frac{TP}{TP + FP}\$ ("when it says dry, how often is it really dry?"); \$\text{Recall (Sensitivity)} = \frac{TP}{TP + FN}\$ ("of all truly dry batches, how many did it catch?").
   - *Depth*: **Asked once / numerical core** — one crisp Thulir confusion-matrix sum.

## 4. Confusions (5 Pairs)

1. **Negative Feedback vs. Positive Feedback (Cybernetics)**: *Test* — Negative feedback is **stabilizing** (good — thermostat, inflation targeting); Positive feedback is **destabilizing/runaway** (bank runs, audio screech).
2. **Supervised vs. Unsupervised Learning**: *Test* — Supervised has **labels** (Regression, Decision Trees, Random Forests, SVM); Unsupervised has **no labels** (K-means clustering, PCA, anomaly detection).
3. **FP-Growth vs. Apriori**: *Test* — **FP-Growth** uses a compressed **FP-tree WITHOUT candidate generation**; only **Apriori** generates explicit candidate sets.
4. **Precision vs. Recall**: *Test* — Precision divides \$TP\$ by predicted positives (\$TP + FP\$); Recall divides \$TP\$ by actual positives (\$TP + FN\$). Never swap \$FP\$ and \$FN\$!
5. **RPA vs. Physical Robotics (and Cybernetics vs. Cybersecurity)**: *Test* — Banking RPA = deterministic software UI scripts (no learning without AI); Physical robotics = sensors + actuators moving objects; Cybernetics = Wiener's 1948 control/feedback science, NOT IT security.

## 5. Mind Map

- **Centre**: Agents, Control & AI Tools
  - **Cybernetics & Control**
    - Wiener (1948), steering
    - Closed vs open loop
    - Negative = stable, Positive = runaway
    - PID (Prop-Int-Deriv)
  - **Rational Agents**
    - PEAS (Perf-Env-Act-Sens)
    - Rational ≠ omniscient
    - S-M-G-U-L (5 agent types)
    - Market = stochastic/dynamic
  - **Robotics & RPA**
    - Vision perceives, Robotics moves
    - 6 DoF; Inverse Kinematics
    - SLAM & C-Space (A*, RRT)
    - Cobots; Moravec's Paradox
    - RPA = rule-based software
  - **AI / ML Toolbox**
    - Supervised / Unsup / RL
    - Search (A* = g + h)
    - NLP (POS tagging, NER)
    - Bayes vs Fuzzy Logic
    - Forward vs Backward Chaining
  - **Pipelines & Metrics**
    - AI Hub (Google + private)
    - TFX & Kubeflow (containers)
    - FP-Growth (FP-tree, no candidates)
    - k-Fold CV; Precision & Recall

## 6. Sums (Story Numbers, Basic Calculator, Worked Twice)

### Sum 1 — Precision & Recall on Thulir's Chilli Camera

- *Question*: Across 100 chilli batches, Thulir's camera scores \$TP = 40\$, \$FP = 10\$, \$FN = 5\$, \$TN = 45\$. Compute Precision and Recall. *(Pause)*
- *Calculator*:
  - Precision: `40 + 10 = 50`; `40 ÷ 50 = 0.80` (**80.00%**).
  - Recall: `40 + 5 = 45`; `40 ÷ 45 = 0.8889` (**88.89%**).
- *Answer*: Precision = **80%**, Recall = **88.89%**.
- *Meaning*: 10 wet batches were wrongly marked dry (\$FP\$), risking mould; catching 88.89% of truly dry batches is strong, but raising Precision protects farmers.
- *Second check*: Predicted positives \$= 50\$ (\$80%\$ of \$50 = 40 = TP\$); actual positives \$= 45\$ (\$88.89%\$ of \$45 = 40 = TP\$).
- *When this road leads you wrong*: Swapping \$FP\$ and \$FN\$ in the denominators!

### Sum 2 — Bayes' Theorem Mould Alert

- *Question*: Suppose 5% of chillies have hidden mould (\$P(A) = 0.05\$). Camera flags mould 90% of the time when present (\$P(B|A) = 0.90\$) and falsely flags clean chillies 10% of the time (\$P(B|\neg A) = 0.10\$). Given a mould flag, what is the probability of real mould \$P(A|B)\$? *(Pause)*
- *Calculator*:
  - True flags: `0.90 × 0.05 = 0.045`.
  - False flags: `0.10 × 0.95 = 0.095`.
  - Total flags \$P(B)\$: `0.045 + 0.095 = 0.14`.
  - \$P(A|B)\$: `0.045 ÷ 0.14 = 0.3214` (**32.14%**).
- *Answer*: **32.14%**.
- *Meaning*: Because mould is rare (5% base rate), even a 90%-sensitive camera produces more false alarms than true ones — exactly the same base-rate trap banks face in rare fraud/AML alerts!
- *Second check*: Out of 1,000 trays, 50 have mould (45 flagged) and 950 are clean (95 flagged); total flagged = `140`; `45 ÷ 140 = 32.14%`.
- *When this road leads you wrong*: Assuming \$P(A|B) = P(B|A) = 90%\$ (base-rate fallacy).

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Nagpur Agro-Botics Limited (Nagpur, Maharashtra)

**Nagpur Agro-Botics Limited** (engineering head **Vikramaditya Joshi**, ops lead **Shalini Pawar**) automates a cotton-bale warehouse. Autonomous mobile carts map the aisles while tracking their own position, use cameras to identify torn bales, and deploy robotic arms to lift them onto repair pallets. The warehouse defect classifier tested 200 bales and recorded \$TP = 45\$, \$FP = 5\$, \$FN = 15\$, and \$TN = 135\$. To deploy updates consistently across cloud and on-premise servers, Vikramaditya packages each ML pipeline step inside Docker containers on Kubernetes. Separately, Shalini deploys back-office software bots to copy invoice numbers into ERP screens using fixed rules.

**Questions (1 mark each)**:

1. In the warehouse, AI relies on which capability to perceive torn cotton bales, and which field to physically lift and move them?
   - *Answer*: **Computer Vision** (perception) and **Robotics** (physical movement/manipulation).
2. Name the navigation technique that lets the autonomous carts build a map of an unknown warehouse while tracking their own location inside it.
   - *Answer*: **SLAM** (Simultaneous Localization and Mapping).
3. Compute the defect classifier's **Precision** and **Recall**.
   - *Answer*: Precision \$= 45 / (45 + 5) = 45 / 50 = \mathbf{90%}\$; Recall \$= 45 / (45 + 15) = 45 / 60 = \mathbf{75%}\$.
4. Name the container-based ML pipeline orchestrator Vikramaditya uses and its three core advantages.
   - *Answer*: **Kubeflow Pipelines** (running Docker containers on Kubernetes), delivering **portability, reproducibility, and scalability**.
5. Does Shalini's rule-based invoice-copying software bot learn on its own? What is it called?
   - *Answer*: **No** — standard **Robotic Process Automation (RPA)** follows deterministic scripts and does not learn unless combined with AI/ML (Intelligent Automation).

### 5 Past-Exam Style Questions (Untouched Points)

1. **Google Cloud AI Hub's Two Main Advantages**: What are the two primary benefits of Google Cloud AI Hub?
   - *Answer*: (1) Making high-quality ML resources built by Google publicly available, and (2) providing a private, secure internal hub for organizations to upload and share ML resources.
2. **FP-Growth vs. Apriori**: How does the FP-Growth data-mining algorithm avoid the bottleneck of Apriori?
   - *Answer*: FP-Growth compresses transactions into a **Frequent Pattern Tree (FP-tree)** to mine frequent itemsets **without explicit candidate generation** (Apriori generates large candidate sets repeatedly).
3. **TFX Scope**: Is TensorFlow Extended (TFX) only a model-training library?
   - *Answer*: **No** — TFX is an end-to-end production ML pipeline platform covering ingestion (`ExampleGen`), validation (`StatisticsGen`/`SchemaGen`), transformation, training, evaluation, infra-validation, and serving (`Pusher`).
4. **Cybernetics Feedback Trap**: In cybernetics (Norbert Wiener, 1948), which type of feedback restores stability (like a thermostat) and which amplifies instability (like a bank run)?
   - *Answer*: **Negative feedback** restores stability (homeostasis); **Positive feedback** amplifies deviations away from equilibrium.
5. **Goal-Based vs. Utility-Based Agent**: How does a Utility-Based AI agent improve upon a Goal-Based agent?
   - *Answer*: A Goal-Based agent only checks a binary goal (reached or not), whereas a **Utility-Based agent** uses a continuous utility function to rank competing trade-offs (e.g., speed vs. safety).

## 8. Homework

- **Question**: Now bring AI back inside Mandovi Bank itself — where does AI genuinely help a bank (credit, fraud, robo-advice, EWS), what rules did RBI lay down in its August 2025 FREE-AI report and December 2026 RAAI Guidance, and who is legally responsible when a vendor's AI model discriminates? *(Answered inside D15's opening story.)*

## Machine-Check CSV (D14)

```
lesson,step,fids,qids
D14,1,D4.6f1 D4.6f2 D4.6f3 D4.6f4 D4.6f5 D4.6f6,
D14,2,D4.7f1 D4.7f2 D4.7f3 D4.7f4 D4.7f5 D4.7f6,
D14,3,D4.8f1 D4.8f2 D4.8f3 D4.8f4 D4.8f5 D4.8f6,D4.5-4 D4.8-1 D4.8-2
D14,4,D4.9f1 D4.9f2 D4.9f3 D4.9f4 D4.9f5 D4.9f6,D4.1-4 D4.2-7 D4.2-22 D4.9-3 D4.9-4 D4.9-8 D4.9-11 D4.9-12 D4.9-14
D14,5,D4.9f7 D4.9f8 D4.9f11 D4.9f12,D4.2-24 D4.2-26 D4.9-2 D4.9-5 D4.9-6 D4.9-9 D4.9-10 D4.9-13
D14,6,D4.9f9 D4.9f10,
D14,SAME,D4.6f7 D4.7f7,
```

*Note on `SAME`*: `D4.6f7` repeats `D4.6f1` (cybernetics definition), and `D4.7f7` repeats `D4.7f1` (rational agents definition).

---

# D15 — AI at the bank: where it helps, where it may harm (`D4.3`, `D4.4`, `D4.10`)

## 1. Goal & Opening

- **Goal**: Apply AI across core banking functions (credit, fraud/AML, robo-advisory, chatbots, EWS/RegTech/SupTech), map AI's future horizons (ANI/AGI/ASI, Agentic/Edge AI, EU AI Act), and enforce RBI's FREE-AI (Aug 2025) & RAAI Guidance (Dec 2026) and AI ethics rules.
- **Opening (from `story.md`)**: Back at Mandovi Bank, Swathi answers her D14 homework with Mr. Ponnappa over Thulir's credit file. "Thulir has ₹6 crore sales, ₹0.50 crore loss, and thin collateral — our old credit checklist rejects it," Swathi says. "If Mandovi Bank uses AI to score Thulir's UPI and GST flows, monitor Early Warning Signals, and advise wealth clients via robo-advisors, where does AI genuinely help us — and where can it land our Board in trouble with RBI?"

## 2. Steps & 3. Depth

1. **Step 1 — Core Banking AI: Credit Scoring, Fraud/AML, Chatbots & EWS (`D4.3f1`, `D4.3f2`, `D4.3f4`, `D4.3f5`)**
   - *Link*: Follow Thulir's account inside Mandovi Bank from loan onboarding to daily monitoring.
   - *Content*:
     - **Credit Underwriting & Alternate Scoring (`D4.3f1`)**: Combines bureau history with alternate data (UPI/GST flows, utility bills, Account Aggregator) to score thin-file MSMEs like Thulir — must stay explainable (no opaque black-box rejections).
     - **Real-Time Fraud & AML/CFT (`D4.3f2`)**: Millisecond scoring of card/UPI/wire transactions; cuts AML false positives (RBI FREE-AI cites AI payment validation cutting account-validation rejections by **15%–20%**; beware *class imbalance* and adversarial drift).
     - **Conversational Banking & Hyper-Personalization (`D4.3f4`)**: 24×7 multilingual chatbots/voicebots (balance checks, card blocks, KYC onboarding; evolved from 1966 ELIZA to modern NLP). RBI FREE-AI notes GenAI could improve Indian banking operations by **up to 46%**. Guard against prompt injection, hallucinations, and data leaks.
     - **Early Warning Signals (EWS), RegTech & SupTech (`D4.3f5`)**: Monitors borrower news, litigation, GST delays, and transaction velocity *before* SMA/NPA. Distinguish **RegTech** (used by **banks** to comply) from **SupTech** (used by **regulators** like RBI/SEBI to supervise).
   - *Depth*: **Asked often** (banking AI & chatbots recalled across 8+ questions) — teach slowly through Swathi's day-to-day desk at Mandovi Bank.
2. **Step 2 — Robo-Advisory & Algorithmic Trading / Treasury (`D4.3f3`, `D4.3f7`)**
   - *Link*: Kabir asks Swathi how Mandovi Bank's wealth desk uses AI for retail investors without a human relationship manager on every trade.
   - *Content*:
     - **Algorithmic Trading & Treasury (`D4.3f3`)**: High-frequency/algo execution, earnings/news sentiment analysis, ALM/liquidity forecasting (risk: correlated algos amplifying flash crashes and herding).
     - **Robo-Advisors (`D4.3f7`)** — **Six Core Automated Functions** (memory hook **P-A-S-E-R-T**: **P**rofiling, **A**llocation, **S**election, **E**xecution, **R**ebalancing, **T**ax-loss harvesting): (1) customer profiling, (2) asset allocation, (3) portfolio selection/construction, (4) trade execution, (5) continuous monitoring & automatic portfolio rebalancing, and (6) **tax-loss harvesting** (selling securities at a loss to offset capital gains). Hybrid platforms optionally add human advisors. *(Exam trap distractors: physical in-person meetings, high-frequency crypto mining, and P2P credit scoring are NOT robo-advisory features!)*
   - *Depth*: **Asked often** (Robo-advisor alone is recalled in **7 separate questions**!) — teach slowly and drill P-A-S-E-R-T and the 3 classic distractors.
3. **Step 3 — RBI's AI Governance Standard: FREE-AI Report (Aug 2025) & RAAI Guidance (Dec 2026) (`D4.3f6`, `D4.10f10`, `D4.10f11`)**
   - *Link*: Swathi asks: "What exact Indian regulatory framework governs Mandovi Bank's AI models today?"
   - *Content*:
     - **RBI FREE-AI Committee Report (13 August 2025, Chair Dr. Pushpak Bhattacharyya)** (`D4.3f6`): *Framework for Responsible and Ethical Enablement of AI* — **7 Sutras, 6 Strategic Pillars, 26 Recommendations** (including an **AI Innovation Sandbox**). *(Old vs. New: old 2023 CAIIB textbooks had no RBI AI framework; FREE-AI is now the flagship benchmark.)*
     - **RBI RAAI Guidance (10 December 2026)** (`D4.10f10`, `D4.10f11`): *Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector* — adopts the **7 Sutras** as its foundation (complements existing laws; does not replace them):
       1. Trust is the Foundation
       2. People First
       3. Innovation over Restraint / Innovation with Safeguards *(3rd Sutra — pro-innovation with risk-proportionate guardrails!)*
       4. Fairness and Equity
       5. Accountability
       6. Understandable by Design
       7. Safety, Resilience and Sustainability
     - **Scope & Non-Transferable Liability (`D4.10f11`)**: Covers **every entity in the AI chain** (regulated entities, fintechs, tech providers, AI model makers) and **all AI** (statistical models to GenAI/Agentic AI) proportionate to risk. **Responsibility for a decision is NEVER passed to the AI system or to an outside vendor** — the bank's Board and management stay legally liable.
   - *Depth*: **Asked often** — teach slowly; explicitly distinguish **FREE-AI** (the Aug 2025 Committee Report) from **RAAI** (the Dec 2026 Guidance).
4. **Step 4 — Future of AI: Capability Horizons, Agentic/Edge/Quantum AI & Global Law (`D4.4f1`, `D4.4f2`, `D4.4f3`, `D4.4f4`, `D4.4f5`, `D4.4f6`)**
   - *Link*: Mr. Ponnappa zooms out: "Where is AI headed over the next five years, and how does the world regulate it?"
   - *Content*:
     - **Three Capability Horizons (`D4.4f1`)**: **ANI (Narrow/Weak AI)** = today's reality (including current LLMs & multimodal models!); **AGI (Strong AI)** = theoretical human-level adaptability (Searle 1980: Weak = useful simulation, Strong = actual mind); **ASI** = superintelligence.
     - **Next Wave (`D4.4f2`, `D4.4f3`, `D4.4f5`)**: **Agentic AI** (multi-step planning + API/tool calls; WEF 2025 projects ₹8 lakh crore / \$97B financial-sector AI spend by 2027), **Multimodal & Edge AI** (runs on smartphones/Thulir's dryer itself for low latency & on-device privacy), **Quantum ML**, **IndiaAI Mission** (sovereign GPUs, indigenous foundation models). Workforce shifts toward human-AI collaboration & governance roles.
     - **Global Regulation & Alignment (`D4.4f4`, `D4.4f6`)**: **EU AI Act (2024)** — world's first binding AI law with **4 risk tiers**: Unacceptable (banned), **High-Risk** (includes **credit scoring** & biometric ID), Limited-Risk (transparency), Minimal-Risk. **Singularity & Alignment** (Good, Vinge, Bostrom's Orthogonality Thesis, *Paperclip Maximizer* thought experiment).
   - *Depth*: **Asked once / syllabus core** — concise cards on ANI vs. AGI/ASI, EU AI Act 4 tiers, and Edge/Agentic AI.
5. **Step 5 — Where AI May Harm: Bias, Privacy/DPDP, Drift, Deepfakes, Hallucinations & Moral Agency (`D4.10f1`, `D4.10f2`, `D4.10f3`, `D4.10f5`, `D4.10f6`, `D4.10f8`, `D4.10f9`, `D4.10f4`)**
   - *Link*: Swathi closes the file with the five operational risks that can break a bank's AI system after launch.
   - *Content*:
     - **Algorithmic & Proxy Bias (`D4.10f1`)**: Deleting "gender" or "caste" does NOT remove bias if **proxy variables** (PIN code, spending patterns) correlate with them — requires fairness audits and disparate-impact testing.
     - **Opacity & Vendor Accountability (`D4.10f2`)**: "Many hands" accountability gap — banks cannot outsource liability to vendors.
     - **Privacy, DPDP Act 2023 & Data Minimisation (`D4.10f3`, `D4.10f8`)**: **Data Minimisation** = collect/retain ONLY minimum personal data strictly needed (not "just in case"). Tools: Differential Privacy, Federated Learning; beware re-identification of anonymized data and dark patterns.
     - **Model / Concept Drift (`D4.10f9`)**: Predictive accuracy degrades over time as borrower behavior shifts — requires continuous drift monitoring, not one-time validation.
     - **Deepfakes, Hallucinations & Ethics (`D4.10f5`, `D4.10f6`, `D4.10f4`)**: Synthetic voice/video fraud (counter with liveness detection & voice anti-spoofing); **hallucinations** (confident false GenAI outputs — never use unverified for credit/legal calls); **James Moor's 4 Moral Agency Tiers** (Ethical Impact, Implicit, Explicit, **Full Ethical Agents = humans only, NOT current AI**); global norms: OECD AI Principles (2019/2024), UNESCO (2021), EU AI Act (2024), RBI FREE-AI (2025).
   - *Depth*: **Asked once / syllabus core** — sharp risk checklist anchored to Mandovi Bank's credit & fraud desks.

## 4. Confusions (5 Pairs)

1. **RegTech vs. SupTech**: *Test* — **RegTech** is used by **banks** to comply with rules; **SupTech** is used by **regulators** (RBI/SEBI) to supervise banks.
2. **RBI FREE-AI vs. RBI RAAI Guidance**: *Test* — **FREE-AI** (13 Aug 2025, Dr. Pushpak Bhattacharyya) is the **Committee Report** (7 Sutras, 6 Pillars, 26 Recommendations); **RAAI** (10 Dec 2026) is RBI's **Guidance** adopting the 7 Sutras across the entire AI chain.
3. **Robo-Advisory Real Features vs. Exam Distractors**: *Test* — Real = P-A-S-E-R-T (profiling, allocation, selection, execution, rebalancing, **tax-loss harvesting**); Distractors = physical meetings, crypto mining, P2P credit scoring.
4. **Current LLMs (ANI) vs. AGI / ASI**: *Test* — Even the most advanced LLMs and multimodal systems today are **Narrow/Weak AI (ANI)**, NOT AGI or ASI.
5. **Removing Protected Columns vs. Proxy Bias (and Explicit vs. Full Ethical Agent)**: *Test* — Dropping gender/caste still leaks bias via PIN-code proxies; **Full Ethical Agent** = sentient humans only, NEVER current AI.

## 5. Mind Map

- **Centre**: AI in Banking, Future & Ethics
  - **Banking Uses**
    - Alternate credit (UPI/GST/AA)
    - Fraud/AML (15–20% less reject)
    - Chatbots (up to 46% ops)
    - EWS; RegTech vs SupTech
    - Robo-advisor (P-A-S-E-R-T)
  - **RBI Governance**
    - FREE-AI (13 Aug 2025)
    - 7 Sutras, 6 Pillars, 26 Recs
    - RAAI Guidance (10 Dec 2026)
    - Board liable, never vendor
  - **Future Horizons**
    - ANI (today) vs AGI / ASI
    - Agentic, Edge, Quantum AI
    - EU AI Act (Credit = High-Risk)
    - Alignment (Paperclip Maximizer)
  - **Risks & Ethics**
    - Proxy bias (PIN codes)
    - Data minimisation (DPDP 2023)
    - Model / Concept drift
    - Deepfakes & hallucinations
    - Moor's 4 tiers (Humans = Full)

## 6. Sums

D15 is conceptual, regulatory, and architectural (no standalone mathematical formula in `D15_facts.csv`). One quick percentage-impact sanity check from RBI FREE-AI (`D4.3f2`) is shown on screen:

- **Sanity Check (Payment Validation Improvement)**: *Question*: If a bank sees 1,000 failed payment account validations per day and AI validation cuts rejections by 20% (`D4.3f2`), how many rejections remain? *(Pause)* Basic calculator: `1000 × 20 % = 200`; `1000 − 200 = 800`. *Answer*: **800 rejections** (200 prevented). *Second check*: `1000 × 0.80 = 800`.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Jaipur Jan-Seva Small Finance Bank Limited (Jaipur, Rajasthan)

**Jaipur Jan-Seva Small Finance Bank Limited** (Chief Risk Officer **Devendra Rathore**, Head of Digital Banking **Sunita Khandelwal**) launches two AI systems built by an external fintech vendor: (1) an alternate credit-scoring model using UPI/GST flows and PIN-code data (after removing the "gender" column) that has not been re-validated for 18 months despite rising defaults, and (2) an automated wealth-management **robo-advisor** performing client profiling, asset allocation, automatic rebalancing, and selling loss-making securities to offset capital gains. When a rejected borrower challenges an opaque denial, Sunita replies that "the outside AI vendor is legally responsible, not the bank." Separately, the bank collects borrowers' full social-media contact lists "just in case future AI models need them."

**Questions (1 mark each)**:

1. Identify the sixth automated robo-advisory function described ("selling loss-making securities to offset capital gains"), and state whether in-person branch meetings are a core robo-advisory feature.
   - *Answer*: **Tax-loss harvesting**. No — physical in-person meetings are NOT a core automated robo-advisory feature (though hybrid platforms may offer optional human access).
2. Does removing the "gender" column guarantee a bias-free credit model when PIN-code data remains? What risk arises from leaving the model unmonitored for 18 months?
   - *Answer*: **No** — PIN codes can act as correlated **proxy variables** causing algorithmic bias. Leaving the model unmonitored creates **Model / Concept Drift** (accuracy degradation as borrower behaviour shifts).
3. Evaluate Sunita's claim that the outside AI vendor bears legal responsibility for the credit denial under RBI's RAAI Guidance (10 December 2026) and FREE-AI framework.
   - *Answer*: **Incorrect.** Under RBI's RAAI Guidance (Dec 2026) and FREE-AI (Aug 2025), responsibility for a decision is **never passed to the AI system or an outside supplier** — the regulated bank's Board and management remain legally accountable, and opaque rejections violate the **"Understandable by Design"** sutra.
4. Which privacy principle is violated by collecting borrowers' full social-media contact lists "just in case"?
   - *Answer*: **Data Minimisation** (collect and retain only the minimum personal data strictly necessary for the stated purpose, aligned with India's DPDP Act, 2023).
5. Under the EU AI Act (2024), which risk tier applies to AI credit scoring?
   - *Answer*: **High-Risk AI** (subject to strict compliance, explainability, and oversight).

### 5 Past-Exam Style Questions (Untouched Points)

1. **RegTech vs. SupTech**: Distinguish RegTech from SupTech in Indian banking.
   - *Answer*: **RegTech** is technology used by **banks/regulated entities** to automate regulatory compliance and reporting; **SupTech** is technology used by **supervisors/regulators** (such as RBI or SEBI) for supervisory analytics.
2. **RBI FREE-AI Structure**: Who chaired the RBI FREE-AI Committee (13 August 2025), and how many Sutras, Strategic Pillars, and Recommendations did it propose?
   - *Answer*: Chaired by **Dr. Pushpak Bhattacharyya**; **7 Sutras, 6 Strategic Pillars, and 26 Recommendations** (including an AI Innovation Sandbox).
3. **Capability Classification**: Are modern Large Language Models (LLMs) classified as Artificial General Intelligence (AGI)?
   - *Answer*: **No** — current LLMs and multimodal models are still advanced **Narrow/Weak AI (ANI)**; AGI and ASI remain theoretical.
4. **Edge AI Benefit**: What are the two main operational advantages of running Edge AI directly on smartphones or IoT devices?
   - *Answer*: **Low latency** (less cloud bandwidth/delay) and stronger **privacy** (sensitive personal/biometric data stays on-device).
5. **Moral Agency Tiers**: Under James Moor's four tiers of ethical agents, can a rule-following AI system be classified as a "Full Ethical Agent"?
   - *Answer*: **No** — a rule-following AI is at most an *Explicit Ethical Agent*; **Full Ethical Agents** (requiring consciousness and free will) are **humans only**.

## 8. Homework

- **Question**: Suppose Thulir deploys 1,000 solar dryers across Tamil Nadu and Andhra Pradesh, each streaming temperature, humidity, and crop images every minute — how do Yazhini and Kabir store, clean, and analyze that flood of Big Data? *(Answered inside D16's opening story.)*

## Machine-Check CSV (D15)

```
lesson,step,fids,qids
D15,1,D4.3f1 D4.3f2 D4.3f4 D4.3f5,D4.2-13 D4.2-15 D4.2-18 D4.2-19 D4.3-2 D4.3-4 D4.3-6 D4.3-7
D15,2,D4.3f3 D4.3f7,D4.2-21 D4.3-1 D4.3-3 D4.3-5 D4.3-8 D4.3-9 D4.9-7
D15,3,D4.3f6 D4.10f10 D4.10f11,
D15,4,D4.4f1 D4.4f2 D4.4f3 D4.4f4 D4.4f5 D4.4f6,
D15,5,D4.10f1 D4.10f2 D4.10f3 D4.10f4 D4.10f5 D4.10f6 D4.10f8 D4.10f9,
D15,SAME,D4.10f7,
```

*Note on `SAME`*: `D4.10f7` repeats the distributed accountability and RBI FREE-AI principles covered in `D4.10f2`, `D4.10f10`, and `D4.10f11`.

---

## Closing Notes (D13, D14 & D15)

### NUMBERS WE ADDED (for reuse in D16–D26)

- **D13 — Thulir Dryers Camera Prototype** (illustrative AI figures, keeping `story.md`'s sales ₹6 cr, loss ₹0.50 cr, 10 lakh shares, ₹10 cr raise untouched): Single-neuron example (\$x_1 = 0.8, w_1 = 2.0; x_2 = 0.5, w_2 = -1.0; b = -0.3 \rightarrow z = 0.8\$); mini dense network 4–5–2 (37 trainable parameters).
- **D14 — Thulir Camera Validation & Mould-Alert Illustration**: 100 chilli-batch confusion matrix (\$TP = 40, FP = 10, FN = 5, TN = 45 \rightarrow\$ Precision 80%, Recall 88.89%); Bayes' mould-alert base rate 5% (\$P(B|A) = 0.90, P(B|\neg A) = 0.10 \rightarrow P(A|B) = 32.14%\$).
- **D15 — Mandovi Bank Validation Sanity Check**: 1,000 daily failed payment validations reduced by 20% to 800 (illustrating RBI FREE-AI's 15%–20% range).

### Forward-Dependency & Class Load Notes

- **Need something taught later?** None of D13, D14, or D15 depends on later classes; D13 previews financial trading briefly (`D4.2-2`, `D4.2-8`), which D15 completes in full, and D15's homework hands off cleanly to Big Data & Analytics in **D16**.
- **Too full or too thin?** **D13** (28 facts, 6 steps) and **D15** (24 facts, 5 steps) are well-balanced; **D14** (32 facts, 6 steps across cybernetics, agents, robotics, and AI tools) is dense though under 35 facts — if recording runs long, split cleanly at **Steps 1–3 (Control, Agents & Robotics, 20 facts)** and **Steps 4–6 (AI Tools, Pipelines & Metrics, 12 facts)**.
