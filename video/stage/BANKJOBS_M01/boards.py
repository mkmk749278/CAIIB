#!/usr/bin/env python3
"""The boards of M01, each tied to its spoken sentence; builds the whole bundle. python3 video/stage/BANKJOBS_M01/boards.py words.json"""
import io, json, os, re, sys, zipfile
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..'); sys.path.insert(0, R + '/tools/stage')
import boards_job as B
w = json.load(open(sys.argv[1])); S = B.sentences(w); ID = 'BANKJOBS_M01'


def at(n, word=None, k=1):
    """Start of sentence n, or of its k-th word like this."""
    q = S[n - 1]
    if not word: return round(q['s'], 2)
    c = lambda x: re.sub(r'\W', '', x).lower()
    return round([y for y in q['words'] if c(y['word']).startswith(c(word))][k - 1]['start'], 2)


end = lambda n: round(S[n - 1]['hold']['start'] + S[n - 1]['hold']['dur'], 2)  # when the pause after sentence n is over
E = lambda type, t, **k: dict(type=type, t=t, **k)
text = lambda t, s, x=640, y=360, size=44, **k: E('text', t, text=s, x=x, y=y, size=size, **k)
box = lambda t, s, x, y, w, h, tone='gold', **k: E('box', t, text=s, x=x, y=y, w=w, h=h, tone=tone, **k)
bar = lambda t, parts, x, y, w, h=90, **k: E('bar', t, parts=parts, x=x, y=y, w=w, h=h, **k)
arrow = lambda t, x1, y1, x2, y2, tone='gold', **k: E('arrow', t, x1=x1, y1=y1, x2=x2, y2=y2, tone=tone, **k)
out = []
def scene(n, heading, *items, t=None): out.append(dict(kind='picture', heading=heading, t0=at(n) if t is None else t, items=list(items)))


scene(1, 'Nine at Night, in a Saree Shop',
      text(at(1), "Kavya's shop, Anantapur", y=150), text(at(2), 'Shutter down, exam books out', y=215, size=40, tone='teal'),
      text(at(3), 'A customer in a hurry:', y=300, size=38),
      box(at(4), '₹640', 190, 350, 400, 150, size=80), box(at(4, 'thirty'), '37½% OFF', 690, 350, 400, 150, 'teal', size=64),
      text(at(5), 'How much is the saving?', y=590, size=52, tone='gold'))
scene(6, 'The Exam Clock',
      text(at(6), [[0, 'Where is the calculator?'], [at(7), 'No calculator in the exam']], y=160, size=46, tone='coral'),
      box(at(8), '35\nquestions', 110, 250, 320, 190, size=56), box(at(8, 'twenty'), '20\nminutes', 480, 250, 320, 190, 'teal', size=56),
      box(at(9), '34\nseconds each', 850, 250, 320, 190, 'coral', size=56), text(at(9, 'reading'), 'Reading the question is inside the 34', y=530, size=42))
scene(10, 'The Answer',
      box(at(10), '₹240', 390, 150, 500, 190, size=110), text(at(11, 'five'), '5 seconds', x=430, y=430, size=56, tone='teal'),
      text(at(11, 'without'), 'nothing written', x=850, y=430, size=56, tone='teal'), text(at(12), 'Here is how', y=560, size=46))
scene(13, 'The Slow Road, Once',
      text(at(14), 'per cent = out of 100', y=150, size=46, tone='teal'), text(at(15), '{37.5/100} × 640', y=255, size=64),
      box(at(17), '37.5 × 640 = 24,000', 290, 335, 700, 84, 'plain', size=46), box(at(18), '24,000 ÷ 100 = 240', 290, 433, 700, 84, size=46),
      text(at(20), 'Right ✓', x=390, y=580, size=48, tone='teal'), text(at(21), 'but 60 seconds ✗', x=800, y=580, size=48, tone='coral'),
      text(at(22), [[0, 'Not a faster hand'], [at(23), 'Not a faster hand: less work']], y=660, size=42))
