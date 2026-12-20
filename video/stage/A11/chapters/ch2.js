// CH 2 (300.420 - 440.670)
window.A11.renderers[2] = function(t, stage) {
  const A = window.A11;
  // N027 (300.42 - 310.56)
  if (t < 310.560) {
    const sc = A.camScale(t, 300.420, 310.560, 1.028);
    A.qaCard(stage, sc, "Recap Check", "At an EDI port, which document is EDF?", '', false);
    return;
  }
  // N028a answer (310.56 - 311.78)
  if (t < 311.780) {
    const sc = A.camScale(t, 310.560, 311.780, 1.020);
    A.setNote("Recap ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Shipping Bill ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Is the EDF at EDI ports</div>
      </div>
    </div>`;
    return;
  }
  // N028 (311.78 - 320.96)
  if (t < 320.960) {
    const sc = A.camScale(t, 311.780, 320.960, 1.028);
    A.qaCard(stage, sc, "Currency?", "Hamburg pays — which currency?", '', false);
    return;
  }
  // N029 (320.96 - 327.84)
  if (t < 327.840) {
    const sc = A.camScale(t, 320.960, 327.840, 1.028);
    A.setNote("Most Countries", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 4, doneCount: 3, warn: false, title: "Forex or Rupees", sub: "Always through a bank" })}
    </div>`;
    return;
  }
  // N030 (327.84 - 331.54)
  if (t < 331.540) {
    const sc = A.camScale(t, 327.840, 331.540, 1.028);
    A.setNote("Exception 1", 1, '#E8B05C');
    const pulse = t >= 329.69;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Nepal & Bhutan</div>
        <div class="label c-ivory" style="margin-top:8px;">Pay in Indian Rupees</div>
      </div>
    </div>`;
    return;
  }
  // N030a (331.54 - 338.94)
  if (t < 338.940) {
    const sc = A.camScale(t, 331.540, 338.940, 1.028);
    A.setNote("Exception 2", 1, '#E8B05C');
    const pulse = t >= 335.24;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">ACU Members</div>
        <div class="label c-ivory" style="margin-top:8px;">Settle via Asian Clearing Union</div>
      </div>
    </div>`;
    return;
  }
  // N031 (338.94 - 346.16)
  if (t < 346.160) {
    const sc = A.camScale(t, 338.940, 346.160, 1.028);
    A.qaCard(stage, sc, "Bank Credit?", "Dollars arrive — credit same minute?", '', false);
    return;
  }
  // N032 (346.16 - 357.22)
  if (t < 357.220) {
    const sc = A.camScale(t, 346.160, 357.220, 1.028);
    A.setNote("Genuine First", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 4, warn: false, title: "Check Genuine → Close", sub: "Updates EDPMS immediately" })}
    </div>`;
    return;
  }
  // N033 (357.22 - 365.08)
  if (t < 365.080) {
    const sc = A.camScale(t, 357.220, 365.080, 1.028);
    A.setNote("Advance Pay", 1, '#E8B05C');
    const pulse = t >= 361.15;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Same AD Bank</div>
        <div class="label c-ivory" style="margin-top:8px;">Advance + later balance</div>
      </div>
    </div>`;
    return;
  }
  // N034 (365.08 - 374.20)
  if (t < 374.200) {
    const sc = A.camScale(t, 365.080, 374.200, 1.028);
    A.setNote("No Cap", 1, '#E8B05C');
    const rhs = t >= 369.64;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Old ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Fixed ship time</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">2026 ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank matches bill</div>
      </div>
    </div>`;
    return;
  }
  // N035 (374.20 - 382.78)
  if (t < 382.780) {
    const sc = A.camScale(t, 374.200, 382.780, 1.028);
    A.setNote("Third Party", 1, '#62C79B');
    const pulse = t >= 378.49;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Parent May Pay ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">If AD bank satisfied genuine</div>
      </div>
    </div>`;
    return;
  }
  // N036 (382.78 - 393.14)
  if (t < 393.140) {
    const sc = A.camScale(t, 382.780, 393.140, 1.028);
    A.setNote("Docs Rule", 1, '#E8B05C');
    const rhs = t >= 387.96;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Old: 21d ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Superseded</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Now ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank policy sets</div>
      </div>
    </div>`;
    return;
  }
  // N036a (393.14 - 402.94)
  if (t < 402.940) {
    const sc = A.camScale(t, 393.140, 402.940, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Dec 2025 Trap", 1, '#E67A68');
    const pulse = t >= 398.04;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">Old 21-Day Rule ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Replaced by 2026 rules</div>
      </div>
    </div>`;
    return;
  }
  // N037 (402.94 - 413.82)
  if (t < 413.820) {
    const sc = A.camScale(t, 402.940, 413.820, 1.028);
    A.setNote("No Delay Fee", 1, '#62C79B');
    const pulse = t >= 408.38;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Zero Late Penalty</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank publishes policy online</div>
      </div>
    </div>`;
    return;
  }
  // N038 (413.82 - 421.58)
  if (t < 421.580) {
    const sc = A.camScale(t, 413.820, 421.580, 1.028);
    A.qaCard(stage, sc, "Check 1", "Nepal buys — which currency?", '', false);
    return;
  }
  // N039a answer (421.58 - 422.46)
  if (t < 422.460) {
    const sc = A.camScale(t, 421.580, 422.460, 1.020);
    A.setNote("Check 1 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Indian Rupees ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Nepal & Bhutan settle in INR</div>
      </div>
    </div>`;
    return;
  }
  // N039 (422.46 - 433.50)
  if (t < 433.500) {
    const sc = A.camScale(t, 422.460, 433.500, 1.028);
    A.qaCard(stage, sc, "Check 2", "Dollars arrive — close EDPMS when?", '', false);
    return;
  }
  // N040 (433.50 - 440.67)
  if (t < 440.670) {
    const sc = A.camScale(t, 433.500, 440.670, 1.028);
    A.setNote("At Once ✓", 1, '#62C79B');
    const pulse = t >= 437.09;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">At Once With Credit</div>
        <div class="label c-ivory" style="margin-top:8px;">Check genuine · then credit</div>
      </div>
    </div>`;
    return;
  }
};
