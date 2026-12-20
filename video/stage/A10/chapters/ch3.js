// CH 3: Two-Shipment Branch Case (572.160 - 804.370)
window.A10.renderers[3] = function(t, stage) {
  const A = window.A10;

  // N040a (572.16 - 588.96): Dec 2023–2026 exam pattern — two shipments under one LC
  if (t < 588.96) {
    const sc = A.camScale(t, 572.16, 588.96, 1.025);
    const two = t >= 581.0;
    A.setNote('Dec 2026', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="hero c-amber">${two ? 'Two Shipments' : 'Every Cycle'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${two ? 'Under one LC' : '5 Qs · 5 marks'}</div>
      </div>
    </div>`;
    return;
  }

  // N040b (588.96 - 600.54): South Bank Pune — issuing bank role
  if (t < 600.54) {
    const sc = A.camScale(t, 588.96, 600.54, 1.025);
    A.setNote('Your Desk', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-amber">South Bank, Pune</div>
        <div class="label c-ivory" style="margin-top:8px;">Issuing · 5 banking days</div>
      </div>
    </div>`;
    return;
  }

  // N040c (600.54 - 621.94): $120,000 CIF Nhava Sheva, partials allowed, 110%, ship 20 Aug, expiry 4 Sep
  if (t < 621.94) {
    const sc = A.camScale(t, 600.54, 621.94, 1.025);
    const dates = t >= 614.0;
    A.setNote('LC Terms', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="hero c-ivory">${dates ? '20 Aug · 4 Sep' : '$120,000 CIF'}</div>
        <div class="label c-amber" style="margin-top:8px;">${dates ? 'Ship · Expiry · 110%' : 'Partials ✓ · UCP 600'}</div>
      </div>
    </div>`;
    return;
  }

  // N040d (621.94 - 640.06): Shipment 1 — 4 Aug, $50k, policy 3 Aug $56k, nominated bank 24 Aug
  if (t < 640.06) {
    const sc = A.camScale(t, 621.94, 640.06, 1.025);
    const pres = t >= 632.0;
    A.setNote('Shipment 1', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">Shipment 1 · $50,000</div>
        <div class="label c-amber" style="margin-top:8px;">${pres ? 'Nominated 24 Aug · Pune 26' : 'Ship 4 Aug · Ins $56k (3 Aug)'}</div>
      </div>
    </div>`;
    return;
  }

  // N040e + HOLD (640.06 - 661.32): Step 1 — Min insurance & balance left? (CALC INPUT ONLY, NO SPOILER)
  if (t < 661.32) {
    const sc = A.camScale(t, 640.06, 661.32, 1.025);
    A.setNote('Step 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="flex:1;text-align:center;">
        <div class="keyline c-ivory">Cover & Balance?</div>
        <div class="label c-amber" style="margin-top:8px;">$50k of $120k · 110%</div>
      </div>
      ${A.calcHTML('50000 × 1.1', '×')}
    </div>`;
    return;
  }

  // N040f (661.32 - 679.13): $55,000 min ($56k ✓), $70,000 balance left
  if (t < 679.13) {
    const sc = A.camScale(t, 661.32, 679.13, 1.025);
    const bal = t >= 671.8;
    A.setNote('Step 1 ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="flex:1;text-align:center;">
        <div class="hero c-sage">${bal ? '$70,000' : '$55,000 Min'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${bal ? 'Balance left' : '$56,000 passes ✓'}</div>
      </div>
      ${A.calcHTML(bal ? '70,000' : '55,000', '=')}
    </div>`;
    return;
  }

  // N040g + HOLD (679.13 - 693.85): Step 2 — Ship 1 dates: 4 Aug -> 24 Aug, honour or refuse? (NO SPOILER)
  if (t < 693.85) {
    const sc = A.camScale(t, 679.13, 693.85, 1.025);
    A.qaCard(stage, sc, 'Step 2', 'Ship 4 Aug · Present 24 Aug — honour?', '', false, 'amber');
    return;
  }

  // N040h (693.85 - 708.83): Honour $50,000! 4 + 21 = 25 Aug; 24 Aug beats both
  if (t < 708.83) {
    const sc = A.camScale(t, 693.85, 708.83, 1.025);
    A.setNote('Step 2 ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Honour $50,000 ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">24 Aug ≤ 25 Aug & 4 Sep</div>
      </div>
    </div>`;
    return;
  }

  // N040i (708.83 - 725.53): Shipment 2 — 19 Aug, $70k, ins $77k (18 Aug), presented Mon 7 Sep
  if (t < 725.53) {
    const sc = A.camScale(t, 708.83, 725.53, 1.025);
    const pres = t >= 719.0;
    A.setNote('Shipment 2', 1, pres ? '#E67A68' : '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${pres ? 'hi-coral' : 'hi-amber'}" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">Shipment 2 · $70,000</div>
        <div class="label ${pres ? 'c-coral' : 'c-amber'}" style="margin-top:8px;">${pres ? 'Presented 7 Sep · Exp 4 Sep' : 'Ship 19 Aug · Ins $77k'}</div>
      </div>
    </div>`;
    return;
  }

  // N040j + HOLD (725.53 - 740.83): Step 3 — 19 + 21 = 9 Sep; honour or refuse? (NO SPOILER)
  if (t < 740.83) {
    const sc = A.camScale(t, 725.53, 740.83, 1.025);
    A.qaCard(stage, sc, 'Step 3', '7 Sep inside 21d — honour or refuse?', '', false, 'amber');
    return;
  }

  // N040k (740.83 - 753.21): Refuse! LC expired Fri 4 Sep
  if (t < 753.21) {
    const sc = A.camScale(t, 740.83, 753.21, 1.025);
    A.setNote('Step 3', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Refuse ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">LC expired 4 Sep</div>
      </div>
    </div>`;
    return;
  }

  // N040l + HOLD (753.21 - 769.37): Step 4 — Sat/Sun shut, last day for refusal notice? (NO SPOILER)
  if (t < 769.37) {
    const sc = A.camScale(t, 753.21, 769.37, 1.025);
    A.setNote('Step 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled: 0, tone: 'amber', title: 'Presented Mon 7 Sep', sub: 'Last day?' })}
    </div>`;
    return;
  }

  // N040m (769.37 - 788.07): Mon 14 Sep! Tue 8, Wed 9, Thu 10, Fri 11, Mon 14
  if (t < 788.07) {
    const sc = A.camScale(t, 769.37, 788.07, 1.025);
    const filled = t >= 779.7 ? 5 : t >= 778.4 ? 4 : t >= 777.2 ? 3 : t >= 775.9 ? 2 : t >= 774.6 ? 1 : 5;
    const precl = t >= 781.3;
    A.setNote(precl ? 'Preclusion' : 'Step 4 ✓', 1, precl ? '#E67A68' : '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({
        filled,
        tone: precl ? 'coral' : 'sage',
        title: 'Mon 14 Sep ✓',
        sub: '8 · 9 · 10 · 11 · 14 Sep'
      })}
    </div>`;
    return;
  }

  // N040n (788.07 - 804.37): Board rule — each shipment own clock, shares one expiry
  const sc = A.camScale(t, 788.07, 804.37, 1.03);
  A.setNote('Board Rule', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
    <div class="card-box hi-sage" style="width:960px;text-align:center;">
      <div class="keyline c-sage">Own Clock · One Expiry</div>
      <div class="label c-ivory" style="margin-top:8px;">Clean 1st never rescues 2nd</div>
    </div>
  </div>`;
};
