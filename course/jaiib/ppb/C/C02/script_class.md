# C02 · "The Cupboard with the Blinking Lights" · CLASS EDITION (c1, with cue sheet)

- Status: **c1.2 LOCKED (26 Dec 2026)** · 33 of 33 past questions · last two fresh listeners 8.5 / 8.5 / 8.5 / 8.5 and 9 / 8.5 / 9 / 9 (clarity, flow, exam, keep watching)
- Syllabus: C1.2 (LAN, WAN, networking devices, cables of a LAN).
- Rule / Edition note (opening card): "JAIIB Principles & Practices of Banking · Module C · May / June 2027".
- Story: Kadamba Bank, Hosapete: Keerthana, Thimmaiah, Gowri; Praveen (technician). Case: Jamb Commercial Bank, Selu: Komal, Kusum, Aniket.
- Greeting / goodbye: fresh for C02.

---

## Opening

N001 · There is a cupboard in Kadamba Bank that nobody opens. Today it is open, because the technician has come, and you may look in. Forty cables, and little green lights that blink like mad.

> 1 C: "JAIIB Principles & Practices of Banking · Module C · May / June 2027"

N002 · Each time Keerthana presses a key, one of them blinks. You were asked which way her entry travels to the data centre.

> 1 C: "Homework: from the branch to the data centre → by which way?"

N003 · It begins here, and it has two parts. A short way inside the branch, and a long way outside.

> 1 C: "Inside the house · outside the house"

## Inside and outside

N004 · All the computers of our branch are tied together, and to the printer too. That is a network. And because it stays in one building, it is a local one.

> 1 C: "LAN = LOCAL AREA NETWORK: one branch, one building"

N005 · Local Area Network, L-A-N, LAN. Praveen, the technician, likes it. It is fast, it is cheap, and it belongs to us.

> 1 C: "LAN: fast, low cost, private"

N006 · And why do we do it at all? Because then one printer is enough for eight people. And one copy of the files.

> 1 C: "ADVANTAGE: sharing of printers, files, data · one backup"

N007 · It has disadvantages too. It ends at the wall. Somebody must look after it. And in a large building it costs money to keep it running.

> 1 C: "LIMITS: small area · needs an administrator · upkeep in large buildings"

N008 · Now the long way. Our branch is tied to the data centre, five hundred kilometres away, and to all other branches. That is a Wide Area Network, WAN.

> 1 C: "WAN = WIDE AREA NETWORK: cities, countries · branches ↔ data centre"

N009 · For that we cannot pull our own cable across the fields. We rent lines, or we use a satellite.

> 1 C: "WAN: LEASED LINES · MPLS · satellite (VSAT) · VPN"

N010 · Between the two there is one for a city. A Metropolitan Area Network, M-A-N, MAN.

> 1 C: "MAN = METROPOLITAN AREA NETWORK: one city or campus"

N011 · Two wires. One goes from Keerthana's desk to the printer. The other one goes from our branch to the branch in Ballari. Which one is LAN, and which one is WAN?

> 1 C: "Desk → printer · Hosapete → Ballari → LAN? WAN?" · H: 7 s

N012 · The printer is on the LAN. Ballari is on the WAN.

> 1 C: "LAN · WAN"

N013 · A manager says, the LAN lets us share data, that is a disadvantage. Is he right?

> 1 C: ""Sharing data is a disadvantage of a LAN" → right?" · H: 5 s

N014 · No. That is its greatest advantage.

> 1 C: "Sharing = advantage"

## The card and the cable

N015 · Praveen pulls out a small circuit card from a computer. Without it the computer is alone. It is the network interface card, the N-I-C.

> 1 C: "NIC = NETWORK INTERFACE CARD: joins a computer to the network"

N016 · It decides which language the computer speaks in the network. And it carries a number that no other card in the world has.

> 1 C: "The LAN's protocol depends on the NIC · own hardware number: MAC ADDRESS"

N017 · This is the MAC address. MAC stands for Media Access Control.

> 1 C: "MAC = MEDIA ACCESS CONTROL"

N018 · From the card goes a cable. It looks like a telephone wire, only thicker. Inside there are pairs of copper wires, twisted around each other. That is why it is called twisted pair. The older coaxial cable, a thick one like behind a television, is hardly used in an office network any more.

> 1 C: "TWISTED PAIR cable, e.g. Cat 5e: the usual LAN cable"

N019 · On it the plug says Cat five e. It is good for one hundred metres, not more. After that the signal becomes weak.

> 1 C: "Cat 5e: max 100 METRES for one piece"

N020 · And if the store room is one hundred and sixty metres away? Then you put something in the middle that makes the signal strong again.

> 1 C: "Longer → something in between"

N021 · The common language in a branch network is called Ethernet. It is a technology, a way of speaking. It does not say how the cables are laid.

