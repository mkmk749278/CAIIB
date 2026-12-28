Listener: Gemini 2 · Model: not known

### 1. My diary

**C01 — The Day the Screens Went Black**
An hour later I still remember the evolution of bank computerisation (Rangarajan Committees, standalone counter machines, branch automation, and finally Core Banking Solutions where the customer belongs to the bank rather than one branch), plus the central Data Centre and Disaster Recovery site in a different seismic zone. My mind wandered at N001 ("The transformer has burnt, all of Hosapete is dark") and N059 (Meenal explaining her work to a school class in Samudrapur) because the dramatic blackout framing took too long to get to the syllabus. I had to replay the part comparing the stages of mechanisation because the mind map uses acronyms (`MICR`, `ALPM`, `TBA`, `CBS`, `DC + DR`) that weren't all spelled out cleanly in the voice. At the end I felt good about the history, but annoyed that the mind map cut off at `Finacle, BaNCS, Flexcube · ]`.

**C01b — One Zero Too Many**
An hour later I still remember maker-checker dual control, exception reports, audit trails, and how CBS enforces limits and process redesign so one typing slip (₹5 lakh instead of ₹50,000) does not silently pass. My mind wandered at N001 ("Ten to five. Keerthana's finger is over the last key") and N056 ("Now you are the guard, in another town"). I had to check the mind map twice because it prints `BPR` without the voice ever naming that acronym. At the end I felt confident on CBS controls and operational risk, though the closing joke from Somashekhar ("Five lakh would have been fine too") felt cheap.

**C02 — The Cupboard with the Blinking Lights**
An hour later I still have the difference between a hub (broadcasts to everyone), a switch (sends only to the right port using MAC/card address), a router (connects networks and chooses the path outside the branch), and network interface cards. My mind wandered at N055 ("where Komal of Jamb Commercial Bank waits for a technician who does not come"). I had to pause and re-check the mind map because it prints `half-duplex` even though half-duplex is not actually taught until the next part in C03. At the end I felt clear on basic networking hardware, even though Thimmaiah's monologue recap and Gowri locking Praveen's screwdriver in the vault felt like a sitcom.

**C02b — Eight Children and a Ball of String**
An hour later I still remember the four main topologies—star (central node fails, everything stops), bus (single cable cut stops the line), ring (token/ball passing around the circle), and mesh (everyone connected to everyone, resilient but expensive/tangled). My mind wandered at N001 (Bank Day in a schoolyard) and N009 ("the small girl in the middle has to go to the toilet. And all are silent"). I did not have to replay much—the physical string analogy actually works for topologies—though I rolled my eyes at the smallest girl reciting a full exam summary at the gate (N076). At the end I felt exam-ready on topologies.

**C03 — The Dish on the Roof**
An hour later I still remember transmission media (copper twisted pair/coaxial vs optical fibre using light and immune to electromagnetic interference vs VSAT satellite dish affected by rain fade) and transmission modes (simplex, half-duplex, full-duplex). My mind wandered at N001 ("One room, one officer, and a goat") because the recurring goat gimmick immediately breaks seriousness. I had to hear the difference between copper interference and rain attenuation on VSAT once more to lock both in. At the end I felt clear on cables vs satellite, though Hemlatha lecturing the goat (N074) and the goat eating copper cable (N076) felt pure AI-scripted comedy.

### 2. Scores

```csv
class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps
C01,7,6,7,6,7,4
C01b,8,6,7,7,8,7
C02,8,6,7,6,8,6
C02b,8,7,8,8,8,8
C03,8,6,7,8,8,8
```

### 3. The AI and script test

