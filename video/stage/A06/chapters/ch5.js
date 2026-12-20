// CH 5: Surat Rollover Case Study (976.96 - 1225.88)
window.A06.renderers[5] = function(t, stage) {
  const A = window.A06;

  // N058b (976.96 - 991.70): Full case study intro
  if (t < 991.70) {
    const sc = A.camScale(t, 976.96, 991.70, 1.03);
    A.setNote('Exam Case Study', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="label c-slate">Dec 2023 · Dec 2024 · Dec 2025</div>
        <div class="hero c-amber">5-Step Forward Case</div>
      </div>
    </div>`;
    return;
  }

  // N058c (991.70 - 1019.32): Surat textile exporter setup (2 beats)
  if (t < 1019.32) {
    const sc = A.camScale(t, 991.70, 1019.32, 1.03);
    const rule = t >= 1007.0;
    A.setNote('Surat Exporter · 1M Rollover', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rule ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="label c-slate">Bank Purchase</div>
        <div class="keyline c-ivory">$1,50,000 @ 86.40</div>
      </div>
      <div class="card-box ${rule ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="label c-sage">On Maturity</div>
        <div class="keyline c-ivory">1M Rollover Allowed</div>
      </div>
    </div>`;
    return;
  }

  // N058d (1019.32 - 1040.08): Market data on maturity (2 beats)
  if (t < 1040.08) {
    const sc = A.camScale(t, 1019.32, 1040.08, 1.03);
    const margins = t >= 1031.0;
    A.setNote('Branch Market Data', 1, '#E8B05C');
    if (!margins) {
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:450px;text-align:center;">
          <div class="label c-slate">Interbank Spot</div>
          <div class="keyline c-ivory">86.10 / 86.16</div>
        </div>
        <div class="card-box" style="width:450px;text-align:center;">
          <div class="label c-slate">1M Premium</div>
          <div class="keyline c-amber">0.20 / 0.24</div>
        </div>
      </div>`;
      return;
    }
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="label c-slate">TT Selling Margin</div>
        <div class="hero c-amber">0.15%</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="label c-slate">TT Buying Margin</div>
        <div class="hero c-sage">0.10%</div>
      </div>
    </div>`;
    return;
  }

  // N058e (1040.08 - 1062.22): Step 1 calc + 10s hold
  if (t < 1062.22) {
    const sc = A.camScale(t, 1040.08, 1062.22, 1.03);
    A.setNote('Step 1 · Original Maturity', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:460px;text-align:center;">
        <div class="label c-slate">Maturity Payout</div>
        <div class="keyline c-ivory">1,50,000 × 86.40</div>
      </div>
      ${A.calcHTML('150000 × 86.40', '=')}
    </div>`;
    return;
  }

  // N058f (1062.22 - 1071.20): Step 1 reveal ₹1,29,60,000
  if (t < 1071.20) {
    const sc = A.camScale(t, 1062.22, 1071.20, 1.03);
    A.setNote('Step 1 · Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="label c-slate">Original Maturity Payout</div>
        <div class="hero c-sage">₹1,29,60,000</div>
      </div>
    </div>`;
    return;
  }

  // N058g (1071.20 - 1094.46): Step 2 — which rate & 4 decimals + 12s hold
  if (t < 1094.46) {
    const sc = A.camScale(t, 1071.20, 1094.46, 1.03);
    A.qaCard(stage, sc, 'Step 2 · Cancellation Rate', 'Bank Purchase · Spot 86.10 / 86.16 · 0.15%', '', false, 'amber');
    return;
  }

  // N058h (1094.46 - 1116.02): Step 2 reveal TT selling 86.2892 (2 beats)
  if (t < 1116.02) {
    const sc = A.camScale(t, 1094.46, 1116.02, 1.03);
    const rnd = t >= 1108.5;
    A.setNote('Step 2 · TT Selling', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:480px;text-align:center;">
        <div class="label c-sage">${rnd ? 'Rounded 4 Places' : '86.16 × 1.0015'}</div>
        <div class="hero c-sage">${rnd ? '86.2892' : '86.28924'}</div>
      </div>
      ${A.calcHTML(rnd ? '86.2892' : '86.28924', '=')}
    </div>`;
    return;
  }

  // N058i (1116.02 - 1135.98): Step 3 — diff per dollar & who pays + 8s hold
  if (t < 1135.98) {
    const sc = A.camScale(t, 1116.02, 1135.98, 1.03);
    A.setNote('Step 3 · Diff & Direction', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:480px;text-align:center;">
        <div class="label c-slate">Who Pays?</div>
        <div class="keyline c-ivory">86.40 − 86.2892</div>
      </div>
      ${A.calcHTML('86.40 - 86.2892', '=')}
    </div>`;
    return;
  }

  // N058j (1135.98 - 1155.06): Step 3 reveal ₹0.1108/$ · Bank pays exporter
  if (t < 1155.06) {
    const sc = A.camScale(t, 1135.98, 1155.06, 1.03);
    const why = t >= 1144.0;
    A.setNote('Step 3 · Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="label c-sage">Per Dollar</div>
        <div class="hero c-sage">₹0.1108</div>
      </div>
      <div class="card-box hi-sage" style="width:470px;text-align:center;">
        <div class="label c-slate">${why ? 'Cancel < Contract' : 'On Maturity'}</div>
        <div class="keyline c-sage">Bank Pays Exporter</div>
      </div>
    </div>`;
    return;
  }

  // N058k (1155.06 - 1173.86): Step 4 — total rupee gain + 8s hold
  if (t < 1173.86) {
    const sc = A.camScale(t, 1155.06, 1173.86, 1.03);
    A.setNote('Step 4 · Total Gain', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:480px;text-align:center;">
        <div class="label c-slate">Total Rupee Gain</div>
        <div class="keyline c-ivory">0.1108 × 1,50,000</div>
      </div>
      ${A.calcHTML('0.1108 × 150000', '=')}
    </div>`;
    return;
  }

  // N058l (1173.86 - 1177.74): Step 4 reveal ₹16,620
  if (t < 1177.74) {
    const sc = A.camScale(t, 1173.86, 1177.74, 1.03);
    A.setNote('Step 4 · Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:860px;text-align:center;">
        <div class="label c-sage">Branch Pays Exporter</div>
        <div class="hero c-sage">₹16,620</div>
      </div>
    </div>`;
    return;
  }

  // N058m (1177.74 - 1217.08): Step 5 — new 1M forward purchase calc + 12s hold
  if (t < 1217.08) {
    const sc = A.camScale(t, 1177.74, 1217.08, 1.03);
    const step2 = t >= 1196.0;
    A.setNote('Step 5 · New 1M TT Buying', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:480px;text-align:center;">
        <div class="label c-slate">Bid + 1M Prem − 0.10%</div>
        <div class="keyline c-ivory">${step2 ? '86.30 × 0.999' : '86.10 + 0.20 = 86.30'}</div>
      </div>
      ${A.calcHTML(step2 ? '86.30 × 0.999' : '86.10 + 0.20', '=')}
    </div>`;
    return;
  }

  // N058n (1217.08 - 1225.88): Step 5 reveal 86.2137
  const sc = A.camScale(t, 1217.08, 1225.88, 1.03);
  A.setNote('Step 5 · New Contract Rate', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
    <div class="card-box hi-sage" style="width:880px;text-align:center;">
      <div class="label c-sage">New 1M Forward Purchase</div>
      <div class="hero c-sage">86.2137</div>
    </div>
  </div>`;
};
