# C09 · "What the Bank Knows about Puttamma" · CLASS EDITION (c1, with cue sheet)

- Status: **c1.4 LOCKED (26 Dec 2026)** · 20 of 20 past questions · last two fresh listeners 9 / 9 / 9 / 9 and 9 / 8 / 9 / 9 (clarity, flow, exam, keep watching)
- Syllabus: C1.5 (data warehousing, data mining, OLTP and OLAP).
- Rule / Edition note (opening card): "JAIIB Principles & Practices of Banking · Module C · May / June 2027".
- Story: Kadamba Bank, Hosapete: Keerthana, Thimmaiah, Gowri; Puttamma (flour mill). Case: Teesta Commercial Bank, Rangpo: Pema, Bimala, Passang.
- Greeting / goodbye: fresh for C09.

---

## Opening

N001 · Every Tuesday, forty kilos of wheat. Every Diwali, two thousand rupees for lamps. Each March, a school in Ballari. You are reading a life, line by line, and it is only a bank statement.

> 1 C: "JAIIB Principles & Practices of Banking · Module C · May / June 2027"

N002 · It is Puttamma's. She sits next to you and is a little frightened. You were asked how much a bank knows about its people, and who may see it.

> 1 C: "Homework: how much data does a bank have, and who may see it?"

N003 · A great deal. Who may see it is the subject of the next lesson. First we go down into the store, and look at how all that is kept.

> 1 C: "First: how data is stored and used · next: who may see it"

## The counter and the store

N004 · Our manager Gowri has a question for the core banking system. Did our customers save more before Diwali in the last ten years? She types it in. And at the counter Keerthana's screen freezes.

> 1 C: "One system for both → slow"

N005 · The bank's computer system has two kinds of work, and they disturb each other.

> 1 C: "Two kinds of processing"

N006 · The first is what happens at the counter. A deposit, a withdrawal, thousands in one minute, each one tiny. That is O-L-T-P, Online Transaction Processing.

> 1 C: "OLTP = ONLINE TRANSACTION PROCESSING: daily entries, real time → CORE BANKING"

N007 · The second is a question over many years. It is slow and deep. That is O-L-A-P, Online Analytical Processing.

> 1 C: "OLAP = ONLINE ANALYTICAL PROCESSING: questions over old, collected data → trends, decisions"

N008 · These two should not share one machine. So the bank takes a copy of the old data, and brings it into a building of its own. The data warehouse.

> 1 C: "DATA WAREHOUSE: central store of historical data"

N009 · There you may ask as long as you like, and nobody at the counter waits.

> 1 C: "Aim: reports, trends, MANAGEMENT DECISIONS"

N010 · A withdrawal of five hundred rupees. A study of ten years. Which one is O-L-T-P, and which one is O-L-A-P?

> 1 C: "Withdrawal · ten-year study → OLTP? OLAP?" · H: 8 s

N011 · The withdrawal is O-L-T-P, the study is O-L-A-P.

> 1 C: "OLTP · OLAP"

N012 · Someone writes, data warehouses are built for O-L-T-P. Is he right?

> 1 C: ""Warehouse is made for OLTP" → right?" · H: 4 s

N013 · No. For O-L-A-P.

> 1 C: "Warehouse = OLAP"

## Four things about this store

N014 · So what makes this store different from any other computer? Four properties, and the paper has asked for them more than thirty times.

> 1 C: "DATA WAREHOUSE: 4 PROPERTIES"

N015 · The shelves are not sorted by counters, but by subjects. Customers here, loans there. It is subject-oriented.

> 1 C: "1. SUBJECT-ORIENTED: by customer, product, loan"

N016 · In one branch they write M and F, in the other one male and female. Here everything is brought into one form. It is integrated.

> 1 C: "2. INTEGRATED: one common format from many sources"

N017 · Each thing has its date, back over many years. It is time-variant.

> 1 C: "3. TIME-VARIANT: history over time"

N018 · And what is in there, stays in there. Nobody writes over it. It is non-volatile.

> 1 C: "4. NON-VOLATILE: not changed, not overwritten"

N019 · Volatile means that it disappears easily, like petrol from an open can. So a warehouse is the opposite of that.

> 1 C: "VOLATILE ✗"

N020 · Subject-oriented, integrated, volatile. Which one does not belong to a warehouse?

> 1 C: "Subject-oriented · integrated · volatile → wrong?" · H: 5 s

N021 · Volatile.

> 1 C: "Non-volatile is right"

N022 · Puttamma changed her address in twenty nineteen. The core banking knows only the new one. In the warehouse both are there. Which property is that?

> 1 C: "Old and new address both kept, with dates → property?" · H: 6 s

