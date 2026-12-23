# Two minutes, your way: why is the dollar dearer later?

This is a creative test. We have been giving you too many rules. This time you are the director.

**The goal.** A tired bank officer watches this at 10 at night on a phone. After two minutes he must *feel* why the
forward dollar costs more, be able to do the sum himself, and still remember it tomorrow morning. He should want to
watch the next two minutes too.

**What you get** (Drive `CAIIB/BFM/TA05/stage/`): the finished voice `master.wav` (120.4 seconds; `listen.mp3` is a
small copy), and `words.json` with the time of every word. The voice is fixed. Everything on the screen is yours.

## Only five rules
1. **Facts right.** Every figure on screen is one the voice says.
2. **Readable on a phone** held in one hand, without leaning in.
3. **With the voice.** What he sees belongs to what he hears at that moment.
4. **No answer early.** From 76.8 to 86.8 seconds the voice waits for him to calculate. The answer comes at 86.8.
5. **Our own work.** No copied pictures, no real people, no brands or logos.

Nothing else is fixed. The CAIIB skill files, the old colours, the five bands, the board, the fonts, the captions box
and the past videos do not apply here. Please do not open the old A05 video, so your idea stays fresh. Choose the
look, the characters, the metaphor, the movement and the rhythm. Make pictures with your image tool if a real scene
teaches better than a drawing. A joke, a surprise or a memory trick is welcome.

## How to work
1. Think of **three really different ideas**, not three versions of one. For each: the picture in the viewer's head,
   the first five seconds, and the moment he says "oh, that's why".
2. Choose the one he will remember tomorrow. Say why in two lines.
3. Build it, watch it from start to end as that officer, and improve what bores or confuses you.

## How to send it (technical, so that our renderer can play it)
- One folder zipped as `TA05_r1.zip` into Drive `CAIIB/_gemini/stage_outbox/`. Files: html, css, js, json, svg,
  png, jpg or webp; each under 5 MB, 40 MB together. No audio, no video, no font files.
- `stage.json`: `{"id": "TA05", "audio": "BFM/TA05/stage/master.wav", "duration": 120.4, "entry": "ta05_full.html"}`
- The page is 1280 × 720 and has `window.renderAt(t)`, which draws the whole frame for second t by itself: no CSS
  animation, no timers, no random numbers that change. Bring `package.json` and `package-lock.json` as in your other bundles.
- The render report comes back by itself with the cut. Its checks were written for the old style. Ignore any of them
  that is not about the five rules above. Send `TA05_r2.zip` only if *you* see something to improve.

## Your answer in this handoff
The three ideas, the one you chose and why, and then one honest paragraph: which of our usual rules hold your work
back most, and what you would do with a full class if you were free.

## The words, with their seconds
- 0.3–9.1 s · Now last class's question. Why is the dollar dearer later? The popular answer: the market expects the rupee to fall.
- 12.8–21.3 s · Not quite. The premium comes from interest rates. Rupee deposits pay more than dollar deposits. The forward rate evens that out.
- 21.7–27.4 s · Say you borrow dollars at four and a half percent. Change them to rupees, and earn six and a half.
- 27.4–37.1 s · Change back at the same rate, and that's two percent free. The premium closes that door. Buying dollars back costs more, and eats the two percent.
- 37.1–45.4 s · Let's see it. Spot eighty-five point six zero. Rupee interest six and a half percent, dollar four and a half. Three months.
- 45.4–56.2 s · Three months is a quarter year. A quarter of six and a half percent is one point six two five percent. So one rupee grows to one point zero one six two five.
- 56.2–63.8 s · A quarter of four and a half is one point one two five percent. One dollar grows to one point zero one one two five.
- 64.4–69.0 s · Forward equals spot, times the rupee growth, divided by the dollar growth.
- 69.3–76.8 s · Eighty-five point six, times one point zero one six two five, divided by one point zero one one two five, equals.
- 86.8–89.1 s · Eighty-six point zero two three two.
- 89.7–114.5 s · Now the same habit for six months. Exam tables give per-annum rates, so scale both by the months over twelve. Spot eighty-five point eight five, India six percent a year, the US two percent: for six months that's three percent and one percent. Eighty-five point eight five, times one point zero three, divided by one point zero one, equals eighty-seven point five five.
- 115.1–119.8 s · Dollar at a premium means the rupee, the higher-interest currency, is at a discount.
