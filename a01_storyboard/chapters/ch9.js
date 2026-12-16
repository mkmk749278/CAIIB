window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 9,
  title: '9. RECALL MAP',
  nextTitle: 'NEXT CLASS: NOSTRO ACCOUNT',
  start: 1379.30,
  end: 1468.60,
  render(t) {
    const A = window.A01;
    let signpost = 'YOUR 3-STEP MASTER RECALL MAP';
    let html = '';

    if (t < 1447.40) {
      const steps = [
        { num: '1', label: 'DIRECTION', showAt: 1379.30, ansAt: 1392.60, ans: 'IN = BUY · OUT = SELL', col: '#62C79B' },
        { num: '2', label: 'TIMING',    showAt: 1398.00, ansAt: 1406.73, ans: 'Instant = TT · Wait/Docs = BILL', col: '#E8B05C' },
        { num: '3', label: 'UNDO',      showAt: 1415.00, ansAt: 1425.27, ans: 'Flip sides on TT rung (Unpaid Import = Bill Sell)', col: '#E67A68' },
      ];
      steps.forEach((st, idx) => {
        if (t < st.showAt) return;
        const y = 185 + idx * 125;
        html += `
          <div style="position:absolute;left:220px;top:${y}px;display:flex;align-items:center;gap:28px;">
            <div class="sans" style="width:46px;height:46px;border-radius:50%;border:2px solid ${st.col};display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:${st.col};">${st.num}</div>
            <div>
              <div class="sans slate" style="font-size:12px;font-weight:700;letter-spacing:0.14em;">${st.label}</div>
              ${t >= st.ansAt ? `<div class="hand" style="font-size:40px;color:${st.col};margin-top:2px;">${st.ans}</div>` : `<div class="hand slate" style="font-size:34px;margin-top:2px;">Say it first...</div>`}
            </div>
          </div>`;
      });

      if (t >= 1387.57 && t < 1392.60) html += A.svgThinkingRing(1020, 210, (t - 1387.57) / 5.03, 'STEP 1');
      if (t >= 1401.73 && t < 1406.73) html += A.svgThinkingRing(1020, 335, (t - 1401.73) / 5.00, 'STEP 2');
      if (t >= 1420.27 && t < 1425.27) html += A.svgThinkingRing(1020, 460, (t - 1420.27) / 5.00, 'STEP 3');
    } else {
      signpost = 'HOMEWORK & NEXT CLASS';
      const op = A.fade(t, 1447.40, 1468.60, 0.4, 0.5);
      html += `<div class="hand ivory" style="position:absolute;left:0;right:0;top:210px;text-align:center;font-size:46px;opacity:${op.toFixed(3)};">
        Tonight: Draw the 5-rung ladder from memory
      </div>`;
      if (t >= 1453.43) {
        html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:305px;text-align:center;font-size:42px;opacity:${op.toFixed(3)};">
          Next Class: Follow the $18,000 into the Nostro Account
        </div>`;
      }
      if (t >= 1461.37) {
        html += `<div class="sans sage" style="position:absolute;left:0;right:0;top:400px;text-align:center;font-size:20px;font-weight:700;letter-spacing:0.12em;opacity:${op.toFixed(3)};">
          WELL DONE TODAY · SEE YOU SOON
        </div>`;
      }
    }

    return { signpost, html };
  }
});
