# How to write a JAIIB class (every rule was paid for with a class that came back)

**Read `BEFORE_AFTER.md` in this folder first, all pairs. Write the class like its "after" lines from the first word: our first six drafts had every fact and were still a textbook read aloud, and had to be written again. No name of a Direction or Circular in the voice.**

The model is `model_script.md`: fresh listeners scored it 9 for clarity and flow. Copy its form and feel, never its sentences, people or story.
Learner: a new bank officer, often from science or arts, tired, on a phone, first attempt. JAIIB is the first banking exam: **simpler than the model**. Plain warm Indian English.

## Teaching
1. One story carries the class; every idea grows out of the next thing that happens at the desk. Nothing is piled on at the end. An idea first happens to somebody, then gets its name.
2. **One new thing to a line**: one figure, one name or one section. No word limit. No line with a list of four or more; no "First … Second … Third" with three new terms in one line.
3. **After three new things somebody uses them**: a mistake, a customer's question, a sum. Then a check. Then the next three. At least every fourth line somebody speaks, asks or does something.
4. **Why before what.** A figure without its reason is not taught.
5. Every banking or law word gets its plain meaning the moment it comes, with a thing one can see. No short form without its full words the first time. Say what a percentage is a percentage of.
6. Open every part with one line that says why it comes now. Say how many are coming before a list, and number them as they come; announce three, teach three.
7. Asked often = slow, with an example. Asked once = one clear line. Never asked = one line or a card. More than about eight big new ideas = two classes: say so in part 2 and write the first one properly.
8. The three to five things officers mix up are put side by side once, with one question that only the difference can answer. A wrong idea is shown by a person who has it, not by the word "trap".
9. Laws: the name and year once, then a short name. A section number only when past questions ask for it, one in a sentence. Notification numbers never in the voice.
10. Old figures that still stand in options: one short line ("an old book says …; that changed in …").

## Checks and pauses
11. A check stands at the end of an idea, never at the start of a part. **It is never the example just taught**, nor the word just spoken: a small new case in which the learner has to use the rule. The question may not carry its own answer, and nothing near it may give it away.
12. Pauses stand only in the cue: one answer `H: 5 s`, two answers 8 s, a whole list 15 s, a sum 10 to 15 s. The voice never says how many seconds.
13. A sum is asked one part at a time. By ear at most four numbers. Basic calculator only (+ − × ÷ √ %), key presses on the board, solved in two ways.
14. "This has come up in past exams" only where `questions.csv` shows it, at most four times. The words exam, examiner, trap and remember together at most six times.

## The end
15. A 5-mark case in another bank and town, 3 to 5 questions, each with exactly one right answer and, in plain words, why the tempting one is wrong. Then 5 or 6 past-exam style questions. **None of them repeats a check of the class** (same answer for the same reason): list the checks first, then write.
16. The picture of the whole class from memory (`M:` cue holds the full mind map; the voice asks for at most four things and then says them). Then the homework, which the next class answers inside its opening story. Then one last line. Each said once.

## Voice and form
17. Years and numbers in words. The listener hears and may not be looking: never "on your card", "the rest is on the screen", "Option D".
18. No exclamation marks, no "tonight" or "good evening", no lesson codes, no coaching name, no other channel, no human past for the teacher. No "lock in", "master the", "golden rule", "crisp", "seal", "near miss", "wrong key". Never make fun of older staff, women, a region or a community.
19. Every spoken line is `N001 · text`, with one cue under it on its own line: `> 1 C: "a few words"`, the pause inside the cue (`· H: 5 s`). One simple large picture per idea. No tag, bold or bracket inside the voice.
20. Before you save: `python3 script_check.py <your script>` must print PASS. Then read it aloud once as the tired officer, and mend every place where you had to hold four things in your head.

## Learnt from the first blind listeners (24 Dec 2026): each of these cost A01 a point
21. **No echo questions.** If the answer case is the same as the example just taught (a factory, then a rice mill), the listener is not thinking. Teach with one case, ask with a different one that needs the rule.
22. **Ask right after teaching.** The small test of a rule comes directly after that rule, not after two more rules.
23. **The clue comes before the pause.** Never ask about a thing (a Nidhi company) whose key fact comes only in the answer.
24. **A commerce word gets a plain meaning the first time**, five to eight words: paid-up capital, reserves, face value, treasury bill, government security, draft, debtor.
25. **Nobody is named before they walk in**, and no new officer appears without a word about who it is.
26. **A bridge at every turn**: before a new topic, one line says why it comes now, out of what was just said. A sideways topic goes where the story needs it, not where the syllabus lists it.
27. **Two equal figures close together** (25 % deposits, 25 % rural) are kept apart: say one of them in another way ("one in four") or put a scene between.
28. **The section number is said the same way** in teaching, question and recall.
29. **The last recall is one question at a time**, each with its own pause. A sum needs 15 to 20 seconds, a yes / no case 6 to 8.
30. **The closing works without the picture**: whole sentences to a friend, not "one road says".
31. **The last recall does not repeat the exam round before it**: four things from the first half of the class that nobody has asked since.
32. **A check that follows its rule by one line changes the case** (two bad days instead of one, a claim higher than the limit), so that the rule must be used, not echoed.
33. **Case banks, towns and case people are new in every class**: see `greetings.md`; the drafts all chose Hassan, Raghavendra and Lakshmi.