> 1 C: "ETHERNET = LAN technology / standard, not a topology"

N022 · Must there be a cable at all? No. A printer, a laptop, a phone, even a smart thermostat can do it by radio. That is Wi-Fi.

> 1 C: "WIRELESS: printer, PC, thermostat, all of them"

N023 · A new desk stands one hundred and thirty metres from the cupboard. Can a single Cat five e cable reach it?

> 1 C: "130 m, one Cat 5e cable → ?" · H: 5 s

N024 · No. It ends at one hundred metres.

> 1 C: "Max 100 m"

## Three boxes that look the same

N025 · In the cupboard there are flat boxes with rows of sockets for cables, called ports. Three of these boxes look almost alike. In past exams these three have come more than forty times.

> 1 C: "HUB · SWITCH · ROUTER (asked over 40 times)"

N026 · The oldest one is the hub. You send a letter for our manager Gowri into it, and it copies the letter and throws it to all.

> 1 C: "HUB: sends every signal to ALL ports (broadcast)"

N027 · All must look, and seven of them throw it away. And if two send at once, the letters crash into each other.

> 1 C: "Hub: collisions · only one direction at a time (HALF-DUPLEX)"

N028 · It is not clever, it only knows electricity. So we say, it works on layer one, the physical layer.

> 1 C: "HUB = LAYER 1, PHYSICAL layer"

N029 · Wait, what is a layer? Network engineers divide the work into seven layers, called the OSI model, like seven floors of a building. On the lowest floor there is only wire and current. The higher the floor, the cleverer the work.

> 1 C: "OSI MODEL: 7 LAYERS, from the wire (1) up to the program (7)"

N030 · You need only the lowest three.

> 1 C: "Layers 1, 2, 3"

N031 · The second one is the switch. It reads the number of the card, the MAC address, and gives the letter only to Gowri.

> 1 C: "SWITCH: reads the MAC ADDRESS, sends ONLY to the right port"

N032 · No crash, and both sides can speak at once. With a hub, only one can speak at a time. The switch works on layer two, the data link layer.

> 1 C: "SWITCH = LAYER 2, DATA LINK layer · full-duplex"

N033 · So today a branch buys switches, and no hubs.

> 1 C: "In a branch LAN: SWITCH"

N034 · The third one stands at the door to the outside. It does not know Gowri. It knows other networks, and it finds the best way to them. That is the router.

> 1 C: "ROUTER: connects DIFFERENT NETWORKS, finds the best path"

N035 · It does not look at the number of the card. It looks at another address, the I-P address. It says in which network somebody lives.

> 1 C: "Router reads the IP ADDRESS"

N036 · It works on layer three, the network layer.

> 1 C: "ROUTER = LAYER 3, NETWORK layer · full-duplex"

N037 · One throws to all. One gives to the right person. One finds the way to another network. In this order, who are they?

> 1 C: "To all · to one · to another network → names?" · H: 9 s

N038 · Hub, switch, router.

> 1 C: "Hub (1) · switch (2) · router (3)"

N039 · Somebody has written, a hub is cleverer and faster than a switch. Is that right?

> 1 C: ""Hub better than switch" → right?" · H: 4 s

N040 · No, it is the other way round.

> 1 C: "Switch is better"

## Five more helpers

N041 · Besides these three boxes there are some smaller helpers, and Praveen has a few of them in his bag. Each one has only one job.

> 1 C: "Five more devices"

N042 · This one makes a weak signal strong again. The repeater.

> 1 C: "REPEATER: amplifies and sends on a weak signal (layer 1)"

N043 · You would need it on the way to the store room.

> 1 C: "Beyond 100 m"

N044 · The next one joins two pieces of the same network. The bridge.

> 1 C: "BRIDGE: joins two parts of ONE network (layer 2)"

N045 · Do not confuse it with the router. A bridge joins two parts of one network. The router joins two different networks.

> 1 C: "Bridge: same network · router: different networks"

N046 · The language of a computer is digital, only ones and zeros. An old telephone line carries analog waves. This one turns the one into the other, and back. The modem.

> 1 C: "MODEM = MODULATOR-DEMODULATOR: digital ↔ analog"

N047 · If two networks speak different languages, you need an interpreter. That is the gateway.

> 1 C: "GATEWAY: translates between different protocols"

N048 · And the next one is a guard. It looks at everything that comes in, and throws out what is not allowed. The firewall.

> 1 C: "FIREWALL: checks the traffic, blocks what is not allowed"

N049 · And one more name hides among them in the exam, and does not belong there. The hardware security module, H-S-M. It is a safe for secret keys, not a network device.

> 1 C: "HSM = HARDWARE SECURITY MODULE: keeps secret keys, NOT a network device"

N050 · And a V-P-N, a virtual private network? That is not a box at all. It is a secret tunnel through the open internet.

