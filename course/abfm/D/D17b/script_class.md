# D17b · "A Hundred Small Machines" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 5 r3: 9 / 9 / 9.5 / 9.5 · Gemini 3 r4: 8 / 8 / 9 / 8.5 · Gemini 2 r5: 9 / 9 / 9 / 9; their points mended
- Syllabus: D5.4 — big data: the five Vs, Hadoop, Spark, NoSQL, data lake, cloud, uses and challenges.
- Rule / Edition note (opening card): "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026".
- Story: Thulir Dryers and Mandovi Bank, Coimbatore: Kabir (he); Swathi (she); Yazhini (she); Mr. Ponnappa (he); see `story_D.md` and `D_status.md`.
- Figures: 5,000 dryers × 60 × 24 = 72,00,000 readings a day; block copies 3. Case: Konkan Fish Links (Sushma, Bernard).
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## Seventy-two lakh

N001 · Five thousand dryers. Each one sends a number every minute. How many is that in one day? Take your calculator.
> 1 B: "CAIIB ABFM · Advanced Business and Financial Management · Module D · May / June 2027 · rules up to 31 December 2026" · H: 18 s

N002 · Seventy-two lakh. In one day. And that's without the pictures. Kabir writes the number on the wall, and Yazhini wipes it off, because it frightens her.
> 1 B: "5,000 × 60 × 24 = 72,00,000"

N003 · You can buy a bigger machine for that. And next year an even bigger one. Or you do it like in the kitchen at a temple festival. Not one giant pot, but a hundred small ones, and a hundred cooks.
> 1 S: a hundred small pots on a hundred small fires

N004 · That's the whole idea of big data. Today, five words with V, the names of the cooks, and whether a bank may put its data into somebody else's kitchen.
> 1 C: "BIG DATA: 5 Vs · HADOOP, SPARK · DATA LAKE · CLOUD · uses, dangers"


## Five words with V

N005 · When's something big? Not simply when it's a lot. An American wrote it down in two thousand one, Doug Laney, first with three words. How much, how fast, and how mixed.
> 2 C: "BIG DATA: too large, fast and mixed for an ordinary database · DOUG LANEY, 2001: 3 Vs"

N006 · How much there is, that's volume. That it comes every minute, without a break, that's velocity. And that there are numbers, pictures and voices among it? It starts with a V, too.
> 2 C: "1 VOLUME how much · 2 VELOCITY how fast · 3 = ? numbers, pictures, voices" · H: 5 s

N007 · Variety.
> 2 C: "3 VARIETY"

N008 · Two more were added later. Dryer number four hundred always sends minus nine. Can I believe it? That's veracity. In Latin, verus, true.
> 2 C: "4 VERACITY: can I TRUST it?"

N009 · And the fifth is value. What do I get out of it? If it's nothing, then you've only got a full disk.
> 2 C: "5 VALUE: is it USEFUL?"

N010 · Listen, and tell me the V for each. A thousand new pictures a second. Then, half the addresses are wrong. And then, mails, videos and tables, all together.
> 2 C: "1,000 pictures a SECOND = ? · half the addresses WRONG = ? · mails, videos, tables = ?" · H: 12 s

N011 · Velocity, veracity, variety.
> 2 C: "VELOCITY · VERACITY · VARIETY"

N012 · Many mix up two of them. Variety means many kinds. Veracity means true. And now an exam question. Which of these is not a characteristic of big data: volume, velocity, variety, or veracity?
> 2 C: "NOT a mark of big data: volume / velocity / variety / veracity ?" · H: 6 s

N013 · None of them. All four are genuine characteristics of big data, so the question itself was wrong. If you see that, look for something that isn't on the list of five.
> 2 C: "ALL are real Vs · look for an option outside the 5"

N014 · And the many kinds have three names. A table with rows and columns is orderly, structured. A video isn't, unstructured. And something in between, with labels but without a table, like the messages of the dryers?
> 2 C: "STRUCTURED: tables · UNSTRUCTURED: text, video · between, with labels ( JSON, XML ) = ?" · H: 5 s

