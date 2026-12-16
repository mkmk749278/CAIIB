window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 4,
  title: '4. COUNTER DEALS',
  nextTitle: '5. UNDO & TRAPS',
  start: 686.60,
  end: 782.43,
  render(t) {
    const A = window.A01;
    let signpost = 'FEDAI COUNTER DEALS · 1 TO 5';
    let html = '';
    const op = A.fade(t, 686.60, 782.43, 0.35, 0.35);

    const deals = [
      { s: 686.60, h: 690.60, a: 693.60, e: 696.80, num: '1 OF 5', title: 'Inward Remittance', sub: 'Dollars from abroad → paid in ₹', ans: 'TT Buying', note: 'Dollars already in Nostro', rung: 'tt_buy', col: 'sage', flow: 'in' },
      { s: 696.80, h: 703.13, a: 706.13, e: 707.10, num: '2 OF 5', title: 'Outward Remittance', sub: "Family sends $ for son's living", ans: 'TT Selling', note: 'Instant wire transfer out', rung: 'tt_sell', col: 'coral', flow: 'out' },
      { s: 707.10, h: 719.83, a: 722.83, e: 726.07, num: '3 OF 5', title: 'Export Bill Negotiated', sub: 'Bank pays exporter today, waits for $', ans: 'Bill Buying', note: 'Bank pays now & waits', rung: 'bill_buy', col: 'sage', flow: 'in' },
      { s: 726.07, h: 737.23, a: 740.23, e: 749.17, num: '4 OF 5', title: 'Export Bill on Collection', sub: 'Bank pays ONLY after $ arrive', ans: 'TT Buying', note: 'No waiting risk → TT rung!', rung: 'tt_buy', col: 'sage', flow: 'in', trap: 'Bill Buying?' },
      { s: 749.17, h: 757.23, a: 760.23, e: 761.10, num: '5 OF 5', title: 'Retiring an Import Bill', sub: 'Importer pays bank for import bill', ans: 'Bill Selling', note: 'Documents + dollars out', rung: 'bill_sell', col: 'coral', flow: 'out' },
    ];

    const cur = deals.find(d => t >= d.s && t < d.e);
    if (cur) {
      signpost = `FEDAI COUNTER DEAL ${cur.num}`;
      const revealed = t >= cur.a;
      html += A.renderLadder(930, 360, {
        active: revealed ? cur.rung : null,
        activeColor: cur.col,
        dimOthers: revealed,
        op
      });

      html += `<div class="hand ivory" style="position:absolute;left:120px;top:155px;font-size:48px;opacity:${op.toFixed(3)};">${cur.title}</div>`;
      html += `<div class="sans slate" style="position:absolute;left:120px;top:215px;font-size:18px;opacity:${op.toFixed(3)};">${cur.sub}</div>`;

      html += A.svgBank(480, 340, 0.9, op, 'BANK');
      const arcProg = Math.min(1, (t - cur.s) / 1.8);
      if (cur.flow === 'in') {
        html += A.svgFlowArc(190, 355, 395, 330, arcProg, '#62C79B', '$', op);
      } else {
        html += A.svgFlowArc(405, 330, 190, 355, arcProg, '#E67A68', '$', op);
      }

      if (t >= cur.h && t < cur.a) {
        html += A.svgThinkingRing(330, 495, (t - cur.h) / (cur.a - cur.h), 'WHICH RUNG?');
      }
      if (revealed) {
        if (cur.trap) {
          html += `<div class="hand slate" style="position:absolute;left:120px;top:405px;font-size:34px;">${cur.trap}</div>`;
          html += A.svgStrike(116, 405, 175, 40, (t - cur.a) / 0.4);
        }
        const ansCol = cur.col === 'sage' ? '#62C79B' : '#E67A68';
        html += `<div class="hand" style="position:absolute;left:120px;top:${cur.trap ? 455 : 435}px;font-size:52px;color:${ansCol};">${cur.ans}</div>`;
        html += `<div class="sans slate" style="position:absolute;left:120px;top:${cur.trap ? 518 : 498}px;font-size:18px;">${cur.note}</div>`;
      }
    } else {
      signpost = 'ONE RULE ABOVE ALL FIVE';
      html += A.renderLadder(930, 360, { dimOthers: true, op });
      html += `<div class="hand amber" style="position:absolute;left:110px;top:245px;font-size:50px;">Booked Forward Contract</div>`;
      html += `<div class="hand ivory" style="position:absolute;left:110px;top:325px;font-size:40px;">beats the rate board every time.</div>`;
    }

    return { signpost, html };
  }
});
