# ABM · D14 · Banking and Cyber Frauds

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, every point fixed · before that: c2 (23 Dec 2026): past-question gaps filled, mind map added · c1 was · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_D14_r1.md`), corrected by Claude; sums and rules checked · blind listening r1: 7 / 9 / 9 / 9, fixed; r2: 7 / 8 / 7 / 8, fixed; r3: 9 / 9 / 9 / 9 · second listen before recording, 27 Dec 2026, r7: 8.5 / 8 / 9 / 8.5, mended
- 2026-12-23: past-question gaps filled (zero-miss check); not locked until the re-check passes.
- Syllabus: D7.4 banking and cyber frauds: attacks on people, on the way and on machines; what bank and customer do. Facts with opened sources: `gemini_ABM_SCRIPT_D14_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module D · May / June 2027".
- Story: see story_D.md; case: Dhansiri Bank, Silchar (private): Tripti, Partha.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · A young man puts a new phone on the counter. It is real, it works, and he got it cheap, twenty thousand rupees. But this morning the police called him. Somebody else paid for this phone, they said, and that somebody knows nothing about it.

> 1 C: "A cheap phone · ₹20,000 · paid by a stranger?"

N002 · His name is Bikram, and he has done nothing wrong. Last time I asked you, how can somebody reach your money without a pen and without a counter? Here is one way. Can you guess what happened?

> 1 C: "How did a stranger pay for Bikram's phone?" · H: 6 s

N003 · There was a false shop on the internet. Bikram paid twenty thousand there. The thief kept the money, went to a real shop, and bought the phone with the stolen card of a third person. The real shop sent it to Bikram.

> 1 C: "False shop → takes ₹20,000 · buys from a real shop with a stolen card → phone to Bikram"

N004 · Three sides, the buyer, the real shop, and the owner of the card. That is why it is called triangulation. In the exam you get such a story, and four names below it. So today we do it like that. First the story, then the name.

> 1 C: "Triangulation fraud · first the story, then the name"

N005 · And there are only three doors for a thief. The person, the way, and the machine.

> 1 C: "Three doors: person · way · machine"

N005a · One name stands above all the others. A cyber attack is every attempt, through a computer or a network, to steal data, to spy on it, to damage it or to destroy it.

> 1 C: "Cyber attack: steal · spy · damage · destroy data"

## The first door, the person

N006 · The easiest door is you. Why break a lock, when somebody opens it for you? All tricks of this kind together are called social engineering.

> 1 C: "Social engineering: tricking people into giving secrets or money"

N007 · An email comes, it looks like your bank, and it wants your password on a page that is also false. This is phishing. Like fishing with a net, and somebody always bites.

> 1 C: "Phishing: false email or website"

N008 · The same trick as an SMS is smishing. And as a call, with a friendly voice, it is vishing. Listen to the first letters. S for SMS, V for voice.

> 1 C: "Smishing: SMS · Vishing: voice call"

N009 · With a net you catch anybody. But this thief wants only one person, and he takes his time. He writes to Tenzin. He knows his name, his branch, and even his boss. What do we call that?

> 1 C: "One person, by name, with details?" · H: 5 s

N010 · Spear phishing. One spear, for one fish. And if he hunts the very big fish, the head of the bank, it is whaling.

> 1 C: "Spear phishing: one chosen person · Whaling: top executives"

N011 · Try one. A woman gets a call. I am from your card department, there is a penalty, tell me the OTP quickly. Which name?

> 1 C: "'Tell me the OTP quickly.'" · H: 5 s

N012 · Vishing. And did you hear the word quickly? They always want you to hurry, so that you do not think.

> 1 C: "Vishing · false urgency"

N013 · Here is another trick at this door. Somebody shows you a QR code and says, scan it, enter your PIN, and you will receive money. Is that possible?

> 1 C: "'Scan and enter your PIN to receive money.'" · H: 4 s

N014 · Never. A PIN is only for paying.

> 1 C: "PIN = money goes out"

N014a · And some thieves simply guess. A program tries thousands of passwords in a minute, until one opens the door. This is a password attack. If they try every possible combination, it is called brute force.

> 1 C: "Password attack · brute force = every combination"

N014b · And if somebody collects your PAN, your photo and your birthday, and opens a loan in your name, he has stolen more than money. He has stolen you. Identity theft.

> 1 C: "Identity theft: your KYC details used in your name"

## The second door, the way

N015 · Now a careful customer. She never gives anything away. So the thief does not go to her. He waits somewhere on the way between her and the bank.

> 1 C: "The careful customer: attack the way"

N016 · He can put on a mask. A call shows the name of your bank, and it is not your bank. A false number, a false address, a false website. This is spoofing.

> 1 C: "Spoofing: a false identity (number, address, website)"

N017 · Or he sits down in the middle, between you and the bank, and listens to both sides. That is the man in the middle.

> 1 C: "Man-in-the-middle"

N018 · And from there he can do something worse. You have already logged in, the door is open. He takes over your place, puts his own address where yours was, and goes on as if he were you. This is session hijacking.

> 1 C: "Session hijacking: takes over a live, logged-in session (for example, by replacing the client's IP address)"

