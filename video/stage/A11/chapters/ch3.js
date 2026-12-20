// CH 3 (440.670 - 638.980)
window.A11.renderers[3] = function(t, stage) {
  const A = window.A11;
  // N041 (440.67 - 449.44)
  if (t < 449.440) {
    const sc = A.camScale(t, 440.670, 449.440, 1.028);
    A.qaCard(stage, sc, "Recap Check", "Who sets shipping-doc timeline now?", '', false);
    return;
  }
  // N042 (449.44 - 458.86)
  if (t < 458.860) {
    const sc = A.camScale(t, 449.440, 458.860, 1.028);
    A.setNote("Realisation", 1, '#E8B05C');
    const pulse = t >= 454.15;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Full Value Into India</div>
        <div class="label c-ivory" style="margin-top:8px;">AD bank sets doc timeline</div>
      </div>
    </div>`;
    return;
  }
  // N043 (458.86 - 465.28)
  if (t < 465.280) {
    const sc = A.camScale(t, 458.860, 465.280, 1.028);
    A.setNote("The 9-Month Rule", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clockMonthsSVG({ filled: 9, total: 12, tone: "sage", title: "9 Months", sub: "Goods: ship · Services: invoice" })}
    </div>`;
    return;
  }
  // N044 (465.28 - 474.10)
  if (t < 474.100) {
    const sc = A.camScale(t, 465.280, 474.100, 1.028);
    A.qaCard(stage, sc, "Date Drill 1", "Shipped 20 Jan 2027 — last day?", '', false);
    return;
  }
  // N045 (474.10 - 477.98)
  if (t < 477.980) {
    const sc = A.camScale(t, 474.100, 477.980, 1.028);
    A.setNote("20 Oct 2027 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clockMonthsSVG({ filled: 9, total: 12, tone: "sage", title: "20 Oct 2027 ✓", sub: "+9 months · same date" })}
    </div>`;
    return;
  }
  // N046 (477.98 - 488.16)
  if (t < 488.160) {
    const sc = A.camScale(t, 477.980, 488.160, 1.028);
    A.qaCard(stage, sc, "Date Drill 2", "Invoiced in INR — last day?", '', false);
    return;
  }
  // N047 (488.16 - 494.22)
  if (t < 494.220) {
    const sc = A.camScale(t, 488.160, 494.220, 1.028);
    A.setNote("Rupee Bonus ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clockMonthsSVG({ filled: 12, total: 12, tone: "amber", title: "12 Months · 20 Jan 2028", sub: "INR invoicing gets +3m" })}
    </div>`;
    return;
  }
  // N048 (494.22 - 504.98)
  if (t < 504.980) {
    const sc = A.camScale(t, 494.220, 504.980, 1.028);
    A.qaCard(stage, sc, "Warehouse Case", "Rotterdam warehouse — clock starts when?", '', false);
    return;
  }
  // N049 (504.98 - 519.90)
  if (t < 519.900) {
    const sc = A.camScale(t, 504.980, 519.900, 1.028);
    A.setNote("From Sale ✓", 1, '#62C79B');
    const pulse = t >= 512.44;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">9m From Sale Date</div>
        <div class="label c-ivory" style="margin-top:8px;">9 normal · 12 INR · warehouse sale</div>
      </div>
    </div>`;
    return;
  }
  // N049a (519.90 - 536.70)
  if (t < 536.700) {
    const sc = A.camScale(t, 519.900, 536.700, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Warehouse Trap", 1, '#E8B05C');
    const rhs = t >= 528.30;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Old: 15m Ship ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Superseded 1 Oct 2026</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">2026: 9m Sale ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">12m if INR invoiced</div>
      </div>
    </div>`;
    return;
  }
  // N050 (536.70 - 545.00)
  if (t < 545.000) {
    const sc = A.camScale(t, 536.700, 545.000, 1.028);
    A.setNote("Project & SEZ", 1, '#E8B05C');
    const rhs = t >= 540.85;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">Project Exports</div>
        <div class="label c-ivory" style="margin-top:8px;">Contract payment terms</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">SEZ Units</div>
        <div class="label c-ivory" style="margin-top:8px;">No separate period</div>
      </div>
    </div>`;
    return;
  }
  // N051 (545.00 - 553.50)
  if (t < 553.500) {
    const sc = A.camScale(t, 545.000, 553.500, 1.028);
    A.qaCard(stage, sc, "Extension?", "Buyer late — RBI or AD bank extends?", '', false);
    return;
  }
  // N052 (553.50 - 562.12)
  if (t < 562.120) {
    const sc = A.camScale(t, 553.500, 562.120, 1.028);
    A.setNote("Extends", 1, '#E8B05C');
    const rhs = t >= 557.81;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Old: 6m ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Capped</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">2026 ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">AD bank · no cap</div>
      </div>
    </div>`;
    return;
  }
  // N053 (562.12 - 565.96)
  if (t < 565.960) {
    const sc = A.camScale(t, 562.120, 565.960, 1.028);
    A.setNote("9 or 15?", 1, '#E8B05C');
    const pulse = t >= 564.04;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">9 Months or 15?</div>
        <div class="label c-ivory" style="margin-top:8px;">Back to our opening question</div>
      </div>
    </div>`;
    return;
  }
  // N054 (565.96 - 574.44)
  if (t < 574.440) {
    const sc = A.camScale(t, 565.960, 574.440, 1.028);
    A.setNote("The 2025–26 Flip", 1, '#E8B05C');
    const rhs = t >= 570.20;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Nov 25 – Jun 26</div>
        <div class="label c-ivory" style="margin-top:8px;">Briefly 15 months</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Back to 9m ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Current rule</div>
      </div>
    </div>`;
    return;
  }
  // N056 (574.44 - 581.68)
  if (t < 581.680) {
    const sc = A.camScale(t, 574.440, 581.680, 1.028);
    A.setNote("Cross Out 15", 1, '#62C79B');
    const pulse = t >= 578.06;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">9 Months · 12 in INR</div>
        <div class="label c-ivory" style="margin-top:8px;">Cross out 15 in old notes</div>
      </div>
    </div>`;
    return;
  }
  // N057 (581.68 - 586.62)
  if (t < 586.620) {
    const sc = A.camScale(t, 581.680, 586.620, 1.028);
    A.setNote("Right Year", 1, '#E8B05C');
    const pulse = t >= 584.15;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Both Right · Not Same Year</div>
        <div class="label c-ivory" style="margin-top:8px;">Check the cut-off date</div>
      </div>
    </div>`;
    return;
  }
  // N057a (586.62 - 604.48)
  if (t < 604.480) {
    const sc = A.camScale(t, 586.620, 604.480, 1.028);
    A.setDock([{ text: "ASKED IN EXAM", tone: 'amber' }]);
    A.setNote("Cut-Off Rule", 1, '#62C79B');
    const pulse = t >= 595.55;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Dec 2026: 9m / 12m INR</div>
        <div class="label c-ivory" style="margin-top:8px;">Ignore Nov 25–Jun 26 15m</div>
      </div>
    </div>`;
    return;
  }
  // N058 (604.48 - 615.14)
  if (t < 615.140) {
    const sc = A.camScale(t, 604.480, 615.140, 1.028);
    A.qaCard(stage, sc, "Clock Drill 1", "Software invoiced 10 Mar (USD) — due?", '', false);
    return;
  }
  // N059a answer (615.14 - 617.18)
  if (t < 617.180) {
    const sc = A.camScale(t, 615.140, 617.180, 1.020);
    A.setNote("Clock Drill 1 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">10 December ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">10 Mar + 9 months</div>
      </div>
    </div>`;
    return;
  }
  // N059 (617.18 - 629.80)
  if (t < 629.800) {
    const sc = A.camScale(t, 617.180, 629.800, 1.028);
    A.qaCard(stage, sc, "Clock Drill 2", "Warehouse: ship May, sell Aug — start?", '', false);
    return;
  }
  // N060 (629.80 - 638.98)
  if (t < 638.980) {
    const sc = A.camScale(t, 629.800, 638.980, 1.028);
    A.setNote("From August ✓", 1, '#62C79B');
    const pulse = t >= 634.39;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">From August (Sale)</div>
        <div class="label c-ivory" style="margin-top:8px;">9m · 12m INR · bank extends</div>
      </div>
    </div>`;
    return;
  }
};