```csv
class,line,words,what gives it away,better
C01,N001,"There was a bang in the street, and now you cannot see your own hands. The transformer has burnt, all of Hosapete is dark, and in Kadamba Bank one hears only the fan running down.",Melodramatic fiction opener instead of starting a banking IT class,"Picture a branch power cut in Hosapete. To see why modern banking depends on Core Banking and disaster recovery, let us trace how Indian banks computerised."
C01,N059,"In another town the power stays on, but the questions are the same. In Samudrapur, Meenal at Kolar Commercial Bank must explain her work to a school class.",Recycled bridge formula introducing a random town and bank,"Now for practice. In Samudrapur, Meenal at Kolar Commercial Bank is answering questions on how bank computerisation works."
C01,N084,"He takes his umbrella, although it is not raining. For the transformer, he says.",Forced quirky closing punchline,"That wraps up bank computerisation and CBS; next we look at how CBS prevents posting errors."
C01b,N001,"Ten to five. Keerthana's finger is over the last key, and you, who sit beside her, see it at once. She wanted to type fifty thousand. It says five lakh.",Stage-play suspense framing in second person,"Suppose an officer at the counter accidentally types five lakh instead of fifty thousand right before closing. Let us see how CBS controls catch that error."
C01b,N056,"Now you are the guard, in another town. In Kuhi, Yogita has been with Bakhla Commercial Bank for eleven days, and it is nearly evening.",Awkward second-person role-shift ("Now you are the guard") before MCQs,"Now let us practise with a few cases from Yogita's desk at Bakhla Commercial Bank in Kuhi."
C01b,N081,"Somashekhar leaves with his receipt, fifty thousand. Five lakh would have been fine too, he says.",Predictable sitcom sign-off joke,"That completes CBS controls and maker-checker; next we open the branch network cabinet."
C02,N055,"Now some practice. You could open such a cupboard yourself by now. Do it in Selu, where Komal of Jamb Commercial Bank waits for a technician who does not come.",Cute scripted handoff with decorative waiting-for-technician detail,"Now some practice. In Selu, Komal at Jamb Commercial Bank has to troubleshoot a branch network issue."
C02,N078,"Thimmaiah, our oldest clerk, explains it to our manager Gowri. Inside the branch everything goes to one box. It knows us by our cards. If something must go out, a second box finds the way. The old one shouted to everybody. A little like me, he says, before I had a telephone.",Character reciting a neat exam summary followed by a self-deprecating joke,"To recap: inside the branch a switch routes traffic by network card address, a router connects to outside networks, and the older hub broadcast everything to every port."
C02,N080,"Praveen forgets his screwdriver on Gowri's desk. She puts it into the vault. Found property, she says.",Forced comedy tag ending the class,"That covers hubs, switches, and routers; next we look at network topologies."
C02b,N009,"But now the small girl in the middle has to go to the toilet. And all are silent.",Childish bathroom gag used to explain a single point of failure,"If that central node goes down, every connected computer loses contact at once."
C02b,N076,"The smallest girl explains it to her mother at the gate. I was the middle, and all hung on me. On the rope one cut was enough. In the circle you need the ball. And when everybody was tied to everybody, nothing could stop us, but nobody could move.",Unrealistic child monologue summarising all four topologies in textbook order,"To recap the four topologies: star depends on the central node, bus breaks on a single cable cut, ring passes a token around the loop, and mesh gives full redundancy at high cabling cost."
C02b,N078,"Our clerk Thimmaiah has kept the red ball. As long as he holds it, he says, nobody else may speak.",Recurring Thimmaiah gag at the very end,"That finishes network topologies; next we compare cables and satellite links."
C03,N001,"Hold on to the seat, the last six kilometres are not a road. The jeep of Kadamba Bank climbs over the hills, and behind the hills there is our smallest branch. One room, one officer, and a goat.",Over-staged travelogue opener with another recurring goat prop,"Think of a small rural branch in the hills where regular cables cannot easily reach. Let us compare copper, optical fibre, and satellite links."
C03,N074,"Hemlatha tells it to the goat, because nobody else is there. If they ever bring me a cable, I want the one with the light in it. No motor can disturb it. Until then I have my dish. It speaks to a satellite. And when it rains, we two have a holiday.",Absurd talking-to-a-goat recap monologue,"To recap: optical fibre carries light and resists electrical interference, while a remote branch without cables relies on a VSAT satellite dish that can suffer rain fade."
C03,N076,"The goat has eaten the end of Praveen's copper cable. It has not touched the glass.",Cartoonish closing gag,"That closes transmission media and modes; next we look at banking networks like INFINET and SWIFT."
```

### 4. The same again

- **Second-person theatrical openers in every class**: `"now you cannot see your own hands"` (`C01 N001`), `"you, who sit beside her, see it at once"` (`C01b N001`), `"Hold this end of the string, please"` (`C02b N001`), `"Hold on to the seat, the last six kilometres are not a road"` (`C03 N001`).
- **Random-town practice transition with quirky filler**: Samudrapur / Meenal / Kolar Commercial Bank (`C01 N059`), Kuhi / Yogita / Bakhla Commercial Bank (`C01b N056`), Selu / Komal / Jamb Commercial Bank (`C02 N055`).
- **In-character syllabus monologue + closing joke**: Thimmaiah + screwdriver in vault (`C02 N078, N080`), smallest girl at the gate + Thimmaiah holding the red ball (`C02b N076, N078`), Hemlatha lecturing a goat + goat eating copper cable (`C03 N074, N076`), umbrella for the transformer (`C01 N084`), Somashekhar's five-lakh joke (`C01b N081`).

### 5. Trust

- **Truncated mind map in `C01`**: The on-screen mind map cuts off abruptly at `Finacle, BaNCS, Flexcube · ]`, dropping the rest of the CBS summary.
- **Unvoiced acronyms printed on mind maps**: `C01` prints `MICR`, `ALPM`, `TBA`, `CBS`, and `DC + DR in another seismic zone` without voicing all of those abbreviations; `C01b` prints `BPR` without naming or defining Business Process Re-engineering in audio.
- **Topic used before it was taught**: `C02`'s mind map prints `half-duplex` before transmission modes are actually introduced in `C03`. A student revising `C02` sees an unexplained term on the map.

### 6. From class to class

