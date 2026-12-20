// Chapter 6: Exam Drill, Board Recall & Close (1402.68 - 1775.764)
window.A05.renderers[6] = function(t, stage) {
  const A = window.A05;
  const sc = A.camScale(t, 1402.68, 1756.18, 1.026);

  // N059j (1402.68 - 1413.16): Past-exam round intro
  if (t < 1413.16) {
    A.setNote('Exam Practice', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">Past-Exam Round</div>
        <div class="keyline c-ivory" style="margin-top:10px;">6 Mixed Questions</div>
      </div>
    </div>`;
    return;
  }

  // N059k + HOLD (1413.16 - 1440.98): Q1
  if (t < 1440.98) {
    A.qaCard(stage, sc, 'Question 1', '84.1200/84.1600 · Pts 35/30 · 1M Sell?', '', false);
    return;
  }

  // N059l (1440.98 - 1455.88): A1
  if (t < 1455.88) {
    A.qaCard(stage, sc, 'Answer 1 · Discount', '84.1600 − 0.0030', '84.1570', true, 'sage');
    return;
  }

  // N059m + HOLD (1455.88 - 1484.24): Q2
  if (t < 1484.24) {
    const ask = t >= 1476.6;
    A.setNote(ask ? 'Which Correct?' : 'Question 2', 1, ask ? '#62C79B' : '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
      <div class="card-box ${ask ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;"><div class="label ${ask ? 'c-amber' : 'c-ivory'}">1. Counts From Spot</div></div>
      <div class="card-box ${ask ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;"><div class="label ${ask ? 'c-amber' : 'c-ivory'}">2. Known → Next Day</div></div>
      <div class="card-box ${ask ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;"><div class="label ${ask ? 'c-amber' : 'c-ivory'}">3. Sat Closed</div></div>
    </div>`;
    return;
  }

  // N059n (1484.24 - 1494.00): A2
  if (t < 1494.00) {
    A.qaCard(stage, sc, 'Answer 2', 'Known Holiday Pulls Back', '1 & 3 Only', true, 'sage');
    return;
  }

  // N059o + HOLD (1494.00 - 1526.98): Q3
  if (t < 1526.98) {
    A.setNote('Q3 · NOT True?', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
      <div class="scene-row" style="gap:16px;">
        <div class="card-box" style="width:450px;"><div class="label c-ivory">A. ≤ 1 Month</div></div>
        <div class="card-box" style="width:450px;"><div class="label c-ivory">B. Cust Picks</div></div>
      </div>
      <div class="scene-row" style="gap:16px;">
        <div class="card-box" style="width:450px;"><div class="label c-ivory">C. Sell Disc: Last</div></div>
        <div class="card-box" style="width:450px;"><div class="label c-ivory">D. Both Dates</div></div>
      </div>
    </div>`;
    return;
  }

  // N059p (1526.98 - 1537.34): A3
  if (t < 1537.34) {
    A.qaCard(stage, sc, 'Answer 3', 'Sell Discount → First Date', 'C Is Not True', true, 'coral');
    return;
  }

  // N059q + HOLD (1537.34 - 1564.76): Q4
  if (t < 1564.76) {
    A.qaCard(stage, sc, 'Question 4', 'Spot 90.00 · 3M 90.67 · Annualised %?', '', false);
    return;
  }

  // N059r (1564.76 - 1577.94): A4
  if (t < 1577.94) {
    A.qaCard(stage, sc, 'Answer 4', '(0.67 ÷ 90) × 4 × 100', '2.98%', true, 'sage');
    return;
  }

  // N059s + HOLD (1577.94 - 1614.92): Q5
  if (t < 1614.92) {
    A.setNote('Question 5 · 3M Export Rate?', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">Spot 82.50/52 · C–S 4/6</div>
        <div class="keyline c-amber" style="margin-top:8px;">3M: 45/50 · Margin 5p</div>
      </div>
    </div>`;
    return;
  }

  // N059t (1614.92 - 1627.36): A5
  if (t < 1627.36) {
    A.qaCard(stage, sc, 'Answer 5 · Ignore C–S', '82.50 + 0.45 − 0.05', '82.90', true, 'sage');
    return;
  }

  // N059u + HOLD (1627.36 - 1647.12): Q6
  if (t < 1647.12) {
    A.qaCard(stage, sc, 'Question 6', '30d Sight · Non-LC · Prem · Which Bid?', '', false);
    return;
  }

  // N059v (1647.12 - 1657.68): A6
  if (t < 1657.68) {
    A.qaCard(stage, sc, 'Answer 6', '30 + 25 = 55 Days', '1 Month Bid', true, 'sage');
    return;
  }

  // N060 (1657.68 - 1671.04): Coimbatore payoff
  if (t < 1671.04) {
    A.setNote('Coimbatore Importer · Locked', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Rate: 86.1132</div>
        <div class="hero c-sage" style="margin-top:10px;">₹43,05,660 Locked</div>
      </div>
    </div>`;
    return;
  }

  // N061 + HOLD (1671.04 - 1685.36): Recall Branch 1
  if (t < 1685.36) {
    A.qaCard(stage, sc, 'Board Recall · Branch 1', 'Spot Day & Holiday Rule?', '', false);
    return;
  }

  // N062 + HOLD (1685.36 - 1701.52): B1 then B2
  if (t < 1701.52) {
    if (t < 1691.5) {
      A.qaCard(stage, sc, 'Branch 1', 'Dates & Holidays', 'Spot 2d · Known Back', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Board Recall · Branch 2', 'How To Read Swap Points?', '', false);
    }
    return;
  }

  // N063 + HOLD (1701.52 - 1718.70): B2 then B3
  if (t < 1718.70) {
    if (t < 1708.5) {
      A.qaCard(stage, sc, 'Branch 2', 'Swap Points', 'Small→Big Add · Big→Small Cut', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Board Recall · Branch 3', 'How Is Option Period Priced?', '', false);
    }
    return;
  }

  // N064 + HOLD (1718.70 - 1731.82): B3 then B4
  if (t < 1731.82) {
    if (t < 1722.5) {
      A.qaCard(stage, sc, 'Branch 3', 'Option Period', '≤ 1M · Bank\'s Best Date', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Board Recall · Branch 4', 'Usance Export Bill Rule?', '', false);
    }
    return;
  }

  // N065 (1731.82 - 1738.20): B4 reveal
  if (t < 1738.20) {
    A.qaCard(stage, sc, 'Branch 4 · Whole Board', 'Usance Export Bill', 'Usance + Transit · Margin', true, 'sage');
    return;
  }

  // N066 (1738.20 - 1756.18): Tonight's drill
  if (t < 1756.18) {
    A.setNote('Tonight\'s Drill', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">85.60/62 · 1M Disc 0.24/0.20</div>
        <div class="keyline c-amber" style="margin-top:10px;">Sell · 2nd Month · Rate?</div>
      </div>
    </div>`;
    return;
  }

  // Final ~20s (1756.18 - 1775.764): ALL strictly inside .endscreen-safe, ZERO lesson codes
  // N067 (1756.18 - 1763.66): Next class teaser (split at 1759.6 so Band 3 never freezes >= 6s)
  if (t < 1763.66) {
    const part2 = t >= 1759.6;
    A.setNote('Next Class', 1, part2 ? '#62C79B' : '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${part2 ? 'glow' : ''}">
      <div class="keyline ${part2 ? 'c-sage' : 'c-amber'}">${part2 ? 'Early Delivery Impact' : 'Buyer Pays 2M Early'}</div>
      <div class="label c-ivory">${part2 ? 'Bank Forward Purchase' : 'Up Next'}</div>
    </div>`;
    return;
  }

  // N068 (1763.66 - 1771.47): Solid work
  if (t < 1771.47) {
    const hooks = t >= 1766.4;
    A.setNote(hooks ? 'Keep Hooks Close' : 'Well Done', 1, '#62C79B');
    stage.innerHTML = `<div class="endscreen-safe ${hooks ? 'glow' : ''}">
      <div class="hero c-sage">${hooks ? 'Four Hooks Ready' : 'Solid Work'}</div>
      <div class="label c-ivory">${hooks ? 'Bring Drill Answer Next Time' : 'Great Session Today'}</div>
    </div>`;
    return;
  }

  // N068a (1771.47 - 1775.764): OfficerOS closing card
  A.setNote('', 0);
  stage.innerHTML = `<div class="endscreen-safe">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:84px;height:84px;object-fit:contain;" />
    <div class="keyline c-ivory">See you in the next class</div>
  </div>`;
};