N015 · Semi-structured.
> 2 C: "SEMI-STRUCTURED"


## The kitchen with a hundred pots

N016 · Now to the cooks. The most famous kitchen is called Hadoop. You take a hundred cheap, ordinary computers, and cut the data into blocks. Each one gets a few.
> 3 C: "HADOOP: many cheap machines together ( a CLUSTER ) · data cut into BLOCKS"

N017 · What if one of the hundred breaks? So every block is copied onto several machines, usually three. If one dies, nobody notices.
> 3 C: "each block kept in COPIES, usually 3 → one machine fails, no loss"

N018 · In this kitchen there are two kinds of helpers. One, the NameNode, keeps a list that says which block is on which machine. She doesn't cook at all. The others, the DataNodes, have the blocks, and hand them out when somebody asks.
> 3 C: "NAMENODE: the BOOK, which block is where · DATANODES: hold the BLOCKS, serve reading and writing"

N019 · Now test this—it's a favourite exam question. A customer's photo has to be read. Who gives the block out, the NameNode or a DataNode?
> 3 C: "read a block → who hands it out: NAMENODE / DATANODE ?" · H: 5 s

N020 · The DataNode. It stores the real blocks, reads them and writes them. That's its main job.
> 3 C: "STORES actual BLOCKS · read and write"

N021 · And one man stands at the door and shares out the work. You take these four machines, you wait ten minutes. He stores nothing himself. His name is YARN.
> 3 C: "YARN: manages and SCHEDULES the cluster's resources ( computing power ) · stores nothing"

N022 · Who knows where the block is? Who has it? Who shares out the machines?
> 3 C: "knows where = ? · has it = ? · shares out machines = ?" · H: 8 s

N023 · NameNode, DataNode, YARN.
> 3 C: "NAMENODE · DATANODE · YARN"

N024 · The first way of cooking inside Hadoop, called MapReduce, was slow. After every step the cook put everything into the cupboard and took it out again. The new one is called Spark. It keeps everything on the table, that's the working memory. Have a guess. How many times faster can it be, ten times or a hundred times?
> 3 C: "MAPREDUCE ( Hadoop ): after each step to the DISK · SPARK: keeps it in MEMORY → faster by 10 / 100 × ?" · H: 5 s

N025 · Sometimes a hundred times. So you take Spark when it has to be quick, to catch fraud at once, or for machine learning.
> 3 C: "SPARK: in memory, up to 100 × · live streams, machine learning"

N026 · A bank calculates all interest once, overnight. A bank checks every card payment in the same second. Which kitchen for which?
> 3 C: "all interest, overnight = ? · each card payment in the same second = ?" · H: 6 s

N027 · The old one is enough for the night. For the second you need Spark.
> 3 C: "MAPREDUCE ( batch ) · SPARK ( live )"

N028 · Before we see where to store all this data, one quick word on databases. A normal database wants everything in tables. Letters and family trees don't fit into them. For that there are databases without tables. NoSQL.
> 3 C: "NoSQL databases: documents, pairs, graphs · no fixed tables · grow by adding machines"


## The lake and the bottle

N029 · And where do you keep it all? Think of water. In the bottle, it's clean, filtered, with a label on it. That's the warehouse. Before something gets in, it's cleaned. That's schema on write.
> 4 C: "DATA WAREHOUSE = bottled water: cleaned, ordered FIRST · schema on WRITE"

N030 · A lake takes in everything as it comes. Rain, leaves, fish. You clean it only when you want to drink. That's schema on read. That's a data lake.
> 4 C: "DATA LAKE = everything RAW · order it only when you READ: schema on READ"

N031 · You know E-T-L, extract, transform, load. That's the way of the bottle. In the lake it's the other way round. First load, then transform. So what do the three letters become?
> 4 C: "bottle: E – T – L · lake: E – ? – ?" · H: 5 s

