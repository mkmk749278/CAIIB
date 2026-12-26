# Blind listening: JAIIB lesson "Attacks on machines, and the controls"

Work only with the text in this file. Do not open the script, its proof, the plan or any other file of this lesson, and forget them if you have seen them: a real student only hears the voice.

The students watch a video, so a picture is on the screen while the voice speaks; still, a line that makes no sense without the picture is a fault.

**Part 1: the student.** Do what the student asks below, bluntly. Scoring anchors: 9 = I would share this class with a friend; 8 = clear, small bumps; 7 = I followed with effort; any place where I would stop or rewind caps the score at 7. Quote the exact line for every fault.
**Part 2: the fixes.** For each fault that matters, one line edit: `OLD: "<the exact sentence>"` then `NEW: "<better sentence>"` and one line why. Simple Indian English, words a teacher would say. Never change a fact, a name, a year, a count or a pause. A new line must not say, or hint at, the answer to a later question. Always give the five weakest lines, also when the scores are high: a report without any OLD / NEW edit is not counted.
**Part 3: the pauses.** For every "(pause N seconds)": is the answer already given in the lines before it, or is the pause too short to think? List only the faults.

Save your answer as `research/jaiib/tasks/github_test/answers/C10b_r2b.md` on the branch `gemini/listen-1`.

---

I am preparing for the JAIIB exam (paper: Principles and Practices of Banking), and I sit it in May 2027. This is my first attempt. I joined a bank a few months ago. I studied science, not commerce, and I have never read a book on banking. I want to pass in one attempt.

I am thinking of buying a video course. Below is the full narration of one of its lessons (C10b). Please read it AS ME: a fresh candidate hearing this for the first time, in the evening after office, on a phone. You only hear the voice; you cannot rewind easily. Do not act as a teacher or an expert reviewer. React as the student.

Tell me honestly:

1. After listening once, what do I actually remember? Write it in your own words, as a student would, without looking back. Then say what is fuzzy.

2. Does it feel like one connected class, or like separate points stuck together? Point to every place where the lesson jumps to a new topic and I would think "wait, why are we talking about this now?" Quote the line where the jump happens.

3. Where would I get lost or confused? Quote the line and say what confused me (a word not explained, too fast, too many numbers, no reason given, a number that does not match, a count that does not match, etc.).

4. Where does it feel clumsy, robotic, choppy or repetitive when heard aloud? Quote the lines.

5. The lesson asks me questions and pauses for me to answer. Do these help me, or do they break the flow? Which ones are worth keeping, and which should go?

6. For each place you found in 2 to 4, suggest how the teacher could say it better: one or two sentences, in simple Indian English, which connect it to what came before.

7. Scores out of 10: clarity, flow between topics, how well it prepares me for exam questions, how likely I am to keep watching. Would I pay for a course of lessons like this? Why or why not?

Be blunt. Praise only what truly works. Do not rewrite the whole lesson.

C10b narration, exactly as spoken (pauses marked in brackets; the voice does not say them):

Praveen, our technician, has not taken off his helmet. He came by motorcycle, and he types standing. Look over his shoulder: ten thousand visitors on our website, and it is six in the morning.

Nobody can come in any more, no customer at all. And nobody has pressed anything. You were asked what kind of attack that is.

Think of our front door. Ten thousand people push into it, and not one of them wants anything. They only stand there. The real customer cannot get in.

This is a denial of service attack. Service is denied to those who need it.

If all of it comes from one computer, it is a simple one, D-O-S. We can shut that one out.

But here it comes from everywhere. From cameras, from televisions, from the computers of quite innocent people. A thief has taken them over, and they obey him.

Such an army is called a botnet. And the attack is a distributed one, D-D-O-S.

Is something stolen? No. Only the service is gone.

Would a second password help against it? No. They do not want to log in, they only want to stand in the way.

One computer sends a million requests. An army of cameras does the same. Which one is D-O-S, and which one is D-D-O-S? (pause 7 seconds)

The single one is D-O-S, the army is D-D-O-S.

While Praveen shuts the gates, our manager Gowri draws a triangle. What do we really have to protect? Three things.

That nobody reads what is not meant for him. Confidentiality.

That nobody changes anything secretly. Integrity, you know that from the store of data.

And that the data are there when we need them. Availability.

C, I, A. Each attack hurts one corner of it.

A clerk copies the addresses of our customers. A website is flooded. Somebody changes a balance. Which corner is hurt each time? (pause 11 seconds)

Confidentiality, availability, integrity.

Praveen has found something else. On one computer in the head office, Praveen finds malware, a harmful programme that nobody put there.

There are different kinds, and they differ in how they come in. The virus attaches itself to a file. If somebody opens the file, he sets it free.

The worm needs nobody. It spreads by itself, from one computer to the next.

The Trojan horse looks like a gift. A free game, and in its belly sit the soldiers.