## Found by listeners on 25 Dec 2026
- Do not say "stands" for "is written" ("it stands in Section 45", "on it stands: not transferable"): say "is written", "is in", "is printed". Also not "how is that called", "how much costs", "since two years", "dearer". These sound translated; search for them before a class goes to the listeners.
- The line after the pause must answer the very question ("Is she right?" → "No. ..."), and never "he" for the examiner: say "the examiner". Not "Who breaks it pays", but "Anyone who breaks it pays".
- The voice must SAY every exam term before the quiz asks for it; the card is not enough (netting, privacy, notional pooling, red clause, provision, revision). `taught_check.py <script_class.md>` lists words first spoken in the quiz: read the list before a class goes out.
- A pause needs its question SPOKEN, not only on the card ("Rohini would like seven thousand rupees. Can she have that?"). `pause_check.py` tests it and `queue_listen.sh` refuses a class that fails.
- A number said in advance ("Four cheques were stolen") must match what follows. A legal phrase that the recap asks for ("in good faith and without negligence", "facultative") must be said when it is taught.
- **Gemini 3 is the strictest listener** (A16, 25 Dec: 7 / 6 / 7 / 7 where Gemini 1 gave 7 / 9 / 8 / 9). What it stopped at: a term hinted at but not said ("you know the two Latin words"); a list of conditions without First, Second, Third, Fourth; the Act not named aloud; a word from another trade not explained ("bill"); a total never said (2 + 2 + 2 + 2, but not "eight days") and then asked; small rules at the end without a bridge; the same point asked in the case, in the five questions and again from memory. Ask each point at most twice, and no option that nobody would choose.
- Translated-sounding forms that listeners marked on 25 Dec: "How many days has the bank?" (does the bank have), "somebody shall do" (is to / will), "stands first" (is the first holder), "has much money", "the deposit is ready" (matures), "my code" (OTP), "Who of the two" (which), "mother company" (parent), "takes him eighteen rupees" (charges). Houses are mortgaged, not pledged.
- **Speak the official name of a thing once in the lesson, beside the story word** (25 Dec: A21 taught "the tea round" and then quizzed "Branch Level Committee"; A20b never named the Financial Inclusion Index).
- **No home-made word for an exam word** (25 Dec, B07b: "mark" for a credit rating, "share funds" for equity mutual funds, "one week" for seven working days). Explain a word such as depository or partly paid in half a sentence the first time. Never "you remember" for something this learner may not have heard.
- **A Section number asked in the quiz is spoken in the lesson first** (25 Dec, B08: 148 and 182 were only on the cards). `taught_check.py` lists such numbers; read its list for every new class and fix it before the class goes to a listener.
- **The case begins with half a sentence that the learner now tries it in another branch**, in new words each time.
- **"What percentage?", never "Which per cent?"**; "is not a consumer", never "is none"; "in force since", never "works since"; "worth forty lakh", never "for forty lakh" (25 Dec, Gemini 5).
- **A rule that a case or quiz question needs is spoken in the lesson, never only on its card** (25 Dec, B17b: "service bills cannot be rediscounted" was only on the card). Before a class goes out, take each question of the case and point to the spoken line that answers it. When the point of view turns (we sell a bill, then we buy one), say so.
- **Say how a count begins before you ask for its end** (25 Dec, B16c: "five banking days" was taught, but not that the day of arrival does not count; a careful listener answered Friday). And a paper that the quiz names (bill of exchange, packing list) gets its name when it is taken out of the envelope, not only on the card.
- **Every class introduces Gowri once as the manager** (25 Dec, B18b lost a point: "a sudden new name"): "our manager Gowri" at the first mention. People who come from an earlier class (Farhana, Shalini) get one word about who they are.
- Interest is "calculated", not "counted"; the power fails, not "the light goes"; "a group got three per cent back", not "one got".
- **Search every new class for four translated forms before it goes out** (25 Dec, found in 40 classes at once): "Who breaks it, pays" (say "Anyone who breaks it pays"); "one must / one can / one gets" (say "you must"); "a company that is no bank", "Which one is no X?" (say "not a bank", "Which one is not an X?"); "How is this called?" (say "What is this called?").
