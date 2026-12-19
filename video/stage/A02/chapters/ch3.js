// CH 3 · TIME, RULES & CASE (871.82 – 1231.58)
(function() {
  const A = window.A02;

  function nostroClockSVG(isBill) {
    return `<svg width="320" height="165" viewBox="0 0 320 165" style="flex-shrink:0;">
      <rect x="14" y="20" width="132" height="126" rx="14" fill="#18222C" stroke="${!isBill ? '#62C79B' : '#324150'}" stroke-width="3"/>
      <circle cx="80" cy="83" r="30" fill="none" stroke="#62C79B" stroke-width="4"/>
      <polyline points="68,83 78,93 96,72" fill="none" stroke="#62C79B" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="174" y="20" width="132" height="126" rx="14" fill="#18222C" stroke="${isBill ? '#E67A68' : '#324150'}" stroke-width="3"/>
      <circle cx="240" cy="83" r="30" fill="none" stroke="#E67A68" stroke-width="4"/>
      <polyline points="240,65 240,83 254,91" fill="none" stroke="#E8B05C" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`;
  }

  A.renderers[3] = function(t, stage) {
    // 1) N051 - N055 (871.82 - 920.90): Why TT beats Bill (HOLD 881.17-885.17)
    if (t < 920.90) {
      const sc = A.camScale(t, 871.82, 920.90, 1.025);
      const ans = t >= 885.34;
      if (!ans) {
        const q2 = t >= 877.96;
        A.setNote('Opening Question', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${q2 ? 'hi-amber' : ''}" style="width:860px;text-align:center;">
            <div class="hero c-ivory">Why Does TT Beat Bill?</div>
            <div class="label c-slate" style="margin-top:10px;">Your call</div>
          </div>
        </div>`;
      } else if (t < 904.26) {
        const bill = t >= 894.26;
        const wait = t >= 899.50;
        A.setNote(bill ? 'Bill = Bank Waits' : 'TT = Instant', 1, bill ? '#E67A68' : '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          ${nostroClockSVG(bill)}
          <div class="card-box ${bill ? (wait ? 'hi-coral' : 'hi-amber') : 'hi-sage'}" style="width:520px;text-align:center;">
            <div class="keyline c-ivory">${bill ? 'Rupees Out · Dollars Later' : 'Both Move Today'}</div>
          </div>
        </div>`;
      } else {
        const lock = t >= 912.92;
        A.setNote('Locked Rule', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${lock ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
            <div class="hero c-amber">Bank Pays First</div>
            <div class="keyline c-ivory" style="margin-top:10px;">Wider Margin + Interest</div>
          </div>
        </div>`;
      }
      return;
    }

    // 2) N056 - N059 (920.90 - 984.14): RBI Oct 2026 Inward Rules + Reconcile Hourly + FEDAI 2 Working Days (HOLD 981.07-984.07)
    if (t < 984.14) {
      const sc = A.camScale(t, 920.90, 984.14, 1.025);
      if (t < 959.04) {
        const r1 = t >= 927.38;
        const r2 = t >= 940.16;
        const r2b = t >= 946.00;
        const r3 = t >= 951.24;
        A.setNote('RBI · Oct 2026', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box ${r1 && !r2 ? 'hi-amber' : ''}" style="width:880px;padding:12px 24px;display:flex;justify-content:space-between;">
            <span class="label c-amber">Inform</span><span class="label c-ivory">At Once</span>
          </div>
          <div class="card-box ${r2 && !r3 ? (r2b ? 'hi-sage' : 'hi-amber') : ''}" style="width:880px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${r2 ? 1 : 0.45};">
            <span class="label c-sage">Reconcile</span><span class="label c-ivory">Hourly</span>
          </div>
          <div class="card-box ${r3 ? 'hi-sage' : ''}" style="width:880px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${r3 ? 1 : 0.45};">
            <span class="label c-sage">Credit</span><span class="label c-ivory">Same Day</span>
          </div>
        </div>`;
      } else {
        const late = t >= 971.84;
        const exch = t >= 976.50;
        A.setNote('FEDAI Export Collection', 1, late ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${!late ? 'hi-amber' : ''}" style="width:880px;text-align:center;">
            <div class="hero c-amber">Within 2 Working Days</div>
            <div class="label c-slate" style="margin-top:8px;">Nostro credit</div>
          </div>
          <div class="card-box ${late ? (exch ? 'hi-coral' : 'hi-amber') : ''}" style="width:880px;text-align:center;opacity:${late ? 1 : 0.45};">
            <div class="keyline c-coral">Late → Interest + FX Loss</div>
          </div>
        </div>`;
      }
      return;
    }

    // 3) N059a - N059c (984.14 - 1055.16): Mr. Rao $40,000 Case Data + Step 1 (HOLDS 1019.24, 1029.87)
    if (t < 1055.16) {
      const sc = A.camScale(t, 984.14, 1055.16, 1.025);
      if (t < 1022.24) {
        const q2 = t >= 1001.98;
        const q3 = t >= 1010.86;
        A.setNote('Mr. Rao Case', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box ${!q2 ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;">
            <span class="label c-amber">In Nostro</span><span class="label c-ivory">$40,000</span>
          </div>
          <div class="card-box ${q2 && !q3 ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${q2 ? 1 : 0.45};">
            <span class="label c-slate">Spot</span><span class="label c-ivory">84.2000 / 84.2400</span>
          </div>
          <div class="card-box ${q3 ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${q3 ? 1 : 0.45};">
            <span class="label c-slate">Margins</span><span class="label c-ivory">TT 0.10% · Bill 0.20%</span>
          </div>
        </div>`;
      } else if (t < 1034.86) {
        // Step 1 Question & Hold (neutral cards!)
        A.qaCard(stage, sc, 'Step 1 · Rate & Base', 'Which rate & which base quote?', '', false, 'sage');
      } else {
        const tt = t >= 1042.74;
        const base = t >= 1044.98;
        const dist = t >= 1049.50;
        A.setNote('Step 1 · Answer', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${tt && !base ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
            <div class="hero c-sage">TT Buying · 84.2000</div>
          </div>
          <div class="card-box ${dist ? 'hi-coral' : ''}" style="width:880px;text-align:center;opacity:${base ? 1 : 0.45};">
            <span class="strike-wrap keyline c-slate">84.2400 & Bill 0.20%${A.strikeSVG(dist ? A.tw(t, 1049.50, 0.4) : 0)}</span>
          </div>
        </div>`;
      }
      return;
    }

    // 4) N059d - N059e (1055.16 - 1135.14): Step 2 Calculator ($40,000 × 84.1158 = ₹33,64,632) (HOLD 1085.64-1100.64)
    if (t < 1135.14) {
      const sc = A.camScale(t, 1055.16, 1135.14, 1.025);
      if (t < 1100.64) {
        const mult = t >= 1072.16;
        const holdMid = t >= 1091.00;
        A.setNote('Step 2', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML(mult ? '84.2000 × 0.999' : '84.2000', mult ? '=' : '×')}
          <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
            <div class="card-box ${!mult ? 'hi-amber' : ''}" style="text-align:center;">
              <div class="keyline c-ivory">84.2000 − 0.10%</div>
            </div>
            <div class="card-box ${mult ? (holdMid ? 'hi-amber' : '') : ''}" style="text-align:center;">
              <div class="keyline c-amber">${mult ? '× 0.999 · then × 40,000' : 'Find rate & ₹ payout'}</div>
            </div>
          </div>
        </div>`;
      } else {
        const r2 = t >= 1115.10;
        const r3 = t >= 1125.28;
        const lcd = r3 ? '3364632' : r2 ? '84.1158' : '0.0842';
        A.setNote('Step 2', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML(lcd, '=')}
          <div class="scene-col" style="gap:12px;width:560px;align-items:stretch;">
            <div class="card-box ${!r2 ? 'hi-amber' : ''}" style="padding:14px 22px;text-align:center;opacity:${r2 ? 0.55 : 1};">
              <div class="label c-slate">Margin: 0.0842</div>
            </div>
            <div class="card-box ${r2 && !r3 ? 'hi-sage' : ''}" style="padding:14px 22px;text-align:center;opacity:${r2 ? (r3 ? 0.65 : 1) : 0.4};">
              <div class="keyline c-sage">TT Buy = 84.1158</div>
            </div>
            <div class="card-box ${r3 ? 'hi-sage' : ''}" style="padding:14px 22px;text-align:center;opacity:${r3 ? 1 : 0.35};">
              <div class="hero c-sage">₹33,64,632</div>
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // 5) N059f - N059g - N055b (1135.14 - 1231.58): Step 3 RTGS Delay Comp (₹2,212.36) + Jun 2025 Exam Mention
    const sc = A.camScale(t, 1135.14, 1231.58, 1.025);
    if (t < 1189.64) {
      const delay = t >= 1150.70;
      const ask = t >= 1163.62;
      const holdMid = t >= 1179.00;
      A.setNote('Step 3 · RTGS Delay', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box ${!delay ? 'hi-amber' : ''}" style="width:900px;display:flex;justify-content:space-between;">
          <span class="keyline c-ivory">RTGS Payout</span><span class="keyline c-amber">₹33,64,632</span>
        </div>
        <div class="card-box ${delay && !ask ? 'hi-amber' : ''}" style="width:900px;display:flex;justify-content:space-between;opacity:${delay ? 1 : 0.45};">
          <span class="keyline c-ivory">Delay · Repo · Year</span><span class="keyline c-ivory">3d · 6% · 365</span>
        </div>
        <div class="card-box ${ask ? (holdMid ? 'hi-amber' : '') : ''}" style="width:900px;text-align:center;opacity:${ask ? 1 : 0.4};">
          <div class="keyline c-amber">Automatic Compensation = ?</div>
        </div>
      </div>`;
    } else if (t < 1219.34) {
      const calc = t >= 1197.14;
      const fin = t >= 1209.50;
      A.setNote('Step 3', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${A.calcHTML(fin ? '2212.36' : calc ? '×0.08×3÷365' : '6 + 2 = 8%', '=')}
        <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
          <div class="card-box ${!calc ? 'hi-amber' : ''}" style="text-align:center;opacity:${fin ? 0.6 : 1};">
            <div class="keyline c-amber">Repo 6% + 2% = 8%</div>
          </div>
          <div class="card-box ${fin ? 'hi-sage' : calc ? 'hi-amber' : ''}" style="text-align:center;opacity:${calc ? 1 : 0.45};">
            <div class="hero c-sage">${fin ? '₹2,212.36' : '× 0.08 × 3 ÷ 365'}</div>
            ${fin ? `<div class="label c-slate" style="margin-top:6px;">Credited automatically</div>` : ''}
          </div>
        </div>
      </div>`;
    } else {
      const dir = t >= 1224.82;
      A.setNote('Buy Low · Subtract', 1, '#62C79B');
      A.setDock([{ text: 'EXAM · JUN 2025', tone: 'amber', op: A.tw(t, 1219.34, 0.4) }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${dir ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
          <div class="keyline c-sage">Bank Buys → Lower</div>
          <div class="label c-ivory" style="margin-top:10px;">Subtract Margin</div>
        </div>
      </div>`;
    }
  };
})();