N023 · Time-variant.

> 1 C: "Time-variant"

## How it gets there

N024 · But Puttamma's new address was typed at our counter. How did it get into the warehouse? Each night the data travels there from core banking, like a caravan, in three steps.

> 1 C: "ETL: three steps"

N025 · First, the data is taken out. That is extract.

> 1 C: "E = EXTRACT: take data out of core banking, cards, channels"

N026 · Second, it is cleaned. Duplicates are thrown out, and M becomes male. That is transform.

> 1 C: "T = TRANSFORM: clean, remove doubles, one format"

N027 · Third, it is put on the shelf. That is load.

> 1 C: "L = LOAD: write into the warehouse"

N028 · So E, T, L. Extract, transform, load.

> 1 C: "ETL = EXTRACT, TRANSFORM, LOAD"

N029 · Some banks do it the other way round. They load everything first, and clean it later, inside. Then the letters are E, L, T.

> 1 C: "ELT = EXTRACT, LOAD, TRANSFORM: loaded raw, changed inside the store"

N030 · In which step does M become male?

> 1 C: "M → male: which step?" · H: 5 s

N031 · In the second one, transform.

> 1 C: "Transform"

N032 · E-T-L brings the data in, and O-L-A-P puts questions to it. Which of the two comes first?

> 1 C: "ETL or OLAP first?" · H: 4 s

N033 · E-T-L.

> 1 C: "First load, then analyse"

## A shop, a store and a lake

N034 · One big warehouse serves the whole bank. But the loan department says, we need only our own shelf. So it gets a small store of its own, only with loans. That is a data mart.

> 1 C: "DATA MART: small part for ONE department"

N035 · And then there is a lot of data that does not fit neatly on any shelf. The voice of Puttamma on the telephone, the picture of a cheque, her long message about a wrong entry.

> 1 C: "Voice, pictures, messages = UNSTRUCTURED data"

N036 · All of that is poured in raw and unfiltered, just like water flowing into a lake. That is a data lake.

> 1 C: "DATA LAKE: RAW data, structured AND unstructured, in its original form"

N037 · Computer programmes that learn from voices and pictures take their raw data from this lake.

> 1 C: "Use: big data, real-time analysis, machine learning"

N038 · So a warehouse is clean and sorted. A mart is one small corner of it. And the lake holds everything, raw.

> 1 C: "WAREHOUSE clean, whole bank · MART one department · LAKE raw, everything"

N039 · The treasury wants only its own figures. Another department wants recorded calls and photos. Which of the two goes to a data mart, and which to the data lake?

> 1 C: "Only treasury figures · calls and photos → where?" · H: 8 s

N040 · The first one in a data mart, the second one in the data lake.

> 1 C: "Data mart · data lake"

## Digging for gold

N041 · Now we have the data, clean in the warehouse and raw in the lake. But a full store alone is not enough. Somebody must find something useful in it. Somebody must find something in it.

> 1 C: "Data ≠ knowledge"

N042 · Gowri lets a machine search in it. It finds something that nobody had asked for. People who buy wheat on Tuesdays and pay a school in March almost always pay back their loans.

> 1 C: "Hidden pattern found"

N043 · That is data mining. You dig in a great heap of data, and find hidden patterns.

> 1 C: "DATA MINING: statistics + machine learning find HIDDEN PATTERNS"

N044 · Banks use it for four things. Who is good for a loan? Which payment smells of fraud?

> 1 C: "CREDIT SCORING · FRAUD / money-laundering alerts"

N045 · Who will leave us soon? And who could need one more product?

> 1 C: "CHURN prediction · CROSS-SELLING"

N046 · So the warehouse is the mine, and mining is the digging.

> 1 C: "Warehouse = storage · mining = analysis"

N047 · For the exam, remember one committee name here. Who recommended data warehouses and data mining to our banks? The Vasudevan Committee, in nineteen ninety-nine.

> 1 C: "VASUDEVAN COMMITTEE, 1999: data warehousing and data mining in banks"

N048 · Do not mix him up with Rangarajan. His committee brought the first computers into the branches.

> 1 C: "Rangarajan 1983 / 1988: computers in branches"

N049 · A bank's system discovers that customers who call twice in a week often close their account. Is that data warehousing, or data mining?

> 1 C: "Hidden pattern in calls → warehousing or mining?" · H: 5 s

N050 · Data mining.

> 1 C: "Data mining"

## Can we trust it?

N051 · All this digging helps only if the numbers are true. What if somebody in the data centre changes one zero? Then a good customer looks like a bad one, and the bank makes the wrong decision.

