// CH 3 (612.200 - 809.850)
window.A11B.renderers[3] = function(t, stage) {
  const A = window.A11B;
  if (t < 622.789) { // N043
    const sc = A.camScale(t, 612.200, 622.789);
    A.setDock([]);
    A.qaCard(stage, sc, "Handoff", "What normally liquidates PC?", "", false, "sage", "");
    return;
  }
  if (t < 624.369) { // N044 (answer part)
    const sc = A.camScale(t, 622.789, 624.369);
    A.setDock([]);
    A.setNote("Liquidator", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Export Bill</div>
        <div class="label c-ivory" style="margin-top:10px;">Turns PC to post-ship</div>
      </div>
    </div>`;
    return;
  }
  if (t < 634.829) { // N044 (next part)
    const sc = A.camScale(t, 624.369, 634.829);
    A.setDock([]);
    A.qaCard(stage, sc, "Post-Ship", "Name 3 post-shipment forms", "", false, "sage", "");
    return;
  }
  if (t < 646.889) { // N045
    const sc = A.camScale(t, 634.829, 646.889);
    A.setDock([]);
    A.setNote("Three Forms", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Bill, Collection, Drawback</div>
        <div class="label c-ivory" style="margin-top:10px;">Three post-shipment forms</div>
      </div>
    </div>`;
    return;
  }
  if (t < 655.909) { // N046
    const sc = A.camScale(t, 646.889, 655.909);
    A.setDock([]);
    A.setNote("Drawback", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Customs Refund</div>
        <div class="label c-ivory" style="margin-top:10px;">Provisional Customs certification</div>
      </div>
    </div>`;
    return;
  }
  if (t < 679.889) { // N047
    const sc = A.camScale(t, 655.909, 679.889);
    A.setDock([]);
    A.qaCard(stage, sc, "Work Proceeds", "$125,000 × ₹84.80 — proceeds?", "", false, "sage", "");
    return;
  }
  if (t < 691.349) { // N048
    const sc = A.camScale(t, 679.889, 691.349);
    A.setDock([]);
    A.setNote("Bill Proceeds", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">₹106L Proceeds</div>
        <div class="label c-ivory" style="margin-top:10px;">Dues: 81+1.35 = ₹82.35L</div>
      </div>
      ${A.calcHTML("10600000", "×")}
    </div>`;
    return;
  }
  if (t < 698.229) { // N049
    const sc = A.camScale(t, 691.349, 698.229);
    A.setDock([]);
    A.setNote("Net Credit", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">106 − 82.35</div>
        <div class="label c-ivory" style="margin-top:10px;">Credit: ₹23.65 Lakh</div>
      </div>
      ${A.calcHTML("2365000", "=")}
    </div>`;
    return;
  }
  if (t < 705.529) { // N049a
    const sc = A.camScale(t, 698.229, 705.529);
    A.setDock([]);
    A.setNote("Half Ship", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.meterSVG({ segs: [{"pct": 0.65, "tone": "sage"}], title: "Half: $62,500", sub: "Proceeds = ₹53L" })}
    </div>`;
    return;
  }
  if (t < 714.769) { // N049b
    const sc = A.camScale(t, 705.529, 714.769);
    A.setDock([]);
    A.setNote("Partial Repay", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.meterSVG({ segs: [{"pct": 0.65, "tone": "sage"}, {"pct": 0.35, "tone": "amber"}], title: "81−53 = ₹28L", sub: "Stays PC inside 360d" })}
    </div>`;
    return;
  }
  if (t < 726.529) { // N050
    const sc = A.camScale(t, 714.769, 726.529);
    A.setDock([]);
    A.setNote("Sight Bills", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Normal Transit Period</div>
        <div class="label c-ivory" style="margin-top:10px;">FEDAI sets it (25d)</div>
      </div>
    </div>`;
    return;
  }
  if (t < 732.609) { // N051
    const sc = A.camScale(t, 726.529, 732.609);
    A.setDock([]);
    A.setNote("Usance Bills", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.clockSVG({ filled: 12, total: 12, tone: "sage", title: "Up to 365d", sub: "From shipment (NTP+grace)" })}
    </div>`;
    return;
  }
  if (t < 743.449) { // N052
    const sc = A.camScale(t, 732.609, 743.449);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Keep Apart!", 1, '#E8B05C');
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
  if (t < 753.969) { // N053
    const sc = A.camScale(t, 743.449, 753.969);
    A.setDock([]);
    A.setNote("Undrawn", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">90–98% FOB Drawn</div>
        <div class="label c-ivory" style="margin-top:10px;">Balance financeable</div>
      </div>
    </div>`;
    return;
  }
  if (t < 761.149) { // N054
    const sc = A.camScale(t, 753.969, 761.149);
    A.setDock([]);
    A.setNote("Consignment", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Consignment Exports</div>
        <div class="label c-ivory" style="margin-top:10px;">Same cash-sale interest</div>
      </div>
    </div>`;
    return;
  }
  if (t < 774.569) { // N055
    const sc = A.camScale(t, 761.149, 774.569);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Overdue Bill", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">Rupee Payoff</div>
        <div class="label c-ivory" style="margin-top:10px;">Clears loan ✓</div>
      </div>
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">EDPMS</div>
        <div class="label c-ivory" style="margin-top:10px;">Stays OPEN!</div>
      </div>
    </div>`;
    return;
  }
  if (t < 784.929) { // N056
    const sc = A.camScale(t, 774.569, 784.929);
    A.setDock([]);
    A.qaCard(stage, sc, "Post-Ship Q1", "Name 3 post-shipment forms", "", false, "sage", "");
    return;
  }
  if (t < 790.709) { // N057 (answer part)
    const sc = A.camScale(t, 784.929, 790.709);
    A.setDock([]);
    A.setNote("3 Forms", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Bill, Collection, Drawback</div>
        <div class="label c-ivory" style="margin-top:10px;">Three main forms</div>
      </div>
    </div>`;
    return;
  }
  if (t < 800.169) { // N057 (next part)
    const sc = A.camScale(t, 790.709, 800.169);
    A.setDock([]);
    A.qaCard(stage, sc, "Post-Ship Q2", "Usance 365 days — from what?", "", false, "sage", "");
    return;
  }
  if (t < 809.850) { // N058
    const sc = A.camScale(t, 800.169, 809.850);
    A.setDock([]);
    A.setNote("Start Date", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">From Shipment</div>
        <div class="label c-ivory" style="margin-top:10px;">Not bill date</div>
      </div>
    </div>`;
    return;
  }
};
