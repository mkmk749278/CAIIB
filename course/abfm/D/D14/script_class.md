# D14 · "The Hand That Couldn't Hold an Onion" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 5 r3: 9 / 9 / 9.5 / 9.5 · Gemini 3 r4: 8 / 8.5 / 9 / 8.5 · Gemini 2 r5: 9 / 9 / 9 / 9; their points mended
- Syllabus: D4.6, D4.7, D4.8 — control theory and cybernetics; intelligent agents; robotics.
- Rule / Edition note (opening card): "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026".
- Story: Thulir Dryers, Coimbatore: Yazhini (she); Kabir (he); Mr. Ponnappa (he); Swathi of Mandovi Bank (she); see `story_D.md` and `D_status.md`.
- Figures: warm-up network 5–4–1 = 29; dryer set at 55 degrees; 6 degrees of freedom; Wiener 1948. Case: Hinganghat Bale Works (Vikram, Shalini).
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## Flat onion

N001 · The arm lowers itself over the crate. Two fingers close around an onion, very carefully. Then something cracks, and the onion is flat. That was number fourteen, says Yazhini.
> 1 C: "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026"

N002 · A child of three could do that, says Swathi. Exactly, says Mr. Ponnappa. And a child of three can't play chess. For a machine it's the other way round.
> 1 S: a robot arm with a squashed onion between two fingers

N003 · And your homework. A small network has five inputs, four cells in the middle and one at the end. Every line has a weight, and every cell has one bias. How many weights and biases are there altogether?
> 1 B: "5 × 4 + 4 = ? · 4 × 1 + 1 = ? · sum = ?" · H: 17 s

N004 · Twenty-nine. Twenty-four and five.
> 1 B: "24 + 5 = 29"

N005 · Today the machine gets hands and legs. First, how it keeps itself in order. Then, how it decides. And then, why the onion is flat.
> 1 C: "CONTROL: feedback · AGENTS: who decides? · ROBOTS: see and move"


## The man at the helm

N006 · The dryer should always stay at fifty-five degrees. How does it do that? A small sensor measures. It compares, fifty-two, too cold. The heating goes up. It measures again.
> 2 C: "SENSOR measures → COMPARES with 55° → CONTROLLER → heater up or down → measures again"

N007 · That's a loop. It goes round and round. In the old kitchen in the canteen there's a toaster. It heats for two minutes, whatever happens. Does it look at the bread?
> 2 C: "TOASTER with a 2-minute timer → does it check the bread?" · H: 4 s

N008 · No. It has no loop. That's called open. The dryer has one, so its loop is closed.
> 2 C: "OPEN LOOP: no feedback ( timed toaster ) · CLOSED LOOP: feedback ( dryer, thermostat )"

N009 · In nineteen forty-eight an American wrote a book about such loops, Norbert Wiener. He said, in an animal and in a machine it's the same: control and communication. And he took a word from the Greek, for the man at the helm of a ship. Cybernetics.
> 2 C: "CYBERNETICS: NORBERT WIENER, 1948 · control and COMMUNICATION in animals and machines · Greek: the steersman"

N010 · So has that got something to do with hackers on the internet?
> 2 C: "CYBERNETICS = CYBER SECURITY?" · H: 4 s

N011 · No. That's cyber security. Cybernetics is about steering.
> 2 C: "✗ cybernetics = STEERING by feedback"

N012 · Now a trap with two small words. It gets too hot, so the heating goes down. The feedback works against it. That's called negative. Negative feedback, is that good or bad here?
> 2 C: "NEGATIVE FEEDBACK: works AGAINST the deviation → good or bad?" · H: 5 s

N013 · Good. It keeps things steady.
> 2 C: "✓ STABILISES ( dryer, body heat, a central bank against inflation )"

N014 · And positive? Somebody says, the bank's in trouble. Ten people take out their money. A hundred see the queue and come too. Then a thousand. What does the feedback do here?
> 2 C: "bank run: a queue makes a longer queue = POSITIVE FEEDBACK → does ?" · H: 5 s

N015 · It makes it worse and worse. Positive feedback amplifies.
> 2 C: "POSITIVE FEEDBACK: AMPLIFIES ( bank run, screaming loudspeaker )"