scene(24, 'Percent Is a Slice',
      E('pie', at(24), x=340, y=385, r=230, parts=[[0, 1], [at(24, 'cut'), 2], [at(27), 4], [at(28), 8]], lit=[[0, 0], [at(25), 1], [at(27), 1], [at(32), 1], [at(32, 'twelve', 2), 2], [at(32, 'one'), 3]]),
      text(at(25), [[0, '{1/2} = ? %'], [at(26), '{1/2} = 50%']], x=900, y=180, size=54, until=at(31)),
      text(at(27, 'quarter'), '{1/4} = 25%', x=900, y=310, size=54, until=at(31)),
      text(at(28), [[0, '{1/8} = ? %'], [at(29), '{1/8} = 12½%']], x=900, y=440, size=54, tone=[[0, 'plain'], [at(29), 'gold']], until=at(31)),
      text(at(30), 'one eighth of the dosa', x=900, y=550, size=42, until=at(31)),
      box(at(31), '37½% OFF', 720, 140, 360, 110, 'teal', size=54), text(at(32), [[0, '12½'], [at(32, 'twelve', 2), '12½ + 12½'], [at(32, 'twentyfive'), '12½ + 12½ = 25'], [at(32, 'one'), '12½ + 12½ + 12½ = 37½']], x=900, y=330, size=46, most=600),
      text(at(33), '37½% = {3/8}', x=900, y=475, size=76, tone='gold'))
scene(34, '₹640 in Eight Slices',
      bar(at(34), 8, 120, 190, 1040, 130, words=[[0, ''], [at(34, 'eighty'), '80']], lit=[[0, 0], [at(35), 3]], size=46),
      text(at(34, 'eighty'), '640 ÷ 8 = 80', y=400, size=54), text(at(35), '3 × 80 = 240', y=490, size=54, tone='gold'), text(at(36), 'Saving: ₹240 ✓', y=600, size=58, tone='teal'))
scene(37, 'What Happened Here?',
      box(at(37), '37½%', 170, 170, 360, 150, 'coral', size=72), arrow(at(38), 560, 245, 710, 245), box(at(38), '{3/8}', 750, 150, 360, 190, size=76),
      text(at(39), 'The examiner needs a clean answer', y=430, size=44), box(at(39, 'behind'), 'Ugly percent? Look for the slice.', 190, 510, 900, 110, 'teal', size=48))
rows = [(42, 3, '{1/3} = 33⅓%', None), (43, 6, '{1/6} = 16⅔%', None), (44, 5, '{1/5} = 20%', None), (44, 10, '{1/10} = 10%', 'one')]
it = [text(at(40), 'Know these by heart', y=130, size=40, until=at(41)), text(at(41), 'Half the slice = half the per cent', y=130, size=40, tone='teal')]
for j, (n, p, s, k) in enumerate(rows):
    t = at(n, k, 2) if k and n == 44 and len([1 for y in S[n - 1]['words'] if y['word'].lower().startswith('one')]) > 1 else at(n)
    y = 180 + j * 112; it += [bar(t, p, 110, y, 640, 84, lit=1, tone=('gold', 'gold', 'teal', 'teal')[j]), text(t, s, x=980, y=y + 42, size=46, tone=('gold', 'gold', 'teal', 'teal')[j])]
scene(40, 'The Pattern in the Slices', *it, text(at(45), 'Full list: below this video', x=420, y=665, size=38), text(at(46), '→ on your cupboard door', x=930, y=665, size=38))
scene(47, 'Your Turn',
      text(at(48), '16⅔% of 774', y=150, size=68), text(at(49), 'First the slice, then the answer', y=245, size=42, tone='teal', until=at(50)),
      bar(at(50), 6, 240, 215, 800, 76, lit=1), text(at(50), '{1/6}', x=1120, y=253, size=50, tone='gold'),
      text(at(51), '774 = 600 + 120 + 54', y=355, size=48),
      box(at(52), '600 ÷ 6\n= 100', 130, 420, 320, 140, 'plain', size=44), box(at(53), '120 ÷ 6\n= 20', 480, 420, 320, 140, 'plain', size=44), box(at(54), '54 ÷ 6\n= 9', 830, 420, 320, 140, 'plain', size=44),
      text(at(55), '100 + 20 + 9 = 129 ✓', y=635, size=58, tone='gold'))