N019 · So what is the difference between spoofing and session hijacking?

> 1 C: "Spoofing vs session hijacking?" · H: 7 s

N020 · Spoofing is a false face at the door. In session hijacking the door is already open, and he takes your chair.

> 1 C: "False identity · stolen live session"

N021 · Some thieves want your phone number. They go to the phone company with your papers and say, I have lost my SIM. They get a new one, with your number. What will you notice first?

> 1 C: "A second SIM with your number: what do you notice?" · H: 6 s

N022 · Your phone goes silent. No network, although everybody around you has it. And every OTP goes to him now. This is SIM swapping, or SIM cloning.

> 1 C: "SIM swap / SIM cloning: sudden loss of network"

N023 · Others want your card, but not in your pocket. They fix a small reader on the ATM, and it copies the strip on the back. A tiny camera watches your fingers. That is skimming.

> 1 C: "Skimming: device on the ATM or card machine copies the card + camera for the PIN"

N024 · And at the airport there is a free charging point. You plug in your phone, and along with the power a thief comes in through the cable. It has a funny name, juice jacking.

> 1 C: "Juice jacking: tampered public USB charging port"

N025 · Then there is one who does not want to come in at all. He sends thousands of computers to the bank's website at the same moment, until the site crashes, and no customer gets through. Its name is long, Distributed Denial of Service, DDoS.

> 1 C: "DDoS: many machines flood a server until it stops"

## The third door, the machine

N026 · Come with me to the server room. It is cold here, and it hums. The people here fear one word, malware, bad software. There are many kinds. Do not learn how they are built, only ask, what does it do?

> 1 C: "Malware: ask only what it does"

N027 · The first one brings a present. A nice free game, or a tool. Inside sits something else, and it opens the back door. In an old story, soldiers came into a city in this way. What is it called?

> 1 C: "A gift with something inside" · H: 5 s

N028 · The Trojan, like the wooden horse of Troy. It does not copy itself from computer to computer, that is a worm. A Trojan waits until you invite it in.

> 1 C: "Trojan: pretends to be useful software · Worm: spreads by itself"

N028a · And a virus? It needs a carrier. It sticks to another file, and it wakes up when you open that file. The worm needs nobody, it walks alone.

> 1 C: "Virus: attached to a file · Worm: spreads by itself · Trojan: comes as a present"

N028b · And sometimes you only open a bad web page, you click on nothing, and it is already on your machine. That is called drive-by downloading.

> 1 C: "Drive-by download: visiting the page is enough"

N029 · Now the next one on our list. It breaks nothing. It only watches, and writes down every key that you press. Spyware.

> 1 C: "Spyware: watches secretly · keylogger"

N030 · The third one locks all your files, and then a letter comes. Pay, and you get the key. Ransomware. This is the one that has come up most in past exams.

> 1 C: "Ransomware: locks (encrypts) files, demands money"

N031 · What helps against ransomware? Copies of all your data, kept somewhere else, and tested. Updates on time. One thing never helps, and a past question had it in the list. Clicking on the link in a strange email, just to test it.

> 1 C: "Helps: separate, tested backups · timely patches · Never: click a link in an unsolicited email"

N032 · And the last threat is the quiet one. He gets into the network of the bank, and stays for months. Nobody hears him. He takes a little every day. Advanced Persistent Threat, APT.

> 1 C: "APT, Advanced Persistent Threat: hidden, patient, long-term"

N033 · An exam statement says, an APT hits at once, makes a lot of noise, and is gone again. True?

> 1 C: "'An APT causes immediate, short disruption.' True?" · H: 5 s

N034 · False. It is persistent, it stays. The noisy one is the DDoS.

> 1 C: "APT: quiet and long · DDoS: loud and at once"

N035 · All three doors are full now. In the exam you may still meet four rare names, and it is enough to hear them once. Pharming, you type the right address and still land on a false page. Malvertising, the poison is in an advertisement. Sniffing, somebody reads the data while it travels. And zero-day, a hole in a program that even its maker does not know yet.

> 1 C: "Pharming · Malvertising · Sniffing · Zero-day"

## Who guards the doors?

N036 · Tenzin asks, and what does the bank do all day against this? A lot. Since July twenty twenty-six RBI has one big rule book for it.

> 1 C: "RBI Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions, 2026"

N037 · It begins at the top. The Board has a committee for IT, and an independent director who really understands computers leads it. It meets every quarter.

> 1 C: "IT Strategy Committee of the Board: independent director in the chair · at least quarterly"

N038 · Then there is one person who guards everything, the Chief Information Security Officer, the CISO. In an earlier class we saw the compliance officer, who must be free of the business. Now guess. Can the CISO have sales targets? And can the CISO report to the head of IT?

> 1 C: "CISO: business targets? · reports to the head of IT?" · H: 9 s

N039 · No, and no. It is the same idea as in compliance. Who guards must not sell, and must not work for the one that he guards.

> 1 C: "CISO: no business targets · no direct reporting to the head of IT"

