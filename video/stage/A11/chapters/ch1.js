// CH 1 (0.000 - 300.420)
window.A11.renderers[1] = function(t, stage) {
  const A = window.A11;
  // N001 (0.00 - 11.42)
  if (t < 11.420) {
    const sc = A.camScale(t, 0.000, 11.420, 1.028);
    A.setDock([{ text: "31 DEC 2026", tone: 'amber' }]);
    A.setNote("Export Trail", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 1, doneCount: 0, warn: false, title: "Tiruppur → Hamburg", sub: "First form to last dollar" })}
    </div>`;
    return;
  }
  // N002 (11.42 - 22.18)
  if (t < 22.180) {
    const sc = A.camScale(t, 11.420, 22.180, 1.028);
    A.qaCard(stage, sc, "Quick Check", "Poor goods — can buyer stop LC?", '', false);
    return;
  }
  // N003 (22.18 - 31.00)
  if (t < 31.000) {
    const sc = A.camScale(t, 22.180, 31.000, 1.028);
    A.setNote("LC Rule ✓", 1, '#62C79B');
    const pulse = t >= 26.59;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">No · Documents Only</div>
        <div class="label c-ivory" style="margin-top:8px;">Only proven fraud stops pay</div>
      </div>
    </div>`;
    return;
  }
  // N004 (31.00 - 38.14)
  if (t < 38.140) {
    const sc = A.camScale(t, 31.000, 38.140, 1.028);
    A.setDock([{ text: "ASKED IN EXAM", tone: 'amber' }]);
    A.setNote("Exam Weight", 1, '#E8B05C');
    const pulse = t >= 34.57;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">7 of 7 Exam Cycles</div>
        <div class="label c-ivory" style="margin-top:8px;">Realisation tested most</div>
      </div>
    </div>`;
    return;
  }
  // N005 (38.14 - 43.80)
  if (t < 43.800) {
    const sc = A.camScale(t, 38.140, 43.800, 1.028);
    A.setNote("The Shipment", 1, '#E8B05C');
    const pulse = t >= 40.97;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">40,000 Shirts · $120,000</div>
        <div class="label c-ivory" style="margin-top:8px;">January export order</div>
      </div>
    </div>`;
    return;
  }
  // N006 (43.80 - 54.18)
  if (t < 54.180) {
    const sc = A.camScale(t, 43.800, 54.180, 1.028);
    A.qaCard(stage, sc, "Your Call", "Bring money home: 9 or 15 months?", '', false);
    return;
  }
  // N007 (54.18 - 56.82)
  if (t < 56.820) {
    const sc = A.camScale(t, 54.180, 56.820, 1.028);
    A.setNote("Stay Tuned", 1, '#E8B05C');
    const pulse = t >= 55.50;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">9 or 15 Months?</div>
        <div class="label c-ivory" style="margin-top:8px;">You'll know which rules now</div>
      </div>
    </div>`;
    return;
  }
  // N008 (56.82 - 63.80)
  if (t < 63.800) {
    const sc = A.camScale(t, 56.820, 63.800, 1.028);
    A.setNote("Two Offices", 1, '#E8B05C');
    const pulse = t >= 60.31;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Before She Ships</div>
        <div class="label c-ivory" style="margin-top:8px;">Two offices watch exports</div>
      </div>
    </div>`;
    return;
  }
  // N008a (63.80 - 71.54)
  if (t < 71.540) {
    const sc = A.camScale(t, 63.800, 71.540, 1.028);
    A.qaCard(stage, sc, "Two Regulators", "Who clears goods · who tracks dollars?", '', false);
    return;
  }
  // N009 (71.54 - 79.42)
  if (t < 79.420) {
    const sc = A.camScale(t, 71.540, 79.420, 1.028);
    A.setNote("Goods Side", 1, '#E8B05C');
    const rhs = t >= 75.48;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">DGFT</div>
        <div class="label c-ivory" style="margin-top:8px;">Foreign Trade Policy</div>
      </div>
      <div class="card-box ${rhs ? 'hi-slate' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-slate">Commerce</div>
        <div class="label c-ivory" style="margin-top:8px;">Goods side</div>
      </div>
    </div>`;
    return;
  }
  // N010 (79.42 - 87.02)
  if (t < 87.020) {
    const sc = A.camScale(t, 79.420, 87.020, 1.028);
    A.setNote("Money Side", 1, '#E8B05C');
    const rhs = t >= 83.22;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">FEMA · RBI</div>
        <div class="label c-ivory" style="margin-top:8px;">Writes regulations</div>
      </div>
      <div class="card-box ${rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">AD Bank</div>
        <div class="label c-ivory" style="margin-top:8px;">Applies rules</div>
      </div>
    </div>`;
    return;
  }
  // N011 (87.02 - 92.22)
  if (t < 92.220) {
    const sc = A.camScale(t, 87.020, 92.220, 1.028);
    A.setNote("AD Bank", 1, '#62C79B');
    const pulse = t >= 89.62;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Authorised Dealer</div>
        <div class="label c-ivory" style="margin-top:8px;">Allowed to deal in forex</div>
      </div>
    </div>`;
    return;
  }
  // N012 (92.22 - 105.60)
  if (t < 105.600) {
    const sc = A.camScale(t, 92.220, 105.600, 1.028);
    A.setNote("Step 1 · IEC", 1, '#E8B05C');
    const rhs = t >= 98.91;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">DGFT → Code</div>
        <div class="label c-ivory" style="margin-top:8px;">IEC for goods</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">RBI → Cash</div>
        <div class="label c-ivory" style="margin-top:8px;">Tracks dollars</div>
      </div>
    </div>`;
    return;
  }
  // N013 (105.60 - 111.60)
  if (t < 111.600) {
    const sc = A.camScale(t, 105.600, 111.600, 1.028);
    A.setNote("IEC = PAN", 1, '#E8B05C');
    const pulse = t >= 108.60;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">10-Character Code</div>
        <div class="label c-ivory" style="margin-top:8px;">Same as PAN · DGFT online</div>
      </div>
    </div>`;
    return;
  }
  // N013a (111.60 - 119.72)
  if (t < 119.720) {
    const sc = A.camScale(t, 111.600, 119.720, 1.028);
    A.setDock([{ text: "ASKED IN EXAM", tone: 'amber' }]);
    A.setNote("Exam Hook", 1, '#E8B05C');
    const pulse = t >= 115.66;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Importers & Exporters</div>
        <div class="label c-ivory" style="margin-top:8px;">10-char PAN link</div>
      </div>
    </div>`;
    return;
  }
  // N013b (119.72 - 128.46)
  if (t < 128.460) {
    const sc = A.camScale(t, 119.720, 128.460, 1.028);
    A.setNote("Services IEC", 1, '#62C79B');
    const pulse = t >= 124.09;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Services · Optional</div>
        <div class="label c-ivory" style="margin-top:8px;">Only for FTP benefits</div>
      </div>
    </div>`;
    return;
  }
  // N014 (128.46 - 136.58)
  if (t < 136.580) {
    const sc = A.camScale(t, 128.460, 136.580, 1.028);
    A.setNote("Annual Update", 1, '#E8B05C');
    const pulse = t >= 132.52;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Update Apr–Jun</div>
        <div class="label c-ivory" style="margin-top:8px;">Never expires · yearly online</div>
      </div>
    </div>`;
    return;
  }
  // N014a (136.58 - 140.84)
  if (t < 140.840) {
    const sc = A.camScale(t, 136.580, 140.840, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Miss It?", 1, '#E67A68');
    const pulse = t >= 138.71;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">Code Deactivated</div>
        <div class="label c-ivory" style="margin-top:8px;">Even with zero change</div>
      </div>
    </div>`;
    return;
  }
  // N015 (140.84 - 152.32)
  if (t < 152.320) {
    const sc = A.camScale(t, 140.840, 152.320, 1.028);
    A.setNote("Step 2 · RBI", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 2, doneCount: 1, warn: false, title: "2026 Export Rules", sub: "In force 1 Oct 2026" })}
    </div>`;
    return;
  }
  // N016 (152.32 - 157.04)
  if (t < 157.040) {
    const sc = A.camScale(t, 152.320, 157.040, 1.028);
    A.setNote("Why New?", 1, '#E8B05C');
    const rhs = t >= 154.68;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-slate' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-slate">Fewer Caps</div>
        <div class="label c-ivory" style="margin-top:8px;">Less RBI rules</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">AD Bank</div>
        <div class="label c-ivory" style="margin-top:8px;">Decides more</div>
      </div>
    </div>`;
    return;
  }
  // N017 (157.04 - 164.38)
  if (t < 164.380) {
    const sc = A.camScale(t, 157.040, 164.380, 1.028);
    A.setNote("Declare Value", 1, '#E8B05C');
    const pulse = t >= 160.71;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">EDF · Full Value</div>
        <div class="label c-ivory" style="margin-top:8px;">Export Declaration Form</div>
      </div>
    </div>`;
    return;
  }
  // N018 (164.38 - 175.06)
  if (t < 175.060) {
    const sc = A.camScale(t, 164.380, 175.060, 1.028);
    A.setNote("EDI Port", 1, '#62C79B');
    const pulse = t >= 169.72;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Shipping Bill = EDF</div>
        <div class="label c-ivory" style="margin-top:8px;">Declared to Customs</div>
      </div>
    </div>`;
    return;
  }
  // N018a (175.06 - 189.56)
  if (t < 189.560) {
    const sc = A.camScale(t, 175.060, 189.560, 1.028);
    A.setNote("Authority", 1, '#E8B05C');
    const rhs = t >= 182.31;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">DTA Units</div>
        <div class="label c-ivory" style="margin-top:8px;">Commissioner of Customs</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">SEZ Units</div>
        <div class="label c-ivory" style="margin-top:8px;">Development Commissioner</div>
      </div>
    </div>`;
    return;
  }
  // N019 (189.56 - 200.08)
  if (t < 200.080) {
    const sc = A.camScale(t, 189.560, 200.080, 1.028);
    A.qaCard(stage, sc, "Berlin Service", "Software to Berlin — EDF at port?", '', false);
    return;
  }
  // N020 (200.08 - 211.62)
  if (t < 211.620) {
    const sc = A.camScale(t, 200.080, 211.620, 1.028);
    A.setNote("Services EDF", 1, '#62C79B');
    const pulse = t >= 205.85;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">AD Bank or STPI</div>
        <div class="label c-ivory" style="margin-top:8px;">Within 30 days of invoice month</div>
      </div>
    </div>`;
    return;
  }
  // N020a (211.62 - 219.60)
  if (t < 219.600) {
    const sc = A.camScale(t, 211.620, 219.600, 1.028);
    A.setNote("Old vs New", 1, '#E8B05C');
    const rhs = t >= 215.61;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-slate' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-slate">Old: SOFTEX</div>
        <div class="label c-ivory" style="margin-top:8px;">Certified at STPI</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">2026: EDF</div>
        <div class="label c-ivory" style="margin-top:8px;">One declaration name</div>
      </div>
    </div>`;
    return;
  }
  // N021 (219.60 - 230.92)
  if (t < 230.920) {
    const sc = A.camScale(t, 219.600, 230.920, 1.028);
    A.setNote("Nov 2026 Relief", 1, '#62C79B');
    const pulse = t >= 225.26;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Deemed EDF Filed</div>
        <div class="label c-ivory" style="margin-top:8px;">Payment details to AD bank</div>
      </div>
    </div>`;
    return;
  }
  // N022 (230.92 - 240.84)
  if (t < 240.840) {
    const sc = A.camScale(t, 230.920, 240.840, 1.028);
    A.setNote("Deemed Threshold", 1, '#E8B05C');
    const rhs = t >= 235.88;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Individual</div>
        <div class="label c-ivory" style="margin-top:8px;">Any amount</div>
      </div>
      <div class="card-box ${rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">Firm / Company</div>
        <div class="label c-ivory" style="margin-top:8px;">Up to ₹10 lakh</div>
      </div>
    </div>`;
    return;
  }
  // N023 (240.84 - 251.04)
  if (t < 251.040) {
    const sc = A.camScale(t, 240.840, 251.040, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Only Exemption", 1, '#E67A68');
    const pulse = t >= 245.94;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">Personal Effects Only</div>
        <div class="label c-ivory" style="margin-top:8px;">Old sample & gift list gone</div>
      </div>
    </div>`;
    return;
  }
  // N023b (251.04 - 268.86)
  if (t < 268.860) {
    const sc = A.camScale(t, 251.040, 268.860, 1.028);
    A.setDock([{ text: "OLD RULE TRAP", tone: 'amber' }]);
    A.setNote("Sample Trap", 1, '#E67A68');
    const pulse = t >= 259.95;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">Free Samples → EDF</div>
        <div class="label c-ivory" style="margin-top:8px;">Old exempt list superseded</div>
      </div>
    </div>`;
    return;
  }
  // N024 (268.86 - 277.04)
  if (t < 277.040) {
    const sc = A.camScale(t, 268.860, 277.040, 1.028);
    A.qaCard(stage, sc, "Check 1", "Who issues the IEC?", '', false);
    return;
  }
  // N025a answer (277.04 - 277.60)
  if (t < 277.600) {
    const sc = A.camScale(t, 277.040, 277.600, 1.020);
    A.setNote("Check 1 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">DGFT ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Issues the 10-char IEC</div>
      </div>
    </div>`;
    return;
  }
  // N025 (277.60 - 290.00)
  if (t < 290.000) {
    const sc = A.camScale(t, 277.600, 290.000, 1.028);
    A.qaCard(stage, sc, "Check 2", "Company ₹8L service — separate EDF?", '', false);
    return;
  }
  // N026 (290.00 - 300.42)
  if (t < 300.420) {
    const sc = A.camScale(t, 290.000, 300.420, 1.028);
    A.setNote("Deemed ✓", 1, '#62C79B');
    const pulse = t >= 295.21;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">No · Up to ₹10 Lakh</div>
        <div class="label c-ivory" style="margin-top:8px;">DGFT code · RBI cash</div>
      </div>
    </div>`;
    return;
  }
};