note = lambda t, s, x, y, tone='teal', **k: box(t, s, x, y, 250, 120, tone, size=56, **k)
scene(56, 'No Slice? Pay It With Notes',
      text(at(56), '15% of 460', y=145, size=64), text(at(57), [[0, 'Is 15% a nice slice?'], [at(58), 'No slice, so we build it']], y=235, size=44, tone=[[0, 'plain'], [at(58), 'coral']]),
      note(at(59, 'ten'), '10%', 190, 300), note(at(59, 'five'), '5%', 515, 300), note(at(59, 'one'), '1%', 840, 300, 'plain'),
      text(at(60), [[0, '460 without its last zero'], [at(61), '10% = 46']], x=315, y=480, size=46, most=420), text(at(62), [[0, 'half of 46'], [at(62, 'twenty'), '5% = 23']], x=640, y=480, size=46),
      text(at(63), [[0, '46 + 23 = ?'], [at(64), '46 + 23 = 69 ✓']], y=590, size=60, tone='gold'))
scene(65, 'Three Notes, Nearly Every Percent',
      note(at(65), '10%', 190, 130, until=at(67)), note(at(65, 'five'), '5%', 515, 130, until=at(67)), note(at(65, 'one'), '1%', 840, 130, until=at(67)),
      text(at(66), '21% = ?', y=360, size=72, tone='gold', until=at(67)),
      text(at(67), '21%', y=130, size=52, tone='gold', until=at(68)), text(at(68), '21% of 300', y=130, size=56, tone='gold'),
      note(at(67), '10%', 190, 195), note(at(67, 'ten', 2), '10%', 515, 195), note(at(67, 'one'), '1%', 840, 195),
      text(at(69, 'thirty'), '30', x=315, y=390, size=68), text(at(69, 'thirty', 2), '30', x=640, y=390, size=68), text(at(70), [[0, '300 without two zeros'], [at(70) + 2.6, '3']], x=965, y=390, size=68, most=330),
      text(at(71), [[0, '30 + 30 + 3'], [at(72), '30 + 30 + 3 = 63 ✓']], y=540, size=64, tone='gold'))
scene(73, 'Turn It Round',
      box(at(74), '18% of 50', 130, 170, 440, 140, 'coral', size=60), box(at(75), '50% of 18', 710, 170, 440, 140, 'teal', size=60), text(at(76), '=', y=240, size=80),
      text(at(77), [[0, '= ?'], [at(78), '= 9 ✓']], y=390, size=84, tone='gold'),
      text(at(79, 'both'), '18 × 50 ÷ 100', x=350, y=500, size=46), text(at(79, 'two'), '50 × 18 ÷ 100', x=930, y=500, size=46), text(at(79, 'divide'), '=', y=500, size=46),
      text(at(80), 'Is the other way round nicer?', y=610, size=46, tone='teal'))
Y = 560
scene(81, 'Up 20%, Down 20%',
      E('column', at(83), x=150, y=Y, w=230, h=300, text='₹500', tone='gold'),
      arrow(at(81), 400, 300, 505, 300), text(at(81), '+20%', x=452, y=250, size=42), arrow(at(82), 765, 300, 870, 300, 'coral'), text(at(82), '−20%', x=817, y=250, size=42, tone='coral'),
      E('column', at(84), x=520, y=Y, w=230, h=360, text=[[0, '?'], [at(88), '₹600']], tone='teal', dash=at(88)), E('column', at(84), x=890, y=Y, w=230, h=300, text='₹500?', tone='coral', dash=at(91), until=at(91)), E('column', at(91), x=890, y=Y, w=230, h=288, text='₹480', tone='coral'),
      text(at(85), 'Most people say: yes, ₹500', y=640, size=44, until=at(86)), text(at(86), 'Count it', y=640, size=44, until=at(87)),
      text(at(87), '20% of 500 = 100', y=640, size=48, tone='gold', until=at(89)), text(at(89), [[0, 'now 20% of 600'], [at(90), '20% of 600 = 120']], y=640, size=48, tone='coral', until=at(92)),
      text(at(92), '₹20 gone', y=640, size=48, tone='coral', until=at(93)), text(at(93), 'The second 20% bites a bigger number', y=640, size=46, tone='coral'))