And one locks all your files, and leaves a letter. Pay, or you will never see them again. That is ransomware.

The last one is quiet. It only looks, and writes down each key that you press. Spyware.

A free movie app opens a back door for thieves. Another programme spreads across forty computers in one night, even though nobody clicked. What are the two called? (pause 8 seconds)

A Trojan horse, and a worm.

And there are thieves hiding on the network line between the customer and the bank. One sits in the middle of the line, and reads what passes. That is the man in the middle.

One writes commands into the box where your name should stand, and the database obeys him. S-Q-L injection.

And one pretends to be another sender, like a man with a false beard. Spoofing.

So far the thieves came from outside. But not all of them do, says Gowri. Most of the frauds that I have seen were done from one of our own desks.

When does it become easy? When data lies around on pen drives. When everyone has access everywhere. And when nobody checks the reports that come out.

Somebody takes a special tool, and goes past all checks. Or changes a file by hand. Or changes an entry after it was made.

And the damage is never only the money. Customers want compensation, RBI wants a fine, and the newspaper wants a picture.

So the machine must check by itself. Is there enough money? Is the cheque stopped, or stale? Is a rate far too high?

A bank did not lose a single rupee in an attack, yet all the newspapers wrote about it. Did it suffer a loss? (pause 5 seconds)

Yes, its reputation, a major reputational loss.

How do you defend a bank? Praveen shows three kinds of things.

Those that keep the thief out, like a lock. They are preventive. Our firewall is one, it looks at each packet and lets in only what the rule allows.

Those that notice him, like a bell. They are detective. The intrusion detection system rings, but it does not stop him.

The intrusion prevention system rings and also shuts the door, so it is a preventive one.

And those that repair afterwards. They are corrective. A copy of everything, a second data centre.

In a list one thing is often hidden that is not a guard at all. The load balancer. It only spreads the work over several computers, so that none of them is overloaded.

And for the building there are other things. A camera, a scanner at the door. A firewall does not stop anybody who comes in with a hammer.

A backup, a bell, a firewall. Which one prevents, which one detects, which one corrects? (pause 10 seconds)

The firewall prevents, the bell detects, the backup corrects.

Camera, scanner, firewall. Which one is not physical security? (pause 5 seconds)

The firewall.

And then you can protect the data itself. There are four ways, and they are easily mixed up.

First, we write them in a secret code, and only somebody with the key can read them. Encryption.

Second, we add a small number that is calculated from all the others. If something changes, the number does not fit. This is called the checksum.

Third, we cover a part. On your bill there are only the last four digits of the card. Masking.

And fourth, we keep a second copy. That is the backup.

One last thing, and it has two numbers. How do we know whether all this holds? We test it. Every six months we look for holes, that is the vulnerability assessment. And every twelve months somebody really tries to break in, with our permission. That is the penetration test.

On your receipt only four digits of the card are shown. Is that encryption, or masking? (pause 5 seconds)

Masking.

Praveen takes off his helmet at last, and we do some practice. In Ziro, among rice fields and pine trees, Tage of Subansiri Commercial Bank has a bad morning too.

All the files on Nani's computer have new names, and a letter asks for money. What is it? (pause 5 seconds)

Ransomware.

What helps her most now, the firewall, or the backup of yesterday? (pause 5 seconds)

The backup.

Hibu opened a file with holiday photos, and since then his computer is infected. Virus, or worm? (pause 5 seconds)

A virus. It needed him to open it.

The website is flooded from forty countries. The manager wants everybody to change their passwords. Does it help? (pause 5 seconds)

No. Nobody is trying to log in.

Five from the paper. One. What does a D-D-O-S attack mainly do? (pause 5 seconds)

It disrupts the service.

Two. What does it use, an army of hijacked computers? (pause 4 seconds)

A botnet.

Three. What controls the traffic between two networks by rules? (pause 5 seconds)

The firewall.

Four. Which one is not a security system: the intrusion detection system, the firewall, or the load balancer? (pause 5 seconds)

The load balancer.

Five. How often must a bank do a vulnerability assessment to look for holes? (pause 5 seconds)

At least every six months.

The website is back up. Before we wrap up, three quick recap questions. One. The three corners of the triangle? (pause 8 seconds)

Confidentiality, integrity, availability. Second. Virus and worm, what is the difference? (pause 7 seconds)

The virus needs a file and a person, the worm runs by itself. And the last. Before, during, after. What are the three kinds of controls called? (pause 8 seconds)

Preventive, detective, corrective.

Praveen explains it to our clerk Thimmaiah with a teacup. If somebody drinks it secretly, that is confidentiality. If somebody puts salt into it, that is integrity. And if ten thousand people stand before the kitchen, there is no tea, and that is availability.

But who looks if we really do all this? We say, our doors are locked. Who comes and rattles at them?

Thimmaiah has understood it with the salt. He drinks the tea all the same.