N032 · E-L-T.
> 4 C: "ELT: LOAD raw, TRANSFORM later"

N033 · All the camera pictures of the dryers, and nobody knows yet what they'll be good for. The yearly figures for R-B-I. Lake or bottle?
> 4 C: "raw camera pictures = ? · yearly figures for RBI = ?" · H: 6 s

N034 · Lake, bottle.
> 4 C: "LAKE · WAREHOUSE"

N035 · And some want both in one, the wide lake and the order of the bottle. They've called it a lakehouse.
> 4 C: "LAKEHOUSE: the lake's freedom + the warehouse's ORDER"

N036 · And if nobody looks after a lake? Pictures lie next to lists, and after a year nobody finds anything. Then it's called a data swamp. What was missing, more data, or a catalogue?
> 4 C: "a data lake without rules = DATA SWAMP · missing: more data / a CATALOGUE ?" · H: 4 s

N037 · A catalogue. They really say swamp.
> 4 C: "DATA SWAMP → needs a CATALOGUE and rules"


## May the bank go into the cloud?

N038 · A hundred machines of your own are expensive, and on most days they'd have nothing to do. You can rent them. By the hour, from a large supplier. That's the cloud.
> 5 C: "CLOUD: rented computing · more when needed, pay for what you USE"

N039 · Swathi's boss is afraid. Our customers' accounts in somebody else's house? Never. And the new fraud program needs a hundred machines, but only on festival days. What would you do?
> 5 C: "accounts must be SAFE · festival days need 100 machines → solution?" · H: 7 s

N040 · Both. The accounts stay on the bank's own machines. And the great load of the festival days goes to the rented ones. That's called hybrid.
> 5 C: "HYBRID CLOUD: core and personal data in the OWN house + public cloud for the PEAKS"

N041 · What's the main advantage when a bank joins its old system with the cloud? It's cheaper in any case. It never fails. Or, it's flexible and still safe.
> 5 C: "old system + cloud → main benefit: always cheaper / never fails / FLEXIBLE and SECURE ?" · H: 6 s

N042 · Flexible and safe, both at once. It's not free, though. Two worlds have to fit together.
> 5 C: "FLEXIBILITY, scale + SECURITY · price: harder to connect and watch"

N043 · And the worries with big data? Bad data. High costs. Separate data silos that do not fit together. Too few people who can do it. And data protection. In one past exam question, an option says 'limited privacy concerns'. Is that a real worry?
> 5 C: "WORRIES: quality · cost · joining silos · too few experts · PRIVACY · "limited privacy concerns" = a challenge?" · H: 6 s

N044 · No. Limited worries aren't worries. Privacy is a large one. That was the wrong option.
> 5 C: "✗ privacy is a BIG challenge ( DPDP Act 2023 )"


## What's it good for?

N045 · Now, where do banks and businesses actually use big data? Catch fraud within seconds. Know every customer across all counters and channels. Send lorries by the shortest way. Repair a machine before it breaks.
> 6 C: "USES: FRAUD in seconds · one view of each CUSTOMER · SUPPLY CHAIN routes, stock · PREDICTIVE MAINTENANCE · dynamic pricing"

N046 · Serving customers, catching fraud, or a better supply chain. For which of them do you use it?
> 6 C: "customer service / fraud detection / supply chain → ?" · H: 4 s

N047 · For all of them.
> 6 C: "ALL"

N048 · And what's not a use, but a tool? Fraud detection, or Hadoop?
> 6 C: "TOOL, not a use: fraud detection / HADOOP ?" · H: 4 s

N049 · Hadoop. Don't mix up the kitchen with the meal.
> 6 C: "HADOOP = tool"


## Fish on the move

N050 · A case, five marks. Konkan Fish Links brings fish from Ratnagiri to nine cities, in cold lorries. Every lorry sends its temperature every second. The drivers send voice messages. Sushma looks after the computers, Bernard after the customers.
> 7 C: "KONKAN FISH LINKS: lorries send temperature every second · voice messages · 9 cities"