N040 · The bank also tests its own walls by attacking itself. Every six months it looks for holes in its most important systems, this is the vulnerability assessment. And once a year friendly hackers really try to get in, this is the penetration test.

> 1 C: "Critical systems: vulnerability assessment every 6 months · penetration test every 12 months"

N041 · And if it still happens, one night, at two? Then a very short clock runs. Within six hours the bank must report it to RBI, on the platform DAKSH. The national computer emergency team, CERT-In, must be told as well.

> 1 C: "Cyber incident: report to RBI on DAKSH within 6 hours of detection · notify CERT-In"

N041c · For CERT-In the clock is also six hours. And it wants one more thing. The bank must keep the logs of its computers for a hundred and eighty days, and it must keep them in India.

> 1 C: "CERT-In: report within 6 hours · logs kept 180 days, in India"

N041a · The exam sometimes asks about the bank's own plans too. Say the bank wants to start a new loan app. Which risks come with it? People who do not pay back, that is credit risk. A system that fails, or a hacker, that is operational risk.

> 1 C: "New loan app: credit · operational and cyber · liquidity · market · strategic · fraud"

N041b · Too many loans at the same time, and no cash left, that is liquidity risk. And if nobody wants the app, it was the wrong road from the beginning. That is strategic risk.

> 1 C: add "no cash → liquidity · wrong idea → strategic"

N041d · And one more, if prices move against the bank, interest rates for example. That is market risk. In the past paper the answer was, all of these.

> 1 C: "Credit, operational, liquidity, strategic, market: all of these"

N042 · So much for the bank. And what about you, when you are the customer? No link from a stranger. No OTP and no PIN to anybody. And if your money goes, block the card and call nineteen thirty. The faster you call, the better the chance that the money can still be stopped.

> 1 C: "Customer: block the card · call 1930 or cybercrime.gov.in at once"

N043 · One more warning, for your children too. Somebody offers you a small commission for letting his money pass through your account. Say no. You would be a money mule, and the police come to you first.

> 1 C: "Money mule: lends an account for stolen money"

N044 · Two numbers, quickly. How often is the vulnerability assessment? And after an attack, how many hours does the bank have to tell RBI?

> 1 C: "Every ? months · within ? hours" · H: 9 s

N045 · Six months, and six hours.

> 1 C: "6 months · 6 hours"

## A bad Friday in Silchar

N046 · Now you sit at the desk, and I only tell the story. We are at Dhansiri Bank in Silchar, on a Friday afternoon.

> 1 C: "Case · Dhansiri Bank, Silchar"

N047 · Tripti gets an SMS. Your account closes in two hours, click here. She clicks, and types in her login. What was that?

> 1 C: "1. SMS + link + login" · H: 5 s

N048 · Smishing.

> 1 C: "Smishing"

N049 · An hour later her phone has no network any more, and four and a half lakh rupees leave her account. How did they get the OTP?

> 1 C: "2. No network · ₹4.5 lakh gone" · H: 6 s

N050 · With a second SIM. SIM swapping.

> 1 C: "SIM swap"

N051 · She wants to look at her account from another computer, but the bank's website is dead. Thousands of machines call it at the same time. Is this an APT?

> 1 C: "3. Website flooded: APT?" · H: 5 s

N052 · No, a DDoS. An APT would not make a sound.

> 1 C: "DDoS"

N053 · In the back office Partha opens an email. New salary list. He clicks on it, and all files are locked. On his screen there is a price. And this one?

> 1 C: "4. Files locked, a price on the screen" · H: 6 s

N054 · Ransomware.

> 1 C: "Ransomware"

## The three doors, once more

N055 · Close the three doors with me. Who comes through the person? Who waits on the way? And who sits in the machine? Say as many names as you can.

> 1 C: "Person: ? · Way: ? · Machine: ?" · H: 20 s

N056 · Through the person come phishing, smishing, vishing and spear phishing. On the way wait spoofing, session hijacking, SIM swapping, skimming and DDoS.

> 1 C: "Person: phishing, smishing, vishing, spear phishing, whaling · Way: spoofing, session hijacking, SIM swap, skimming, DDoS"

N056b · And in the machine sit the Trojan, spyware, ransomware, and the quiet APT. If you found more than ten, you are ready for this topic.

> 1 C: "Machine: Trojan · spyware · ransomware · APT"

N056c · So your picture is easy today. A house with three doors. On each door you hang the names, with the weapon beside it. And on the roof sits the guard, the CISO, with three numbers on his cap. Every six months, once a year, six hours.

> 1 M: house · door 1 "Person: phishing, smishing, vishing, spear" · door 2 "Way: spoofing, hijacking, SIM swap, skimming, DDoS" · door 3 "Machine: Trojan, spyware, ransomware, APT" · roof "CISO: VA 6 months · PT yearly · RBI 6 hours"

N057 · And now something for tonight. The thief is gone, and so is the money. The bank has found it out. Who must be told, and how fast?

> 1 C: "The money is gone: who must be told, and how fast?"

N058 · Bikram's phone stays with the police for now. He goes home with an old one that has real buttons, and says it is not so bad. Put yours away too, and charge it with your own plug.

> 1 C: "Next: the road of one fraud"
