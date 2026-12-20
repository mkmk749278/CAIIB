// CH 4: Silence & Auto-Cancellation (881.54 - 976.96)
window.A06.renderers[4] = function(t, stage) {
  const A = window.A06;

  // N052 (881.54 - 884.30): Last case — customer goes quiet
  if (t < 884.30) {
    const sc = A.camScale(t, 881.54, 884.30, 1.03);
    A.setNote('Branch 4 · Silence', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:860px;text-align:center;">
        <div class="label c-slate">Last Case</div>
        <div class="hero c-amber">Customer Goes Quiet</div>
      </div>
    </div>`;
    return;
  }

  // N053 (884.30 - 895.78): Maturity passes, no instructions + hold
  if (t < 895.78) {
    const sc = A.camScale(t, 884.30, 895.78, 1.03);
    A.qaCard(stage, sc, 'No Instructions', 'Maturity Passes · What Does Bank Do?', '', false, 'amber');
    return;
  }

  // N054 (895.78 - 905.42): Cancels within 3 working days + swap cost + written advice
  if (t < 905.42) {
    const sc = A.camScale(t, 895.78, 905.42, 1.03);
    A.setNote('Auto-Cancellation', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">Within 3 Working Days</div>
        <div class="label c-ivory">Swap Cost + Written Advice</div>
      </div>
    </div>`;
    return;
  }

  // N055 (905.42 - 917.76): Gain after maturity? + hold
  if (t < 917.76) {
    const sc = A.camScale(t, 905.42, 917.76, 1.03);
    A.qaCard(stage, sc, 'After Maturity', 'Market Moved in His Favour · Gain?', '', false, 'amber');
    return;
  }

  // N056 (917.76 - 927.78): No — bank keeps gain, he pays loss (exception: beyond control)
  if (t < 927.78) {
    const sc = A.camScale(t, 917.76, 927.78, 1.03);
    A.setNote('Default Rule', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:450px;text-align:center;">
        <div class="label c-coral">Loss</div>
        <div class="keyline c-ivory">Customer Pays</div>
      </div>
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="label c-amber">Gain</div>
        <div class="keyline c-ivory">Bank Keeps It</div>
      </div>
    </div>`;
    return;
  }

  // N057 (927.78 - 935.42): Govt order makes deal impossible
  if (t < 935.42) {
    const sc = A.camScale(t, 927.78, 935.42, 1.03);
    A.setNote('Government Order', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">Contract Still Stands</div>
        <div class="label c-ivory">Customer Must Ask to Cancel</div>
      </div>
    </div>`;
    return;
  }

  // N057a (935.42 - 945.48): Check — within how many days? + hold
  if (t < 945.48) {
    const sc = A.camScale(t, 935.42, 945.48, 1.03);
    A.qaCard(stage, sc, 'Silence Check', 'Auto-Cancel Window?', '', false, 'amber');
    return;
  }

  // N058 (945.48 - 955.30): Hook 4 — 3 working days, pays loss, bank keeps gain
  if (t < 955.30) {
    const sc = A.camScale(t, 945.48, 955.30, 1.03);
    A.setNote('Hook 4', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="hand-56 c-sage">3 Working Days</div>
      <div class="hand-56 c-coral">Pays Loss · Bank Keeps Gain</div>
      ${A.underlineSVG(A.tw(t, 947.0, 0.7), '#E8B05C', 520)}
    </div>`;
    return;
  }

  // N058a (955.30 - 976.96): Two common examiner traps (2 beats)
  const sc = A.camScale(t, 955.30, 976.96, 1.03);
  const trap2 = t >= 966.5;
  const p = A.tw(t, 959.0, 0.7);
  A.setNote('Examiner Traps', 1, '#E67A68');
  if (!trap2) {
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="strike-wrap">
        <div class="keyline c-slate">Maturity · 15 Days</div>
        ${A.strikeSVG(p)}
      </div>
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="label c-sage">FEDAI Rule</div>
        <div class="hero c-sage">3 Working Days</div>
      </div>
    </div>`;
    return;
  }
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
    <div class="card-box hi-coral" style="width:920px;text-align:center;">
      <div class="label c-coral">Defaulting Customer</div>
      <div class="keyline c-ivory">No Gain · Unless Beyond Control</div>
    </div>
  </div>`;
};