N051 · One. Every second. And voice as well as numbers. Which two Vs?
> 7 C: "Q1. every second = ? · voice + numbers = ?" · H: 6 s

N052 · Velocity and variety.
> 7 C: "VELOCITY · VARIETY"

N053 · Two. Everything goes unsorted into one store, and is only put in order when somebody needs it. What's that called, and is it E-T-L or E-L-T?
> 7 C: "Q2. = ? · ETL or ELT?" · H: 8 s

N054 · A data lake, E-L-T.
> 7 C: "DATA LAKE · ELT"

N055 · Three. If a lorry gets warm, the warning has to come at once. MapReduce or Spark?
> 7 C: "Q3. = ?" · H: 4 s

N056 · Spark.
> 7 C: "SPARK"

N057 · Four. Wages and bank data stay in the house, the rest runs on rented machines. Which kind of cloud?
> 7 C: "Q4. = ?" · H: 4 s

N058 · Hybrid cloud.
> 7 C: "HYBRID CLOUD"

N059 · Five. One of the machines breaks. Are the data on it lost?
> 7 C: "Q5. one DATANODE fails → data lost?" · H: 5 s

N060 · No. There are copies on others.
> 7 C: "✗ copies on other nodes"


## The quick round

N061 · Big data, small answers. Six questions. One. Who wrote down the first three Vs?
> 8 C: "Q1. = ?" · H: 4 s

N062 · Doug Laney.
> 8 C: "DOUG LANEY, 2001"

N063 · Two. Which V asks for trust?
> 8 C: "Q2. = ?" · H: 4 s

N064 · Veracity.
> 8 C: "VERACITY"

N065 · Three. The one with the book, NameNode or DataNode?
> 8 C: "Q3. = ?" · H: 4 s

N066 · NameNode.
> 8 C: "NAMENODE"

N067 · Four. What's YARN there for?
> 8 C: "Q4. = ?" · H: 4 s

N068 · It shares out the machines.
> 8 C: "RESOURCES, SCHEDULING"

N069 · Five. Schema on read, lake or warehouse?
> 8 C: "Q5. = ?" · H: 4 s

N070 · Lake.
> 8 C: "DATA LAKE"

N071 · Six. Databases without tables?
> 8 C: "Q6. = ?" · H: 4 s

N072 · NoSQL.
> 8 C: "NoSQL"


## Many pots

N073 · Yazhini writes the number on the wall again. Seventy-two lakh. It doesn't frighten her any more. Tell her the five words, the three helpers in the kitchen, and the lake and the bottle.
> 9 C: "5 Vs · 3 HELPERS · LAKE v. BOTTLE · whose KITCHEN?" · H: 22 s

N074 · How much, how fast and how mixed. How true, and what for. The book, the blocks and the man at the door. The lake is raw, the bottle's clean. And you have a kitchen of your own, with a rented one for the festival.
> 9 M: "5 Vs: volume, velocity, variety ( LANEY 2001 ) + veracity, value | HADOOP: blocks, 3 copies · NAMENODE book · DATANODE blocks · YARN schedules · MapReduce disk · SPARK memory · NoSQL | STORE: warehouse clean, ETL, on write · LAKE raw, ELT, on read · lakehouse · swamp | CLOUD: hybrid = flexible + secure | USES: fraud, customers, supply chain, maintenance | WORRIES: quality, cost, silos, skills, PRIVACY"

N075 · Think of your own phone. How many pictures are on it, and how many do you ever look at? Which V is missing?
> 9 C: "Your task: your phone's pictures → which V is weak?"

N076 · A hundred small machines, says Yazhini. And who looks at all that? Kabir turns his screen round. A page with the name Thulir on it. Since this morning, eleven people have looked at it, he says. And nine of them left after four seconds.
> 9 C: "Next time: WEB and MOBILE ANALYTICS: why do they leave?"
