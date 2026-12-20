// CH 3: Insurance, 110% Math & LC Desk Checks (625.814 - 862.794)
// Strict <= 10 visible words per frame outside header/caption!
window.A07.renderers[3] = function(t, stage) {
  const A = window.A07;

  // N37 (625.814 - 643.934)
  if (t < 643.934) {
    const sc = A.camScale(t, 625.814, 643.934, 1.03);
    const rest = t >= 635.5;
    A.setNote('Seller Insures', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="hero c-amber">CIF &amp; CIP</div>
        <div class="label c-ivory">Only 2 Rules</div>
      </div>
      <div class="card-box ${rest ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
        <div class="keyline c-ivory">Other 9</div>
        <div class="label c-sage">${rest ? 'Buyer Insures' : 'No Duty'}</div>
      </div>
    </div>`;
    return;
  }

  // N37a (643.934 - 656.174)
  if (t < 656.174) {
    const sc = A.camScale(t, 643.934, 656.174, 1.03);
    const warn = t >= 651.0;
    A.setNote('Dec 2026', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="hero c-ivory">CIF → Seller Pays</div>
      </div>
      ${warn ? `<div class="card-box hi-coral" style="width:880px;text-align:center;">
        <div class="keyline c-coral">Risk Still Buyer's</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N38 (656.174 - 681.414)
  if (t < 681.414) {
    const sc = A.camScale(t, 656.174, 681.414, 1.03);
    const cip = t >= 664.0;
    const cif = t >= 672.0;
    A.setNote('110% Cover', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${cif ? 'hi-amber' : ''}" style="width:440px;text-align:center;">
        <div class="hero c-amber">CIF → C</div>
        <div class="label c-ivory">Basic Cover</div>
      </div>
      <div class="card-box ${cip ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
        <div class="hero c-sage">CIP → A</div>
        <div class="label c-ivory">All-Risks</div>
      </div>
    </div>`;
    return;
  }

  // N39 (681.414 - 697.094)
  if (t < 697.094) {
    const sc = A.camScale(t, 681.414, 697.094, 1.03);
    const mfg = t >= 689.5;
    A.setNote('Why?', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="keyline c-amber">CIF · C</div>
        <div class="label c-ivory">Bulk Cargo</div>
      </div>
      <div class="card-box ${mfg ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
        <div class="keyline c-sage">CIP · A</div>
        <div class="label c-ivory">Manufactured Goods</div>
      </div>
    </div>`;
    return;
  }

  // N40 (697.094 - 707.334)
  if (t < 707.334) {
    const sc = A.camScale(t, 697.094, 707.334, 1.03);
    const cur = t >= 703.0;
    A.setNote('Minimum', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-amber">≥ 110%</div>
        <div class="label c-ivory">${cur ? 'Contract Currency' : 'Not 100%'}</div>
      </div>
    </div>`;
    return;
  }

  // N41 (707.334 - 723.054)
  if (t < 723.054) {
    const sc = A.camScale(t, 707.334, 723.054, 1.03);
    const base = t >= 716.0;
    A.setNote('UCP 600', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="label c-sage">Article 28</div>
        <div class="keyline c-ivory">${base ? 'Silent LC → 110% CIF / CIP' : 'Same 110% Rule'}</div>
      </div>
    </div>`;
    return;
  }

  // N42 (723.054 - 737.854)
  if (t < 737.854) {
    const sc = A.camScale(t, 723.054, 737.854, 1.03);
    const step = t < 729.5 ? 1 : t < 734.0 ? 2 : 3;
    A.setNote('Tiruppur', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box ${step >= 1 ? 'hi-amber' : ''}" style="width:285px;text-align:center;">
        <div class="label c-amber">FOB</div>
        <div class="keyline c-ivory">$45,000</div>
      </div>
      <div class="card-box ${step >= 2 ? 'hi-amber' : ''}" style="width:285px;text-align:center;">
        <div class="label c-amber">Freight</div>
        <div class="keyline c-ivory">$2,400</div>
      </div>
      <div class="card-box ${step >= 3 ? 'hi-sage' : ''}" style="width:285px;text-align:center;">
        <div class="label c-sage">Insurance</div>
        <div class="keyline c-ivory">$600</div>
      </div>
    </div>`;
    return;
  }

  // N43 (737.854 - 751.934)
  if (t < 751.934) {
    const sc = A.camScale(t, 737.854, 751.934, 1.03);
    const done = t >= 743.5;
    A.setNote('Add Up', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      ${A.calcHTML(done ? '48000' : '45000+2400+600', done ? '=' : '+')}
      <div class="card-box ${done ? 'hi-sage' : 'hi-amber'}" style="width:480px;text-align:center;">
        <div class="label c-sage">CIF Price</div>
        <div class="hero c-ivory">$48,000</div>
      </div>
    </div>`;
    return;
  }

  // N44 (751.934 - 765.214)
  if (t < 765.214) {
    const sc = A.camScale(t, 751.934, 765.214, 1.03);
    const res = t >= 756.5;
    A.setNote('× 1.1', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      ${A.calcHTML(res ? '52800' : '48000 × 1.1', res ? '=' : '×')}
      <div class="card-box ${res ? 'hi-sage' : 'hi-amber'}" style="width:480px;text-align:center;">
        <div class="label c-sage">Min Cover</div>
        <div class="hero c-sage">${res ? '$52,800' : 'Press ='}</div>
      </div>
    </div>`;
    return;
  }

  // N45 + HOLD (765.214 - 783.214)
  if (t < 783.214) {
    const sc = A.camScale(t, 765.214, 783.214, 1.03);
    A.qaCard(stage, sc, 'Your Turn', 'CIP €30,000 · Min cover?', '', false, 'amber');
    return;
  }

  // N46 (783.214 - 788.074)
  if (t < 788.074) {
    const sc = A.camScale(t, 783.214, 788.074, 1.03);
    A.qaCard(stage, sc, '× 1.1', 'CIP €30,000', '€33,000', true, 'sage');
    return;
  }

  // N47 (788.074 - 805.014)
  if (t < 805.014) {
    const sc = A.camScale(t, 788.074, 805.014, 1.03);
    const trap = t >= 797.5;
    const p = A.tw(t, 798.0, 1.0);
    A.setNote('Base Trap', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="label c-sage">CIF / CIP Base</div>
        <div class="hero c-sage">$52,800</div>
      </div>
      <div class="card-box ${trap ? 'hi-coral' : ''}" style="width:440px;text-align:center;">
        <div class="label c-coral">FOB Trap</div>
        <div class="hero c-ivory" style="position:relative;display:inline-block;">$49,500 ${A.strikeSVG(p)}</div>
      </div>
    </div>`;
    return;
  }

  // N48 (805.014 - 821.314)
  if (t < 821.314) {
    const sc = A.camScale(t, 805.014, 821.314, 1.03);
    const fob = t >= 813.5;
    A.setNote('LC Check 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="keyline c-sage">CIF / CIP</div>
        <div class="label c-ivory">Policy Required</div>
      </div>
      <div class="card-box ${fob ? 'hi-amber' : ''}" style="width:440px;text-align:center;">
        <div class="keyline c-amber">FOB / FCA</div>
        <div class="label c-ivory">No Seller Policy</div>
      </div>
    </div>`;
    return;
  }

  // N49 (821.314 - 834.574)
  if (t < 834.574) {
    const sc = A.camScale(t, 821.314, 834.574, 1.03);
    const art = t >= 829.0;
    A.setNote('Art 28', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:900px;text-align:center;">
        <div class="hero c-ivory">Policy ≤ Ship Date</div>
        <div class="label c-amber">${art ? 'Unless Cover Started Earlier' : 'LC Check 2'}</div>
      </div>
    </div>`;
    return;
  }

  // N49a (834.574 - 847.874)
  if (t < 847.874) {
    const sc = A.camScale(t, 834.574, 847.874, 1.03);
    const col = t >= 840.5;
    A.setNote('B/L Check', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="label c-sage">C &amp; D Rules</div>
        <div class="keyline c-ivory">Freight Prepaid</div>
      </div>
      <div class="card-box ${col ? 'hi-amber' : ''}" style="width:440px;text-align:center;">
        <div class="label c-amber">F Rules</div>
        <div class="keyline c-ivory">Freight Collect</div>
      </div>
    </div>`;
    return;
  }

  // N50 (847.874 - 862.794)
  const sc = A.camScale(t, 847.874, 862.794, 1.03);
  const res = t >= 855.0;
  A.setNote('Tiruppur Closed', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
    <div class="card-box hi-amber" style="width:285px;text-align:center;">
      <div class="keyline c-amber">Chennai</div>
      <div class="label c-ivory">Risk Passed</div>
    </div>
    <div class="card-box hi-sage" style="width:285px;text-align:center;">
      <div class="keyline c-sage">LC Pays</div>
      <div class="label c-ivory">Seller</div>
    </div>
    <div class="card-box ${res ? 'hi-sage' : ''}" style="width:285px;text-align:center;">
      <div class="keyline c-sage">Insurer</div>
      <div class="label c-ivory">Buyer Claims</div>
    </div>
  </div>`;
};
