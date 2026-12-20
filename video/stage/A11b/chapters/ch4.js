// CH 4 (809.850 - 1159.900)
window.A11B.renderers[4] = function(t, stage) {
  const A = window.A11B;
  if (t < 843.569) { // N058a
    const sc = A.camScale(t, 809.850, 843.569);
    A.setDock([{ text: "ASKED IN EXAM", tone: "amber" }]);
    A.setNote("5-Mark Case", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Coimbatore Exporter</div>
        <div class="label c-ivory" style="margin-top:10px;">CIF $160k, Cost ₹125L, 15%</div>
      </div>
    </div>`;
    return;
  }
  if (t < 863.189) { // N058b
    const sc = A.camScale(t, 843.569, 863.189);
    A.setDock([]);
    A.qaCard(stage, sc, "Case Step 1", "Find FOB & PC Limit", "", false, "sage", "");
    return;
  }
  if (t < 895.989) { // N058c
    const sc = A.camScale(t, 863.189, 895.989);
    A.setDock([]);
    A.setNote("Step 1", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">Cost ₹125L < ₹126L</div>
        <div class="label c-ivory" style="margin-top:10px;">125×0.85 = ₹106.25L</div>
      </div>
      ${A.calcHTML("106.25", "=")}
    </div>`;
    return;
  }
  if (t < 919.149) { // N058d
    const sc = A.camScale(t, 895.989, 919.149);
    A.setDock([]);
    A.qaCard(stage, sc, "Case Step 2", "Drawn ₹42L+₹38L, asks ₹30L?", "", false, "sage", "");
    return;
  }
  if (t < 932.809) { // N058e
    const sc = A.camScale(t, 919.149, 932.809);
    A.setDock([]);
    A.setNote("Step 2", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.meterSVG({ segs: [{"pct": 0.75, "tone": "amber"}, {"pct": 0.25, "tone": "sage"}], title: "106.25−80 = ₹26.25L", sub: "No double margin" })}
    </div>`;
    return;
  }
  if (t < 979.049) { // N058f
    const sc = A.camScale(t, 932.809, 979.049);
    A.setDock([]);
    A.qaCard(stage, sc, "Case Step 3", "Spot 84.30/40, margin 0.10 — Net?", "", false, "sage", "");
    return;
  }
  if (t < 1012.189) { // N058g
    const sc = A.camScale(t, 979.049, 1012.189);
    A.setDock([]);
    A.setNote("Step 3", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;align-items:center;">
      <div class="card-box hi-sage" style="width:540px;text-align:left;">
        <div class="keyline c-sage">160k×84.20 = ₹134.72L</div>
        <div class="label c-ivory" style="margin-top:10px;">Net = ₹26.32 Lakh</div>
      </div>
      ${A.calcHTML("26.32", "=")}
    </div>`;
    return;
  }
  if (t < 1030.289) { // N058h
    const sc = A.camScale(t, 1012.189, 1030.289);
    A.setDock([]);
    A.qaCard(stage, sc, "Case Step 4", "Zero exports in 360d — treatment?", "", false, "sage", "");
    return;
  }
  if (t < 1042.949) { // N058i
    const sc = A.camScale(t, 1030.289, 1042.949);
    A.setDock([]);
    A.setNote("Step 4", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Ab Initio Failure</div>
        <div class="label c-ivory" style="margin-top:10px;">Domestic rate + penal</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1052.329) { // N058j
    const sc = A.camScale(t, 1042.949, 1052.329);
    A.setDock([]);
    A.setNote("Backbone", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 5, warn: false, title: "FOB → Cost → Buy", sub: "5-mark chain done" })}
    </div>`;
    return;
  }
  if (t < 1061.229) { // N059
    const sc = A.camScale(t, 1052.329, 1061.229);
    A.setDock([]);
    A.qaCard(stage, sc, "Bridge", "Sight bill post-shipment period?", "", false, "sage", "");
    return;
  }
  if (t < 1070.909) { // N060
    const sc = A.camScale(t, 1061.229, 1070.909);
    A.setDock([]);
    A.setNote("PCFC", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">PCFC · Dollar Loan</div>
        <div class="label c-ivory" style="margin-top:10px;">Pre-shipment in foreign currency</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1080.629) { // N061
    const sc = A.camScale(t, 1070.909, 1080.629);
    A.setDock([]);
    A.setNote("Why PCFC?", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Lower Dollar Cost</div>
        <div class="label c-ivory" style="margin-top:10px;">Dollar benchmark rate</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1092.809) { // N062
    const sc = A.camScale(t, 1080.629, 1092.809);
    A.setDock([{ text: "KEY RULE", tone: "amber" }]);
    A.setNote("PCFC Rules", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Cash · 360d</div>
        <div class="label c-ivory" style="margin-top:10px;">All inputs ✓</div>
      </div>
      <div class="card-box hi-coral" style="width:455px;text-align:center;">
        <div class="keyline c-coral">No Export</div>
        <div class="label c-ivory" style="margin-top:10px;">TT Selling!</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1099.709) { // N062a
    const sc = A.camScale(t, 1092.809, 1099.709);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("Why Selling?", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Must Buy Dollars</div>
        <div class="label c-ivory" style="margin-top:10px;">Bank sells USD</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1107.649) { // N063
    const sc = A.camScale(t, 1099.709, 1107.649);
    A.setDock([]);
    A.setNote("PCFC Repay", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.trailSVG({ active: 4, doneCount: 3, warn: false, title: "USD Bill Repays", sub: "Discounted abroad" })}
    </div>`;
    return;
  }
  if (t < 1117.909) { // N063a
    const sc = A.camScale(t, 1107.649, 1117.909);
    A.setDock([]);
    A.setNote("EBR Scheme", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">EBR · 180 Days</div>
        <div class="label c-ivory" style="margin-top:10px;">Export Bills Rediscounting</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1131.609) { // N063b
    const sc = A.camScale(t, 1117.909, 1131.609);
    A.setDock([{ text: "TRAP", tone: "coral" }]);
    A.setNote("EBR Rules", 1, "#E8B05C");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.clockSVG({ filled: 6, total: 12, tone: "amber", title: "180d From Ship", sub: "NTP+grace · With recourse" })}
    </div>`;
    return;
  }
  if (t < 1134.849) { // N064
    const sc = A.camScale(t, 1131.609, 1134.849);
    A.setDock([]);
    A.setNote("Clean Loop", 1, "#62C79B");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Dollars In, Dollars Out</div>
        <div class="label c-ivory" style="margin-top:10px;">Rupee waits outside</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1141.949) { // N065
    const sc = A.camScale(t, 1134.849, 1141.949);
    A.setDock([]);
    A.qaCard(stage, sc, "PCFC Q1", "PCFC: Cash exports only?", "", false, "sage", "");
    return;
  }
  if (t < 1142.289) { // N066 (answer part)
    const sc = A.camScale(t, 1141.949, 1142.289);
    A.setDock([]);
    A.setNote("PCFC Rule", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Yes · Cash Only</div>
        <div class="label c-ivory" style="margin-top:10px;">Domestic + imported</div>
      </div>
    </div>`;
    return;
  }
  if (t < 1151.489) { // N066 (next part)
    const sc = A.camScale(t, 1142.289, 1151.489);
    A.setDock([]);
    A.qaCard(stage, sc, "PCFC Q2", "No export — which PCFC rate?", "", false, "sage", "");
    return;
  }
  if (t < 1159.900) { // N067
    const sc = A.camScale(t, 1151.489, 1159.900);
    A.setDock([]);
    A.setNote("PCFC Rate", 1, "#E67A68");
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">TT Selling Rate</div>
        <div class="label c-ivory" style="margin-top:10px;">Rupee rules in dollars</div>
      </div>
    </div>`;
    return;
  }
};
