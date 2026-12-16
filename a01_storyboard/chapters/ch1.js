window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 1,
  title: '1. HOOK & RULE',
  nextTitle: '2. BUY LOW / SELL HIGH',
  start: 0,
  end: 227.17,
  render(t) {
    const A = window.A01;
    let signpost = 'THE FOREX COUNTER · ONE QUESTION';
    let html = '';

    // 0 - 23.6s: Opening hook
    if (t < 23.6) {
      const op = A.fade(t, 0.3, 23.5, 0.6, 0.5);
      html += A.svgBank(640, 220, 1.15, op, 'FOREX COUNTER');
      if (t > 5.0) {
        const w = A.wipe(t, 5.2, 0.7);
        html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:355px;text-align:center;font-size:48px;${A.styleWipe(w, op)}">
          Bank <span class="sage">Buying</span> &nbsp;or&nbsp; Bank <span class="coral">Selling</span>?
        </div>`;
      }
      if (t > 17.5) {
        const bOp = A.fade(t, 17.5, 23.4, 0.5, 0.4);
        html += `<div class="sans sage" style="position:absolute;left:0;right:0;top:450px;text-align:center;font-size:16px;font-weight:700;letter-spacing:0.12em;opacity:${bOp.toFixed(3)};">
          TESTED IN 7 OF 7 RECENT EXAMS
        </div>`;
      }
    }

    // 23.6 - 72.67s: Two customers walk in
    else if (t < 72.67) {
      signpost = 'MONDAY MORNING · TWO CUSTOMERS';
      const op = A.fade(t, 23.6, 72.6, 0.5, 0.4);
      const focusExp = t >= 47.0 && t < 61.87;
      const focusFat = t >= 61.87;

      html += A.svgBank(640, 260, 1.0, op, 'BANK');
      // 4 rates whisper
      if (t >= 26.5 && t < 47.0) {
        const rOp = A.fade(t, 26.5, 47.0, 0.4, 0.4);
        html += `<div class="sans slate" style="position:absolute;left:0;right:0;top:125px;text-align:center;font-size:14px;letter-spacing:0.12em;opacity:${rOp.toFixed(3)};">
          BOARD SHOWS: <span class="sage">2 LOWER RATES</span> &nbsp;·&nbsp; <span class="coral">2 HIGHER RATES</span>
        </div>`;
      }

      const fatOp = focusExp ? 0.28 : op;
      const expOp = focusFat ? 0.28 : op;
      html += A.svgPerson(260, 320, 'father', 'Father', '$18,000 College Fees', fatOp, '#E67A68');
      html += A.svgPerson(1020, 320, 'exporter', 'Exporter', '$40,000 Export Bill', expOp, '#62C79B');

      // Exporter check (47.0 - 61.87s)
      if (t >= 47.0 && t < 61.87) {
        signpost = 'CUSTOMER 1 · THE EXPORTER';
        if (t < 56.43) {
          html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:115px;text-align:center;font-size:44px;">
            Dollars coming <span class="sage">IN</span> or going <span class="coral">OUT</span>?
          </div>`;
        }
        if (t >= 53.43 && t < 56.43) {
          html += A.svgThinkingRing(640, 455, (t - 53.43) / 3.0, 'YOUR CALL');
        }
        if (t >= 56.43) {
          const p = (t - 56.43) / 1.4;
          html += A.svgFlowArc(930, 290, 715, 250, p, '#62C79B', '$40k');
          html += `<div class="hand sage" style="position:absolute;left:0;right:0;top:110px;text-align:center;font-size:52px;">
            IN → Bank Buys
          </div>`;
        }
      }

      // Father check (61.87 - 72.67s)
      if (t >= 61.87) {
        signpost = 'CUSTOMER 2 · THE FATHER';
        html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:115px;text-align:center;font-size:42px;">
          Higher rate or lower rate?
        </div>`;
        if (t >= 69.67) {
          html += A.svgThinkingRing(640, 455, (t - 69.67) / 3.0, 'MAKE YOUR CHOICE');
        }
      }
    }

    // 72.67 - 107.37s: The Trap & The Rule
    else if (t < 107.37) {
      signpost = 'THE PERSPECTIVE FLIP';
      if (t < 83.10) {
        const op = A.fade(t, 72.67, 83.10, 0.3, 0.3);
        html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:240px;text-align:center;font-size:46px;opacity:${op.toFixed(3)};">
          "Father buys $ → Bank's Buying Rate"
        </div>`;
        if (t >= 79.4) {
          html += A.svgStrike(325, 232, 630, 56, (t - 79.4) / 0.55, op);
          html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:330px;text-align:center;font-size:44px;opacity:${op.toFixed(3)};">
            Wrong! Not the customer's price.
          </div>`;
        }
      } else {
        const op = A.fade(t, 83.10, 107.37, 0.35, 0.35);
        html += A.svgBank(640, 210, 1.0, op, "BANK'S SIDE");
        const w1 = A.wipe(t, 85.5, 0.6);
        html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:315px;text-align:center;font-size:44px;${A.styleWipe(w1, op)}">
          Ask one thing only:
        </div>`;
        if (t >= 98.5) {
          const w2 = A.wipe(t, 98.6, 0.6);
          html += `<div class="hand sage" style="position:absolute;left:220px;top:405px;width:360px;text-align:center;font-size:50px;${A.styleWipe(w2, op)}">
            IN = BUY
          </div>`;
        }
        if (t >= 101.8) {
          const w3 = A.wipe(t, 101.9, 0.6);
          html += `<div class="hand coral" style="position:absolute;left:700px;top:405px;width:360px;text-align:center;font-size:50px;${A.styleWipe(w3, op)}">
            OUT = SELL
          </div>`;
        }
      }
    }

    // 107.37 - 165.37s: Buy Low / Sell High + Direct Quote + Father & Exporter resolved
    else if (t < 165.37) {
      signpost = 'BUY LOW · SELL HIGH';
      if (t < 139.73) {
        const op = A.fade(t, 107.37, 139.73, 0.35, 0.35);
        html += `<div class="hand sage" style="position:absolute;left:200px;top:210px;width:380px;text-align:center;font-size:54px;opacity:${op.toFixed(3)};">
          Buy Low
        </div>`;
        html += `<div class="hand coral" style="position:absolute;left:700px;top:210px;width:380px;text-align:center;font-size:54px;opacity:${op.toFixed(3)};">
          Sell High
        </div>`;
        if (t >= 122.6) {
          const w = A.wipe(t, 122.8, 0.7);
          html += `<div class="sans ivory" style="position:absolute;left:0;right:0;top:350px;text-align:center;font-size:28px;font-weight:700;${A.styleWipe(w, op)}">
            Direct Quote: &nbsp; <span class="amber">1 USD = ₹ ___</span>
          </div>`;
        }
      } else {
        const op = A.fade(t, 139.73, 165.37, 0.35, 0.35);
        html += A.svgBank(640, 260, 0.95, op, 'BANK');
        html += A.svgPerson(250, 320, 'father', 'Father', '$18k OUT → SELL (Higher)', op, '#E67A68');
        html += A.svgPerson(1030, 320, 'exporter', 'Exporter', '$40k IN → BUY (Lower)', op, '#62C79B');
        html += A.svgFlowArc(565, 250, 340, 290, (t - 139.8) / 2.0, '#E67A68', '$18k', op);
        if (t >= 149.5) {
          html += A.svgFlowArc(940, 290, 715, 250, (t - 149.6) / 2.0, '#62C79B', '$40k', op);
        }
      }
    }

    // 165.37 - 227.17s: 3 Quick Checks + First Idea Lock
    else {
      signpost = 'QUICK CHECK · ANSWER BEFORE I DO';
      const checks = [
        { s: 165.37, h: 178.93, a: 181.93, e: 185.5, q: '1. Son sends $2,500 home to mother', ans: 'BUYING (Dollars IN)', col: '#62C79B' },
        { s: 185.5,  h: 191.60, a: 194.63, e: 198.2, q: '2. Customer sends $5,000 for hotel stay', ans: 'SELLING (Dollars OUT)', col: '#E67A68' },
        { s: 198.2,  h: 204.07, a: 207.07, e: 217.6, q: '3. Importer pays foreign supplier', ans: 'SELLING (Dollars OUT)', col: '#E67A68' },
      ];
      const cur = checks.find(c => t >= c.s && t < c.e);
      if (cur) {
        const op = A.fade(t, cur.s, cur.e, 0.3, 0.3);
        html += A.svgBank(640, 230, 0.9, op, 'BANK');
        html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:325px;text-align:center;font-size:44px;opacity:${op.toFixed(3)};">${cur.q}</div>`;
        if (t >= cur.h && t < cur.a) {
          html += A.svgThinkingRing(640, 455, (t - cur.h) / (cur.a - cur.h), 'YOUR CALL');
        }
        if (t >= cur.a) {
          const w = A.wipe(t, cur.a, 0.45);
          html += `<div class="hand" style="position:absolute;left:0;right:0;top:415px;text-align:center;font-size:48px;color:${cur.col};${A.styleWipe(w, op)}">${cur.ans}</div>`;
        }
      } else {
        signpost = 'RULE 1 LOCKED';
        const op = A.fade(t, 217.6, 227.17, 0.35, 0.35);
        html += `<div class="hand sage" style="position:absolute;left:0;right:0;top:240px;text-align:center;font-size:52px;opacity:${op.toFixed(3)};">
          IN = Bank Buys (Lower)
        </div>`;
        html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:330px;text-align:center;font-size:52px;opacity:${op.toFixed(3)};">
          OUT = Bank Sells (Higher)
        </div>`;
      }
    }

    return { signpost, html };
  }
});
