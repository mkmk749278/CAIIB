# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A02 · 2027-01-01 21:07 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "A02",
 "title": "Nostro, Vostro, SWIFT and payment systems",
 "line": "Name every account, trace SWIFT and payment pipes, apply speed rules.",
 "video": "4SeRCALxWsU",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Records move, dollars stay", "arms": [ [ "The accounts", [ "Nostro: ours with them", "Vostro: yours with us", "Loro: theirs; Mirror: our copy" ] ], [ "SWIFT & messages", [ "Sends the letter, never cash", "MT103 / pacs.008: customer pay", "MT700: issue LC; MT707: amend" ] ], [ "Payment pipes", [ "Gross: one by one, real time", "Net: offset first, less money", "Fedwire, CHIPS, CHAPS, T2, RTGS, NEFT" ] ], [ "Speed & rupees", [ "TT beats bill rate", "Inform at once, reconcile hourly", "SRVA for rupee trade; ACU has 9" ] ] ] }
    }
   ]
  },
  {
   "t": "Dollars never fly abroad",
   "at": 65,
   "b": [
    { "p": "When a customer wires 18,000 dollars abroad, no notes fly out. Your bank opens an account with a foreign correspondent bank; your bank is the respondent."
    },
    { "sides": [ [ "Needs an account", "Money moves", "Paying, receiving, investing spare dollars, and reimbursing a bank under your letter of credit (LC)." ], [ "Needs SWIFT only", "Messages only", "Advising an LC to an exporter needs only a secure message link, not an account." ] ]
    },
    { "key": "Only the record moves. The dollars stay in New York."
    }
   ]
  },
  {
   "t": "One account, three names",
   "at": 155,
   "b": [
    { "p": "Nostro and Vostro are one account, seen from two sides. Your bank also keeps its own copy, the mirror account, to check against the foreign statement."
    },
    { "head": [ "Name", "Meaning", "Who speaks" ], "row": [ [ "Nostro", "Ours", "Your bank, on its account abroad" ], [ "Vostro", "Yours", "Foreign bank, on your account with it" ], [ "Loro", "Theirs", "Two banks on a third bank’s account" ] ]
    },
    { "key": "Ask two things: whose account, whose mouth."
    }
   ]
  },
  {
   "t": "Rules before opening a Nostro",
   "at": 300,
   "b": [
    { "p": "A bank needs a Board-approved policy first. Under FATF (Financial Action Task Force) Recommendation 13, it checks the other bank’s business, supervision, and anti-money-laundering controls."
    },
    { "steps": [ [ "First approval", "Senior management approves the relationship first." ], [ "Second approval", "The Board, or its committee, approves it afterwards." ] ]
    },
    { "trap": "“A bank can deal with a shell bank if the Board approves.” No. Never, not with any approval. A shell bank has no real physical presence and no supervised group."
    }
   ]
  },
  {
   "t": "SWIFT sends messages, not cash",
   "at": 423,
   "b": [
    { "p": "SWIFT (Society for Worldwide Interbank Financial Telecommunication) is a member-owned cooperative set up in Belgium in 1973, headquartered in La Hulpe, Belgium."
    },
    { "key": "SWIFT sends the letter, never the cash. Money moves when the Nostro is debited."
    },
    { "trap": "“SWIFT is headquartered in Basel, Switzerland.” No. That confuses SWIFT with the Bank for International Settlements. SWIFT is in Belgium."
    }
   ]
  },
  {
   "t": "SWIFT codes and ISO 20022",
   "at": 478,
   "b": [
    { "p": "Coexistence with ISO 20022 ended in November 2025 for cross-border payments, though MT (Message Type) codes still appear."
    },
    { "head": [ "Old MT", "ISO 20022", "Used for" ], "row": [ [ "MT103", "pacs.008", "Customer payment" ], [ "MT202", "pacs.009", "Bank-to-bank payment" ], [ "MT700", "Stays MT", "Issuing a letter of credit" ], [ "MT707", "Stays MT", "Amending a letter of credit" ] ]
    },
    { "trap": "“MT700 also amends an LC.” No. MT700 issues it; MT707 amends it."
    }
   ]
  },
  {
   "t": "Global payment systems",
   "at": 579,
   "b": [
    { "p": "Gross settles each payment in full at once (needs more money). Net offsets payments first (needs less money). T2 replaced TARGET2 (and older German RTGSplus) in March 2023."
    },
    { "head": [ "System", "Run by", "Type" ], "row": [ [ "Fedwire (USD)", "Federal Reserve", "Gross" ], [ "CHIPS (USD)", "The Clearing House (private)", "Net" ], [ "CHAPS (GBP)", "Bank of England", "Gross" ], [ "T2 (EUR)", "Eurosystem", "Gross" ] ]
    },
    { "trap": "“CHIPS belongs to the Federal Reserve.” No. Fed runs Fedwire; CHIPS is private and net."
    }
   ]
  },
  {
   "t": "India’s payment pipes & RTGS",
   "at": 716,
   "b": [
    { "p": "RBI runs RTGS (Real Time Gross Settlement, 24×7 since Dec 2020, minimum ₹2 lakh, no max) and NEFT (National Electronic Funds Transfer, half-hourly batches, 24×7, no minimum). SFMS (Structured Financial Messaging System) carries their messages."
    },
    { "p": "IDRBT (Institute for Development and Research in Banking Technology, Hyderabad) built RTGS (live March 2004), SFMS, and INFINET (Indian Financial Network). RBI owns and runs RTGS."
    },
    { "key": "RTGS credit: 30 minutes. Return: 1 hour. Late: auto-pay repo rate + 2%."
    }
   ]
  },
  {
   "t": "Why TT beats the bill rate",
   "at": 872,
   "b": [
    { "sides": [ [ "TT", "Money moves today", "Dollars land in Nostro today; bank pays rupees today. Tighter margin." ], [ "Bill bought", "Bank pays first", "Rupees go out today; dollars arrive weeks later. Wider margin plus separate interest." ] ]
    },
    { "p": "RBI October 2026 inward rules: inform customer at once (next business day if after hours), reconcile mirror vs Nostro at least hourly, and try to credit same day (next day if after hours)."
    },
    { "key": "FEDAI outer limit for collection export bills: credit within 2 working days of Nostro credit, else pay lowest export-credit rate plus exchange loss."
    }
   ]
  },
  {
   "t": "SRVA, Vostro rules and ACU",
   "at": 1231,
   "b": [
    { "p": "A Special Rupee Vostro Account (SRVA) settles India trade in rupees, cutting exchange risk. No RBI approval needed; kept separate from ordinary Vostro. Extra current account allowed for traders."
    },
    { "p": "Ordinary Vostro and Nostro need no RBI approval, except Pakistani bank branches outside Pakistan and Exchange Houses."
    },
    { "p": "ACU (Asian Clearing Union, 1974, Tehran) has 9 members: Bangladesh, Bhutan, India, Iran, Maldives, Myanmar, Nepal, Pakistan, Sri Lanka."
    },
    { "trap": "“Convert an old rupee Vostro into an SRVA.” No. Open a new, separate SRVA."
    }
   ]
  },
  {
   "t": "Full case: inward USD & RTGS",
   "at": 984,
   "b": [
    { "p": "40,000 dollars hit New York Nostro in market hours. Spot: 84.2000 / 84.2400. TT buy 0.10%, bill buy 0.20% (distractor). RTGS delayed 3 days; repo 6%."
    },
    { "calc": { "t": "TT buying rate (off bid)", "keys": [ "84.2000", "×", "0.999", "=" ], "a": "84.1158" }
    },
    { "calc": { "t": "Rupees to Mr. Rao", "keys": [ "40000", "×", "84.1158", "=" ], "a": "₹33,64,632" }
    },
    { "calc": { "t": "RTGS delay pay (6% + 2% = 8%)", "keys": [ "3364632", "×", "0.08", "×", "3", "÷", "365", "=" ], "a": "₹2,212.36", "note": "Paid automatically without asking." }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1428,
   "b": [
    { "p": "Answer all six on paper first. Check the next page after."
    },
    { "ask": [ "Bank X in Delhi holds a yen account with Bank Y in Tokyo. Bank Y writes about it. What does Bank Y call it?", "A customer wants to send ₹1 lakh by RTGS. Can he?", "Who developed RTGS, and who owns and runs it?", "An inward payment message arrives at 8 PM, after hours. When must the bank inform the customer?", "Which country is NOT an ACU member: Iran, Myanmar, Maldives, or Thailand?", "Spot 85.00 / 85.04, TT buying margin 0.10%. What is the TT buying rate to 4 decimals?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1428,
   "b": [
    { "ask": [ "Vostro. Bank Y speaks about Bank X’s account held with Bank Y: yours.", "No. RTGS starts at ₹2 lakh. Use NEFT, which has no minimum.", "IDRBT built it in Hyderabad; RBI owns and runs it.", "Start of the next business day. After-hours messages are informed when the next day opens.", "Thailand. Iran, Myanmar, and Maldives are among the 9 ACU members.", "84.9150. Start from bid (85.00) and take off 0.10%: 85.00 × 0.999 = 84.9150." ]
    },
    { "p": "Missed one? Re-read just that page."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1620,
   "b": [
    { "p": "Cover the right column with your hand. Say each answer aloud."
    },
    { "gaps": [ [ "Ours, yours, theirs?", "Nostro, Vostro, Loro" ], [ "Our copy of Nostro?", "Mirror account" ], [ "Shell bank with Board okay?", "Never allowed" ], [ "SWIFT HQ and role?", "La Hulpe, Belgium; messages only" ], [ "LC issue vs amend?", "MT700 vs MT707" ], [ "Private net USD pipe?", "CHIPS (Fedwire is Fed gross)" ], [ "Euro gross pipe today?", "T2 (Eurosystem, since Mar 2023)" ], [ "RTGS credit, return, penalty?", "30 min, 1 hr, repo + 2%" ], [ "Nostro reconciliation rule?", "At least once every hour" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] A father just paid rupees at your branch counter to wire eighteen thousand dollars abroad for his daughter's college fees, and as he folds the receipt he asks a fair question. Do those dollar notes fly to America on a plane tonight?
[19] Keep that question in mind for a minute. It brings us right to the one from our last class, what actually happens inside the Nostro account when the father's dollars go out, and why money moving together earns the tighter TT rate. By the end of this class you'll trace every step yourself.
[41] Let me put one dollar note on the board and follow it out of the branch. Where does it actually sit, and how does it move?
[52] Quick check before we map the accounts: when an exporter's buyer in New York pays him, does the money arrive inside a Mumbai vault, or stay with a bank in New York?
[65] It stays with a bank in New York, and the father's dollars never fly anywhere either. Only the record moves. Hold that picture, because questions on these accounts, on SWIFT and on RTGS came up in three of the seven recent exams we checked.
## Chapter 1 · One account, three names
[81] Your bank in Chennai wants to pay and receive dollars, yet it has no branch in New York. What does it do?
[93] It opens an account with a bank in New York. That bank becomes its correspondent. Your bank is the respondent.
[100] In this relationship, the foreign correspondent acts on your bank's behalf, as its agent abroad, handling payments and collections there, so your bank can work across the world without opening a branch in every country.
[114] Correspondent banking means one bank giving banking services to another. The New York bank can make and receive dollar payments for yours, advise and confirm its letters of credit and pay out under them, collect its bills, give guarantees and credit lines, and invest your bank's spare dollars.
[133] Some of these need money sitting in an account, paying, receiving, investing spare balances, and reimbursing, which means paying back another bank that has paid under your letter of credit. Others need only a secure message link between the two banks, called SWIFT, which we'll open up in a minute. Advising a letter of credit, passing it on to the exporter, is one of those.
[155] Now let's write the three names on the board. Your bank's dollar account in New York. Ours. Our money, sitting in their bank. So when your bank speaks, it calls it the Nostro, from the Italian word for ours.
[170] The New York bank keeps that exact same account in its own books. When New York speaks to you, it says your account with us, so it calls it a Vostro, meaning yours.
[182] Nostro and Vostro sound like two different accounts. They're not. It's one account, seen from two sides.
[189] Then a third name on the board, Loro, meaning theirs. That's when two banks talk about a third bank's account.
[197] Keep one simple hook for all three: whose account, whose mouth. Ours is Nostro, yours is Vostro, theirs is Loro. Before you pick an option, ask whose account it is and whose mouth is speaking.
[212] Picture a junior colleague at your desk reading an email from Bank B in New York about this account, and getting puzzled by the name it uses. Bank A in Mumbai keeps a dollar account with Bank B in New York. When Bank A writes to Bank B about it, what does Bank A call it?
[234] Nostro. Its own account, over there. Now Bank B replies about that very same account. What does Bank B call it?
[246] Vostro, and that's the word your colleague saw in New York's email. Now suppose Bank C in London writes to Bank B about Bank A's account. What does Bank C call it?
[261] Loro. Their account, a third bank speaking. If you swapped Nostro and Vostro on the first one, pause for a second and check whose mouth is speaking, and it settles straight away.
[273] One more word. Your bank also keeps its own copy of the Nostro in its books. That copy is the mirror account. It's checked against the New York statement.
[283] Questions on Nostro, Vostro, Loro and mirror accounts have come up in past exams, in July twenty twenty-four and again in June twenty twenty-six. Recent papers often tuck them into a short branch story and change who is speaking, hoping you'll swap Nostro and Vostro.
[300] Now, opening a Nostro means trusting a foreign bank with your money, and the foreign bank is trusting you. So the rules ask every bank to check the other side first. It needs a Board-approved policy on correspondent banks. Before opening one, it checks the other bank's business, how well it is supervised, and its controls against money laundering.
[322] Senior management approves it first. The Board, or its committee, approves it afterwards. And never with a shell bank, a bank with no real physical presence in the country where it's licensed and not part of a properly supervised group. A brass plate, a local agent, nothing more.
[340] These rules follow the world standard, Recommendation thirteen of FATF, the Financial Action Task Force, the global body that sets the rules against money laundering.
[350] Let's check what we have on the board so far, the names and the rules. Pause here if you'd like a little longer. First, an Indian bank's euro account with a bank in Frankfurt. What does the Indian bank call it?
[367] Nostro, ours. Second, a Japanese bank holds a rupee account with your bank in Mumbai. What do you call it?
[379] Vostro. To the Japanese bank, it's your account with us. Third, watch carefully. Can an Indian bank keep a correspondent relationship with a shell bank, if the Board approves?
[395] No. Never. Not with any approval.
[399] Fourth, advising a letter of credit to an exporter. Does your bank need an account with the foreign bank?
[409] No. A secure SWIFT link is enough. Paying and receiving money, that needs the account.
[416] So look at what we've built in chapter one. One account, three names by whose mouth is speaking, and never a shell bank.
## Chapter 2 · Messages, not money
[423] The account is open in New York. Now, how does your bank tell New York to pay someone? With a message, sent through SWIFT.
[435] SWIFT, the Society for Worldwide Interbank Financial Telecommunication, is a cooperative owned by its member financial institutions, incorporated in Belgium in nineteen seventy-three, with its head office in La Hulpe, Belgium. Listen carefully to this one. Messages. Not money. SWIFT sends the letter, never the cash.
[456] Watch one origin slip as well. When asked where SWIFT started or is headquartered, some candidates pick Basel, Switzerland, mixing up SWIFT with the Bank for International Settlements. Keep them separate, because SWIFT is in Belgium, not Switzerland.
[471] The money moves when the New York bank debits your Nostro, and credits the other bank. The message is the instruction.
[478] Each message carries a number. Message Type, MT one-oh-three, a customer's payment. MT two-oh-two, a payment between banks. MT seven hundred, a letter of credit is issued. MT seven-oh-seven, it's amended.
[493] For cross-border payments, the period when the old MT codes ran alongside the newer global payment-messaging standard, ISO two zero zero two two, ended in November twenty twenty-five. So MT one-oh-three moved to pacs dot zero zero eight, and MT two-oh-two moved to pacs dot zero zero nine, though the MT numbers still appear in exam questions.
[516] For trade, MT seven hundred goes from the issuing bank to the advising bank with the full terms of the credit, and a change goes as MT seven-oh-seven. SWIFT's full form and MT seven hundred have come up in past exams, in June twenty twenty-three, December twenty twenty-three and June twenty twenty-six, once as a statement one, two, three question.
[539] So come back to our father at the counter. His bank sends one payment message through SWIFT to its correspondent bank in New York, the kind the exam still calls an MT one-oh-three, pay eighteen thousand dollars to the university at its bank. The New York bank debits your Nostro and pays the university's bank. That's all that happened. The dollars stayed in New York the whole time, only the balance changed hands.
[566] Quick check on the codes. An Indian bank issues a letter of credit for an importer. Which message goes to the bank abroad?
[578] MT seven hundred.
[579] Now follow the money itself. If the university banks with a different New York bank, the dollars have to cross between the two New York banks through America's payment system. Let me write two questions at the top of the board for every payment system we meet: who runs it, and is it gross or net?
[601] Gross means each payment is settled on its own, in full, as it goes. Net means payments are matched and offset first, and only the difference moves.
[612] Gross needs more money in the account. Net needs less. Now the systems. Start with America. Two systems for dollars.
[620] Fedwire, run by the Federal Reserve. Real-time gross. Each payment final the moment it's done.
[627] CHIPS, the Clearing House Interbank Payments System, run by The Clearing House, a private body, in New York. It matches and offsets payments, so it needs far less money. The net type.
[639] Plenty of notes say CHIPS belongs to the Federal Reserve. It doesn't. Keep this clean pair in mind: Fed runs Fedwire, CHIPS is private net.
[649] In Britain, CHAPS, the Clearing House Automated Payment System, run by the Bank of England, sterling and gross. In Europe, T two, the euro payment system, run by the Eurosystem, which is the European Central Bank with the euro countries' central banks. It replaced the older TARGET two in March twenty twenty-three. Euro and gross.
[672] One older name still turns up from legacy textbooks: RTGS plus, Germany's former hybrid euro real-time gross settlement system run by the Deutsche Bundesbank before Europe moved to TARGET two and then to today's live platform, T two, in March twenty twenty-three.
[690] Look at those four foreign systems on the board for a moment. Fedwire, the Fed, gross. CHIPS, private, net. CHAPS, the Bank of England, gross. T two, the Eurosystem, gross. Which one of the four is private and net?
[711] CHIPS. Good. Now let's come home to India's own systems.
[716] First, RTGS, Real Time Gross Settlement, run by RBI. Each payment settles on its own, at once. Open twenty-four by seven since December twenty twenty. Minimum two lakh rupees, no maximum.
[730] NEFT, National Electronic Funds Transfer, also run by RBI. It settles in half-hourly batches, round the clock, with no minimum amount.
[740] And the messages for both travel on SFMS, the Structured Financial Messaging System, India's own messaging system, a little like a home-grown SWIFT.
[750] Now a detail people often mix up. Who built RTGS? IDRBT, the Institute for Development and Research in Banking Technology, set up by RBI in Hyderabad. It also built SFMS and the banks' private network, called INFINET, the Indian Financial Network. RTGS went live in March twenty-oh-four. Yet RBI owns and runs it.
[774] So on the India side of the board, RBI runs both RTGS and NEFT, SFMS carries their messages, and IDRBT only built them.
[786] Payment-system traps are usually one-word swaps inside a statement, calling CHAPS a net system, tying CHIPS to the Federal Reserve, or slipping day-end net settlement into an RTGS statement.
[799] One RTGS rule to keep clear. The receiving bank must credit the customer within thirty minutes. If it can't, it returns the money within one hour.
[808] If it's late, it pays compensation at repo rate plus two percent. Automatically. The customer doesn't have to ask.
[816] Let's test all four pipes. First, which American system is run by the Federal Reserve?
[826] Fedwire. Second, a customer wants to send one lakh rupees by RTGS. Can he?
[836] No. RTGS starts at two lakh, so he uses NEFT.
[840] Third, who developed RTGS, RBI or IDRBT?
[850] IDRBT developed it, and RBI runs it. Fourth, does SWIFT settle the payment?
[860] No. It only carries the message.
[862] Keep that split sharp on the board. SWIFT sends the letter, never the cash, while the money settles in the accounts and the payment systems.
## Chapter 3 · Time, rules and rupee trade
[872] Now connect the dots back to our opening question. We know where the dollar sits and how it moves. So why does the TT rate beat the bill rate?
[885] Look straight at the Nostro on the board. With a TT, the dollars land in the Nostro today, and the bank pays the rupees today. Nothing waits.
[894] With a bill bought, the bank pays the rupees today. But the dollars reach the Nostro weeks later. The bank's rupees are out, and its dollars aren't in yet.
[904] So the bill rate carries a wider margin for the risk and work of paying first, and the waiting days are charged as interest separately. One short line locks that in: the bank pays first, so the bill rate is wider. That answers our question from the last class.
[920] Because time in the Nostro costs money, RBI pushes banks to pass inward money on quickly. Under its rules on inward payments, in force since October twenty twenty-six, a bank must inform the customer as soon as the payment message arrives. If it comes after hours, at the start of the next business day.
[940] It must reconcile the Nostro often, which means matching its mirror account, its own copy, with the foreign bank's statement: normally at least once an hour, not just at the end of the day.
[951] And it should try to credit money received in forex market hours the same business day. After hours, the next business day.
[959] For export bills on collection, FEDAI, the dealers' association that frames the forex rules, has the same aim, and an outer limit: credit the exporter within two working days of the Nostro credit. If the bank is late, it pays the exporter interest at its lowest export-credit rate, and makes good any exchange loss, as its own policy sets out.
[984] Now let's work a short branch case together, filtering out distractor figures as you would in the exam. Stop the video here if you'd like to press the keys yourself. Mr. Rao's brother sends forty thousand US dollars from abroad, and the credit has already hit your bank's New York Nostro during forex market hours. The interbank US dollar to rupee spot quote is eighty-four point two zero zero zero buying, eighty-four point two four zero zero selling. Your bank's TT buying margin is zero point one zero percent, and its bill buying margin is zero point two zero percent.
[1022] Step one. Think aloud with me here. Which exchange rate applies, and which interbank base quote do we start from?
[1034] Let's trace it. The dollars are already sitting in our Nostro, no waiting, and the bank is buying them from Mr. Rao. So the TT buying rate applies. We start from the lower buying quote, eighty-four point two zero zero zero, and ignore both the selling quote and the bill buying margin, which are planted distractors.
[1055] Step two. Work through these three figures one by one: first the zero point one zero percent margin on eighty-four point two zero zero zero, then the net TT buying rate to four decimal places, and then Mr. Rao's rupee payout for forty thousand dollars. On your basic calculator, eighty-four point two zero zero zero less zero point one zero percent is times zero point nine nine nine, rather than pressing the percent key. Pause the video here while you press the keys.
[1100] Let's check your screen. Zero point one zero percent is times zero point zero zero one: eighty-four point two zero zero zero times zero point zero zero one gives a margin of zero point zero eight four two. And eighty-four point two zero zero zero times zero point nine nine nine equals eighty-four point one one five eight, the net TT buying rate. Now multiply forty thousand by eighty-four point one one five eight, equals thirty-three lakh sixty-four thousand six hundred thirty-two rupees.
[1135] Step three, connect the RTGS rule on the board. Your branch sends those thirty-three lakh sixty-four thousand six hundred thirty-two rupees to Mr. Rao's account at another bank via RTGS, eligible because it's well above the two lakh rupee minimum. Suppose the receiving bank fails to credit him within thirty minutes or return the funds within one hour, and delays the credit by three days when the illustrative repo rate given in the case is six percent. Using a three hundred sixty-five day year, what automatic delay compensation must the receiving bank pay? Take the time you need on the calculator, and pause me if it helps.
[1189] First find the compensation rate: repo rate plus two percent gives six plus two, which is eight percent per annum. On your calculator, eight percent is times zero point zero eight: type three three six four six three two, times zero point zero eight, times three, divided by three six five, equals two thousand two hundred twelve rupees and thirty-six paise, credited automatically without Mr. Rao asking.
[1219] That inward-remittance rule has come up in past exams, in June twenty twenty-five. Notice the direction: the bank buys, so start from the lower buying quote and take the margin off.
[1231] That covers the speed rule for dollars. Now a fresh angle. There's one more way to cut both the waiting and the dollar risk: trade in rupees instead. For that there's a special account, the Special Rupee Vostro Account, SRVA.
[1248] A foreign bank opens this special rupee account with an authorised bank in India, meaning a bank RBI allows to deal in foreign exchange. An Indian bank's own branch abroad can open one too, with its own bank back home. Exports and imports are then paid in rupees through it. It's kept apart from any ordinary rupee Vostro. An ordinary Vostro is a correspondent's everyday rupee account. The SRVA was made for trade in rupees under RBI's special arrangement, and it's kept separate so those payments can be tracked.
[1283] Why does it matter? The Indian trader can invoice in rupees, so his exchange-rate risk is reduced. And the rules are light: no RBI approval is needed to open one now. The balance can be sent back abroad freely, used for any permitted current or capital account deal, or invested in Indian government and corporate debt.
[1304] And the Indian bank may open an extra current account for an exporter or importer, only for these rupee trade settlements.
[1312] Now compare the ordinary rupee Vostro. A bank opens an ordinary one for its foreign correspondent without RBI approval. There are two exceptions. Branches of Pakistani banks outside Pakistan need RBI's specific approval.
[1326] And so does a rupee Vostro for an Exchange House, a remittance firm abroad that sends workers' money home.
[1334] And your bank's own Nostro accounts abroad need no RBI approval either. The regulations already allow them, and the bank's Board policy governs them.
[1343] Alongside SRVA for rupee trade, there is a regional clearing mechanism to know: the Asian Clearing Union, or ACU, set up in nineteen seventy-four and headquartered in Tehran to settle regional trade payments among member central banks.
[1360] Its nine member countries are Bangladesh, Bhutan, India, Iran, Maldives, Myanmar, Nepal, Pakistan, and Sri Lanka.
[1369] ACU membership came up in June twenty twenty-three as a which country is not a member question. Watch out for Iran: it's easy to leave it out if you think only of South Asia, yet Iran is a member, and the head office is in Tehran. Non-members used as distractors include Afghanistan, China, or Singapore.
[1390] Two quick desk checks before the final round. First, an inward payment message arrives at eight at night, after the bank's hours. When must the bank inform the customer?
[1405] At the start of the next business day. Second, can a bank convert its old rupee Vostro account into an SRVA?
[1417] No. An SRVA is a separate arrangement made for trade in rupees. An old Vostro can't be turned into one, a new SRVA is opened.
## Close
[1428] Final stretch, eight past-exam style questions in mixed forms. Pause the video whenever you want a few extra seconds. First, Bank X in Delhi keeps a yen account with Bank Y in Tokyo. Bank Y writes about it. What does Bank Y call it?
[1449] Vostro. Second, a sterling payment between two banks in London settles one by one, in real time. Which system?
[1461] CHAPS. Third, who approves a new correspondent relationship first?
[1470] Senior management. The Board, after.
[1475] Fourth, a bank in Frankfurt opens a rupee account with your branch in Mumbai. Your head office also keeps a euro account with that Frankfurt bank, and keeps a copy of it in its own books in Mumbai. Name both accounts.
[1494] The Frankfurt bank's rupee account with you is a Vostro. Your own copy of your euro Nostro is the mirror account.
[1502] Fifth, a statement check on MT seven hundred. Statement one, the issuing bank sends it to the advising bank to carry a letter of credit. Statement two, it is also used to amend that credit. Statement three, SWIFT debits the issuing bank's Nostro when it is sent. Which statements are correct?
[1527] Only statement one. An amendment goes as MT seven-oh-seven, and SWIFT sends the letter, never the cash.
[1535] Sixth, watch the word not. Which of these is not a member of the Asian Clearing Union: Iran, Myanmar, Maldives, or Thailand?
[1551] Thailand. Iran, Myanmar and Maldives are all among its nine members.
[1557] Seventh, older questions name RTGS plus, a German euro settlement system. Which platform runs euro real-time gross settlement today?
[1571] T two, run by the Eurosystem. It replaced TARGET two in March twenty twenty-three.
[1578] Eighth, typed answer, no options. Work it on your own first; the pause button is yours. The interbank screen shows eighty-five point zero zero, eighty-five point zero four, and the TT buying margin is point one zero percent. What is the TT buying rate, to four decimals?
[1609] Eighty-four point nine one five zero. Start from the bank's buying quote, eighty-five, and take off point one zero percent by multiplying by point nine nine nine.
[1620] Let's read the whole board back together before we close. Say each part before I do. First, the three account names and the hook?
[1639] Nostro, Vostro, Loro. Whose account, whose mouth: ours, yours, theirs. Next, what carries the message, and where does the money settle?
[1660] SWIFT sends the letter, never the cash. The money settles in the accounts and the payment systems: Fedwire, CHIPS, CHAPS, T two, RTGS, NEFT. And why does TT beat the bill rate?
[1685] The bank pays first, so the bill rate is wider, and the waiting days are charged as interest. Plus the speed rules: tell the customer at once, reconcile at least once an hour, and SRVA for trade in rupees.
[1700] So the next time a father folds his remittance receipt and wonders if his dollar notes are flying abroad tonight, you know the real story: the dollars stayed in New York, SWIFT sent the instruction, and the Nostro balance moved.
[1714] Before the next class, sketch three banks on a page and label every account between them, from every side.
[1721] Next class we step back to the forex counter for full rate calculations across TT, bill buying and bill selling. Which one of those three do you think trips officers up most?
[1736] Good work staying with every pipe today. Close the notebook, take a breather, and we'll pick up the thread next time.
[1744] Until then, this has been OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