N016 · A loudspeaker whistles, because it hears itself. Your body sweats when it's hot. Which is which?
> 2 C: "loudspeaker whistles = ? · body sweats = ?" · H: 6 s

N017 · Positive, negative.
> 2 C: "POSITIVE · NEGATIVE"

N018 · How does such a controller work in detail? It asks three things. How far off are we now? That's proportional. How long have we been off? That's integral. And how fast is it changing? That's derivative. P-I-D, you find it in every factory.
> 2 C: "PID CONTROLLER: PROPORTIONAL ( now ) · INTEGRAL ( so far ) · DERIVATIVE ( how fast )"

N019 · In your bank there are such loops too. The credit limit goes down as soon as an account goes bad. And if the data arrives late? Then the control loop overcorrects, and the system starts swinging back and forth.
> 2 C: "in BANKS: live credit limits, treasury, automatic orders · late or noisy signals → SWINGS"


## Who's deciding here?

N020 · Up to now it only keeps a temperature. Now the machine has to decide. Whatever sees its surroundings and does something in them is called an agent. It has eyes or sensors for seeing, and hands or motors for acting.
> 3 C: "AGENT: sees by SENSORS · acts by ACTUATORS"

N021 · And when do we call it rational? When it picks the action that should bring the best result, by everything that it can know at that moment. Swathi's fraud program blocks a payment, and it turns out that everything was fine. Was it unreasonable?
> 3 C: "blocked a payment, later found clean → was the agent IRRATIONAL?" · H: 6 s

N022 · Not necessarily. By what it knew, it was right. Rational doesn't mean that it knows everything.
> 3 C: "RATIONAL = best EXPECTED result from what it knows · ✗ not all-knowing"

N023 · Before you build one, you write down four things. What's it judged by? That's performance. Where does it work? The environment. What can it do? The actuators. And what does it see? The sensors. Put those four first letters together and you get P-E-A-S. Peas.
> 3 C: "PEAS: PERFORMANCE measure · ENVIRONMENT · ACTUATORS · SENSORS"

N024 · Take the fraud program. It should catch many thieves and annoy few good customers. That's the P. It sees amount, place and time. It can block, or let through. Which one is block, or let through?
> 3 C: "fraud agent · "block or let through" = P / E / A / S ?" · H: 5 s

N025 · The A, the actuators.
> 3 C: "ACTUATORS"

N026 · And the first letter is the most dangerous. Suppose I tell it only, catch as many as you can. What does it do?
> 3 C: "P = "catch as many as possible" → the agent does ?" · H: 6 s

N027 · It blocks everybody. Then no thief gets through, and no customer either. It does what you measure, not what you mean. That's called reward hacking.
> 3 C: "wrong MEASURE → REWARD HACKING"

N028 · There are five kinds, each a little cleverer. The first one only sees this moment. Too hot, off. It remembers nothing. A simple reflex agent.
> 3 C: "1 SIMPLE REFLEX: only what it sees NOW"

N029 · The second one remembers. A child ran behind the parked bus. I can't see it any more, but it's still there. A model-based agent.
> 3 C: "2 MODEL-BASED: keeps a picture of what it can't see now"

N030 · The third has a goal. Get to the market. Arrived or not arrived. A goal-based agent. The fourth weighs up. Fast, but dangerous, or slower and safe? It gives every route a score. A utility-based agent.
> 3 C: "3 GOAL-BASED: reached or not · 4 UTILITY-BASED: how GOOD is each way?"

N031 · And the fifth gets better from its own mistakes. What would you call that one?
> 3 C: "5 gets better from its own MISTAKES = ?" · H: 5 s

N032 · A learning agent.
> 3 C: "5 LEARNING AGENT"

N033 · A car knows two ways to the station. Both arrive. It takes the one with fewer potholes, although it is four minutes longer. Which kind?
> 3 C: "2 ways both arrive · takes the smoother one → kind ?" · H: 6 s

N034 · It weighs up. Utility-based. For goal-based both would've been equally good.
> 3 C: "UTILITY-BASED"

N035 · The environment an agent works in can also be simple or very hard. In chess you see everything, and nothing moves while you're thinking. In share trading?
> 3 C: "CHESS: all visible, stands still, one move at a time · SHARE MARKET → ?" · H: 6 s