> 1 C: "VPN = VIRTUAL PRIVATE NETWORK: encrypted tunnel, amplifies nothing"

N051 · A signal gets weak over a long distance. Which device do you use: the modem, the repeater, or the firewall?

> 1 C: "Weak signal → modem · repeater · firewall?" · H: 5 s

N052 · The repeater.

> 1 C: "Repeater"

N053 · Two networks speak different languages. Which helper now?

> 1 C: "Different protocols → ?" · H: 5 s

N054 · The gateway.

> 1 C: "Gateway"

## Selu, Jamb Commercial Bank

N055 · Now you are the technician. Komal of Jamb Commercial Bank has a problem in her branch, and nobody comes to help her.

> 1 C: "Case: Jamb Commercial Bank, Selu · Komal"

N056 · The branch can print, and all its computers can see each other. But the data centre does not answer. Which box does she check first?

> 1 C: "Q1. LAN works, no data centre → which box?" · H: 7 s

N057 · The router. It is the door to the outside.

> 1 C: "Router / WAN link"

N058 · Her colleague Kusum found an old box in the attic. If one computer sends, the lights of all the others blink too. What is it?

> 1 C: "Q2. All ports blink → ?" · H: 6 s

N059 · A hub.

> 1 C: "Hub: broadcast"

N060 · Aniket, the clerk, says, the box must know the I-P address, then it is a switch. What does Komal answer?

> 1 C: "Q3. "Switch works with the IP address" → ?" · H: 6 s

N061 · No. A switch reads the MAC address. The I-P address is for the router.

> 1 C: "Switch: MAC · router: IP"

N062 · And the technician on the phone says, take out the network card, clean it, and put it back. What happens to the computer in the meantime?

> 1 C: "Q4. Without the NIC → ?" · H: 6 s

N063 · It is cut off from the network.

> 1 C: "No NIC, no network"

## Five questions, the way they come in the paper

N064 · Let me ask you like an examiner. One. On which layer does a router work?

> 1 C: "1. Router: OSI layer?" · H: 5 s

N065 · On layer three, the network layer.

> 1 C: "Layer 3, Network"

N066 · Two. Which device turns digital into analog, and back?

> 1 C: "2. Digital ↔ analog?" · H: 5 s

N067 · The modem.

> 1 C: "Modem"

N068 · Three. Which one is not a network device: switch, hub, gateway, or H-S-M?

> 1 C: "3. Not a network device: switch · hub · gateway · HSM?" · H: 5 s

N069 · The H-S-M.

> 1 C: "HSM"

N070 · Four. Which cable is commonly used for a LAN: Cat five e, coaxial, or H-D-M-I?

> 1 C: "4. Usual LAN cable: Cat 5e · coaxial · HDMI?" · H: 5 s

N071 · Cat five e.

> 1 C: "Cat 5e twisted pair"

N072 · Five. A hub. Can it send and receive at the same time?

> 1 C: "5. Hub: both directions at once?" · H: 5 s

N073 · No, only one after the other.

> 1 C: "Half-duplex"

## From memory

N074 · Praveen closes the cupboard. Before we finish, three quick recap questions. One. The three brothers, and on which layer each of them works?

> 1 C: "Memory 1: three boxes, three layers?" · H: 10 s

N075 · Hub, one. Switch, two. Router, three. Second. How far does one piece of Cat five e go?

> 1 C: "Memory 2: Cat 5e?" · H: 4 s

N076 · One hundred metres. And the last. Which address does the switch read, and which one the router?

> 1 C: "Memory 3: two addresses?" · H: 7 s

N077 · The switch the MAC address, the router the I-P address.

> 1 C: "MAC · IP"

N078 · Thimmaiah, our oldest clerk, explains it to our manager Gowri. Inside the branch everything goes to one box, the switch. It knows each computer by its network card. If something must go out, a second box finds the way, the router. And the old one, the hub, shouted to everybody. A little like me, he says, before I had a telephone.

> 1 M: centre "C02: the network of a branch" · "LAN: one building · MAN: city · WAN: branches and data centre" · "NIC with MAC address · Cat 5e, 100 m · Ethernet = technology" · "Hub: layer 1, to all, half-duplex · switch: layer 2, MAC, to one · router: layer 3, IP, between networks" · "Repeater strengthens · bridge joins parts · modem digital ↔ analog · gateway translates · firewall guards" · "HSM is not a network device"

N079 · All eight cables of our desks run to one box in the middle. Is that the only way to do it? We could also join them all to one long cable, or link them in a circle.

> 1 C: "Homework: other shapes → which one is best for a bank?"

N080 · Praveen forgets his screwdriver on Gowri's desk. She puts it into the vault. Found property, she says.

> 1 C: "Next: the shapes of a network"