- The sequence `C01` (computerisation & CBS) → `C01b` (CBS controls & errors) → `C02` (hub/switch/router hardware) → `C02b` (topologies) → `C03` (cables, fibre, VSAT, modes) builds cleanly from bank-level IT down to the physical network.
- None of the five classes is skippable—every one hits recurring JAIIB Module C IT basics—though `C02` and `C03` could swap only if `half-duplex` stays in `C03` and is removed from `C02`'s map.

### 7. Fixes

```
C01 · N001
OLD: There was a bang in the street, and now you cannot see your own hands. The transformer has burnt, all of Hosapete is dark, and in Kadamba Bank one hears only the fan running down.
NEW: Picture a power cut at Kadamba Bank in Hosapete. To understand how modern banking runs and recovers from outages, let us trace how Indian banks computerised.
```

```
C01 · N059
OLD: In another town the power stays on, but the questions are the same. In Samudrapur, Meenal at Kolar Commercial Bank must explain her work to a school class.
NEW: Now for some practice. In Samudrapur, Meenal at Kolar Commercial Bank is answering questions on bank computerisation and Core Banking.
```

```
C01 · N084
OLD: He takes his umbrella, although it is not raining. For the transformer, he says.
NEW: That wraps up bank computerisation and CBS. Next we will look at how Core Banking controls catch posting mistakes.
```

```
C01b · N001
OLD: Ten to five. Keerthana's finger is over the last key, and you, who sit beside her, see it at once. She wanted to type fifty thousand. It says five lakh.
NEW: Suppose it is ten to five, and Keerthana accidentally types five lakh instead of fifty thousand. Let us see how CBS controls catch a mistake like that.
```

```
C01b · N056
OLD: Now you are the guard, in another town. In Kuhi, Yogita has been with Bakhla Commercial Bank for eleven days, and it is nearly evening.
NEW: Now let us try a few practice cases. In Kuhi, Yogita is a new officer at Bakhla Commercial Bank reviewing end-of-day entries.
```

```
C01b · N081
OLD: Somashekhar leaves with his receipt, fifty thousand. Five lakh would have been fine too, he says.
NEW: That completes CBS controls and maker-checker. Next we will look at the network devices inside a branch.
```

```
C02 · N055
OLD: Now some practice. You could open such a cupboard yourself by now. Do it in Selu, where Komal of Jamb Commercial Bank waits for a technician who does not come.
NEW: Now some practice. In Selu, Komal at Jamb Commercial Bank has to identify which network device is causing a branch issue.
```

```
C02 · N078
OLD: Thimmaiah, our oldest clerk, explains it to our manager Gowri. Inside the branch everything goes to one box. It knows us by our cards. If something must go out, a second box finds the way. The old one shouted to everybody. A little like me, he says, before I had a telephone.
NEW: To recap: inside the branch a switch forwards traffic using each computer's network card, a router directs traffic to outside networks, and an older hub simply broadcast everything to all ports.
```

```
C02 · N080
OLD: Praveen forgets his screwdriver on Gowri's desk. She puts it into the vault. Found property, she says.
NEW: That finishes hubs, switches, and routers. Next we will see how computers are arranged in network topologies.
```

```
C02b · N009
OLD: But now the small girl in the middle has to go to the toilet. And all are silent.
NEW: Now suppose the child in the middle steps away. Immediately, none of the others can pass a message.
```

```
C02b · N076
OLD: The smallest girl explains it to her mother at the gate. I was the middle, and all hung on me. On the rope one cut was enough. In the circle you need the ball. And when everybody was tied to everybody, nothing could stop us, but nobody could move.
NEW: To recap the four topologies: star fails if the centre fails, bus fails on one cable cut, ring passes a token in a loop, and mesh gives high resilience at a high cabling cost.
```

```
C02b · N078
OLD: Our clerk Thimmaiah has kept the red ball. As long as he holds it, he says, nobody else may speak.
NEW: That wraps up network topologies. Next we will compare copper cables, optical fibre, and satellite links.
```

```
C03 · N001
OLD: Hold on to the seat, the last six kilometres are not a road. The jeep of Kadamba Bank climbs over the hills, and behind the hills there is our smallest branch. One room, one officer, and a goat.
NEW: Think of a remote hill branch where regular cables do not easily reach. Let us look at how banks connect branches using copper, optical fibre, and satellite dishes.
```

```
C03 · N074
OLD: Hemlatha tells it to the goat, because nobody else is there. If they ever bring me a cable, I want the one with the light in it. No motor can disturb it. Until then I have my dish. It speaks to a satellite. And when it rains, we two have a holiday.
NEW: To recap: optical fibre sends data as light and is immune to electrical interference, while a remote branch without cables uses a VSAT satellite dish that can be disrupted by heavy rain.
```

```
C03 · N076
OLD: The goat has eaten the end of Praveen's copper cable. It has not touched the glass.
NEW: That closes transmission media and modes. Next we move to dedicated banking networks like INFINET and SWIFT.
```
