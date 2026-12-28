# C02b · "Eight Children and a Ball of String" · CLASS EDITION (c1, with cue sheet)

- Status: **c2.1 LOCKED (26 Dec 2026)** · 20 of 20 past questions · last two fresh listeners 8 / 8.5 / 8.5 / 8.5 and 9 / 9 / 9 / 9 (clarity, flow, exam, keep watching)
- Syllabus: C1.2, C4.3 (network topologies, OSI and TCP / IP protocols).
- Rule / Edition note (opening card): "JAIIB Principles & Practices of Banking · Module C · May / June 2027".
- Story: Kadamba Bank, Hosapete: Keerthana, Thimmaiah, Gowri; children of a school. Case: Lendi Commercial Bank, Ashti: Namrata, Suhas, Irshad.
- Greeting / goodbye: fresh for C02b.

---

## Opening

N001 · Hold this end of the string, please, and do not let go. We are in a schoolyard in Hosapete, it is Bank Day, and Keerthana has to explain a computer network to eight children who would rather play cricket.

> 1 C: "JAIIB Principles & Practices of Banking · Module C · May / June 2027"

N002 · You had to think of other shapes. In our branch every cable runs to one box in the middle. Could it be done differently?

> 1 C: "Homework: other shapes → which one is best for a bank?"

N003 · Yes, in five ways. And because each child is a computer today, we shall see at once what is good and what is bad.

> 1 C: "5 shapes, children = computers"

N004 · The shape of a network is called its topology.

> 1 C: "TOPOLOGY = the arrangement of computers and links in a network"

## The star

N005 · Keerthana puts the smallest girl into the middle. Seven children stand around her, and each one holds his own string to her. If a child wants to say something, he tells her, and she passes it on.

> 1 C: "STAR: each computer has its OWN link to ONE CENTRAL switch or hub"

N006 · That is just like the central box in our branch. This shape is called the star, and most banks use it in their branches.

> 1 C: "STAR = most used in BANK branches"

N007 · Why? A boy lets go of his string. What happens? He is out, and all the others go on playing.

> 1 C: "One cable fails → only that computer is out"

N008 · You can spot the broken link right away, and if a new child joins, it needs only one more string.

> 1 C: "Easy to find the fault · easy to add a computer"

N009 · But now the small girl in the middle has to leave. And all are silent.

> 1 C: "Central switch fails → ALL are out (single point of failure)"

N010 · In a branch one desk has lost the connection, the other seven work. What is broken: the cable of the desk, or the box in the middle?

> 1 C: "One desk out, seven work → cable or central box?" · H: 6 s

N011 · The cable of that desk.

> 1 C: "Star: one link, one desk"

## The bus

N012 · Next game. One long rope from wall to wall, and all eight hold on to it. It is their backbone. If one shakes it, all feel it.

> 1 C: "BUS: all computers on ONE COMMON cable, the BACKBONE"

N013 · That is the bus. It needs very little cable, so it is cheap.

> 1 C: "Cheap, little cable"

N014 · But everybody hears what anybody says. A spy needs only to touch the rope.

> 1 C: "Least SECURE: everybody can listen in"

N015 · And if two shake it at once, nobody understands anything.

> 1 C: "Collisions"

N016 · And now Keerthana takes the scissors and cuts it in the middle. The game is over for all.

> 1 C: "Backbone breaks → the WHOLE network fails · LEAST FAULT-TOLERANT"

N017 · A shop has all its computers on one long cable. A rat bites through it at night. How many of them work in the morning?

> 1 C: "One backbone cable cut → how many work?" · H: 5 s

N018 · None.

> 1 C: "Bus: all down"

## The ring

N019 · Now they make a circle. Each one gives his right hand to one neighbour, and his left hand to the other.

> 1 C: "RING: each computer is linked to exactly TWO neighbours, a closed loop"

N020 · Who may speak? Keerthana gives them a red ball. Only the one who has the ball may speak. Then he passes it to the right. So no two of them speak at once.

> 1 C: "TOKEN PASSING: only the holder of the token may send → no collisions"

N021 · The ball is called the token. In the ring it goes round, always in the same direction.

> 1 C: "TOKEN · data flows in ONE DIRECTION only"

N022 · An exam question may claim that in a ring, data runs in both directions at once. That is wrong.

