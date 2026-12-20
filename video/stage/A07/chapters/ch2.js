// CH 2: The 7-Stop Road & All 11 Rules (266.20 - 625.814)
// Strict <= 10 visible words per frame outside header/caption!
window.A07.renderers[2] = function(t, stage) {
  const A = window.A07;

  // N15b (266.20 - 273.98)
  if (t < 273.98) {
    const sc = A.camScale(t, 266.20, 273.98, 1.03);
    A.setNote('Part 2', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-ivory">11 Rules · 1 Road</div>
      </div>
    </div>`;
    return;
  }

  // N16 (273.98 - 284.46)
  if (t < 284.46) {
    const sc = A.camScale(t, 273.98, 284.46, 1.025);
    A.setNote('The Road', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ ruleLabel: '7 Stops', subLabel: 'Seller → Buyer' })}
    </div>`;
    return;
  }

  // N17 (284.46 - 296.20)
  if (t < 296.20) {
    const sc = A.camScale(t, 284.46, 296.20, 1.025);
    const hi = t < 287.2 ? [1] : t < 290.5 ? [1,2] : t < 293.5 ? [1,2,3] : [1,2,3,4];
    const lbl = t < 287.2 ? '1 · Premises' : t < 290.5 ? '2 · Carrier' : t < 293.5 ? '3 · Alongside' : '4 · On Board';
    A.setNote('Origin Stops', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ highlightStops: hi, ruleLabel: 'Stops 1–4', subLabel: lbl })}
    </div>`;
    return;
  }

  // N18 (296.20 - 310.92)
  if (t < 310.92) {
    const sc = A.camScale(t, 296.20, 310.92, 1.025);
    const hi = t < 301.5 ? [5] : t < 305.5 ? [5,6] : [5,6,7];
    const lbl = t < 301.5 ? '5 · Ready' : t < 305.5 ? '6 · Unloaded' : '7 · Duty Paid';
    A.setNote('Destination', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ highlightStops: hi, ruleLabel: 'Stops 5–7', subLabel: lbl })}
    </div>`;
    return;
  }

  // N19 (310.92 - 323.96)
  if (t < 323.96) {
    const sc = A.camScale(t, 310.92, 323.96, 1.03);
    const blue = t >= 317.8;
    A.setNote('Two Markers', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:440px;text-align:center;">
        <div class="label c-coral">Red Baton</div>
        <div class="hero c-coral">RISK</div>
      </div>
      <div class="card-box ${blue ? 'hi-amber' : ''}" style="width:440px;text-align:center;">
        <div class="label" style="color:#69B3E7;">Blue Line</div>
        <div class="hero" style="color:#69B3E7;">COST</div>
      </div>
    </div>`;
    return;
  }

  // N20 (323.96 - 332.28)
  if (t < 332.28) {
    const sc = A.camScale(t, 323.96, 332.28, 1.025);
    A.setNote('Just Watch', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ highlightStops: [1,2,3,4,5,6,7], ruleLabel: '11 Rules', subLabel: 'Door to Door' })}
    </div>`;
    return;
  }

  // N21 (332.28 - 347.96): EXW
  if (t < 347.96) {
    const sc = A.camScale(t, 332.28, 347.96, 1.025);
    const exp = t >= 341.0;
    A.setNote('Group E', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ riskStop: 1, costStop: 1, ruleLabel: 'EXW · Ex Works', subLabel: exp ? 'Buyer Export' : 'Seller Premises' })}
    </div>`;
    return;
  }

  // N22 (347.96 - 361.10): FCA
  if (t < 361.10) {
    const sc = A.camScale(t, 347.96, 361.10, 1.025);
    const exp = t >= 355.0;
    A.setNote('Group F', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ riskStop: 2, costStop: 2, ruleLabel: 'FCA · Free Carrier', subLabel: exp ? 'Seller Export' : 'To Carrier' })}
    </div>`;
    return;
  }

  // N23 (361.10 - 378.70): FAS & FOB
  if (t < 378.70) {
    const sc = A.camScale(t, 361.10, 378.70, 1.025);
    const fob = t >= 367.8;
    A.setNote('Group F · Sea', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({
        riskStop: fob ? 4 : 3,
        costStop: fob ? 4 : 3,
        ruleLabel: fob ? 'FOB · On Board' : 'FAS · Alongside',
        subLabel: 'Buyer Pays Freight'
      })}
    </div>`;
    return;
  }

  // N24 (378.70 - 397.86): CFR & CIF
  if (t < 397.86) {
    const sc = A.camScale(t, 378.70, 397.86, 1.025);
    const split = t >= 387.5;
    A.setNote('Group C · Sea', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({
        riskStop: 4,
        costStop: 5,
        showSplitNote: split,
        ruleLabel: 'CFR & CIF',
        subLabel: split ? 'Risk 4 · Cost 5' : 'Freight to Dest.'
      })}
    </div>`;
    return;
  }

  // N25 (397.86 - 412.82): CPT & CIP
  if (t < 412.82) {
    const sc = A.camScale(t, 397.86, 412.82, 1.025);
    const split = t >= 404.5;
    A.setNote('Group C · Any', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({
        riskStop: 2,
        costStop: 5,
        showSplitNote: split,
        ruleLabel: 'CPT & CIP',
        subLabel: split ? 'Risk 2 · Cost 5' : 'Carriage to Dest.'
      })}
    </div>`;
    return;
  }

  // N26 (412.82 - 426.72): C Rules Split Baton from Bill
  if (t < 426.72) {
    const sc = A.camScale(t, 412.82, 426.72, 1.03);
    const tir = t >= 421.0;
    A.setNote('C-Rule Hook', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Baton ≠ Bill</div>
        <div class="label c-ivory">${tir ? 'Risk Early · Cost to End' : 'C Rules Split Them'}</div>
      </div>
    </div>`;
    return;
  }

  // N27 (426.72 - 437.82): DAP
  if (t < 437.82) {
    const sc = A.camScale(t, 426.72, 437.82, 1.025);
    A.setNote('Group D', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({ riskStop: 5, costStop: 5, ruleLabel: 'DAP · At Place', subLabel: 'Buyer Unloads' })}
    </div>`;
    return;
  }

  // N28 (437.82 - 458.80): DPU & DDP
  if (t < 458.80) {
    const sc = A.camScale(t, 437.82, 458.80, 1.025);
    const ddp = t >= 448.5;
    A.setNote(ddp ? 'Max Seller' : 'Seller Unloads', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${A.roadSVG({
        riskStop: ddp ? 7 : 6,
        costStop: ddp ? 7 : 6,
        ruleLabel: ddp ? 'DDP · Duty Paid' : 'DPU · Unloaded',
        subLabel: ddp ? 'Import Duty Paid' : 'Only Unload Rule'
      })}
    </div>`;
    return;
  }

  // N29 (458.80 - 478.64): EXW vs DDP
  if (t < 478.64) {
    const sc = A.camScale(t, 458.80, 478.64, 1.03);
    const dec25 = t >= 467.0;
    A.setNote('Two Ends', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:440px;text-align:center;">
        <div class="hero c-ivory">EXW</div>
        <div class="label c-coral">Seller Least</div>
      </div>
      <div class="card-box ${dec25 ? 'hi-sage' : 'hi-amber'}" style="width:440px;text-align:center;">
        <div class="hero c-ivory">DDP</div>
        <div class="label c-sage">${dec25 ? 'Best for Buyer' : 'Seller Most'}</div>
      </div>
    </div>`;
    return;
  }

  // N30 (478.64 - 496.32): Customs
  if (t < 496.32) {
    const sc = A.camScale(t, 478.64, 496.32, 1.03);
    const imp = t >= 489.0;
    A.setNote('Customs', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="keyline c-amber">EXW</div>
        <div class="label c-ivory">Buyer Clears Export</div>
      </div>
      <div class="card-box ${imp ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
        <div class="keyline c-sage">DDP</div>
        <div class="label c-ivory">Seller Clears Import</div>
      </div>
    </div>`;
    return;
  }

  // N31 (496.32 - 512.64): E F C D
  if (t < 512.64) {
    const sc = A.camScale(t, 496.32, 512.64, 1.03);
    const idx = t < 500.5 ? 1 : t < 504.5 ? 2 : t < 508.5 ? 3 : 4;
    A.setNote('4 Groups', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${idx === 1 ? 'hi-amber' : ''}" style="width:220px;text-align:center;">
        <div class="hero c-amber">E</div>
        <div class="label c-ivory">Exit</div>
      </div>
      <div class="card-box ${idx === 2 ? 'hi-amber' : ''}" style="width:220px;text-align:center;">
        <div class="hero c-amber">F</div>
        <div class="label c-ivory">Free</div>
      </div>
      <div class="card-box ${idx === 3 ? 'hi-coral' : ''}" style="width:220px;text-align:center;">
        <div class="hero c-coral">C</div>
        <div class="label c-ivory">Carriage</div>
      </div>
      <div class="card-box ${idx === 4 ? 'hi-sage' : ''}" style="width:220px;text-align:center;">
        <div class="hero c-sage">D</div>
        <div class="label c-ivory">Delivered</div>
      </div>
    </div>`;
    return;
  }

  // N31a + HOLD (512.64 - 528.56)
  if (t < 528.56) {
    const sc = A.camScale(t, 512.64, 528.56, 1.03);
    A.qaCard(stage, sc, 'CPT', 'Where does risk pass?', '', false, 'amber');
    A.setDock([{ text: 'Destination or Carrier?', tone: 'amber', op: 1 }]);
    return;
  }

  // N32 (528.56 - 537.54)
  if (t < 537.54) {
    const sc = A.camScale(t, 528.56, 537.54, 1.03);
    A.qaCard(stage, sc, 'C Rule', 'CPT Risk Passes', 'First Carrier', true, 'sage');
    return;
  }

  // N33 (537.54 - 566.24): 4 Sea / 7 Any Mode
  if (t < 566.24) {
    const sc = A.camScale(t, 537.54, 566.24, 1.03);
    const anyMode = t >= 554.0;
    const seaList = t >= 544.0;
    A.setNote('Modes', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!anyMode ? 'hi-amber' : ''}" style="width:450px;text-align:center;">
        <div class="hero c-amber">4 Sea</div>
        <div class="label c-ivory">${seaList ? 'FAS · FOB · CFR · CIF' : 'Touch the Ship'}</div>
      </div>
      <div class="card-box ${anyMode ? 'hi-sage' : ''}" style="width:450px;text-align:center;">
        <div class="hero c-sage">7 Any</div>
        <div class="label c-ivory">Air · Rail · Road</div>
      </div>
    </div>`;
    return;
  }

  // N34 (566.24 - 582.36): Container trap
  if (t < 582.36) {
    const sc = A.camScale(t, 566.24, 582.36, 1.03);
    const fix = t >= 575.0;
    A.setNote('Containers', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:440px;text-align:center;">
        <div class="label c-coral">Terminal Handover</div>
        <div class="keyline c-ivory">Not FOB / CIF</div>
      </div>
      <div class="card-box ${fix ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
        <div class="label c-sage">ICC Pick</div>
        <div class="hero c-sage">${fix ? 'FCA & CIP' : 'Any-Mode'}</div>
      </div>
    </div>`;
    return;
  }

  // N35 (582.36 - 602.82): 11 Rules, 4 Groups (NOT 13)
  if (t < 602.82) {
    const sc = A.camScale(t, 582.36, 602.82, 1.03);
    const no13 = t >= 594.0;
    const p = A.tw(t, 595.0, 1.0);
    A.setNote('July 2024', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="hero c-sage">11 Rules</div>
        <div class="label c-ivory">4 Groups (E·F·C·D)</div>
      </div>
      ${no13 ? `<div class="card-box hi-coral" style="width:360px;text-align:center;">
        <div class="hero c-ivory" style="position:relative;display:inline-block;">13 ${A.strikeSVG(p)}</div>
        <div class="label c-coral">Old 2000</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N36 (602.82 - 616.82): DAT -> DPU
  if (t < 616.82) {
    const sc = A.camScale(t, 602.82, 616.82, 1.03);
    const dpu = t >= 608.5;
    A.setNote('2020 Change', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:360px;text-align:center;">
        <div class="hero c-ivory">DAT</div>
        <div class="label c-coral">Old</div>
      </div>
      <div class="hero c-amber">→</div>
      <div class="card-box ${dpu ? 'hi-sage' : ''}" style="width:420px;text-align:center;">
        <div class="hero c-sage">DPU</div>
        <div class="label c-ivory">Any Place Unloaded</div>
      </div>
    </div>`;
    return;
  }

  // N36a (616.82 - 625.814)
  const sc = A.camScale(t, 616.82, 625.814, 1.03);
  A.setNote('Next', 1, '#E8B05C');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
    <div class="card-box hi-amber" style="width:880px;text-align:center;">
      <div class="hero c-ivory">Insurance &amp; LC</div>
    </div>
  </div>`;
};
