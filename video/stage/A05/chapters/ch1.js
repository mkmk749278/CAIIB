// Chapter 1: Dates, Holidays & OTC (0.00 - 222.54)
window.A05.renderers[1] = function(t, stage) {
  const A = window.A05;
  const sc = A.camScale(t, 0, 222.54, 1.028);

  // Pre-speech opening card (0.00 - 0.50)
  if (t < 0.50) {
    A.setNote('CAIIB · Bank Financial Management', 1, '#9BAAB8');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:96px;height:96px;object-fit:contain;" />
      <div class="hero c-amber">Forward Rates</div>
      <div class="label c-ivory">OfficerOS</div>
    </div>`;
    return;
  }

  // N001 (0.50 - 14.14): Coimbatore importer
  if (t < 14.14) {
    A.setNote('Coimbatore Importer', A.tw(t, 0.50, 0.5), '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">$50,000</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Due ~2 Months · Date Unfixed</div>
      </div>
      <div class="label c-coral" style="opacity:${A.tw(t, 9.5, 0.4)}">Rupee May Fall</div>
    </div>`;
    return;
  }

  // N002 (14.14 - 28.42): Forward rates + 7/7 cycles
  if (t < 28.42) {
    A.setNote('Money That Moves Later', 1, '#E8B05C');
    A.setDock(t >= 23.5 ? [{ text: '7 / 7 Exam Cycles', tone: 'sage', op: A.tw(t, 23.5, 0.4) }] : []);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">Forward Rates</div>
        <div class="keyline c-ivory" style="margin-top:10px;opacity:${A.tw(t, 18.5, 0.4)}">Why USD Dearer Later?</div>
      </div>
    </div>`;
    return;
  }

  // N003 (28.42 - 31.48): Keep importer on board
  if (t < 31.48) {
    A.setNote('Keep On Board', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:860px;text-align:center;">
        <div class="keyline c-sage">Coimbatore Importer</div>
        <div class="hero c-ivory" style="margin-top:8px;">$50,000 · 2 Months</div>
      </div>
    </div>`;
    return;
  }

  // N004 + HOLD (31.48 - 41.70): Wait & hope vs Fix today?
  if (t < 41.70) {
    A.setNote('Your Call', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:420px;text-align:center;">
        <div class="keyline c-coral">Wait &amp; Hope</div>
      </div>
      <div class="card-box hi-sage" style="width:420px;text-align:center;">
        <div class="keyline c-sage">Fix Today</div>
      </div>
    </div>`;
    return;
  }

  // N005 (41.70 - 47.10): Exact forward rate by end
  if (t < 47.10) {
    A.setNote('Class Goal', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">Exact Forward Rate</div>
        <div class="label c-ivory" style="margin-top:10px;">Quoted By Class End</div>
      </div>
    </div>`;
    return;
  }

  // N006 (47.10 - 55.68): Two dates
  if (t < 55.68) {
    A.setNote('Two Forex Dates', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box" style="width:420px;text-align:center;">
        <div class="keyline c-ivory">Deal Date</div>
        <div class="label c-slate" style="margin-top:8px;">Agreed</div>
      </div>
      <div class="card-box hi-amber" style="width:420px;text-align:center;opacity:${A.tw(t, 50.5, 0.4)}">
        <div class="keyline c-amber">Value Date</div>
        <div class="label c-ivory" style="margin-top:8px;">Money Moves</div>
      </div>
    </div>`;
    return;
  }

  // N007 (55.68 - 64.08): Cash & Tom
  if (t < 64.08) {
    A.setNote('Value Dates', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:860px;display:flex;justify-content:space-between;align-items:center;">
        <div class="keyline c-amber">Cash / Ready</div>
        <div class="keyline c-ivory">Same Day</div>
      </div>
      <div class="card-box" style="width:860px;display:flex;justify-content:space-between;align-items:center;opacity:${A.tw(t, 59.5, 0.4)}">
        <div class="keyline c-amber">Tom</div>
        <div class="keyline c-ivory">Next Working Day</div>
      </div>
    </div>`;
    return;
  }

  // N008 (64.08 - 69.94): Spot
  if (t < 69.94) {
    A.setNote('Market Normal Date', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="hero c-sage">Spot</div>
        <div class="keyline c-ivory" style="margin-top:8px;">2nd Working Day</div>
      </div>
    </div>`;
    return;
  }

  // N009 + HOLD (69.94 - 84.48): Thu 3 Dec -> Spot = ?
  if (t < 84.48) {
    A.setNote('Calendar Check', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">Deal: Thu 3 Dec</div>
        <div class="hero c-amber" style="margin-top:10px;">Spot = ?</div>
      </div>
      <div class="label c-coral" style="opacity:${A.tw(t, 75.5, 0.4)}">Saturday Not Working Day</div>
    </div>`;
    return;
  }

  // N010 (84.48 - 92.88): Mon 7 Dec reveal
  if (t < 92.88) {
    A.setNote('Spot Date', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">Mon 7 Dec</div>
      </div>
      <div class="scene-row" style="gap:16px;">
        <div class="card-box" style="padding:14px 24px;"><div class="label c-ivory">Fri · Day 1</div></div>
        <div class="card-box hi-coral" style="padding:14px 24px;"><div class="label c-coral">Sat–Sun · Skip</div></div>
        <div class="card-box hi-sage" style="padding:14px 24px;"><div class="label c-sage">Mon · Day 2</div></div>
      </div>
    </div>`;
    return;
  }

  // N010a (92.88 - 112.54): Holiday chain + ignore EU
  if (t < 112.54) {
    A.setNote('Holiday Trap', 1, '#E67A68');
    const showTrap = t >= 102.0;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-amber">India + Weekend + US</div>
        <div class="label c-ivory" style="margin-top:8px;">Holidays Chain Forward</div>
      </div>
      ${showTrap ? `<div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="keyline c-coral"><span class="strike-wrap">EU Holiday${A.strikeSVG(A.tw(t, 103.5, 0.45))}</span> · Ignore</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N011 (112.54 - 119.98): Forward counts from spot
  if (t < 119.98) {
    A.setNote('Forward Start Date', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">Count From Spot</div>
        <div class="label c-coral" style="margin-top:10px;opacity:${A.tw(t, 117.0, 0.4)}"><span class="strike-wrap">Deal Date${A.strikeSVG(A.tw(t, 117.5, 0.4))}</span></div>
      </div>
    </div>`;
    return;
  }

  // N012 (119.98 - 125.48): 7 Dec -> 7 Jan
  if (t < 125.48) {
    A.setNote('1-Month Forward', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:380px;text-align:center;">
        <div class="label c-slate">Spot</div>
        <div class="keyline c-ivory" style="margin-top:6px;">7 Dec</div>
      </div>
      <div class="hero c-amber">→</div>
      <div class="card-box hi-sage" style="width:380px;text-align:center;">
        <div class="label c-sage">1M Forward</div>
        <div class="keyline c-sage" style="margin-top:6px;">7 Jan</div>
      </div>
    </div>`;
    return;
  }

  // N013 (125.48 - 143.68): Known pulls back, sudden pushes forward
  if (t < 143.68) {
    A.setNote('Holiday Rule', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hand-big c-amber">Known Pulls Back</div>
        ${A.underlineSVG(A.tw(t, 129.0, 0.5), '#E8B05C', 420)}
        <div class="label c-ivory" style="margin-top:4px;opacity:${A.tw(t, 132.5, 0.4)}">Day Before</div>
      </div>
      <div class="card-box hi-sage" style="width:920px;text-align:center;opacity:${A.tw(t, 138.0, 0.4)}">
        <div class="hand-big c-sage">Sudden Pushes Forward</div>
      </div>
    </div>`;
    return;
  }

  // N013a (143.68 - 152.08): Applies to fixed + option last date
  if (t < 152.08) {
    A.setNote('Applies To Both', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:430px;text-align:center;">
        <div class="keyline c-amber">Fixed Delivery</div>
      </div>
      <div class="card-box hi-sage" style="width:430px;text-align:center;">
        <div class="keyline c-sage">Option Last Date</div>
      </div>
    </div>`;
    return;
  }

  // N014 (152.08 - 157.86): OTC forward
  if (t < 157.86) {
    A.setNote('Bank Forward', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-amber">OTC</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Any Amount · Any Date</div>
      </div>
    </div>`;
    return;
  }

  // N015 (157.86 - 167.48): OTC vs Exchange Future
  if (t < 167.48) {
    A.setNote('Forward vs Future', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box" style="width:430px;text-align:center;">
        <div class="keyline c-amber">Forward · OTC</div>
        <div class="label c-ivory" style="margin-top:10px;">Custom</div>
      </div>
      <div class="card-box hi-sage" style="width:430px;text-align:center;">
        <div class="keyline c-sage">Future · Exchange</div>
        <div class="label c-ivory" style="margin-top:10px;">Margin · Clearing Corp</div>
      </div>
    </div>`;
    return;
  }

  // N016 + HOLD (167.48 - 176.78): Q1 Spot is which day?
  if (t < 176.78) {
    A.qaCard(stage, sc, 'Quick Check 1', 'Spot = Which Day?', '', false);
    return;
  }

  // N017 + HOLD (176.78 - 187.38): A1 then Q2
  if (t < 187.38) {
    if (t < 178.9) {
      A.qaCard(stage, sc, 'Quick Check 1', 'Spot = Which Day?', '2nd Working Day', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Quick Check 2', 'Known Holiday: Earlier or Later?', '', false);
    }
    return;
  }

  // N018 + HOLD (187.38 - 203.00): A2 then Q3
  if (t < 203.00) {
    if (t < 192.6) {
      A.qaCard(stage, sc, 'Quick Check 2', 'Known Holiday?', 'Earlier · Day Before', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Quick Check 3', '1M Forward Counts From?', '', false);
    }
    return;
  }

  // N019 (203.00 - 212.78): A3 + Board recap
  if (t < 212.78) {
    A.setNote('Board Recap', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="keyline c-sage">Spot = 2nd Day</div>
      </div>
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-amber">Count From Spot</div>
      </div>
      <div class="card-box" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Known Back · Sudden Fwd</div>
      </div>
    </div>`;
    return;
  }

  // N020 + HOLD (212.78 - 222.54): Q4 Bank forward OTC or Exchange?
  A.qaCard(stage, sc, 'Quick Check 4', 'Bank Forward: Exchange or OTC?', '', false);
};