> 1 C: ""Both directions at the same time" ✗"

N023 · And if one child leaves the circle? Then the ball falls down, and all stop.

> 1 C: "One computer fails → the ring is broken"

N024 · In which game was the red ball: in the star, in the bus, or in the ring?

> 1 C: "Token passing: star · bus · ring?" · H: 4 s

N025 · In the ring.

> 1 C: "Ring"

## The net and the tree

N026 · And now the wild one. Each child ties a string to each other child. It takes ten minutes, and nobody can walk any more.

> 1 C: "MESH: EVERY computer linked to EVERY other computer"

N027 · It is a mesh. The children pull at the strings, and Keerthana cuts one. Nothing happens. She cuts three more. Nothing happens, there is always another way.

> 1 C: "Many paths → HIGHEST FAULT TOLERANCE"

N028 · So why doesn't everybody use a mesh? Because it uses up all the string, it needs the most cable and has the highest cost.

> 1 C: "HIGHEST COST, most cable, hard to install"

N029 · We use it where the link must never fail, between major data centres.

> 1 C: "Use: backbone between data centres"

N030 · And the last one is simple. The head teacher passes a message to two teachers, and each teacher passes it to four children. That is a tree.

> 1 C: "TREE: a root, branches, and sub-branches · several STARS on one backbone"

N031 · It is good for a large office with many departments. You add a branch to the tree when you need one.

> 1 C: "Good for many departments, easy to extend · root fails → branches cut off"

N032 · Four children all hold a string to each of the others. One string is cut. Can all still talk to each other?

> 1 C: "Mesh, one link cut → all connected?" · H: 5 s

N033 · Yes. They go around it.

> 1 C: "Another path"

N034 · One bank wants the least cable. Another one wants a network that never goes down. Which shape does each one take?

> 1 C: "Least cable · never stops → shapes?" · H: 8 s

N035 · The first one the bus, the second one the mesh.

> 1 C: "Bus · mesh"

## The string and what runs on it

N036 · One boy has a clever question. In the star, he says, the strings look like a star. But if the girl in the middle calls everything out to all of us, is it not like the rope?

> 1 C: "Shape of the cables ≠ way of the data"

N037 · He is right, and there are two words for it. How the cables lie is the physical topology.

> 1 C: "PHYSICAL topology: how cables and computers are laid out"

N038 · And how the data really runs is the logical topology.

> 1 C: "LOGICAL topology: how the DATA FLOWS"

N039 · And one more word that people often mistake for a shape is Ethernet. It is not a topology; it is a wired networking technology.

> 1 C: "ETHERNET: not a topology"

N040 · A question asks, which kind of topology shows how the data moves? Physical, logical, or mechanical?

> 1 C: "Data flow: physical · logical · mechanical?" · H: 5 s

N041 · Logical.

> 1 C: "Logical topology"

## The rules of talking

N042 · Now the string lies there, and nobody has said a word yet. The shape alone is not enough. The children must also agree how to speak. Such an agreement between computers is a protocol.

> 1 C: "PROTOCOL = agreed rules of communication"

N043 · For the whole internet there are a few great ones. The first is I-P, the Internet Protocol.

> 1 C: "IP = INTERNET PROTOCOL"

N044 · It works like a post office. It cuts a long message into small parcels, writes the address on each, and sends them off. Each one may take another road.

> 1 C: "IP: addressing + routing · PACKET SWITCHING: data in small packets, each finds its way"

N045 · It works on the third layer of the network model, called the network layer, where the router operates.

> 1 C: "IP = network layer (layer 3), used by the ROUTER"

N046 · But if a parcel is lost? For that there is a second one, T-C-P, the Transmission Control Protocol. It counts them, asks for the lost one again, and puts them into order.

> 1 C: "TCP = TRANSMISSION CONTROL PROTOCOL: complete, in the right order"

N047 · And two that you use every day. H-T-T-P, the Hypertext Transfer Protocol, brings you a web page. S-M-T-P, the Simple Mail Transfer Protocol, carries your e-mail.

> 1 C: "HTTP: web pages · SMTP: e-mail"

N048 · In the paper there was a list. T-C-P, B-P-P, S-M-T-P, H-T-T-P. One of them does not exist.

> 1 C: "TCP · BPP · SMTP · HTTP"

