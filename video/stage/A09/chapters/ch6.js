// CH 6: Exam Round & Close (1219.890 - 1537.139)
window.A09.renderers[6] = function(t, stage) {
  const A = window.A09;

  // N089a (1219.89 - 1227.43): 6 Past-Exam Questions Intro
  if (t < 1227.43) {
    const sc = A.camScale(t, 1219.89, 1227.43, 1.03);
    A.setNote('Exam Round', 1, '#E8B05C');
    A.setDock([{ text: 'EXAM ROUND', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">6 Exam Questions</div>
        <div class="label c-ivory" style="margin-top:8px;">Beat the clock</div>
      </div>
    </div>`;
    return;
  }

  // N089b + HOLD (1227.43 - 1265.55): Q1 — 3 statements (NO SPOILER!)
  if (t < 1265.55) {
    const sc = A.camScale(t, 1227.43, 1265.55, 1.02);
    const s2 = t >= 1239.0;
    const s3 = t >= 1249.0;
    A.setNote('Question 1 / 6', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;">
        <div class="label c-ivory">1. Docs on face</div>
      </div>
      <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:960px;opacity:${s2 ? '1' : '0.3'};">
        <div class="label c-ivory">2. No genuineness liability</div>
      </div>
      <div class="card-box ${s3 ? 'hi-amber' : ''}" style="width:960px;opacity:${s3 ? '1' : '0.3'};">
        <div class="label c-ivory">3. Instructing bank liable</div>
      </div>
    </div>`;
    return;
  }

  // N089c (1265.55 - 1274.47): Q1 Answer — 1 & 2 Only
  if (t < 1274.99) {
    const sc = A.camScale(t, 1265.55, 1274.99, 1.03);
    A.qaCard(stage, sc, 'Q1 Answer', 'Art. 14 · Art. 34 · Art. 37', '1 & 2 Only ✓', true, 'sage');
    return;
  }

  // N089d + HOLD (1274.47 - 1302.39): Q2 — NOT true on Art. 16 (NO SPOILER!)
  if (t < 1302.39) {
    const sc = A.camScale(t, 1274.99, 1302.39, 1.02);
    A.qaCard(stage, sc, 'Question 2 / 6', 'Which statement on Art. 16 is FALSE?', '', false, 'amber');
    return;
  }

  // N089e (1302.39 - 1310.20): Q2 Answer — C ✗ Waiver never pauses
  if (t < 1310.20) {
    const sc = A.camScale(t, 1302.39, 1310.20, 1.03);
    A.qaCard(stage, sc, 'Q2 Answer', 'Art. 16(b)', 'C · Waiver Never Pauses', true, 'coral');
    return;
  }

  // N089f + HOLD (1310.20 - 1333.45): Q3 — Paid 1 day after expiry (NO SPOILER!)
  if (t < 1333.45) {
    const sc = A.camScale(t, 1310.20, 1333.45, 1.02);
    A.qaCard(stage, sc, 'Question 3 / 6', 'Paid 1 day late — who holds risk?', '', false, 'amber');
    return;
  }

  // N089g (1333.45 - 1340.93): Q3 Answer — Negotiating bank · Under reserve
  if (t < 1340.93) {
    const sc = A.camScale(t, 1333.45, 1340.93, 1.03);
    A.qaCard(stage, sc, 'Q3 Answer', 'Discrepant Payment', 'Negotiating · Under Reserve', true, 'sage');
    return;
  }

  // N089h + HOLD (1340.93 - 1363.11): Q4 — $150,000 CIF min insurance? (CALC INPUT ONLY, NO SPOILER!)
  if (t < 1363.11) {
    const sc = A.camScale(t, 1340.93, 1363.11, 1.025);
    A.setNote('Question 4 / 6', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="flex:1;text-align:center;">
        <div class="keyline c-ivory">Min Insurance Cover?</div>
        <div class="label c-amber" style="margin-top:8px;">$150,000 CIF · Silent LC</div>
      </div>
      ${A.calcHTML('150,000', '')}
    </div>`;
    return;
  }

  // N089i (1363.11 - 1369.31): Q4 Answer — $165,000
  if (t < 1369.31) {
    const sc = A.camScale(t, 1363.11, 1369.31, 1.025);
    A.setNote('Q4 Answer', 1, '#62C79B');
    A.setDock([{ text: '$165,000 · ART. 28', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="flex:1;text-align:center;">
        <div class="hero c-sage">$165,000</div>
        <div class="label c-ivory" style="margin-top:8px;">110% of $150,000 CIF</div>
      </div>
      ${A.calcHTML('165,000', '=')}
    </div>`;
    return;
  }

  // N089j + HOLD (1369.31 - 1398.37): Q5 — 10–4, Sun closed, Thu 6 Nov 4:30 PM (NO SPOILER!)
  if (t < 1398.37) {
    const sc = A.camScale(t, 1369.31, 1398.37, 1.025);
    A.setNote('Question 5 / 6', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">Thu 6 Nov · 4:30 PM</div>
        <div class="label c-amber" style="margin-top:8px;">Hours 10–4 · Sun closed · Day 5?</div>
      </div>
    </div>`;
    return;
  }

  // N089k (1398.37 - 1419.89): Q5 Answer — Thu 13 Nov 2025
  if (t < 1419.89) {
    const sc = A.camScale(t, 1398.37, 1419.89, 1.02);
    const ans = t >= 1412.0;
    A.setNote('Q5 · Art. 33 + 14(b)', 1, '#62C79B');
    A.setDock([{ text: ans ? 'THU 13 NOV 2025' : 'ROLLS TO FRI 7 NOV', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.clock5SVG({
        filled: ans ? 5 : 2,
        tone: ans ? 'sage' : 'amber',
        title: ans ? 'Thu 13 Nov 2025' : 'Presented Fri 7 Nov',
        sub: ans ? 'Sat 8 · Mon 10 · Tue 11 · Wed 12 · Thu 13' : 'After 4 PM rolls',
      })}
    </div>`;
    return;
  }

  // N089l + HOLD (1419.89 - 1437.27): Q6 — Reimbursement rules & days? (NO SPOILER!)
  if (t < 1437.27) {
    const sc = A.camScale(t, 1419.89, 1437.27, 1.03);
    A.qaCard(stage, sc, 'Question 6 / 6', 'Reimbursement rules & max days?', '', false, 'amber');
    return;
  }

  // N089m (1437.27 - 1442.75): Q6 Answer — URR 725 · 3 Banking Days
  if (t < 1442.75) {
    const sc = A.camScale(t, 1437.27, 1442.75, 1.03);
    A.qaCard(stage, sc, 'Q6 Answer', 'Reimbursement', 'URR 725 · 3 Days', true, 'sage');
    return;
  }

  // N094 - N099 (1442.75 - 1508.713): 5-Node Closing Board Recap (5 holds: ZERO spoilers!)
  // Hold 1: 1450.153 + 5.0 = 1455.153
  if (t < 1455.30) {
    const sc = A.camScale(t, 1442.75, 1455.30, 1.025);
    A.qaCard(stage, sc, 'Recap 1 / 5', 'UCP 600: scope & key articles?', '', false, 'amber');
    return;
  }
  if (t < 1458.50) {
    const sc = A.camScale(t, 1455.30, 1458.50, 1.025);
    A.qaCard(stage, sc, 'Recap 1 / 5', 'UCP 600', '39 Art. · If LC Says So', true, 'sage');
    return;
  }

  // Hold 2: 1460.903 + 4.0 = 1464.903
  if (t < 1465.10) {
    const sc = A.camScale(t, 1458.50, 1465.10, 1.025);
    A.qaCard(stage, sc, 'Recap 2 / 5', 'Checking clock & refusal notice?', '', false, 'amber');
    return;
  }
  if (t < 1468.20) {
    const sc = A.camScale(t, 1465.10, 1468.20, 1.025);
    A.qaCard(stage, sc, 'Recap 2 / 5', 'Art. 14 & 16', '5 Days · Single Notice', true, 'sage');
    return;
  }

  // Hold 3: 1470.853 + 4.0 = 1474.853
  if (t < 1475.00) {
    const sc = A.camScale(t, 1468.20, 1475.00, 1.025);
    A.qaCard(stage, sc, 'Recap 3 / 5', 'The documents & ISBP?', '', false, 'amber');
    return;
  }
  if (t < 1478.20) {
    const sc = A.camScale(t, 1475.00, 1478.20, 1.025);
    A.qaCard(stage, sc, 'Recap 3 / 5', 'Invoice · B/L · Insurance', 'ISBP = Practice', true, 'sage');
    return;
  }

  // Hold 4: 1481.393 + 4.0 = 1485.393
  if (t < 1485.55) {
    const sc = A.camScale(t, 1478.20, 1485.55, 1.025);
    A.qaCard(stage, sc, 'Recap 4 / 5', 'Dates: 21d, holiday, cyclone?', '', false, 'amber');
    return;
  }
  if (t < 1492.50) {
    const sc = A.camScale(t, 1485.55, 1492.50, 1.025);
    A.qaCard(stage, sc, 'Recap 4 / 5', '21 Calendar Days · Earlier Wins', 'Art. 29 ✓ · Art. 36 ✗', true, 'sage');
    return;
  }

  // Hold 5: 1498.753 + 4.0 = 1502.753
  if (t < 1502.95) {
    const sc = A.camScale(t, 1492.50, 1502.95, 1.025);
    A.qaCard(stage, sc, 'Recap 5 / 5', 'Reimbursement rule & clock?', '', false, 'amber');
    return;
  }
  if (t < 1508.713) {
    const sc = A.camScale(t, 1502.95, 1508.713, 1.025);
    A.qaCard(stage, sc, 'Recap 5 / 5', 'URR 725', '3 Days · No Docs', true, 'sage');
    return;
  }

  // =========================================================================
  // END-SCREEN SAFE ZONE (1508.713 - 1537.139)
  // Strictly inside .endscreen-safe (y 120-350, x 320-960)
  // Every sub-beat < 4.5s, ZERO lesson codes on screen!
  // =========================================================================
  A.setDock([]);

  // N100 (1508.713 - 1514.71): Homework (2 sub-beats < 3.5s)
  if (t < 1514.71) {
    const glow = (t >= 1509.6 && t < 1512.0) || t >= 1513.5;
    A.setNote('Homework', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">One-Minute Drill</div>
      <div class="label c-ivory">Count last presentation day</div>
    </div>`;
    return;
  }

  // N101 (1514.71 - 1522.49): Next class (2 sub-beats < 4.0s, ZERO lesson codes!)
  if (t < 1522.49) {
    const glow = t >= 1518.6;
    A.setNote('Up Next', 1, '#62C79B');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-sage">Next Class</div>
      <div class="label c-ivory">Full LC Case Study</div>
    </div>`;
    return;
  }

  // N102 (1522.49 - 1530.66): Wrap-up (2 sub-beats < 4.1s)
  if (t < 1530.66) {
    const glow = t >= 1526.6;
    A.setNote('Stay Sharp', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">Four Hooks Sharp</div>
      <div class="label c-ivory">5 · 21 · 110% · 3</div>
    </div>`;
    return;
  }

  // N102a (1530.66 - 1537.139): OfficerOS End Card (2 sub-beats < 3.5s, ZERO lesson codes!)
  const glow = t >= 1533.9;
  A.setNote('', 0);
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:14px;display:block;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="tag32 c-amber">OfficerOS</div>
  </div>`;
};