scene(94, 'The Fast Way, With Slices',
      text(at(95), '20% = {1/5}', y=150, size=54, tone='gold'),
      bar(at(96), [[0, 5], [at(96, 'six'), 6]], 110, 220, 0, 74, part=100, lit=[[0, 5], [at(96, 'six'), 6]], tone='teal'), text(at(96, 'six'), 'up: × {6/5}', x=980, y=257, size=50, tone='teal'),
      bar(at(97), 5, 110, 330, 0, 74, part=100, lit=[[0, 5], [at(97, 'four'), 4]], tone='coral', ghost=at(97, 'four')), text(at(97, 'four'), 'down: × {4/5}', x=980, y=367, size=50, tone='coral'),
      text(at(98), [[0, '{6/5} × {4/5}'], [at(99), '{6/5} × {4/5} = {24/?}'], [at(100), '{6/5} × {4/5} = {24/25}']], x=360, y=510, size=60),
      text(at(101), '1 of 25 is gone', x=930, y=480, size=46), text(at(102), '{1/25} = {4/100}', x=930, y=560, size=50), text(at(103), 'Loss: 4%', x=640, y=660, size=56, tone='coral'))
scene(104, 'Same Per Cent Up and Down',
      box(at(105), 'the % × itself ÷ 100 = loss %', 190, 130, 900, 120, size=56),
      text(at(106), [[0, '20 × 20 = 400'], [at(107), '20 × 20 ÷ 100 = 4']], y=330, size=54), text(at(108), '4%, and always a loss', y=415, size=48, tone='coral'),
      text(at(109), [[0, '10 up, 10 down: loss = ?'], [at(110), '10 × 10 ÷ 100 = 1%']], y=560, size=58, tone='gold'), t=at(104))
scene(111, 'The Way Back',
      text(at(111), 'Most marks are lost here', y=140, size=42, tone='coral'),
      box(at(112), 'old: ?', 120, 200, 400, 150, 'teal', size=64), arrow(at(112, 'twenty'), 545, 275, 735, 275), text(at(112, 'twenty'), '+25%', y=225, size=46, tone='gold'),
      box(at(113), '₹35,000', 760, 200, 400, 150, size=64), text(at(114), 'What was it before?', y=450, size=52, until=at(115)),
      text(at(115), '35,000 − 25% = 26,250', y=440, size=54, tone='coral'), E('line', at(116), x1=300, y1=440, x2=980, y2=440, tone='coral'), text(at(116), 'The trap ✗', y=530, size=50, tone='coral'),
      text(at(117), 'The 25% was added to the old salary', y=620, size=46))
scene(118, 'Think in Slices',
      text(at(119), 'old', x=150, y=205, size=46, tone='teal'), bar(at(119), 4, 230, 160, 0, 90, part=180, lit=4, tone='teal', words=[[0, ''], [at(124), '7,000']], size=40),
      text(at(120), 'new', x=150, y=325, size=46, tone='gold'), bar(at(120), [[0, 4], [at(120, 'one'), 5]], 230, 280, 0, 90, part=180, lit=5, words=[[0, ''], [at(123), '7,000']], size=40),
      text(at(121), '5 slices = ₹35,000', y=440, size=50), text(at(122), [[0, '1 slice = ?'], [at(123), '1 slice = ₹7,000']], y=520, size=54, tone='gold', until=at(125)),
      text(at(125), 'old = 4 × 7,000 = ₹28,000', y=520, size=56, tone='teal'), text(at(127, 'twentyeight', 2), '28,000 + 7,000 = 35,000 ✓', y=610, size=48), text(at(126), 'Check:', x=180, y=610, size=44, tone='gold'),
      text(at(128), '2 seconds, and worth them', y=675, size=38))
