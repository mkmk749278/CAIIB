// CH 5 (1159.900 - 1506.736)
window.A11B.renderers[5] = function(t, stage) {
  const A = window.A11B;
  if (t < 1165.869) { // N071a
    const sc = A.camScale(t, 1159.900, 1165.869);
    A.setDock([{ text: "ASKED IN EXAM", tone: "amber" }]);
    A.setNote("Exam Drill", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">6 Past-Exam Questions</div>
        <div class="label c-ivory" style="margin-top:10px;">Fresh numbers, mixed formats</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1200.149) { // N071b
    const sc = A.camScale(t, 1165.869, 1200.149);
    A.setDock([]);
    A.qaCard(stage, sc, "Exam Q1", "1:Bill 2:Unfinanced 3:Sister — True?", "", false, "sage", "");
    return;
  }
  if (t < 1208.909) { // N071c
    const sc = A.camScale(t, 1200.149, 1208.909);
    A.setDock([]);
    A.setNote("Q1 Answer", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">1 and 2 Only</div>
        <div class="label c-ivory" style="margin-top:10px;">Never sister concerns</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1242.769) { // N071d
    const sc = A.camScale(t, 1208.909, 1242.769);
    A.setDock([]);
    A.qaCard(stage, sc, "Exam Q2", "Running A/c — spot FALSE (A–D)", "", false, "sage", "");
    return;
  }
  if (t < 1253.069) { // N071e
    const sc = A.camScale(t, 1242.769, 1253.069);
    A.setDock([]);
    A.setNote("Q2 Answer", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">C is False</div>
        <div class="label c-ivory" style="margin-top:10px;">Barred for sub-suppliers</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1286.429) { // N071f
    const sc = A.camScale(t, 1253.069, 1286.429);
    A.setDock([]);
    A.qaCard(stage, sc, "Exam Q3", "CIF $80k, F+I $5k, ₹82, ₹64L, 20%?", "", false, "sage", "");
    return;
  }
  if (t < 1304.169) { // N071g
    const sc = A.camScale(t, 1286.429, 1304.169);
    A.setDock([]);
    A.setNote("Q3 Solved", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">$75k×82 = ₹61.5L</div>
        <div class="label c-ivory" style="margin-top:10px;">61.5×0.80 = ₹49.20L</div>
      </div>
      ${A.calcHTML("49.20", "=")}
    </div>`;
    return;
  }
  if (t < 1330.085) { // N071h
    const sc = A.camScale(t, 1304.169, 1330.085);
    A.setDock([]);
    A.qaCard(stage, sc, "Exam Q4", "Limit ₹54L, drawn ₹19L+₹23L, asks ₹16L?", "", false, "sage", "");
    return;
  }
  if (t < 1341.765) { // N071i
    const sc = A.camScale(t, 1330.085, 1341.765);
    A.setDock([]);
    A.setNote("Q4 Solved", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">₹12 Lakh</div>
        <div class="label c-ivory" style="margin-top:10px;">54 − 42 (no double margin)</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1357.685) { // N071j
    const sc = A.camScale(t, 1341.765, 1357.685);
    A.setDock([]);
    A.qaCard(stage, sc, "Exam Q5", "Max days: PC, Usance, EBR?", "", false, "sage", "");
    return;
  }
  if (t < 1372.645) { // N071k
    const sc = A.camScale(t, 1357.685, 1372.645);
    A.setDock([]);
    A.setNote("Q5 Solved", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">360d · 365d · 180d</div>
        <div class="label c-ivory" style="margin-top:10px;">Usance & EBR from shipment</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1403.685) { // N071l
    const sc = A.camScale(t, 1372.645, 1403.685);
    A.setDock([]);
    A.qaCard(stage, sc, "Exam Q6", "PCFC $50k fails: TTB 83.90, TTS 84.35?", "", false, "sage", "");
    return;
  }
  if (t < 1417.025) { // N071m
    const sc = A.camScale(t, 1403.685, 1417.025);
    A.setDock([]);
    A.setNote("Q6 Solved", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">TT Selling 84.35</div>
        <div class="label c-ivory" style="margin-top:10px;">₹42,17,500</div>
      </div>
      ${A.calcHTML("4217500", "=")}
    </div>`;
    return;
  }
  if (t < 1425.425) { // N071n
    const sc = A.camScale(t, 1417.025, 1425.425);
    A.setDock([]);
    A.setNote("Board Recall", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 1, doneCount: 0, warn: false, title: "Node 1: PC?", sub: "Recall without looking" })}
    </div>`;
    return;
  }
  if (t < 1430.525) { // N072 (answer part)
    const sc = A.camScale(t, 1425.425, 1430.525);
    A.setDock([]);
    A.setNote("Node 1", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Before Ship</div>
        <div class="label c-ivory" style="margin-top:10px;">Running A/c for good</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1436.545) { // N072 (next part)
    const sc = A.camScale(t, 1430.525, 1436.545);
    A.setDock([]);
    A.setNote("Node 2", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 2, doneCount: 1, warn: false, title: "Node 2: Limit?", sub: "Recall formula" })}
    </div>`;
    return;
  }
  if (t < 1442.225) { // N073 (answer part)
    const sc = A.camScale(t, 1436.545, 1442.225);
    A.setDock([]);
    A.setNote("Node 2", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Lower − Margin</div>
        <div class="label c-ivory" style="margin-top:10px;">Never CIF</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1448.785) { // N073 (next part)
    const sc = A.camScale(t, 1442.225, 1448.785);
    A.setDock([]);
    A.setNote("Node 3", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 3, doneCount: 2, warn: false, title: "Node 3: Time?", sub: "Ceiling & repay" })}
    </div>`;
    return;
  }
  if (t < 1454.105) { // N074 (answer part)
    const sc = A.camScale(t, 1448.785, 1454.105);
    A.setDock([]);
    A.setNote("Node 3", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">360d · Bill</div>
        <div class="label c-ivory" style="margin-top:10px;">Never sister concern</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1460.345) { // N074 (next part)
    const sc = A.camScale(t, 1454.105, 1460.345);
    A.setDock([]);
    A.setNote("Node 4", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 4, doneCount: 3, warn: false, title: "Node 4: Post-Ship?", sub: "Forms & periods" })}
    </div>`;
    return;
  }
  if (t < 1466.245) { // N075 (answer part)
    const sc = A.camScale(t, 1460.345, 1466.245);
    A.setDock([]);
    A.setNote("Node 4", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">3 Forms · 365d</div>
        <div class="label c-ivory" style="margin-top:10px;">Sight = NTP</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1473.005) { // N075 (next part)
    const sc = A.camScale(t, 1466.245, 1473.005);
    A.setDock([]);
    A.setNote("Node 5", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 4, warn: false, title: "Node 5: PCFC?", sub: "Dollar rules" })}
    </div>`;
    return;
  }
  if (t < 1483.000) { // N076
    const sc = A.camScale(t, 1473.005, 1483.000);
    A.setDock([]);
    A.setNote("Full Board", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 5, warn: false, title: "All 5 Nodes!", sub: "TT Selling · EBR 180d" })}
    </div>`;
    return;
  }
  // END-SCREEN SAFE ZONE (1483.085 - 1506.736)
  A.setDock([]);
  if (t < 1487.825) {
    const glow = t >= 1485.085;
    A.setNote('Homework', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">Your Own Order</div>
      <div class="label c-ivory">Work out its PC limit</div>
    </div>`;
    return;
  }
  if (t < 1496.185) {
    const glow = t >= 1491.325;
    A.setNote('Up Next', 1, '#62C79B');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-sage">Next Class</div>
      <div class="label c-ivory">Hamburg misses due date</div>
    </div>`;
    return;
  }
  if (t < 1500.985) {
    const glow = t >= 1498.385;
    A.setNote('Export Finance', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">4 Hooks Close</div>
      <div class="label c-ivory">Let numbers settle tonight</div>
    </div>`;
    return;
  }
  const glow = t >= 1503.485;
  A.setNote('', 0);
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:14px;display:block;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="tag32 c-amber">OfficerOS</div>
  </div>`;
};