N036 · You see only a part, nothing is quite certain, and everything moves on while you're thinking. That's the hardest kind.
> 3 C: "MARKETS, ROADS: PARTLY visible · chance · always moving · many players"

N037 · And one last word on agents: when do we call an agent autonomous? When it acts by its own experience, and not only by what somebody put into it.
> 3 C: "AUTONOMOUS: behaviour from its OWN experience"


## Eyes and hands

N038 · Now the onion. The machine has to do two things. First see where the onion lies. And then take hold of it. For each there's a word, and exactly these two words are left out in the exam.
> 4 C: "AI uses computer ______ to perceive objects, and ______ to move them"

N039 · You know the first one from last time. Computer? And the second one is the whole field of the machines with arms.
> 4 C: "1 = ? · 2 = ?" · H: 6 s

N040 · Vision, and robotics. That exact fill-in-the-blanks question has come three times in the exam, always with these two gaps.
> 4 C: "COMPUTER VISION · ROBOTICS"

N041 · In the exam question it says, automated production relies on vision to perceive the goods, and on robotics to move them. Same thing. And moving has two sides. Driving the whole machine over there. And gripping something. Now, driving or gripping, which of the two went wrong with the onion?
> 4 C: "MOTION: move itself · MANIPULATION: grip, lift, change something → onion = ?" · H: 5 s

N042 · The gripping. The tool at the end of the arm does that, a gripper, a suction cup or a welding torch. Such a tool is called an end effector.
> 4 C: "MANIPULATION · tool at the end of the arm = END EFFECTOR"

N043 · How many ways can such an arm move? Hold your hand in the air. Forwards and back, left and right, up and down. That's three. And now turn it, in three directions. Together?
> 4 C: "3 ways to SHIFT + 3 ways to TURN = ? DEGREES OF FREEDOM" · H: 5 s

N044 · Six. That's called six degrees of freedom.
> 4 C: "6 DEGREES OF FREEDOM"

N045 · If you know all the angles of the joints, you can easily work out where the hand is. The other way round it's hard, and it's called inverse kinematics. The onion lies there, so at what angles should the joints be set? There are many answers, or none at all.
> 4 C: "angles → hand position = FORWARD, easy · position → angles = INVERSE KINEMATICS, hard"

N046 · Next the machine should drive through the store alone. It's never been there. It has to draw a map, and at the same time know where it is on the map. Like you in a strange town at night. That is called SLAM—simultaneous localisation and mapping.
> 4 C: "SLAM: SIMULTANEOUS LOCALISATION and MAPPING · build the map and find yourself on it, at the same time"

N047 · And there are machines that work right beside people, without a cage. If they touch you, they stop at once. Collaborative robots. In short?
> 4 C: "robot that works safely beside people = ?" · H: 4 s

N048 · Cobots.
> 4 C: "COBOT"

N049 · Why does the machine play chess like a master and crush an onion? A researcher called Moravec wrote that down. What's hard for us is easy for it. What every child can do is hard for it.
> 4 C: "MORAVEC'S PARADOX: hard thinking is easy for machines, simple gripping is hard"


## The robot without arms

N050 · Kabir says, Swathi's bank has robots too, doesn't it? I read that, they've got two hundred bots. Where are they standing?
> 5 C: ""200 bots in the bank" → where do they stand?" · H: 4 s

N051 · Nowhere. They're programs. They copy numbers from one screen to the next, check K-Y-C papers, compare accounts. Robotic process automation, R-P-A.
> 5 C: "ROBOTIC PROCESS AUTOMATION ( RPA ): SOFTWARE that repeats rule-based office steps"

N052 · Does such a program learn, or does it only follow its rules?
> 5 C: "RPA learns by itself?" · H: 4 s

N053 · It only follows its rules, click by click. If a button moves two centimetres, it's lost.
> 5 C: "✗ fixed rules"

N054 · Only when you give it something that learns does it become clever. Hands and brain. Then it's called intelligent automation.
> 5 C: "RPA ( hands ) + AI ( brain ) = INTELLIGENT AUTOMATION"

N055 · A machine lifts sacks. A program copies the numbers from bills into the computer. Which one is R-P-A?
> 5 C: "lifts sacks / types off bills → RPA = ?" · H: 4 s

N056 · The one with the bills.
> 5 C: "the PROGRAM"


## Among the bales

