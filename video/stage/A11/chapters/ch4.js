// CH 4 (638.980 - 934.920)
window.A11.renderers[4] = function(t, stage) {
  const A = window.A11;
  // N061 (638.98 - 647.46)
  if (t < 647.462) {
    const sc = A.camScale(t, 638.980, 647.462, 1.028);
    A.qaCard(stage, sc, "Recap Check", "Who extends the realisation period?", '', false);
    return;
  }
  // N062a answer (647.46 - 649.22)
  if (t < 649.222) {
    const sc = A.camScale(t, 647.462, 649.222, 1.020);
    A.setNote("Recap ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Her AD Bank ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Extends the realisation clock</div>
      </div>
    </div>`;
    return;
  }
  // N062 (649.22 - 657.50)
  if (t < 657.502) {
    const sc = A.camScale(t, 649.222, 657.502, 1.028);
    A.setNote("EDPMS", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 4, warn: false, title: "EDPMS · RBI Portal", sub: "Export Data Processing System" })}
    </div>`;
    return;
  }
  // N063 (657.50 - 665.94)
  if (t < 665.942) {
    const sc = A.camScale(t, 657.502, 665.942, 1.028);
    A.setNote("Since 2014", 1, '#E8B05C');
    const pulse = t >= 661.72;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Open Until Realised</div>
        <div class="label c-ivory" style="margin-top:8px;">RBI online portal since 2014</div>
      </div>
    </div>`;
    return;
  }
  // N064 (665.94 - 671.38)
  if (t < 671.382) {
    const sc = A.camScale(t, 665.942, 671.382, 1.028);
    A.setNote("EDI Flow", 1, '#62C79B');
    const pulse = t >= 668.66;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Customs Auto-Flow</div>
        <div class="label c-ivory" style="margin-top:8px;">Shipping bill opens entry</div>
      </div>
    </div>`;
    return;
  }
  // N064a (671.38 - 682.64)
  if (t < 682.642) {
    const sc = A.camScale(t, 671.382, 682.642, 1.028);
    A.setDock([{ text: "ASKED IN EXAM", tone: 'amber' }]);
    A.setNote("5 Working Days", 1, '#E8B05C');
    const pulse = t >= 677.01;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">5 Working Days</div>
        <div class="label c-ivory" style="margin-top:8px;">Manual EDF & services EDF</div>
      </div>
    </div>`;
    return;
  }
  // N065 (682.64 - 688.94)
  if (t < 688.942) {
    const sc = A.camScale(t, 682.642, 688.942, 1.028);
    A.setNote("Bank Loop", 1, '#62C79B');
    const pulse = t >= 685.79;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Record · Follow · Close</div>
        <div class="label c-ivory" style="margin-top:8px;">Marked off only when realised</div>
      </div>
    </div>`;
    return;
  }
  // N066 (688.94 - 697.80)
  if (t < 697.802) {
    const sc = A.camScale(t, 688.942, 697.802, 1.028);
    A.setNote("Replaced XOS", 1, '#E8B05C');
    const rhs = t >= 693.37;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-slate' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-slate">Old: XOS</div>
        <div class="label c-ivory" style="margin-top:8px;">Paper outstanding returns</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">Now: EDPMS</div>
        <div class="label c-ivory" style="margin-top:8px;">Online tracking</div>
      </div>
    </div>`;
    return;
  }
  // N067 (697.80 - 709.70)
  if (t < 709.702) {
    const sc = A.camScale(t, 697.802, 709.702, 1.028);
    A.setNote("Small Exports", 1, '#62C79B');
    const pulse = t >= 703.75;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Up to ₹10 Lakh</div>
        <div class="label c-ivory" style="margin-top:8px;">Close on exporter declaration</div>
      </div>
    </div>`;
    return;
  }
  // N068 (709.70 - 724.30)
  if (t < 724.302) {
    const sc = A.camScale(t, 709.702, 724.302, 1.028);
    A.qaCard(stage, sc, "Short Payment", "$100k paid on $120k — self write-off?", '', false);
    return;
  }
  // N069 (724.30 - 733.38)
  if (t < 733.382) {
    const sc = A.camScale(t, 724.302, 733.382, 1.028);
    A.setNote("Value Reduction", 1, '#62C79B');
    const pulse = t >= 728.84;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Ask AD Bank to Reduce</div>
        <div class="label c-ivory" style="margin-top:8px;">Reasoned request · bank approves</div>
      </div>
    </div>`;
    return;
  }
  // N069a (733.38 - 741.50)
  if (t < 741.502) {
    const sc = A.camScale(t, 733.382, 741.502, 1.028);
    A.setNote("Above ₹10L", 1, '#E8B05C');
    const rhs = t >= 737.44;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">≤ ₹10 Lakh</div>
        <div class="label c-ivory" style="margin-top:8px;">Exporter word enough</div>
      </div>
      <div class="card-box ${rhs ? 'hi-amber' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-amber">> ₹10 Lakh</div>
        <div class="label c-ivory" style="margin-top:8px;">AD bank approval needed</div>
      </div>
    </div>`;
    return;
  }
  // N070 (741.50 - 749.42)
  if (t < 749.422) {
    const sc = A.camScale(t, 741.502, 749.422, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Old Rule", 1, '#E67A68');
    const pulse = t >= 745.46;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">5% / 10% Write-Off ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Superseded 2026</div>
      </div>
    </div>`;
    return;
  }
  // N070b (749.42 - 763.68)
  if (t < 763.682) {
    const sc = A.camScale(t, 749.422, 763.682, 1.028);
    A.setNote("New Rule", 1, '#E8B05C');
    const rhs = t >= 756.55;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">Old 5%/10% ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Write-off caps</div>
      </div>
      <div class="card-box ${rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">2026 ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank decides</div>
      </div>
    </div>`;
    return;
  }
  // N070a (763.68 - 786.48)
  if (t < 786.482) {
    const sc = A.camScale(t, 763.682, 786.482, 1.028);
    A.setNote("₹10 Lakh × 3", 1, '#E8B05C');
    const pulse = t >= 775.08;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">₹10L on Her Word × 3</div>
        <div class="label c-ivory" style="margin-top:8px;">Services · Closure · Reduction</div>
      </div>
    </div>`;
    return;
  }
  // N071 (786.48 - 796.66)
  if (t < 796.662) {
    const sc = A.camScale(t, 786.482, 796.662, 1.028);
    A.qaCard(stage, sc, "Set-Off?", "Owes Hamburg's sister firm — cancel out?", '', false);
    return;
  }
  // N072 (796.66 - 806.04)
  if (t < 806.042) {
    const sc = A.camScale(t, 796.662, 806.042, 1.028);
    A.setNote("Set-Off Allowed", 1, '#62C79B');
    const pulse = t >= 801.35;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Yes · Same or Group</div>
        <div class="label c-ivory" style="margin-top:8px;">Within realisation period</div>
      </div>
    </div>`;
    return;
  }
  // N072a (806.04 - 819.90)
  if (t < 819.902) {
    const sc = A.camScale(t, 806.042, 819.902, 1.028);
    A.setNote("Goods vs Services", 1, '#62C79B');
    const pulse = t >= 812.97;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Goods ↔ Services ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Shirts vs design invoice allowed</div>
      </div>
    </div>`;
    return;
  }
  // N072b (819.90 - 830.28)
  if (t < 830.282) {
    const sc = A.camScale(t, 819.902, 830.282, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Set-Off Traps", 1, '#E67A68');
    const pulse = t >= 825.09;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">Both Bans Are False</div>
        <div class="label c-ivory" style="margin-top:8px;">Group & goods↔services allowed</div>
      </div>
    </div>`;
    return;
  }
  // N074 (830.28 - 842.36)
  if (t < 842.362) {
    const sc = A.camScale(t, 830.282, 842.362, 1.028);
    A.qaCard(stage, sc, "1 Year Overdue", "Unpaid > 1 year — what happens next?", '', false);
    return;
  }
  // N075 (842.36 - 852.62)
  if (t < 852.622) {
    const sc = A.camScale(t, 842.362, 852.622, 1.028);
    A.setNote("Self-Acting Rule", 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.trailSVG({ active: 5, doneCount: 3, warn: true, title: "> 1 Yr Overdue", sub: "Full advance or Irrevocable LC" })}
    </div>`;
    return;
  }
  // N076 (852.62 - 860.56)
  if (t < 860.562) {
    const sc = A.camScale(t, 852.622, 860.562, 1.028);
    A.setNote("Old Caution List", 1, '#E8B05C');
    const pulse = t >= 856.59;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-amber">Pre-30 Sep 2026 List</div>
        <div class="label c-ivory" style="margin-top:8px;">Stay on list until removed</div>
      </div>
    </div>`;
    return;
  }
  // N077 (860.56 - 871.10)
  if (t < 871.102) {
    const sc = A.camScale(t, 860.562, 871.102, 1.028);
    A.qaCard(stage, sc, "Check 1", "Manual EDF — days to enter EDPMS?", '', false);
    return;
  }
  // N078a answer (871.10 - 872.70)
  if (t < 872.702) {
    const sc = A.camScale(t, 871.102, 872.702, 1.020);
    A.setNote("Check 1 ✓", 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">5 Working Days ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Manual & services EDFs</div>
      </div>
    </div>`;
    return;
  }
  // N078 (872.70 - 883.96)
  if (t < 883.962) {
    const sc = A.camScale(t, 872.702, 883.962, 1.028);
    A.qaCard(stage, sc, "Check 2", "Set-off vs sister firm inside 9m?", '', false);
    return;
  }
  // N079 (883.96 - 895.28)
  if (t < 895.282) {
    const sc = A.camScale(t, 883.962, 895.282, 1.028);
    A.setNote("Allowed ✓", 1, '#62C79B');
    const pulse = t >= 889.62;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-sage' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-sage">Yes · Group & Associates</div>
        <div class="label c-ivory" style="margin-top:8px;">EDPMS stays open till closed</div>
      </div>
    </div>`;
    return;
  }
  // N050a (895.28 - 912.54)
  if (t < 912.542) {
    const sc = A.camScale(t, 895.282, 912.542, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Not Realisation", 1, '#E67A68');
    const pulse = t >= 903.91;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${pulse ? 'hi-coral' : ''}" style="width:940px;text-align:center;">
        <div class="hero c-coral">No DGFT Licence Surrender</div>
        <div class="label c-ivory" style="margin-top:8px;">Realisation is RBI + AD bank</div>
      </div>
    </div>`;
    return;
  }
  // N050b (912.54 - 934.92)
  if (t < 934.920) {
    const sc = A.camScale(t, 912.542, 934.920, 1.028);
    A.setDock([{ text: "TRAP", tone: 'amber' }]);
    A.setNote("Exam Trap", 1, '#E8B05C');
    const rhs = t >= 923.73;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box ${!rhs ? 'hi-sage' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-sage">RBI + Bank</div>
        <div class="label c-ivory" style="margin-top:8px;">Closes EDPMS</div>
      </div>
      <div class="card-box ${rhs ? 'hi-coral' : ''}" style="width:455px;text-align:center;">
        <div class="keyline c-coral">DGFT ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">Not realisation</div>
      </div>
    </div>`;
    return;
  }
};
