// CH 1 (0.000 - 378.740)
window.A11B.renderers[1] = function(t, stage) {
  const A = window.A11B;
  if (t < 10.300) { // N001
    const sc = A.camScale(t, 0.000, 10.300);
    A.setDock([]);
    A.setNote("Branch Story", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 1, doneCount: 0, warn: false, title: "Tiruppur → Hamburg", sub: "40,000 shirts upfront" })}
    </div>`;
    return;
  }
  if (t < 22.580) { // N002
    const sc = A.camScale(t, 10.300, 22.580);
    A.setDock([]);
    A.qaCard(stage, sc, "Quick Check", "Shipped 10 Mar — realise by?", "", false, "sage", "");
    return;
  }
  if (t < 30.440) { // N003
    const sc = A.camScale(t, 22.580, 30.440);
    A.setDock([]);
    A.setNote("9 Months", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">10 December · 9 Months</div>
        <div class="label c-ivory" style="margin-top:10px;">Today: funding until then</div>
      </div>
    </div>`;
    return;
  }
  if (t < 42.640) { // N004
    const sc = A.camScale(t, 30.440, 42.640);
    A.setDock([{ text: "ASKED IN EXAM", tone: "amber" }]);
    A.setNote("Exam Weight", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">5-Mark PCL Case</div>
        <div class="label c-ivory" style="margin-top:10px;">Limits, drawdowns, liquidation</div>
      </div>
    </div>`;
    return;
  }
  if (t < 49.800) { // N005
    const sc = A.camScale(t, 42.640, 49.800);
    A.setDock([]);
    A.setNote("The Gap", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 2, doneCount: 1, warn: false, title: "40,000 Shirts", sub: "Cash today, dollars later" })}
    </div>`;
    return;
  }
  if (t < 60.040) { // N006
    const sc = A.camScale(t, 49.800, 60.040);
    A.setDock([]);
    A.qaCard(stage, sc, "Your Call", "Lend full order or cost?", "", false, "sage", "");
    return;
  }
  if (t < 63.480) { // N007
    const sc = A.camScale(t, 60.040, 63.480);
    A.setDock([]);
    A.setNote("Hold Thought", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Keep Your Answer</div>
        <div class="label c-ivory" style="margin-top:10px;">Numbers settle it next</div>
      </div>
    </div>`;
    return;
  }
  if (t < 69.660) { // N008
    const sc = A.camScale(t, 63.480, 69.660);
    A.setDock([]);
    A.setNote("Two Names", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">Pre-Shipment</div>
        <div class="label c-ivory" style="margin-top:10px;">Before shipment</div>
      </div>
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Packing Credit</div>
        <div class="label c-ivory" style="margin-top:10px;">Same loan</div>
      </div>
    </div>`;
    return;
  }
  if (t < 76.440) { // N009
    const sc = A.camScale(t, 69.660, 76.440);
    A.setDock([]);
    A.setNote("What It Funds", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Buy, Make, Pack</div>
        <div class="label c-ivory" style="margin-top:10px;">Services: working costs</div>
      </div>
    </div>`;
    return;
  }
  if (t < 83.860) { // N010
    const sc = A.camScale(t, 76.440, 83.860);
    A.setDock([]);
    A.setNote("RBI Scheme", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Started 1967</div>
        <div class="label c-ivory" style="margin-top:10px;">Global-rate working capital</div>
      </div>
    </div>`;
    return;
  }
  if (t < 92.720) { // N011
    const sc = A.camScale(t, 83.860, 92.720);
    A.setDock([]);
    A.qaCard(stage, sc, "First Gate", "What must bank see first?", "", false, "sage", "");
    return;
  }
  if (t < 99.240) { // N012
    const sc = A.camScale(t, 92.720, 99.240);
    A.setDock([]);
    A.setNote("Order Proof", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">LC or Confirmed Order</div>
        <div class="label c-ivory" style="margin-top:10px;">Irrevocable export order</div>
      </div>
    </div>`;
    return;
  }
  if (t < 111.300) { // N012a
    const sc = A.camScale(t, 99.240, 111.300);
    A.setDock([]);
    A.setNote("Bank Checks", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">IEC, Caution, ECGC</div>
        <div class="label c-ivory" style="margin-top:10px;">Not on caution or SAL</div>
      </div>
    </div>`;
    return;
  }
  if (t < 118.580) { // N013
    const sc = A.camScale(t, 111.300, 118.580);
    A.setDock([]);
    A.setNote("Order Waiver", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Good Track Record</div>
        <div class="label c-ivory" style="margin-top:10px;">Send periodic order list</div>
      </div>
    </div>`;
    return;
  }
  if (t < 125.900) { // N014
    const sc = A.camScale(t, 118.580, 125.900);
    A.setDock([]);
    A.setNote("Before Orders", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 1, doneCount: 0, warn: false, title: "Seasonal Cotton", sub: "Running Account before order" })}
    </div>`;
    return;
  }
  if (t < 154.440) { // N015
    const sc = A.camScale(t, 125.900, 154.440);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Running Account", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">EOU / SEZ</div>
        <div class="label c-ivory" style="margin-top:10px;">FIFO mark-off ✓</div>
      </div>
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Sub-Suppliers</div>
        <div class="label c-ivory" style="margin-top:10px;">Barred ✗</div>
      </div>
    </div>`;
    return;
  }
  if (t < 160.580) { // N016
    const sc = A.camScale(t, 154.440, 160.580);
    A.setDock([]);
    A.setNote("Disbursal", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Separate Account</div>
        <div class="label c-ivory" style="margin-top:10px;">Lump sum or stages</div>
      </div>
    </div>`;
    return;
  }
  if (t < 168.220) { // N016a
    const sc = A.camScale(t, 160.580, 168.220);
    A.setDock([]);
    A.setNote("Sub-Supplier", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Inland LC Route</div>
        <div class="label c-ivory" style="margin-top:10px;">Stage 1 production only</div>
      </div>
    </div>`;
    return;
  }
  if (t < 173.460) { // N016b
    const sc = A.camScale(t, 168.220, 173.460);
    A.setDock([]);
    A.setNote("Interchangeable", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:455px;text-align:center;">
        <div class="keyline c-amber">Pre-Shipment</div>
        <div class="label c-ivory" style="margin-top:10px;">Packing credit</div>
      </div>
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Post-Shipment</div>
        <div class="label c-ivory" style="margin-top:10px;">Interchangeable ✓</div>
      </div>
    </div>`;
    return;
  }
  if (t < 183.120) { // N017
    const sc = A.camScale(t, 173.460, 183.120);
    A.setDock([]);
    A.setNote("RBI Principle", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Need-Based Limit</div>
        <div class="label c-ivory" style="margin-top:10px;">No collateral-only refusal</div>
      </div>
    </div>`;
    return;
  }
  if (t < 198.540) { // N018
    const sc = A.camScale(t, 183.120, 198.540);
    A.setDock([{ text: "KEY RULE", tone: "amber" }]);
    A.setNote("Core Formula", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Lower(FOB, Cost) − Margin</div>
        <div class="label c-ivory" style="margin-top:10px;">Never CIF</div>
      </div>
    </div>`;
    return;
  }
  if (t < 207.020) { // N018a
    const sc = A.camScale(t, 198.540, 207.020);
    A.setDock([]);
    A.setNote("Margin Share", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Exporter's Own Share</div>
        <div class="label c-ivory" style="margin-top:10px;">Exam sum method</div>
      </div>
    </div>`;
    return;
  }
  if (t < 214.020) { // N019
    const sc = A.camScale(t, 207.020, 214.020);
    A.setDock([]);
    A.setNote("FOB Defined", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">FOB</div>
        <div class="label c-ivory" style="margin-top:10px;">Goods at port ✓</div>
      </div>
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Freight+Ins</div>
        <div class="label c-ivory" style="margin-top:10px;">Strip out ✗</div>
      </div>
    </div>`;
    return;
  }
  if (t < 225.909) { // N020
    const sc = A.camScale(t, 214.020, 225.909);
    A.setDock([]);
    A.qaCard(stage, sc, "Find FOB", "CIF $125k, Freight+Ins $5k — FOB?", "", false, "sage", "");
    return;
  }
  if (t < 234.200) { // N021
    const sc = A.camScale(t, 225.909, 234.200);
    A.setDock([]);
    A.setNote("FOB Value", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">$120,000 FOB</div>
        <div class="label c-ivory" style="margin-top:10px;">Never use CIF value</div>
      </div>
    </div>`;
    return;
  }
  if (t < 256.640) { // N022
    const sc = A.camScale(t, 234.200, 256.640);
    A.setDock([]);
    A.qaCard(stage, sc, "Work Limit", "$120k @ ₹85, Cost ₹90L, 10%?", "", false, "sage", "");
    return;
  }
  if (t < 269.120) { // N023
    const sc = A.camScale(t, 256.640, 269.120);
    A.setDock([]);
    A.setNote("Compare Two", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">FOB ₹102L vs Cost ₹90L</div>
        <div class="label c-ivory" style="margin-top:10px;">Lower = ₹90L</div>
      </div>
      ${A.calcHTML("10200000", "×")}
    </div>`;
    return;
  }
  if (t < 281.340) { // N024
    const sc = A.camScale(t, 269.120, 281.340);
    A.setDock([]);
    A.setNote("Less Margin", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">₹90L × 0.90</div>
        <div class="label c-ivory" style="margin-top:10px;">Limit = ₹81 Lakh</div>
      </div>
      ${A.calcHTML("8100000", "=")}
    </div>`;
    return;
  }
  if (t < 288.700) { // N025
    const sc = A.camScale(t, 281.340, 288.700);
    A.setDock([]);
    A.setNote("Settled!", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Lower Value − Margin</div>
        <div class="label c-ivory" style="margin-top:10px;">Neither full order nor cost</div>
      </div>
    </div>`;
    return;
  }
  if (t < 297.240) { // N025a
    const sc = A.camScale(t, 288.700, 297.240);
    A.setDock([]);
    A.setNote("Staged Drawals", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.meterSVG({ segs: [{"pct": 0.43, "tone": "amber"}, {"pct": 0.35, "tone": "sage"}], title: "₹81L Limit", sub: "Yarn ₹35L + Stitch ₹28L" })}
    </div>`;
    return;
  }
  if (t < 309.500) { // N025b
    const sc = A.camScale(t, 297.240, 309.500);
    A.setDock([]);
    A.qaCard(stage, sc, "Final Tranche", "Drawn ₹35L+₹28L, asks ₹25L — release?", "", false, "sage", "");
    return;
  }
  if (t < 322.280) { // N025c
    const sc = A.camScale(t, 309.500, 322.280);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("No Double Margin", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.meterSVG({ segs: [{"pct": 0.78, "tone": "amber"}, {"pct": 0.22, "tone": "sage"}], title: "81−63 = ₹18L", sub: "Margin taken once" })}
    </div>`;
    return;
  }
  if (t < 333.600) { // N025d
    const sc = A.camScale(t, 322.280, 333.600);
    A.setDock([{ text: "ASKED IN EXAM", tone: "amber" }]);
    A.setNote("Exam Framing", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Strip Freight & Ins</div>
        <div class="label c-ivory" style="margin-top:10px;">Find FOB first</div>
      </div>
    </div>`;
    return;
  }
  if (t < 340.340) { // N025e
    const sc = A.camScale(t, 333.600, 340.340);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("No Rounding", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Carry Exact Rupees</div>
        <div class="label c-ivory" style="margin-top:10px;">Never round halfway</div>
      </div>
    </div>`;
    return;
  }
  if (t < 349.120) { // N026
    const sc = A.camScale(t, 340.340, 349.120);
    A.setDock([]);
    A.qaCard(stage, sc, "Quick Drill 1", "Packing credit: before or after?", "", false, "sage", "");
    return;
  }
  if (t < 349.800) { // N027 (answer part)
    const sc = A.camScale(t, 349.120, 349.800);
    A.setDock([]);
    A.setNote("Drill 1", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Before Shipment</div>
        <div class="label c-ivory" style="margin-top:10px;">Pre-shipment credit</div>
      </div>
    </div>`;
    return;
  }
  if (t < 366.660) { // N027 (next part)
    const sc = A.camScale(t, 349.800, 366.660);
    A.setDock([]);
    A.qaCard(stage, sc, "Quick Drill 2", "Cost ₹95L, FOB ₹80L, 10%?", "", false, "sage", "");
    return;
  }
  if (t < 378.740) { // N028
    const sc = A.camScale(t, 366.660, 378.740);
    A.setDock([]);
    A.setNote("FOB Lower!", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">₹72 Lakh</div>
        <div class="label c-ivory" style="margin-top:10px;">Lower = ₹80L less 10%</div>
      </div>
    </div>`;
    return;
  }
};