scene(129, 'The Same Picture Again',
      text(at(130), 'Ravi earns 25% more than Sita', y=140, size=48), text(at(131), [[0, 'Sita earns ?% less than Ravi'], [at(136), 'Sita earns 20% less than Ravi ✓']], y=215, size=52, tone='gold'),
      text(at(132), [[0, 'Not 25%'], [at(133), 'Not 25%. Draw the slices.']], y=400, size=50, tone='coral', until=at(134)),
      text(at(134), 'Sita', x=170, y=355, size=46, tone='teal'), bar(at(134), [[0, 4], [at(135), 5]], 260, 310, 0, 90, part=170, lit=[[0, 4]], tone='teal', ghost=at(135)),
      text(at(134, 'Ravi'), 'Ravi', x=170, y=475, size=46, tone='gold'), bar(at(134, 'Ravi'), 5, 260, 430, 0, 90, part=170, lit=5),
      text(at(135, 'one', 2), [[0, '1 less, out of his 5'], [at(136), '{1/5} = 20%']], y=610, size=56, tone='coral'))
scene(137, 'Now You Alone',
      box(at(138), '3 questions', 130, 170, 480, 140, size=58), box(at(138, 'thirty'), '30 seconds each', 670, 170, 480, 140, 'teal', size=54),
      text(at(139), 'Pen down, if you dare', y=410, size=50), text(at(140), 'No way after 10 seconds?', y=510, size=46), text(at(140, 'skip'), 'Say “skip”. It is allowed.', y=590, size=54, tone='gold'))
scene(142, 'Question 1: The Exam Paper',
      box(at(143), 'Pass: 40%', 90, 130, 340, 110, 'teal', size=50), box(at(144), 'He got 150', 470, 130, 340, 110, size=50), box(at(144, 'failed'), 'Failed by 30', 850, 130, 340, 110, 'coral', size=50),
      text(at(145), 'The whole paper = ? marks', y=330, size=56, tone='gold', until=at(146)),
      text(at(146), '150 + 30 = 180 marks = 40%', y=310, size=50), bar(at(147), 5, 190, 380, 900, 96, lit=[[0, 1], [at(147, 'forty'), 2]], words=[[0, '20%'], [at(148, 'ninety'), '90']], size=44),
      text(at(148), [[0, '2 slices = 180'], [at(148, 'ninety'), '1 slice = 90']], y=540, size=50), text(at(149), '5 × 90 = 450 marks ✓', y=640, size=60, tone='gold'))
scene(151, 'Question 2: The Phone',
      box(at(152), '₹12,000', 190, 140, 400, 130, size=66), box(at(152, 'less'), 'less 12½%', 690, 140, 400, 130, 'teal', size=60), text(at(153), 'You pay = ?', y=370, size=60, tone='gold', until=at(154)),
      bar(at(154), 8, 140, 330, 1000, 90, lit=1, tone='coral', words='1,500', size=36), text(at(154, 'fifteen'), '12½% = {1/8}:  12,000 ÷ 8 = 1,500', y=505, size=48),
      text(at(155), '12,000 − 1,500 = ₹10,500 ✓', y=620, size=58, tone='gold'))
scene(156, 'Question 3: Exactly, Please',
      box(at(157), '17.3% of 893', 290, 140, 700, 120, 'plain', size=60), text(at(157, 'plus'), '+', y=300, size=64), box(at(157, 'nineteen'), '19.7% of 611', 290, 340, 700, 120, 'plain', size=60), text(at(158), '= ?  exactly', y=560, size=60, tone='gold'))
