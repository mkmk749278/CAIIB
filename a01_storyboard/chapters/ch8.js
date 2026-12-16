window.A01_CHAPTERS = window.A01_CHAPTERS || [];
window.A01_CHAPTERS.push({
  id: 8,
  title: '8. 6 PAST-EXAM Qs',
  nextTitle: '9. RECALL MAP',
  start: 1212.33,
  end: 1379.30,
  render(t) {
    const A = window.A01;
    let signpost = '6 PAST-EXAM QUESTIONS ON THE LADDER';
    let html = '';

    // Q1: 1219.73 - 1258.60
    if (t >= 1219.73 && t < 1258.60) {
      signpost = 'PAST-EXAM Q1 OF 6 · WATCH "NOT"';
      const op = A.fade(t, 1219.73, 1258.60, 0.3, 0.3);
      const ans = t >= 1251.63;
      html += `<div class="hand ivory" style="position:absolute;left:180px;top:135px;font-size:44px;opacity:${op.toFixed(3)};">
        Which of these is <span class="coral">NOT</span> correct?
      </div>`;
      const opts = [
        'A. Export bill on collection → TT Buying (once $ reach Nostro)',
        'B. Unpaid import LC bill → crystallised without flipping',
        'C. FEDAI fixes the margin banks must charge',
        'D. Booked forward contract beats the board rate'
      ];
      opts.forEach((o, i) => {
        const col = ans ? (i === 2 ? '#62C79B' : 'rgba(245,240,230,0.35)') : '#F5F0E6';
        html += `<div class="sans" style="position:absolute;left:180px;top:${215 + i * 62}px;font-size:24px;font-weight:${ans && i === 2 ? '700' : '400'};color:${col};opacity:${op.toFixed(3)};">${o}</div>`;
      });
      if (t >= 1245.67 && t < 1251.63) html += A.svgThinkingRing(1020, 340, (t - 1245.67) / 5.96, 'YOUR CALL');
      if (ans) html += `<div class="hand sage" style="position:absolute;left:180px;top:495px;font-size:36px;">C — FEDAI picks the rule; each bank sets its margin.</div>`;
    }
    // Q2: 1258.60 - 1289.33
    else if (t >= 1258.60 && t < 1289.33) {
      signpost = 'PAST-EXAM Q2 OF 6 · STATEMENT CHECK';
      const ans = t >= 1282.17;
      html += `<div class="hand ivory" style="position:absolute;left:180px;top:145px;font-size:42px;">Which statements are correct?</div>`;
      html += `<div class="sans ${ans ? 'sage' : 'ivory'}" style="position:absolute;left:180px;top:225px;font-size:24px;">1. TT rates sit closer to the market than bill rates.</div>`;
      html += `<div class="sans ${ans ? 'sage' : 'ivory'}" style="position:absolute;left:180px;top:290px;font-size:24px;">2. Buying & selling always refer to the bank's action.</div>`;
      html += `<div class="sans ${ans ? 'slate' : 'ivory'}" style="position:absolute;left:180px;top:355px;font-size:24px;">3. Bill selling is built on TT buying.</div>`;
      if (t >= 1276.20 && t < 1282.17) html += A.svgThinkingRing(1020, 320, (t - 1276.20) / 5.97, 'YOUR CALL');
      if (ans) {
        html += A.svgStrike(175, 353, 380, 26, (t - 1282.2) / 0.45);
        html += `<div class="hand sage" style="position:absolute;left:180px;top:440px;font-size:44px;">1 & 2 only (Bill Selling builds on TT Selling)</div>`;
      }
    }
    // Q3: 1289.33 - 1310.37
    else if (t >= 1289.33 && t < 1310.37) {
      signpost = 'PAST-EXAM Q3 OF 6 · FORWARD CANCELLATION';
      const ans = t >= 1303.73;
      html += `<div class="hand ivory" style="position:absolute;left:160px;top:190px;right:160px;text-align:center;font-size:42px;">
        Exporter booked forward sale to bank.<br/>Cancels on due date. Which rate?
      </div>`;
      if (t >= 1299.70 && t < 1303.73) html += A.svgThinkingRing(640, 390, (t - 1299.70) / 4.03, 'YOUR CALL');
      if (ans) html += `<div class="hand coral" style="position:absolute;left:0;right:0;top:350px;text-align:center;font-size:54px;">TT SELLING (Flip sides on TT rung)</div>`;
    }
    // Q4: 1310.37 - 1347.50
    else if (t >= 1310.37 && t < 1347.50) {
      signpost = 'PAST-EXAM Q4 OF 6 · TYPED NUMERICAL';
      const ans = t >= 1334.87;
      html += `<div class="hand ivory" style="position:absolute;left:160px;top:160px;font-size:38px;">
        Interbank: <span class="amber">84.60 / 84.64</span> &nbsp;·&nbsp; TT Buy margin: <span class="sage">−0.05%</span><br/>
        $10,000 inward remittance. Rupees paid?
      </div>`;
      if (t >= 1326.87 && t < 1334.87) html += A.svgThinkingRing(640, 385, (t - 1326.87) / 8.0, 'TYPE ANSWER');
      if (ans) {
        html += `<div class="hand ivory" style="position:absolute;left:160px;top:295px;font-size:38px;">84.60 × 0.9995 = <span class="sage">84.5577</span></div>`;
        html += `<div class="hand amber" style="position:absolute;left:160px;top:365px;font-size:54px;">10,000 × 84.5577 = ₹ 8,45,577</div>`;
      }
    }
    // Q5: 1347.50 - 1362.87
    else if (t >= 1347.50 && t < 1362.87) {
      signpost = 'PAST-EXAM Q5 OF 6 · EXPORT BILL TODAY';
      const ans = t >= 1359.03;
      html += `<div class="hand ivory" style="position:absolute;left:160px;top:195px;right:160px;text-align:center;font-size:42px;">
        Bank negotiates exporter's bill today;<br/>dollars reach Nostro in 10 days.
      </div>`;
      if (t >= 1355.03 && t < 1359.03) html += A.svgThinkingRing(640, 390, (t - 1355.03) / 4.0, 'YOUR CALL');
      if (ans) html += `<div class="hand sage" style="position:absolute;left:0;right:0;top:350px;text-align:center;font-size:54px;">BILL BUYING (Pays now & waits)</div>`;
    }
    // Q6: 1362.87 - 1379.30
    else if (t >= 1362.87) {
      signpost = 'PAST-EXAM Q6 OF 6 · MARGIN MULTIPLIER';
      const ans = t >= 1373.30;
      html += `<div class="hand ivory" style="position:absolute;left:160px;top:195px;right:160px;text-align:center;font-size:42px;">
        Bill selling margin = <span class="coral">+0.20%</span>.<br/>Multiply TT Selling by?
      </div>`;
      if (t >= 1369.30 && t < 1373.30) html += A.svgThinkingRing(640, 390, (t - 1369.30) / 4.0, 'YOUR CALL');
      if (ans) html += `<div class="hand amber" style="position:absolute;left:0;right:0;top:350px;text-align:center;font-size:58px;">× 1.002</div>`;
    }

    return { signpost, html };
  }
});
