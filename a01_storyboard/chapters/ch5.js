window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 5,
  title: '5. UNDO & TRAPS',
  nextTitle: '6. TWO CUSTOMERS',
  start: 782.43,
  end: 1014.00,
  render(t) {
    const A = window.A01;
    let signpost = 'WHEN AN EXPORT BILL GOES UNPAID';
    let html = '';
    const op = A.fade(t, 782.43, 1014.00, 0.35, 0.35);

    // 782.43 - 851.53s: Unpaid export bill -> TT Selling (and late recovery -> TT Buying)
    if (t < 851.53) {
      html += A.svgPerson(220, 260, 'exporter', 'Exporter', 'Paid ₹ earlier', op, '#62C79B');
      html += A.svgBank(1040, 260, 0.95, op, 'BANK');
      html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:140px;text-align:center;font-size:40px;opacity:${op.toFixed(3)};">
        Foreign Buyer Defaults!
      </div>`;
      html += A.svgFlowArc(310, 240, 950, 240, 0.5, '#E67A68', '✕', op);

      if (t >= 797.73 && t < 800.73) {
        html += A.svgThinkingRing(640, 405, (t - 797.73) / 3.0, 'WHICH RATE?');
      }
      if (t >= 800.73 && t < 835.13) {
        html += `<div class="hand slate" style="position:absolute;left:360px;top:335px;font-size:34px;">Bill Buy?</div>`;
        html += A.svgStrike(355, 335, 130, 38, (t - 801.0) / 0.45);
        html += `<div class="hand slate" style="position:absolute;left:760px;top:335px;font-size:34px;">Bill Sell?</div>`;
        html += A.svgStrike(755, 335, 130, 38, (t - 802.2) / 0.45);

        const w = A.wipe(t, 804.0, 0.55);
        html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:415px;text-align:center;font-size:58px;${A.styleWipe(w, op)}">
          TT SELLING
        </div>`;
        html += `<div class="sans slate" style="position:absolute;left:0;right:0;top:490px;text-align:center;font-size:18px;opacity:${op.toFixed(3)};">
          Plain conversion · no documents move
        </div>`;
      }
      if (t >= 835.13) {
        signpost = 'IF DOLLARS TURN UP LATER';
        if (t >= 848.53) {
          html += A.svgThinkingRing(640, 420, (t - 848.53) / 3.0, 'YOUR CALL');
        } else {
          html += `<div class="hand sage" style="position:absolute;left:0;right:0;top:410px;text-align:center;font-size:48px;">
            Dollars arrive later? → TT Buying
          </div>`;
        }
      }
    }

    // 851.53 - 902.97s: Cancelling Forward Contracts
    else if (t < 902.97) {
      signpost = 'CANCELLING A FORWARD CONTRACT';
      html += `<div class="hand sage" style="position:absolute;left:130px;top:215px;width:440px;text-align:center;font-size:38px;">
        Exporter Sale Contract<br/>
        <span class="ivory" style="font-size:28px;">Bank had agreed to BUY</span><br/>
        <span class="coral" style="font-size:44px;">Undo → TT SELLING</span>
      </div>`;
      if (t >= 874.13) {
        html += `<div class="hand coral" style="position:absolute;left:710px;top:215px;width:440px;text-align:center;font-size:38px;">
          Importer Buy Contract<br/>
          <span class="ivory" style="font-size:28px;">Bank had agreed to SELL</span><br/>
          <span class="sage" style="font-size:44px;">Undo → TT BUYING</span>
        </div>`;
      }
      if (t >= 895.93) {
        html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:445px;text-align:center;font-size:46px;">
          Flip sides on the TT rung
        </div>`;
      }
    }

    // 902.97 - 953.53s: Unpaid Import Bill Trap
    else if (t < 953.53) {
      signpost = 'FAVOURITE EXAM TRAP · UNPAID IMPORT BILL';
      const arcP = Math.min(1, (t - 903.2) / 2.2);
      html += A.svgBank(230, 230, 0.85, op, 'BANK');
      html += A.svgPerson(1040, 230, 'importer', 'Foreign Supplier', 'Paid under LC', op, '#E67A68');
      html += A.svgFlowArc(320, 215, 940, 215, arcP, '#E67A68', '$ OUT', op);
      html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:135px;text-align:center;font-size:40px;opacity:${op.toFixed(3)};">
        Bank paid foreign supplier under LC
      </div>`;
      if (t >= 911.5) {
        const wd = A.wipe(t, 911.5, 0.55);
        html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:295px;text-align:center;font-size:40px;${A.styleWipe(wd, op)}">
          Importer defaults — doesn't pay the bank!
        </div>`;
      }
      if (t >= 922.53 && t < 925.50) {
        html += A.svgThinkingRing(640, 445, (t - 922.53) / 2.97, 'FLIP SIDES?');
      }
      if (t >= 925.50) {
        const wr = A.wipe(t, 925.6, 0.55);
        html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:375px;text-align:center;font-size:50px;${A.styleWipe(wr, op)}">
          NO! Stays on SELLING side → BILL SELLING
        </div>`;
        html += `<div class="sans slate" style="position:absolute;left:0;right:0;top:450px;text-align:center;font-size:20px;opacity:${op.toFixed(3)};">
          Dollars already went OUT · Customer still owes the bank
        </div>`;
      }
      if (t >= 936.0) {
        const wt = A.wipe(t, 936.0, 0.55);
        html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:500px;text-align:center;font-size:34px;${A.styleWipe(wt, op)}">
          Crystallisation never flips to the Buying side
        </div>`;
      }
    }

    // 953.53 - 1014.00s: 3 Counter Cases + Undo Rule Lock
    else {
      signpost = 'THREE COUNTER CASES · YOUR CALL';
      const cases = [
        { s: 953.53, h: 963.47, a: 966.47, e: 972.5, q: '1. Importer sends advance payment', ans: 'TT SELLING (Outward remittance)', col: '#E67A68' },
        { s: 972.5,  h: 981.37, a: 984.37, e: 990.5, q: '2. Export bill proceeds hit Nostro later', ans: 'TT BUYING (Dollars in Nostro)', col: '#62C79B' },
        { s: 990.5,  h: 997.13, a: 1000.13, e: 1005.13, q: '3. Exporter booked forward at 85.30', ans: '85.30 (Contract beats board!)', col: '#E8B05C' },
      ];
      const cur = cases.find(c => t >= c.s && t < c.e);
      if (cur) {
        html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:245px;text-align:center;font-size:44px;">${cur.q}</div>`;
        if (t >= cur.h && t < cur.a) html += A.svgThinkingRing(640, 405, (t - cur.h) / (cur.a - cur.h), 'YOUR CALL');
        if (t >= cur.a) html += `<div class="hand" style="position:absolute;left:0;right:0;top:360px;text-align:center;font-size:48px;color:${cur.col};">${cur.ans}</div>`;
      } else {
        signpost = 'UNDO RULE LOCKED';
        html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:240px;text-align:center;font-size:48px;">
          Undo a deal → Flip sides on TT rung
        </div>`;
        html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:330px;text-align:center;font-size:44px;">
          Unpaid import bill → Stays Bill Selling
        </div>`;
      }
    }

    return { signpost, html };
  }
});