N049 · Which of the four is not an internet protocol?

> 1 C: "Not an internet protocol?" · H: 5 s

N050 · B-P-P.

> 1 C: "BPP"

N051 · Which one looks after lost parcels: I-P, or T-C-P?

> 1 C: "Lost packets: IP or TCP?" · H: 4 s

N052 · T-C-P.

> 1 C: "TCP"

## Ashti, Lendi Commercial Bank

N053 · Now for some practice. Let us leave the string with the children. In Ashti, Namrata opens a new branch of Lendi Commercial Bank, and she has a plan of the rooms before her.

> 1 C: "Case: Lendi Commercial Bank, Ashti · Namrata"

N054 · She has nine desks. One broken cable must never stop the others, and the cost should stay reasonable. Which shape?

> 1 C: "Q1. 9 desks, one fault must not stop the rest, normal cost → ?" · H: 7 s

N055 · The star.

> 1 C: "Star"

N056 · Suhas, the builder, says, one cable along the wall is cheaper. What is the danger?

> 1 C: "Q2. One cable along the wall → danger?" · H: 7 s

N057 · If it breaks, all nine desks are dead.

> 1 C: "Bus: whole network fails"

N058 · The old branch had a circle with a token. One computer was switched off for repair. What happened to the others?

> 1 C: "Q3. Ring, one computer off → others?" · H: 6 s

N059 · They stopped too.

> 1 C: "Ring broken"

N060 · Irshad from the head office says, the data centre in Pune and the one in Nagpur must always find a way to each other. Which shape does he want?

> 1 C: "Q4. Data centres, always a way → ?" · H: 6 s

N061 · A mesh.

> 1 C: "Mesh"

## Five questions, the way they come in the paper

N062 · This is how it comes on the screen. One. Which topology is used most in banks?

> 1 C: "1. Most used in banks?" · H: 4 s

N063 · The star.

> 1 C: "Star"

N064 · Two. In which one is every computer connected to every other computer?

> 1 C: "2. Every node to every node?" · H: 4 s

N065 · In the mesh.

> 1 C: "Mesh"

N066 · Three. Which one fails completely if the backbone breaks?

> 1 C: "3. Backbone breaks, all fail?" · H: 4 s

N067 · The bus.

> 1 C: "Bus"

N068 · Four. In a simple ring, how does the data run: in one direction, or in both at once?

> 1 C: "4. Ring: one direction or both?" · H: 5 s

N069 · In one direction.

> 1 C: "One direction"

N070 · Five. Which one is not a topology: star, Ethernet, or bus?

> 1 C: "5. Not a topology: star · Ethernet · bus?" · H: 5 s

N071 · Ethernet.

> 1 C: "Ethernet"

## From memory

N072 · Before we wrap up, let us revise three quick things. One. Can you name the five network shapes?

> 1 C: "Memory 1: five topologies?" · H: 10 s

N073 · Star, bus, ring, mesh, tree. Second. What is the weak point of the star?

> 1 C: "Memory 2: star, weak point?" · H: 5 s

N074 · The box in the middle. And the last. What is the disadvantage of the mesh?

> 1 C: "Memory 3: mesh, drawback?" · H: 5 s

N075 · The most cable, and the highest cost.

> 1 C: "Cost"

N076 · The smallest girl explains it to her mother at the gate. In the star I was the middle, and all hung on me. On the rope, the bus, one cut was enough. In the ring you need the ball. And in the mesh, when everybody was tied to everybody, nothing could stop us, but we used up all the string.

> 1 M: centre "C02b: shapes of a network" · "Star: central switch, most used in banks, one cable = one desk" · "Bus: one backbone, cheap, least secure, all fail" · "Ring: two neighbours, token, one direction" · "Mesh: each to each, highest fault tolerance, highest cost" · "Tree: stars on a backbone" · "Physical = layout · logical = data flow" · "IP packets · TCP order · HTTP web · SMTP mail · BPP ✗"

N077 · On the way back Keerthana looks at the hills. There, behind them, is our smallest branch. No cable goes there. And yet they are on core banking. How?

> 1 C: "Homework: a branch without any cable → how is it connected?"

N078 · Our clerk Thimmaiah has kept the red ball. As long as he holds it, he says, nobody else may speak.

> 1 C: "Next: cables, waves and satellites"