> 1 C: "Wrong data → wrong decisions"

N052 · So the data must stay accurate, complete, and consistent, from the first day to the last. That is data integrity.

> 1 C: "DATA INTEGRITY: accurate, complete, consistent, not changed without permission"

N053 · It does not mean secret. That is confidentiality. Integrity means unspoiled.

> 1 C: "Integrity = unspoiled · confidentiality = secret"

N054 · A file reached us with two lines missing, even though nobody read it. What was hurt: confidentiality, or integrity?

> 1 C: "Two lines missing, nobody read it → what is hurt?" · H: 6 s

N055 · Integrity.

> 1 C: "Data integrity"

## Rangpo, Teesta Commercial Bank

N056 · Now some practice, up in the mountains. In Rangpo, where the lorries wait for the bridge, Pema of Teesta Commercial Bank has four questions on her desk.

> 1 C: "Case: Teesta Commercial Bank, Rangpo · Pema"

N057 · Bimala, her senior, wants to ask the core banking system itself how loans have grown in the last fifteen years. What does Pema propose?

> 1 C: "Q1. 15-year question → where to ask?" · H: 6 s

N058 · To ask the data warehouse. Otherwise the counters freeze again.

> 1 C: "Warehouse (OLAP)"

N059 · Passang sends a list of customer names, some in capitals, some with full stops, some repeated twice. In which step is that cleaned up?

> 1 C: "Q2. Doubles, different spellings → step?" · H: 5 s

N060 · In the transform step.

> 1 C: "Transform"

N061 · The card department wants a small store only for cards. What is that called?

> 1 C: "Q3. Store for one department → ?" · H: 5 s

N062 · A data mart.

> 1 C: "Data mart"

N063 · And somebody proposes to delete everything in the warehouse that is older than one year. Which property would he break?

> 1 C: "Q4. Delete old data → against which property?" · H: 7 s

N064 · Non-volatile. Nothing that is stored there is deleted or written over.

> 1 C: "Non-volatile"

## Five questions, the way they come in the paper

N065 · One line of question, one line of answer. One. What does E-T-L stand for?

> 1 C: "1. ETL = ?" · H: 5 s

N066 · Extract, transform, load.

> 1 C: "Extract, Transform, Load"

N067 · Two. For which processing is core banking made?

> 1 C: "2. Core banking: OLTP or OLAP?" · H: 4 s

N068 · For O-L-T-P.

> 1 C: "OLTP"

N069 · Three. Where is raw data stored, including pictures and voice recordings?

> 1 C: "3. Raw data, also unstructured?" · H: 4 s

N070 · In the data lake.

> 1 C: "Data lake"

N071 · Four. Which committee recommended data warehousing?

> 1 C: "4. Data warehousing: committee?" · H: 5 s

N072 · The Vasudevan Committee.

> 1 C: "Vasudevan Committee"

N073 · Five. Finding hidden patterns in a large amount of data. What is that called?

> 1 C: "5. Hidden patterns in large data?" · H: 5 s

N074 · Data mining.

> 1 C: "Data mining"

## From memory

N075 · The statement goes back into its envelope, and now three quick things to remember. One. What are the four properties of a data warehouse?

> 1 C: "Memory 1: four properties?" · H: 11 s

N076 · Subject-oriented, integrated, time-variant, non-volatile. Second. Warehouse, mart, lake. Which one is only for one department?

> 1 C: "Memory 2: one department?" · H: 4 s

N077 · The mart. And the last. What does integrity mean?

> 1 C: "Memory 3: data integrity?" · H: 6 s

N078 · That the data is accurate, complete, and unspoiled.

> 1 C: "Accurate, complete, consistent"

N079 · Puttamma has listened with her mouth open. So each night a caravan takes my wheat out of the shop, she says, washes it, and puts it on a shelf. There it stays. And then somebody digs, and finds out that I am honest. They could have asked me.

> 1 M: centre "C09: data of a bank" · "OLTP: counter, core banking · OLAP: questions, warehouse" · "Warehouse: subject-oriented, integrated, time-variant, non-volatile · Vasudevan Committee 1999" · "ETL: extract, transform, load · ELT: load first" · "Mart: one department · lake: raw, also unstructured" · "Mining: hidden patterns, credit, fraud, churn, cross-selling" · "Integrity: accurate, complete, consistent"

N080 · But then she gets up. And now another bank calls me, and it already knows what I earn. Who has told them? May they do that?

> 1 C: "Homework: may a bank show my data to another one?"

N081 · She leaves a small bag of flour on the table. Extract, says our clerk Thimmaiah, and carries it home.

> 1 C: "Next: consent, fintech and open banking"