N057 · A case, five marks. In Hinganghat, the Bale Works store cotton. Vikram has small carts that find their own way through the hall. A camera sees torn bales, an arm lifts them out. And in the office, Shalini has a program that copies bill numbers.
> 6 C: "HINGANGHAT BALE WORKS: carts find their way · camera sees torn bales · arm lifts · program copies bill numbers"

N058 · One. What does the machine use to see the bales, and which field lifts them?
> 6 C: "Q1. sees = ? · lifts = ?" · H: 5 s

N059 · Computer vision and robotics.
> 6 C: "COMPUTER VISION · ROBOTICS"

N060 · Two. The carts draw a map and find themselves on it. What's that called?
> 6 C: "Q2. = ?" · H: 4 s

N061 · SLAM.
> 6 C: "SLAM"

N062 · Three. Vikram tells the cart, drive as many rounds as possible. Now it drives round empty all night. What was wrong?
> 6 C: "Q3. measure = "rounds" → drives empty = ?" · H: 6 s

N063 · The measure of performance. It should be bales, not rounds.
> 6 C: "P in PEAS is wrong → REWARD HACKING"

N064 · Four. The hall is kept at sixty percent humidity. A sensor measures, a fan adjusts. What sort of loop, what sort of feedback?
> 6 C: "Q4. loop: OPEN / CLOSED? · feedback: + / −?" · H: 6 s

N065 · Closed, and negative.
> 6 C: "CLOSED LOOP · NEGATIVE FEEDBACK"

N066 · Five. Does Shalini's program get better by itself?
> 6 C: "Q5. = ?" · H: 4 s

N067 · No. That's R-P-A.
> 6 C: "✗ RPA, no learning"


## The quick round

N068 · Arms, angles and bots. Six questions. One. Who founded cybernetics, and in which year?
> 7 C: "Q1. = ?" · H: 4 s

N069 · Norbert Wiener, nineteen forty-eight.
> 7 C: "WIENER, 1948"

N070 · Two. What does the D stand for in P-I-D?
> 7 C: "Q2. = ?" · H: 4 s

N071 · Derivative, how fast it's changing.
> 7 C: "DERIVATIVE"

N072 · Three. The agent that only sees this moment?
> 7 C: "Q3. = ?" · H: 4 s

N073 · Simple reflex.
> 7 C: "SIMPLE REFLEX"

N074 · Four. What does the S stand for in PEAS?
> 7 C: "Q4. = ?" · H: 4 s

N075 · Sensors.
> 7 C: "SENSORS"

N076 · Five. Gripper, suction cup, welding torch, at the end of an arm. What are they called?
> 7 C: "Q5. = the tool at the END of the arm" · H: 5 s

N077 · End effectors.
> 7 C: "END EFFECTOR"

N078 · Six. Chess easy, folding towels hard. Whose paradox?
> 7 C: "Q6. = ?" · H: 4 s

N079 · Moravec's.
> 7 C: "MORAVEC"


## Number fifteen

N080 · Yazhini has stuck a soft sponge on the fingers. While she's doing that, tell me the three parts. How does it stay steady, how does it decide, and how does it grip?
> 8 C: "STEADY → ? · DECIDES → ? · GRIPS → ?" · H: 20 s

N081 · By a loop that works against the mistake. By the best expected result. And by eyes and hands.
> 8 M: "CONTROL: cybernetics, WIENER 1948 · closed loop · negative = steady, positive = runaway · PID | AGENTS: sensors, actuators, rational, PEAS · 5 kinds: reflex, model, goal, utility, learning · wrong measure = reward hacking | ROBOTS: COMPUTER VISION sees, ROBOTICS moves · 6 degrees of freedom · inverse is hard · SLAM · cobot · Moravec | BANK: RPA = software, no learning · + AI = intelligent automation"

N082 · Go through your kitchen today. What has a closed loop, and what's only a toaster?
> 8 C: "Your task: 2 closed loops and 1 open loop at home"

N083 · Number fifteen lies in the crate, whole. They clap. And what's in there now, so that it works? asks Swathi. She'd like to write it into the credit file. Yazhini takes a breath and starts to list, and after the eleventh word Swathi puts her pen down.
> 8 C: "Next time: the TOOLBOX: which tool of AI is for what?"
