// CH 2: Early Delivery & Swap Cost (401.44 - 635.94)
window.A06.renderers[2] = function(t, stage) {
  const A = window.A06;

  // N025 (401.44 - 412.44): TT buying answer -> Ludhiana early delivery optional
  if (t < 412.44) {
    const sc = A.camScale(t, 401.44, 412.44, 1.03);
    if (t < 404.0) {
      A.qaCard(stage, sc, 'Mirror Check · 3', 'Sale Contract Cancelled', 'TT Buying', true, 'sage');
      return;
    }
    A.setNote('Branch 2 · Early Delivery', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="label c-slate">Ludhiana · 2 Months Early</div>
        <div class="hero c-amber">Optional for Bank</div>
      </div>
    </div>`;
    return;
  }

  // N026 (412.44 - 422.62): Bank's market cover due in 2 months
  if (t < 422.62) {
    const sc = A.camScale(t, 412.44, 422.62, 1.03);
    A.setNote('Bank Market Cover', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:450px;text-align:center;">
        <div class="label c-slate">Bought From Her</div>
        <div class="keyline c-ivory">3M Forward</div>
      </div>
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="label c-amber">Market Sale Due</div>
        <div class="keyline c-amber">In 2 Months</div>
      </div>
    </div>`;
    return;
  }

  // N027 (422.62 - 433.74): The swap — sell spot today, buy forward
  if (t < 433.74) {
    const sc = A.camScale(t, 422.62, 433.74, 1.03);
    A.setNote('Forex Swap', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="label c-amber">Today</div>
        <div class="keyline c-ivory">Sell Spot</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="label c-sage">Original Date</div>
        <div class="keyline c-ivory">Buy Forward</div>
      </div>
    </div>`;
    return;
  }

  // N027a (433.74 - 447.74): Swap leg names (Near/First vs Far/Second/Forward)
  if (t < 447.74) {
    const sc = A.camScale(t, 433.74, 447.74, 1.03);
    const far = t >= 440.5;
    A.setNote('Swap Legs', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!far ? 'hi-amber' : ''}" style="width:460px;text-align:center;">
        <div class="label c-amber">Near Leg</div>
        <div class="keyline c-ivory">Spot Today</div>
      </div>
      <div class="card-box ${far ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
        <div class="label c-sage">Far / Forward</div>
        <div class="keyline c-ivory">Maturity</div>
      </div>
    </div>`;
    return;
  }

  // N027b (447.74 - 456.44): Exam record Dec 2026
  if (t < 456.44) {
    const sc = A.camScale(t, 447.74, 456.44, 1.03);
    A.setNote('Exam Signal', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="label c-slate">Tested in Dec 2026</div>
        <div class="keyline c-amber">Near Leg · Far · Forward Leg</div>
      </div>
    </div>`;
    return;
  }

  // N028 (456.44 - 472.14): Swap cost + Hook 2
  if (t < 472.14) {
    const sc = A.camScale(t, 456.44, 472.14, 1.03);
    const hook = t >= 465.5;
    A.setNote(hook ? 'Hook 2' : 'Dollar at Premium', 1, '#62C79B');
    if (hook) {
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="hand-56 c-sage">Early Delivery = Swap + Outlay Interest</div>
        ${A.underlineSVG(A.tw(t, 466.2, 0.7), '#62C79B', 560)}
      </div>`;
      return;
    }
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:880px;text-align:center;">
        <div class="label c-coral">Customer Pays Swap Cost</div>
        <div class="keyline c-ivory">Even Without Actual Swap</div>
      </div>
    </div>`;
    return;
  }

  // N029 (472.14 - 481.28): Interbank spot & 2M points
  if (t < 481.28) {
    const sc = A.camScale(t, 472.14, 481.28, 1.03);
    A.setNote('Interbank Quotes', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="label c-slate">Interbank Spot</div>
        <div class="keyline c-ivory">85.70 / 85.72</div>
      </div>
      <div class="card-box" style="width:450px;text-align:center;">
        <div class="label c-slate">2M Points</div>
        <div class="keyline c-amber">0.36 / 0.39</div>
      </div>
    </div>`;
    return;
  }

  // N030 (481.28 - 493.08): Sell bid 85.70, buy ask 86.11
  if (t < 493.08) {
    const sc = A.camScale(t, 481.28, 493.08, 1.03);
    A.setNote('Swap Rates', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:450px;text-align:center;">
        <div class="label c-slate">Sell Spot Bid</div>
        <div class="hero c-ivory">85.70</div>
      </div>
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="label c-amber">Buy Forward Ask</div>
        <div class="hero c-amber">86.11</div>
      </div>
    </div>`;
    return;
  }

  // N030a (493.08 - 504.92): Basic forward rate formula
  if (t < 504.92) {
    const sc = A.camScale(t, 493.08, 504.92, 1.03);
    A.setNote('Core Formula', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="keyline c-sage">Forward = Spot + Premium</div>
      </div>
      <div class="card-box" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Forward = Spot − Discount</div>
      </div>
    </div>`;
    return;
  }

  // N031 (504.92 - 515.54): Calc swap cost + hold
  if (t < 515.54) {
    const sc = A.camScale(t, 504.92, 515.54, 1.03);
    A.setNote('Swap Cost', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:460px;text-align:center;">
        <div class="label c-slate">Swap Gap × $1L</div>
        <div class="keyline c-ivory">(86.11 − 85.70) × 1L</div>
      </div>
      ${A.calcHTML('0.41 × 100000', '=')}
    </div>`;
    return;
  }

  // N031a (515.54 - 518.68): Reveal ₹41,000
  if (t < 518.68) {
    const sc = A.camScale(t, 515.54, 518.68, 1.03);
    A.setNote('Swap Cost', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:820px;text-align:center;">
        <div class="label c-coral">Swap Cost</div>
        <div class="hero c-coral">₹41,000</div>
      </div>
    </div>`;
    return;
  }

  // N032 (518.68 - 536.44): Outlay ₹35,000
  if (t < 536.44) {
    const sc = A.camScale(t, 518.68, 536.44, 1.03);
    const showOutlay = t >= 527.5;
    A.setNote('Bank Cash Outlay', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:460px;text-align:center;">
        <div class="label c-slate">Paid 86.05 · Got 85.70</div>
        <div class="keyline c-ivory">35 Paise Gap</div>
      </div>
      ${showOutlay ? `<div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="label c-amber">Outlay (2 Months)</div>
        <div class="hero c-amber">₹35,000</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N033 (536.44 - 554.34): Interest on outlay calc + hold
  if (t < 554.34) {
    const sc = A.camScale(t, 536.44, 554.34, 1.03);
    A.setNote('Interest @ 10% p.a. · 2M', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:460px;text-align:center;">
        <div class="label c-slate">Outlay Interest</div>
        <div class="keyline c-ivory">35,000 × 0.10 × 2 ÷ 12</div>
      </div>
      ${A.calcHTML('35000 × 0.1 × 2 ÷ 12', '=')}
    </div>`;
    return;
  }

  // N034 (554.34 - 561.96): Reveal ₹583.33
  if (t < 561.96) {
    const sc = A.camScale(t, 554.34, 561.96, 1.03);
    A.setNote('Outlay Interest', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:860px;text-align:center;">
        <div class="hero c-coral">₹583.33</div>
        <div class="label c-ivory">Inflow? Bank Pays Interest</div>
      </div>
    </div>`;
    return;
  }

  // N034a (561.96 - 576.20): Swap can earn too (swap gain)
  if (t < 576.20) {
    const sc = A.camScale(t, 561.96, 576.20, 1.03);
    A.setNote('Swap Gain', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="label c-sage">Dollar at Discount</div>
        <div class="hero c-sage">Bank Pays Swap Gain</div>
      </div>
    </div>`;
    return;
  }

  // N035 (576.20 - 592.80): Final payout calc + hold
  if (t < 592.80) {
    const sc = A.camScale(t, 576.20, 592.80, 1.03);
    A.setNote('Ludhiana Net Payout', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box" style="width:480px;text-align:center;">
        <div class="label c-slate">86,05,000 Less Deductions</div>
        <div class="keyline c-ivory">− 41,000 − 583.33</div>
      </div>
      ${A.calcHTML('8605000 - 41583.33', '=')}
    </div>`;
    return;
  }

  // N036 (592.80 - 600.56): Reveal ₹85,63,416.67
  if (t < 600.56) {
    const sc = A.camScale(t, 592.80, 600.56, 1.03);
    A.setNote('Net Payout', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="label c-slate">She Actually Gets</div>
        <div class="hero c-sage">₹85,63,416.67</div>
      </div>
    </div>`;
    return;
  }

  // N036a (600.56 - 610.22): Export bill paid early
  if (t < 610.22) {
    const sc = A.camScale(t, 600.56, 610.22, 1.03);
    A.setNote('Export Bill Paid Early', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="label c-amber">Early Export Bill</div>
        <div class="keyline c-ivory">Interest Refund + Notional Swap</div>
      </div>
    </div>`;
    return;
  }

  // N037 (610.22 - 617.24): Early delivery check Q1 + hold
  if (t < 617.24) {
    const sc = A.camScale(t, 610.22, 617.24, 1.03);
    A.qaCard(stage, sc, 'Early Check · 1', 'Must Bank Accept Early Delivery?', '', false, 'amber');
    return;
  }

  // N038 (617.24 - 629.30): Answer Q1 -> Q2 + hold
  if (t < 629.30) {
    const sc = A.camScale(t, 617.24, 629.30, 1.03);
    if (t < 619.8) {
      A.qaCard(stage, sc, 'Early Check · 1', 'Must Bank Accept?', 'No · Optional', true, 'sage');
      return;
    }
    A.qaCard(stage, sc, 'Early Check · 2', 'No Actual Swap · Recover Cost?', '', false, 'amber');
    return;
  }

  // N039 (629.30 - 635.94): Answer Q2 — Yes, in all cases
  const sc = A.camScale(t, 629.30, 635.94, 1.03);
  A.qaCard(stage, sc, 'Hook 2', 'Recover Swap Cost?', 'Yes · In All Cases', true, 'sage');
};
