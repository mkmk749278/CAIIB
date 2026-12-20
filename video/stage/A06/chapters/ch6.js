// CH 6: Past-Exam Drill, 4-Branch Close & Endscreen (1225.88 - 1622.623)
window.A06.renderers[6] = function(t, stage) {
  const A = window.A06;

  // N058o (1225.88 - 1234.94): 8-question past-exam round intro
  if (t < 1234.94) {
    const sc = A.camScale(t, 1225.88, 1234.94, 1.03);
    A.setNote('Past-Exam Round', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-amber">8-Question Exam Drill</div>
        <div class="label c-ivory">Mixed Exam Formats</div>
      </div>
    </div>`;
    return;
  }

  // N058p (1234.94 - 1268.18): Q1 statement check + 6s hold (no spoilers!)
  if (t < 1268.18) {
    const sc = A.camScale(t, 1234.94, 1268.18, 1.03);
    const s2 = t >= 1245.5;
    const s3 = t >= 1252.5;
    A.setNote('Q1 · Correct?', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box" style="width:920px;padding:16px 26px;">
        <div class="label c-ivory">1 · Cancel → TT sell</div>
      </div>
      ${s2 ? `<div class="card-box" style="width:920px;padding:16px 26px;">
        <div class="label c-ivory">2 · Early → Fwd TT</div>
      </div>` : ''}
      ${s3 ? `<div class="card-box" style="width:920px;padding:16px 26px;">
        <div class="label c-ivory">3 · Default → Gain paid</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N058q (1268.18 - 1281.70): Q1 answer — 1 and 2 only
  if (t < 1281.70) {
    const sc = A.camScale(t, 1268.18, 1281.70, 1.03);
    A.qaCard(stage, sc, 'Q1 · Answer', 'Statements 1 & 2 Only', '3 Wrong · Default Keeps No Gain', true, 'sage');
    return;
  }

  // N058r (1281.70 - 1319.58): Q2 spot NOT permitted + 6s hold (neutral options!)
  if (t < 1319.58) {
    const sc = A.camScale(t, 1281.70, 1319.58, 1.03);
    const showCD = t >= 1298.5;
    A.setNote('Q2 · Barred?', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box" style="width:460px;padding:18px 22px;">
        <div class="label c-ivory">A · Rollover maturity</div>
        <div class="label c-ivory" style="margin-top:14px;">B · Rebook elsewhere</div>
      </div>
      ${showCD ? `<div class="card-box" style="width:460px;padding:18px 22px;">
        <div class="label c-ivory">C · Quarterly loss</div>
        <div class="label c-ivory" style="margin-top:14px;">D · $5M limit</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N058s (1319.58 - 1328.24): Q2 answer — B
  if (t < 1328.24) {
    const sc = A.camScale(t, 1319.58, 1328.24, 1.03);
    A.qaCard(stage, sc, 'Q2 · Answer', 'Option B · Not Permitted', 'No Rebooking With Any Bank', true, 'coral');
    return;
  }

  // N058t (1328.24 - 1352.61): Q3 typed rupee amount + 10s hold
  if (t < 1352.61) {
    const sc = A.camScale(t, 1328.24, 1352.61, 1.03);
    A.setNote('Q3 · Typed Answer', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:480px;text-align:center;">
        <div class="label c-slate">6M Forward · Importer</div>
        <div class="keyline c-ivory">$80,000 × 87.25</div>
      </div>
      ${A.calcHTML('80000 × 87.25', '=')}
    </div>`;
    return;
  }

  // N058u (1352.61 - 1359.47): Q3 answer — ₹69,80,000
  if (t < 1359.47) {
    const sc = A.camScale(t, 1352.61, 1359.47, 1.03);
    A.qaCard(stage, sc, 'Q3 · Answer', '$80,000 × 87.25', '₹69,80,000', true, 'sage');
    return;
  }

  // N058v (1359.47 - 1389.89): Q4 typed 4 decimal places + 12s hold
  if (t < 1389.89) {
    const sc = A.camScale(t, 1359.47, 1389.89, 1.03);
    A.qaCard(stage, sc, 'Q4 · Typed · 4 Decimals', 'Exporter Cancel · 85.40 / 85.46 · 0.20%', '', false, 'amber');
    return;
  }

  // N058w (1389.89 - 1403.83): Q4 answer — 85.6309
  if (t < 1403.83) {
    const sc = A.camScale(t, 1389.89, 1403.83, 1.03);
    A.qaCard(stage, sc, 'Q4 · TT Selling (Ask × 1.002)', '85.46 × 1.002 = 85.63092', '85.6309', true, 'sage');
    return;
  }

  // N058x (1403.83 - 1421.09): Q5 swap legs + 5s hold
  if (t < 1421.09) {
    const sc = A.camScale(t, 1403.83, 1421.09, 1.03);
    A.qaCard(stage, sc, 'Q5 · Forex Swap', 'Spot Today + Forward Back · Names?', '', false, 'amber');
    return;
  }

  // N058y (1421.09 - 1429.99): Q5 answer — Near/First & Far/Second/Forward
  if (t < 1429.99) {
    const sc = A.camScale(t, 1421.09, 1429.99, 1.03);
    A.setNote('Q5 · Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="label c-sage">Spot Sale</div>
        <div class="keyline c-ivory">First · Near Leg</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="label c-sage">Forward Buy</div>
        <div class="keyline c-ivory">Second · Far · Forward</div>
      </div>
    </div>`;
    return;
  }

  // N058z (1429.99 - 1444.05): Q6 counterparty credit exposure + 5s hold
  if (t < 1444.05) {
    const sc = A.camScale(t, 1429.99, 1444.05, 1.03);
    A.qaCard(stage, sc, 'Q6 · Credit Risk', 'OTC Counterparty Exposure · 2 Parts?', '', false, 'amber');
    return;
  }

  // N201 (1444.05 - 1447.95): Q6 answer
  if (t < 1447.95) {
    const sc = A.camScale(t, 1444.05, 1447.95, 1.03);
    A.qaCard(stage, sc, 'Q6 · Answer', 'Current Replacement', '+ Potential Future Exposure', true, 'sage');
    return;
  }

  // N202 (1447.95 - 1466.59): Q7 option-period bank sale at premium + 4s hold
  if (t < 1466.59) {
    const sc = A.camScale(t, 1447.95, 1466.59, 1.03);
    A.qaCard(stage, sc, 'Q7 · Option Period', 'Bank Sale · Premium · Start or End?', '', false, 'amber');
    return;
  }

  // N203 (1466.59 - 1473.75): Q7 answer — End of Month 3
  if (t < 1473.75) {
    const sc = A.camScale(t, 1466.59, 1473.75, 1.03);
    A.qaCard(stage, sc, 'Q7 · Answer', 'Bank Sale at Premium', 'End of Month 3', true, 'sage');
    return;
  }

  // N204 (1473.75 - 1499.49): Q8 mini-case auto-cancel ₹12,000 + 6s hold
  if (t < 1499.49) {
    const sc = A.camScale(t, 1473.75, 1499.49, 1.03);
    A.qaCard(stage, sc, 'Q8 · Mini-Case', 'No Instructions · 2 Days Late · ₹12,000?', '', false, 'amber');
    return;
  }

  // N205 (1499.49 - 1514.23): Q8 answer — Bank keeps it
  if (t < 1514.23) {
    const sc = A.camScale(t, 1499.49, 1514.23, 1.03);
    A.qaCard(stage, sc, 'Q8 · Answer', 'Default Past Maturity', 'Bank Keeps ₹12,000', true, 'coral');
    return;
  }

  // N206 (1514.23 - 1519.65): Close the loop
  if (t < 1519.65) {
    const sc = A.camScale(t, 1514.23, 1519.65, 1.03);
    A.setNote('Closing the Loop', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="hand-big c-amber">Back to Ludhiana</div>
      ${A.underlineSVG(A.tw(t, 1515.2, 0.7), '#E8B05C', 420)}
    </div>`;
    return;
  }

  // N059 (1519.65 - 1528.07): Not free — less swap cost & outlay interest
  if (t < 1528.07) {
    const sc = A.camScale(t, 1519.65, 1528.07, 1.03);
    A.setNote('Ludhiana Answer', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="label c-coral">Early Money Carries a Price</div>
        <div class="keyline c-ivory">Contract Rate − Swap − Outlay Interest</div>
      </div>
    </div>`;
    return;
  }

  // N059a (1528.07 - 1538.41): Final figure ₹85,63,416.67
  if (t < 1538.41) {
    const sc = A.camScale(t, 1528.07, 1538.41, 1.03);
    A.setNote('Final Payout', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="label c-slate">Priced by the Swap</div>
        <div class="hero c-sage">₹85,63,416.67</div>
      </div>
    </div>`;
    return;
  }

  // N060 (1538.41 - 1546.81): 4-branch recall 1 — Cancel purchase + hold
  if (t < 1546.81) {
    const sc = A.camScale(t, 1538.41, 1546.81, 1.03);
    A.qaCard(stage, sc, 'Branch 1 of 4', 'Cancel Purchase Contract?', '', false, 'amber');
    return;
  }

  // N061 (1546.81 - 1556.41): Answer 1 -> Q2 Early delivery + hold
  if (t < 1556.41) {
    const sc = A.camScale(t, 1546.81, 1556.41, 1.03);
    if (t < 1550.2) {
      A.qaCard(stage, sc, 'Branch 1 of 4', 'Cancel Purchase', 'TT Selling · Mirror TT', true, 'sage');
      return;
    }
    A.qaCard(stage, sc, 'Branch 2 of 4', 'Early Delivery?', '', false, 'amber');
    return;
  }

  // N062 (1556.41 - 1566.21): Answer 2 -> Q3 Extension + hold
  if (t < 1566.21) {
    const sc = A.camScale(t, 1556.41, 1566.21, 1.03);
    if (t < 1560.2) {
      A.qaCard(stage, sc, 'Branch 2 of 4', 'Early Delivery', 'Swap + Outlay Interest', true, 'sage');
      return;
    }
    A.qaCard(stage, sc, 'Branch 3 of 4', 'Extension?', '', false, 'amber');
    return;
  }

  // N063 (1566.21 - 1576.33): Answer 3 -> Q4 No instructions + hold
  if (t < 1576.33) {
    const sc = A.camScale(t, 1566.21, 1576.33, 1.03);
    if (t < 1570.2) {
      A.qaCard(stage, sc, 'Branch 3 of 4', 'Extension', 'Rollover · Never Rebook', true, 'sage');
      return;
    }
    A.qaCard(stage, sc, 'Branch 4 of 4', 'No Instructions?', '', false, 'amber');
    return;
  }

  // N064 (1576.33 - 1583.27): Answer 4 — 3 working days, pays loss, bank keeps gain
  if (t < 1583.27) {
    const sc = A.camScale(t, 1576.33, 1583.27, 1.03);
    A.qaCard(stage, sc, 'Whole Board · 4 Branches', '3 Working Days', 'Pays Loss · Bank Keeps Gain', true, 'sage');
    return;
  }

  // N065 (1583.27 - 1600.69): Tonight's drill
  if (t < 1600.69) {
    const sc = A.camScale(t, 1583.27, 1600.69, 1.03);
    const ask = t >= 1595.0;
    A.setNote("Tonight's Drill", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:460px;text-align:center;">
        <div class="label c-slate">Bank Sale · 0.08% Margin</div>
        <div class="keyline c-ivory">$50,000 @ 86.20</div>
      </div>
      <div class="card-box ${ask ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="label c-amber">Spot 85.90 / 85.92</div>
        <div class="keyline c-ivory">${ask ? 'Who Pays &amp; How Much?' : 'Market Fell'}</div>
      </div>
    </div>`;
    return;
  }

  // FINAL ~22s (1600.69 - 1622.623): STRICTLY .endscreen-safe, every sub-beat < 5.0s, ZERO lesson codes!
  A.setNote('', 0);
  A.setDock([]);

  // N066 (1600.69 - 1607.61): split at 1604.50 (3.8s + 3.1s)
  if (t < 1607.61) {
    const glow = t >= 1604.50;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-amber">Next Class</div>
      <div class="keyline c-ivory">${glow ? 'Freight &amp; Risk · Incoterms' : 'Incoterms'}</div>
    </div>`;
    return;
  }

  // N067 (1607.61 - 1616.37): split at 1611.80 (4.2s + 4.6s)
  if (t < 1616.37) {
    const glow = t >= 1611.80;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-sage">${glow ? 'Bring Your Answer' : '4 Forward Changes'}</div>
      <div class="keyline c-ivory">${glow ? 'Market-Fall Drill Next Time' : 'Keep the 4 Hooks Close'}</div>
    </div>`;
    return;
  }

  // N067a (1616.37 - 1622.623): split at 1619.50 (3.1s + 3.1s)
  const glow = t >= 1619.50;
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:16px;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="label c-amber">OfficerOS</div>
  </div>`;
};
