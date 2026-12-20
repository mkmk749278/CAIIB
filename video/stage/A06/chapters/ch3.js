// CH 3: Rollovers & RBI Rules (635.94 - 881.54)
window.A06.renderers[3] = function(t, stage) {
  const A = window.A06;

  // N040 (635.94 - 646.20): Branch 3 — Rollover / Extension
  if (t < 646.20) {
    const sc = A.camScale(t, 635.94, 646.20, 1.03);
    A.setNote('Branch 3 · Extension', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="label c-slate">Buyer Pays Late</div>
        <div class="hero c-amber">Rollover to Later Date</div>
      </div>
    </div>`;
    return;
  }

  // N042 (646.20 - 656.82): FEDAI rule — settle old + start new at current rate
  if (t < 656.82) {
    const sc = A.camScale(t, 646.20, 656.82, 1.03);
    A.setNote('FEDAI Pricing Method', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:450px;text-align:center;">
        <div class="label c-amber">Step 1</div>
        <div class="keyline c-ivory">Settle Old Today</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="label c-sage">Step 2</div>
        <div class="keyline c-ivory">New at Current Rate</div>
      </div>
    </div>`;
    return;
  }

  // N042a (656.82 - 665.94): Importer $50k @ 86.20 asks 1 more month
  if (t < 665.94) {
    const sc = A.camScale(t, 656.82, 665.94, 1.03);
    A.setNote('Worked Rollover', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="label c-slate">Importer · Bank Sale</div>
        <div class="hero c-ivory">$50,000 @ 86.20 · +1M</div>
      </div>
    </div>`;
    return;
  }

  // N042b (665.94 - 675.42): Step 1 settle at 85.7314 -> pays ₹23,430
  if (t < 675.42) {
    const sc = A.camScale(t, 665.94, 675.42, 1.03);
    A.setNote('Step 1 · Settle Old', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:450px;text-align:center;">
        <div class="label c-slate">TT Buying</div>
        <div class="hero c-ivory">85.7314</div>
      </div>
      <div class="card-box hi-coral" style="width:450px;text-align:center;">
        <div class="label c-coral">Importer Pays</div>
        <div class="hero c-coral">₹23,430</div>
      </div>
    </div>`;
    return;
  }

  // N042c (675.42 - 699.96): Step 2 new 1M forward TT selling calc + hold
  if (t < 699.96) {
    const sc = A.camScale(t, 675.42, 699.96, 1.03);
    A.setNote('Step 2 · New 1M TT Selling', 1, '#E8B05C');
    const disp = t < 687.0 ? '85.82 + 0.20' : '86.02 × 1.0012';
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:480px;text-align:center;">
        <div class="label c-slate">Ask + Prem + 0.12%</div>
        <div class="keyline c-ivory">(85.82 + 0.20) × 1.0012</div>
      </div>
      ${A.calcHTML(disp, '=')}
    </div>`;
    return;
  }

  // N042d (699.96 - 708.96): Reveal 86.1232 (NOT 86.20)
  if (t < 708.96) {
    const sc = A.camScale(t, 699.96, 708.96, 1.03);
    const p = A.tw(t, 702.0, 0.7);
    A.setNote('Always Current Rate', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:480px;text-align:center;">
        <div class="label c-sage">New Rollover Rate</div>
        <div class="hero c-sage">86.1232</div>
      </div>
      <div class="strike-wrap">
        <div class="hero c-slate">86.20</div>
        ${A.strikeSVG(p)}
      </div>
    </div>`;
    return;
  }

  // N043 (708.96 - 719.16): 10 Oct 2026 RBI Rule Change
  if (t < 719.16) {
    const sc = A.camScale(t, 708.96, 719.16, 1.03);
    A.setNote('RBI Rule · 10 Oct 2026', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="label c-coral">10 Oct 2026 RBI Circular</div>
        <div class="hero c-coral">Cancelled = No Rebooking</div>
      </div>
    </div>`;
    return;
  }

  // N044 (719.16 - 729.54): Rollover on maturity still allowed
  if (t < 729.54) {
    const sc = A.camScale(t, 719.16, 729.54, 1.03);
    A.setNote('What Is Still Allowed', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="label c-sage">Allowed</div>
        <div class="hero c-sage">Rollover on Maturity</div>
      </div>
    </div>`;
    return;
  }

  // N045 (729.54 - 743.96): Hook 3 + hold
  if (t < 743.96) {
    const sc = A.camScale(t, 729.54, 743.96, 1.03);
    A.setNote('Hook 3', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="hand-56 c-sage">Rollover on Maturity</div>
      <div class="hand-56 c-coral">Never Cancel &amp; Rebook</div>
      ${A.underlineSVG(A.tw(t, 735.0, 0.7), '#E8B05C', 520)}
    </div>`;
    return;
  }

  // N045a (743.96 - 766.48): Dec 2025 rebooking trap (2 beats)
  if (t < 766.48) {
    const sc = A.camScale(t, 743.96, 766.48, 1.03);
    const trap = t >= 754.0;
    A.setNote('Exam Trap', 1, trap ? '#E67A68' : '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${trap ? 'hi-coral' : ''}" style="width:460px;text-align:center;">
        <div class="label c-coral">Rebooking</div>
        <div class="keyline c-ivory">Barred</div>
      </div>
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="label c-sage">Rollover</div>
        <div class="keyline c-ivory">Allowed</div>
      </div>
    </div>`;
    return;
  }

  // N046 + N046a (766.48 - 784.32): Without proving underlying — $100M -> ? + hold
  if (t < 784.32) {
    const sc = A.camScale(t, 766.48, 784.32, 1.03);
    const ask = t >= 776.5;
    A.setNote(ask ? 'New Limit?' : 'Without Underlying Papers', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:880px;text-align:center;">
        <div class="label c-slate">Without Proving Underlying</div>
        <div class="hero c-amber">${ask ? 'Old $100M → Now ?' : 'Old Limit: $100M'}</div>
      </div>
    </div>`;
    return;
  }

  // N047 (784.32 - 792.10): Reveal $5M across all banks + undertaking
  if (t < 792.10) {
    const sc = A.camScale(t, 784.32, 792.10, 1.03);
    A.setNote('New RBI Limit', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">$5 Million</div>
        <div class="label c-ivory">Across All Banks · Undertaking</div>
      </div>
    </div>`;
    return;
  }

  // N047b (792.10 - 813.14): Separate $5M ETCD + old textbook traps struck through
  if (t < 813.14) {
    const sc = A.camScale(t, 792.10, 813.14, 1.03);
    const showTraps = t >= 801.0;
    A.setNote(showTraps ? 'Replaced Textbook Traps' : 'ETCD Separate Limit', 1, showTraps ? '#E67A68' : '#62C79B');
    if (showTraps) {
      const p = A.tw(t, 802.0, 0.7);
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
        <div class="strike-wrap">
          <div class="keyline c-slate">$100M Route</div>
          ${A.strikeSVG(p)}
        </div>
        <div class="strike-wrap">
          <div class="keyline c-slate">Past Perf · $1L</div>
          ${A.strikeSVG(p)}
        </div>
      </div>`;
      return;
    }
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="label c-sage">Exchange-Traded Currency</div>
        <div class="hero c-sage">Separate $5M Limit</div>
      </div>
    </div>`;
    return;
  }

  // N047a (813.14 - 820.54): Transaction exposure
  if (t < 820.54) {
    const sc = A.camScale(t, 813.14, 820.54, 1.03);
    A.setNote('Why Book Forwards', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">Transaction Exposure</div>
        <div class="label c-ivory">Known Payment · Known Date</div>
      </div>
    </div>`;
    return;
  }

  // N047c (820.54 - 844.04): OTC Counterparty Credit Exposure (2 parts)
  if (t < 844.04) {
    const sc = A.camScale(t, 820.54, 844.04, 1.03);
    const pfe = t >= 835.0;
    A.setNote('OTC Counterparty Credit Exposure', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!pfe ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="label c-amber">Part 1</div>
        <div class="keyline c-ivory">Current Replacement</div>
      </div>
      <div class="card-box ${pfe ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="label c-sage">Part 2</div>
        <div class="keyline c-ivory">Potential Future</div>
      </div>
    </div>`;
    return;
  }

  // N048 (844.04 - 854.62): 20% cash with RBI teaser
  if (t < 854.62) {
    const sc = A.camScale(t, 844.04, 854.62, 1.03);
    A.setNote('For Later Class', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-amber">20% Cash with RBI</div>
        <div class="label c-slate">Derivatives Rulebook Class</div>
      </div>
    </div>`;
    return;
  }

  // N049 (854.62 - 861.98): Rollover check Q1 + hold
  if (t < 861.98) {
    const sc = A.camScale(t, 854.62, 861.98, 1.03);
    A.qaCard(stage, sc, 'Rollover Check · 1', 'Old Rate or Current Rate?', '', false, 'amber');
    return;
  }

  // N050 (861.98 - 873.78): Answer Q1 -> Q2 + hold
  if (t < 873.78) {
    const sc = A.camScale(t, 861.98, 873.78, 1.03);
    if (t < 864.0) {
      A.qaCard(stage, sc, 'Rollover Check · 1', 'Rollover Pricing', 'Current Rate', true, 'sage');
      return;
    }
    A.qaCard(stage, sc, 'Rollover Check · 2', 'Cancelled Bank A · Rebook Bank B?', '', false, 'amber');
    return;
  }

  // N051 (873.78 - 881.54): Answer Q2 — No, with no bank
  const sc = A.camScale(t, 873.78, 881.54, 1.03);
  A.qaCard(stage, sc, 'Hook 3', 'Rebook With Bank B?', 'No · With No Bank', true, 'coral');
};
