// CH 5 (934.920 - 1434.833)
window.A11.renderers[5] = function(t, stage) {
  const A = window.A11;
  // N079a (934.92 - 951.10)
  if (t < 951.102) {
    const sc = A.camScale(t, 934.920, 951.102, 1.028);
    A.setNote("South Bank Desk", 1, '#E8B05C');
    const pulse = t >= 943.01;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">3 Morning Export Files</div>
        <div class="label c-ivory" style="margin-top:8px;">April 2027 · 2026 rules</div>
      </div>
    </div>`;
    return;
  }
  // N079b (951.10 - 969.50)
  if (t < 969.502) {
    const sc = A.camScale(t, 951.102, 969.502, 1.028);
    A.setNote("File 1 · Milan", 1, '#E8B05C');
    const pulse = t >= 960.30;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">4,000 Shirts × $2.50</div>
        <div class="label c-ivory" style="margin-top:8px;">₹85/$ · paid $9,500</div>
      </div>
    </div>`;
    return;
  }
  // N079c (969.50 - 988.54)
  if (t < 988.542) {
    const sc = A.camScale(t, 969.502, 988.542, 1.028);
    A.setNote("File 1 · Calc", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;align-items:center;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:560px;text-align:center;">
        <div class="keyline c-ivory">File 1: ₹ Value?</div>
        <div class="label c-amber" style="margin-top:8px;">Declaration enough?</div>
      </div>
      ${A.calcHTML("4000 × 2.5", "×")}
    </div>`;
    return;
  }
  // N079d (988.54 - 1006.32)
  if (t < 1006.322) {
    const sc = A.camScale(t, 988.542, 1006.322, 1.028);
    A.setNote("File 1 ✓", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;align-items:center;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:560px;text-align:center;">
        <div class="keyline c-ivory">₹8,50,000 ≤ ₹10L ✓</div>
        <div class="label c-amber" style="margin-top:8px;">Declaration alone enough</div>
      </div>
      ${A.calcHTML("850000", "=")}
    </div>`;
    return;
  }
  // N079e (1006.32 - 1041.68)
  if (t < 1041.682) {
    const sc = A.camScale(t, 1006.322, 1041.682, 1.028);
    A.setNote("File 2 · Paris", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;align-items:center;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:560px;text-align:center;">
        <div class="keyline c-ivory">20k × ₹600 · 15 Apr</div>
        <div class="label c-amber" style="margin-top:8px;">Due date & ₹5L short-pay?</div>
      </div>
      ${A.calcHTML("20000 × 600", "×")}
    </div>`;
    return;
  }
  // N079f (1041.68 - 1057.04)
  if (t < 1057.042) {
    const sc = A.camScale(t, 1041.682, 1057.042, 1.028);
    A.setNote("File 2 · Calc", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;align-items:center;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:560px;text-align:center;">
        <div class="keyline c-ivory">15 Apr 2028 (12m INR)</div>
        <div class="label c-amber" style="margin-top:8px;">₹1.20 Cr > ₹10L</div>
      </div>
      ${A.calcHTML("12000000", "=")}
    </div>`;
    return;
  }
  // N079g (1057.04 - 1065.54)
  if (t < 1065.542) {
    const sc = A.camScale(t, 1057.042, 1065.542, 1.028);
    A.setNote("File 2 · Verdict", 1, '#E8B05C');
    const pulse = t >= 1061.29;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">AD Bank Approval Needed</div>
        <div class="label c-ivory" style="margin-top:8px;">Reasoned request (> ₹10L)</div>
      </div>
    </div>`;
    return;
  }
  // N079h (1065.54 - 1082.84)
  if (t < 1082.842) {
    const sc = A.camScale(t, 1065.542, 1082.842, 1.028);
    A.qaCard(stage, sc, "File 3 · Berlin", "Berlin > 1 yr overdue — clear $15k open?", '', false);
    return;
  }
  // N079i (1082.84 - 1095.98)
  if (t < 1095.982) {
    const sc = A.camScale(t, 1082.842, 1095.982, 1.028);
    A.setNote("File 3 · Blocked", 1, '#E67A68');
    const pulse = t >= 1089.41;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">No · Advance or LC Only</div>
        <div class="label c-ivory" style="margin-top:8px;">Self-acting 1-year rule</div>
      </div>
    </div>`;
    return;
  }
  // N083a (1095.98 - 1101.92)
  if (t < 1101.922) {
    const sc = A.camScale(t, 1095.982, 1101.922, 1.028);
    A.setDock([{ text: "ASKED IN EXAM", tone: 'amber' }]);
    A.setNote("Exam Round", 1, '#E8B05C');
    const pulse = t >= 1098.95;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">7 Past-Exam Questions</div>
        <div class="label c-ivory" style="margin-top:8px;">Rewritten for 2026 rules</div>
      </div>
    </div>`;
    return;
  }
  // N083b (1101.92 - 1113.28)
  if (t < 1113.282) {
    const sc = A.camScale(t, 1101.922, 1113.282, 1.028);
    A.qaCard(stage, sc, "Q1 / 7", "Who needs IEC for goods?", '', false);
    return;
  }
  // N083c (1113.28 - 1122.20)
  if (t < 1122.202) {
    const sc = A.camScale(t, 1113.282, 1122.202, 1.028);
    A.setNote("Q1 Answer ✓", 1, '#62C79B');
    const pulse = t >= 1117.74;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Importers & Exporters</div>
        <div class="label c-ivory" style="margin-top:8px;">10-char PAN · update Apr–Jun</div>
      </div>
    </div>`;
    return;
  }
  // N083d (1122.20 - 1152.78)
  if (t < 1152.782) {
    const sc = A.camScale(t, 1122.202, 1152.782, 1.028);
    A.qaCard(stage, sc, "Q2 / 7", "S1 EDI · S2 Indiv · S3 Samples ≤₹10L?", '', false);
    return;
  }
  // N083e (1152.78 - 1165.72)
  if (t < 1165.722) {
    const sc = A.camScale(t, 1152.782, 1165.722, 1.028);
    A.setNote("Q2 Answer ✓", 1, '#62C79B');
    const pulse = t >= 1159.25;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Statements 1 & 2 Only</div>
        <div class="label c-ivory" style="margin-top:8px;">Sample exempt list is gone</div>
      </div>
    </div>`;
    return;
  }
  // N083f (1165.72 - 1196.34)
  if (t < 1196.342) {
    const sc = A.camScale(t, 1165.722, 1196.342, 1.028);
    A.qaCard(stage, sc, "Q3 / 7", "Incorrect on export bill realisation?", '', false);
    return;
  }
  // N083g (1196.34 - 1209.06)
  if (t < 1209.062) {
    const sc = A.camScale(t, 1196.342, 1209.062, 1.028);
    A.setNote("Q3 Answer ✓", 1, '#E67A68');
    const pulse = t >= 1202.70;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">C · DGFT Licence</div>
        <div class="label c-ivory" style="margin-top:8px;">Realisation is RBI + AD bank</div>
      </div>
    </div>`;
    return;
  }
  // N083h (1209.06 - 1244.66)
  if (t < 1244.662) {
    const sc = A.camScale(t, 1209.062, 1244.662, 1.028);
    A.qaCard(stage, sc, "Q4 / 7", "Not correct about export set-off?", '', false);
    return;
  }
  // N083i (1244.66 - 1254.44)
  if (t < 1254.442) {
    const sc = A.camScale(t, 1244.662, 1254.442, 1.028);
    A.setNote("Q4 Answer ✓", 1, '#E67A68');
    const pulse = t >= 1249.55;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">C · Goods ↔ Services OK</div>
        <div class="label c-ivory" style="margin-top:8px;">Group & services both allowed</div>
      </div>
    </div>`;
    return;
  }
  // N083j (1254.44 - 1278.84)
  if (t < 1278.842) {
    const sc = A.camScale(t, 1254.442, 1278.842, 1.028);
    A.qaCard(stage, sc, "Q5 / 7", "Docs at Day 25 — RBI cap or penalty?", '', false);
    return;
  }
  // N083k (1278.84 - 1290.04)
  if (t < 1290.042) {
    const sc = A.camScale(t, 1278.842, 1290.042, 1.028);
    A.setNote("Q5 Answer ✓", 1, '#62C79B');
    const pulse = t >= 1284.44;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Neither</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank policy · zero delay fee</div>
      </div>
    </div>`;
    return;
  }
  // N083l (1290.04 - 1306.18)
  if (t < 1306.182) {
    const sc = A.camScale(t, 1290.042, 1306.182, 1.028);
    A.qaCard(stage, sc, "Q6 / 7", "Paper EDF — working days to EDPMS?", '', false);
    return;
  }
  // N083m (1306.18 - 1315.34)
  if (t < 1315.342) {
    const sc = A.camScale(t, 1306.182, 1315.342, 1.028);
    A.setNote("Q6 Answer ✓", 1, '#62C79B');
    const pulse = t >= 1310.76;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">5 Working Days</div>
        <div class="label c-ivory" style="margin-top:8px;">Non-EDI & services EDFs</div>
      </div>
    </div>`;
    return;
  }
  // N083n (1315.34 - 1334.34)
  if (t < 1334.342) {
    const sc = A.camScale(t, 1315.342, 1334.342, 1.028);
    A.qaCard(stage, sc, "Q7 / 7", "Dubai warehouse sold 1 May — clock?", '', false);
    return;
  }
  // N083o (1334.34 - 1342.24)
  if (t < 1342.242) {
    const sc = A.camScale(t, 1334.342, 1342.242, 1.028);
    A.setNote("Q7 Answer ✓", 1, '#62C79B');
    const pulse = t >= 1338.29;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">1 May · 9 Months</div>
        <div class="label c-ivory" style="margin-top:8px;">From sale · not 15m ship</div>
      </div>
    </div>`;
    return;
  }
  // N083p (1342.24 - 1351.74)
  if (t < 1351.742) {
    const sc = A.camScale(t, 1342.242, 1351.742, 1.028);
    A.qaCard(stage, sc, "Board Review", "Node 1: Two regulators?", '', false);
    return;
  }
  // N084a answer (1351.74 - 1358.20)
  if (t < 1358.202) {
    const sc = A.camScale(t, 1351.742, 1358.202, 1.020);
    A.setNote("Node 1 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">DGFT Code · RBI Cash</div>
        <div class="label c-ivory" style="margin-top:8px;">IEC + 2026 rules</div>
      </div>
    </div>`;
    return;
  }
  // N084 (1358.20 - 1364.00)
  if (t < 1364.002) {
    const sc = A.camScale(t, 1358.202, 1364.002, 1.028);
    A.qaCard(stage, sc, "Node 2", "Node 2: Declare?", '', false);
    return;
  }
  // N085a answer (1364.00 - 1371.42)
  if (t < 1371.422) {
    const sc = A.camScale(t, 1364.002, 1371.422, 1.020);
    A.setNote("Node 2 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">EDF · Full Value</div>
        <div class="label c-ivory" style="margin-top:8px;">EDI bill · 30d or deemed</div>
      </div>
    </div>`;
    return;
  }
  // N085 (1371.42 - 1377.18)
  if (t < 1377.182) {
    const sc = A.camScale(t, 1371.422, 1377.182, 1.028);
    A.qaCard(stage, sc, "Node 3", "Node 3: Receive?", '', false);
    return;
  }
  // N086a answer (1377.18 - 1381.18)
  if (t < 1381.182) {
    const sc = A.camScale(t, 1377.182, 1381.182, 1.020);
    A.setNote("Node 3 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Through AD Bank</div>
        <div class="label c-ivory" style="margin-top:8px;">Genuine first · same bank advance</div>
      </div>
    </div>`;
    return;
  }
  // N086 (1381.18 - 1387.56)
  if (t < 1387.562) {
    const sc = A.camScale(t, 1381.182, 1387.562, 1.028);
    A.qaCard(stage, sc, "Node 4", "Node 4: Realise?", '', false);
    return;
  }
  // N087a answer (1387.56 - 1392.90)
  if (t < 1392.902) {
    const sc = A.camScale(t, 1387.562, 1392.902, 1.020);
    A.setNote("Node 4 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">9m · 12m in INR</div>
        <div class="label c-ivory" style="margin-top:8px;">Warehouse from sale · bank extends</div>
      </div>
    </div>`;
    return;
  }
  // N087 (1392.90 - 1398.90)
  if (t < 1398.902) {
    const sc = A.camScale(t, 1392.902, 1398.902, 1.028);
    A.qaCard(stage, sc, "Node 5", "Node 5: EDPMS?", '', false);
    return;
  }
  // N088 (1398.90 - 1411.50)
  if (t < 1411.500) {
    const sc = A.camScale(t, 1398.902, 1411.500, 1.028);
    A.setNote("Whole Board ✓", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 5, warn: false, title: "Export Trail Complete", sub: "₹10L × 3 · Set-off · 1-yr rule" })}
    </div>`;
    return;
  }
  // END-SCREEN SAFE ZONE (1411.502 - 1434.833)
  A.setDock([]);
  if (t < 1415.482) {
    const glow = t >= 1413.502;
    A.setNote('Homework', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">Draw Export Trail</div>
      <div class="label c-ivory">One rule at each milestone</div>
    </div>`;
    return;
  }
  if (t < 1423.082) {
    const glow = t >= 1418.982;
    A.setNote('Up Next', 1, '#62C79B');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-sage">Next Class</div>
      <div class="label c-ivory">Money before the money</div>
    </div>`;
    return;
  }
  if (t < 1428.082) {
    const glow = t >= 1425.582;
    A.setNote('Export Trail', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">4 Hooks Close</div>
      <div class="label c-ivory">Export finance comes next</div>
    </div>`;
    return;
  }
  const glow = t >= 1430.282;
  A.setNote('', 0);
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:14px;display:block;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="tag32 c-amber">OfficerOS</div>
  </div>`;
};
