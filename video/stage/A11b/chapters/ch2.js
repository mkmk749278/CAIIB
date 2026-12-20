// CH 2 (378.740 - 612.200)
window.A11B.renderers[2] = function(t, stage) {
  const A = window.A11B;
  if (t < 386.920) { // N029
    const sc = A.camScale(t, 378.740, 386.920);
    A.setDock([]);
    A.qaCard(stage, sc, "Bridge Check", "Which value is never used?", "", false, "sage", "");
    return;
  }
  if (t < 388.380) { // N030 (answer part)
    const sc = A.camScale(t, 386.920, 388.380);
    A.setDock([]);
    A.setNote("Never CIF", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">CIF (Never!)</div>
        <div class="label c-ivory" style="margin-top:10px;">Strip freight & insurance</div>
      </div>
    </div>`;
    return;
  }
  if (t < 396.020) { // N030 (next part)
    const sc = A.camScale(t, 388.380, 396.020);
    A.setDock([]);
    A.qaCard(stage, sc, "Tenure Check", "How long may PC run?", "", false, "sage", "");
    return;
  }
  if (t < 404.940) { // N031
    const sc = A.camScale(t, 396.020, 404.940);
    A.setDock([]);
    A.setNote("Case by Case", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.clockSVG({ filled: 9, total: 12, tone: "amber", title: "Bank Sets Period", sub: "Buy, make, ship" })}
    </div>`;
    return;
  }
  if (t < 415.440) { // N032
    const sc = A.camScale(t, 404.940, 415.440);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Outer Line", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.clockSVG({ filled: 12, total: 12, tone: "coral", title: "360 Days Cap", sub: "Missed → ab initio" })}
    </div>`;
    return;
  }
  if (t < 425.060) { // N032a
    const sc = A.camScale(t, 415.440, 425.060);
    A.setDock([]);
    A.setNote("Date Example", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">15 Jan 2027</div>
        <div class="label c-ivory" style="margin-top:10px;">Released</div>
      </div>
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">10 Jan 2028</div>
        <div class="label c-ivory" style="margin-top:10px;">Day 360</div>
      </div>
    </div>`;
    return;
  }
  if (t < 432.580) { // N033
    const sc = A.camScale(t, 425.060, 432.580);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("No Export", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Domestic + Penal</div>
        <div class="label c-ivory" style="margin-top:10px;">Board-approved policy</div>
      </div>
    </div>`;
    return;
  }
  if (t < 442.720) { // N034
    const sc = A.camScale(t, 432.580, 442.720);
    A.setDock([]);
    A.setNote("Relief Window", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">450d Relief</div>
        <div class="label c-ivory" style="margin-top:10px;">≤ 30 Jun 2026</div>
      </div>
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">New PC</div>
        <div class="label c-ivory" style="margin-top:10px;">360 Days ✓</div>
      </div>
    </div>`;
    return;
  }
  if (t < 446.000) { // N034a
    const sc = A.camScale(t, 442.720, 446.000);
    A.setDock([]);
    A.setNote("New Rule", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">360 Days</div>
        <div class="label c-ivory" style="margin-top:10px;">All new packing credit</div>
      </div>
    </div>`;
    return;
  }
  if (t < 458.460) { // N034b
    const sc = A.camScale(t, 446.000, 458.460);
    A.setDock([]);
    A.setNote("Current RBI", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">No Fixed Slab</div>
        <div class="label c-ivory" style="margin-top:10px;">Case-by-case period</div>
      </div>
    </div>`;
    return;
  }
  if (t < 470.400) { // N034c
    const sc = A.camScale(t, 458.460, 470.400);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Legacy Trap", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">180+180d ✗</div>
        <div class="label c-ivory" style="margin-top:10px;">Old split</div>
      </div>
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Case-by-Case ✓</div>
        <div class="label c-ivory" style="margin-top:10px;">360d cap</div>
      </div>
    </div>`;
    return;
  }
  if (t < 482.100) { // N034d
    const sc = A.camScale(t, 470.400, 482.100);
    A.setDock([]);
    A.setNote("Two Ceilings", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">360 Days</div>
        <div class="label c-ivory" style="margin-top:10px;">Before ship</div>
      </div>
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">365 Days</div>
        <div class="label c-ivory" style="margin-top:10px;">After ship</div>
      </div>
    </div>`;
    return;
  }
  if (t < 486.360) { // N035
    const sc = A.camScale(t, 482.100, 486.360);
    A.setDock([]);
    A.setNote("Repayment", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 3, warn: false, title: "How Is PC Repaid?", sub: "Not own pocket" })}
    </div>`;
    return;
  }
  if (t < 495.300) { // N036
    const sc = A.camScale(t, 486.360, 495.300);
    A.setDock([]);
    A.setNote("Liquidation", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 4, warn: false, title: "Export Bill", sub: "Proceeds liquidate PC" })}
    </div>`;
    return;
  }
  if (t < 506.340) { // N037
    const sc = A.camScale(t, 495.300, 506.340);
    A.setDock([]);
    A.setNote("Other Routes", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">EEFC or Rupees</div>
        <div class="label c-ivory" style="margin-top:10px;">Only if exported</div>
      </div>
    </div>`;
    return;
  }
  if (t < 516.480) { // N038
    const sc = A.camScale(t, 506.340, 516.480);
    A.setDock([]);
    A.qaCard(stage, sc, "Cancelled", "Hamburg cancels — use Dubai bill?", "", false, "sage", "");
    return;
  }
  if (t < 530.160) { // N039
    const sc = A.camScale(t, 516.480, 530.160);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Substitution", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Dubai Bill ✓</div>
        <div class="label c-ivory" style="margin-top:10px;">Good record</div>
      </div>
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Sister Firm ✗</div>
        <div class="label c-ivory" style="margin-top:10px;">Never allowed</div>
      </div>
    </div>`;
    return;
  }
  if (t < 535.360) { // N039a
    const sc = A.camScale(t, 530.160, 535.360);
    A.setDock([{ text: "ASKED IN EXAM", tone: "amber" }]);
    A.setNote("Statement Qs", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Liquidation Routes</div>
        <div class="label c-ivory" style="margin-top:10px;">High-frequency exam topic</div>
      </div>
    </div>`;
    return;
  }
  if (t < 544.280) { // N039b
    const sc = A.camScale(t, 535.360, 544.280);
    A.setDock([]);
    A.setNote("Route 1", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 4, doneCount: 3, warn: false, title: "PC → Post-Ship", sub: "Bill purchase converts PC" })}
    </div>`;
    return;
  }
  if (t < 568.520) { // N039c
    const sc = A.camScale(t, 544.280, 568.520);
    A.setDock([]);
    A.setNote("Route 2", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Unfinanced Bill</div>
        <div class="label c-ivory" style="margin-top:10px;">Own-cash London shipment</div>
      </div>
    </div>`;
    return;
  }
  if (t < 584.140) { // N039d
    const sc = A.camScale(t, 568.520, 584.140);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Two Traps", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Sister Firm ✗</div>
        <div class="label c-ivory" style="margin-top:10px;">Barred</div>
      </div>
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">EEFC/Rupees</div>
        <div class="label c-ivory" style="margin-top:10px;">Only exported ✓</div>
      </div>
    </div>`;
    return;
  }
  if (t < 595.080) { // N040
    const sc = A.camScale(t, 584.140, 595.080);
    A.setDock([]);
    A.qaCard(stage, sc, "Drill 1", "PC outer limit: 360 or 365?", "", false, "sage", "");
    return;
  }
  if (t < 596.209) { // N041 (answer part)
    const sc = A.camScale(t, 595.080, 596.209);
    A.setDock([]);
    A.setNote("Drill 1", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">360 Days</div>
        <div class="label c-ivory" style="margin-top:10px;">Packing credit cap</div>
      </div>
    </div>`;
    return;
  }
  if (t < 604.860) { // N041 (next part)
    const sc = A.camScale(t, 596.209, 604.860);
    A.setDock([]);
    A.qaCard(stage, sc, "Drill 2", "No export — which rate?", "", false, "sage", "");
    return;
  }
  if (t < 612.200) { // N042
    const sc = A.camScale(t, 604.860, 612.200);
    A.setDock([]);
    A.setNote("Bad Day", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Domestic + Penal</div>
        <div class="label c-ivory" style="margin-top:10px;">Normal: export bill repays</div>
      </div>
    </div>`;
    return;
  }
};