scene(159, 'Skip, and Win',
      box(at(159), 'SKIP ✓', 440, 130, 400, 120, 'teal', size=68), text(at(160), 'no slice', x=250, y=330, size=48), text(at(160, 'notes'), 'no notes', x=600, y=330, size=48), text(at(160, 'two'), '2 minutes gone', x=980, y=330, size=48, tone='coral'),
      text(at(161), [[0, 'A strong candidate?'], [at(162), 'A strong candidate is at the next question']], y=460, size=46, tone='gold'), t=at(159))
scene(163, 'Guess, or Leave It?',
      text(at(163), 'Why not simply guess?', y=170, size=50), box(at(164), 'wrong answer\n−¼ mark', 130, 260, 480, 220, 'coral', size=54), box(at(165), 'left empty\n0', 670, 260, 480, 220, 'teal', size=54))
scene(166, 'From Memory',
      text(at(167), 'Three questions to yourself', y=140, size=42),
      text(at(168), 'Ugly percent: look first for …', x=90, y=245, size=44, anchor='start', most=640), box(at(168), [[0, '?'], [at(171), 'a slice']], 780, 190, 390, 110, tone=[[0, 'plain'], [at(171), 'gold']], size=54),
      text(at(169), '15% is paid with …', x=90, y=385, size=44, anchor='start', most=640), box(at(169), [[0, '?'], [at(172), '10% + 5%']], 780, 330, 390, 110, tone=[[0, 'plain'], [at(172), 'teal']], size=54),
      text(at(170), 'Up by a quarter: 4 slices become …', x=90, y=525, size=44, anchor='start', most=670), box(at(170), [[0, '?'], [at(173), '5 slices']], 780, 470, 390, 110, tone=[[0, 'plain'], [at(173), 'gold']], size=54))
scene(174, 'Before the Shutter Opens',
box(at(174), 'Price tag → say the saving', 330, 125, 620, 90, size=42), text(at(175), [[0, 'Kavya: her own shop window'], [at(176), '10 questions, with a clock']], y=265, size=42, tone='teal', most=620),
      text(at(177), 'Tonight, while it is warm', y=325, size=38, most=620))

last = S[-1]['s']; out.append(dict(kind='safeEnd', isBrand=True, t0=last, sub2At=round(at(len(S), 'eight'), 2), tone='gold'))
out[0]['t0'] = 0
for a, b in zip(out, out[1:] + [None]): a['t1'] = b['t0'] if b else w['duration']
for y in out:
    y['holds'] = [dict(start=q['hold']['start'], end=round(q['hold']['start'] + q['hold']['dur'], 2), dur=q['hold']['dur']) for q in S if q.get('hold') and y['t0'] <= q['hold']['start'] < y['t1']]
    if y['holds']: y['hold'] = y['holds'][0]
    for e in y.get('items', []): assert y['t0'] - 0.01 <= e['t'] < y['t1'], (y['heading'], e)
    y.get('items', []).sort(key=lambda e: 0)
B.scenes = lambda answer, w: (out, [])
z, _ = B.build(ID, '', w)
for n in zipfile.ZipFile(io.BytesIO(z)).namelist():
    if n == 'BOARDS.md': continue
    d = zipfile.ZipFile(io.BytesIO(z)).read(n).decode()
    if n.endswith('_full.html'): d = d.replace('<script src="shared.js"></script>', '<script src="shared.js"></script>\n<script src="picture.js"></script>')
    if n == 'shared.js':
        x = '>See you in the next class</text>`;'; assert d.count(x) == 1
        d = d.replace(x, x + "\n      if (sub2) inner += `<text x=\"640\" y=\"326\" text-anchor=\"middle\" font-family=${JSON.stringify(FONT)} font-size=\"32\" font-weight=\"700\" fill=\"${P.teal}\">8 people, one house: who lives where?</text>`;")
    p = os.path.join(H, n); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w').write(d)
print(len(out), 'scenes')
