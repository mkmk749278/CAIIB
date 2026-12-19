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
        A.setNote('Mr. Rao Case', 1, '#E8B05C');
        A.setDock([]);
        if (t < 990.00) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:860px;text-align:center;">
              <div class="label c-amber">EXPORT REMITTANCE</div>
              <div class="hero c-ivory" style="margin-top:8px;">Mr. Rao · $40,000</div>
            </div>
          </div>`;
        } else if (t < 995.50) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:920px;padding:14px 24px;display:flex;justify-content:space-between;">
              <span class="label c-amber">Already In Nostro</span><span class="keyline c-ivory">$40,000</span>
            </div>
          </div>`;
        } else if (t < 1001.98) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
            <div class="card-box" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:0.55;">
              <span class="label c-amber">In Nostro</span><span class="label c-ivory">$40,000</span>
            </div>
            <div class="card-box hi-amber" style="width:920px;padding:14px 24px;display:flex;justify-content:space-between;">
              <span class="label c-amber">Interbank Spot</span><span class="keyline c-ivory">84.2000 / 84.2400</span>
            </div>
          </div>`;
        } else if (t < 1010.86) {
          const m2 = t >= 1006.50;
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
            <div class="card-box" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:0.5;">
              <span class="label c-slate">In Nostro</span><span class="label c-ivory">$40,000</span>
            </div>
            <div class="card-box ${!m2 ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${m2 ? 0.55 : 1};">
              <span class="label c-slate">Spot</span><span class="label c-ivory">84.2000 / 84.2400</span>
            </div>
            ${m2 ? `<div class="card-box hi-amber" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;">
              <span class="label c-amber">TT Margin</span><span class="label c-ivory">0.10%</span>
            </div>` : ''}
          </div>`;
        } else {
          const all4 = t >= 1015.50;
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
            <div class="card-box ${all4 ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${all4 ? 1 : 0.55};">
              <span class="label c-amber">In Nostro</span><span class="label c-ivory">$40,000</span>
            </div>
            <div class="card-box" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${all4 ? 1 : 0.55};">
              <span class="label c-slate">Spot</span><span class="label c-ivory">84.2000 / 84.2400</span>
            </div>
            <div class="card-box ${!all4 ? 'hi-amber' : ''}" style="width:920px;padding:12px 24px;display:flex;justify-content:space-between;">
              <span class="label c-slate">Margins</span><span class="label c-ivory">TT 0.10% · Bill 0.20%</span>
            </div>
          </div>`;
        }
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
        A.setNote('Step 2', 1, '#E8B05C');
        A.setDock([]);
        if (t < 1060.50) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:860px;text-align:center;">
              <div class="label c-amber">STEP 2 · RATE & PAYOUT</div>
              <div class="hero c-ivory" style="margin-top:8px;">84.2000 − 0.10%</div>
            </div>
          </div>`;
        } else if (t < 1066.00) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('84.2000', '−')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box hi-amber" style="text-align:center;">
                <div class="keyline c-ivory">84.2000 − 0.10%</div>
              </div>
              <div class="card-box" style="text-align:center;opacity:0.55;">
                <div class="label c-slate">Find TT Buying Rate</div>
              </div>
            </div>
          </div>`;
        } else if (t < 1072.16) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('84.2000 × 0.001', '×')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box" style="text-align:center;opacity:0.55;">
                <div class="keyline c-ivory">84.2000 − 0.10%</div>
              </div>
              <div class="card-box hi-amber" style="text-align:center;">
                <div class="keyline c-amber">0.10% = 0.001</div>
              </div>
            </div>
          </div>`;
        } else if (t < 1078.00) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('84.2000 × 0.999', '=')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box hi-amber" style="text-align:center;">
                <div class="keyline c-amber">Shortcut: × 0.999</div>
              </div>
              <div class="card-box" style="text-align:center;">
                <div class="keyline c-ivory">Then × $40,000</div>
              </div>
            </div>
          </div>`;
        } else if (t < 1081.80) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:880px;text-align:center;">
              <div class="label c-amber">TWO KEYS ON CALCULATOR</div>
              <div class="hero c-ivory" style="margin-top:8px;">84.2000 × 0.999</div>
            </div>
          </div>`;
        } else if (t < 1085.64) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box" style="width:430px;text-align:center;opacity:0.55;">
              <div class="label c-slate">1 · RATE</div>
              <div class="keyline c-ivory" style="margin-top:8px;">84.2000 × 0.999</div>
            </div>
            <div class="card-box hi-amber" style="width:430px;text-align:center;">
              <div class="label c-amber">2 · PAYOUT</div>
              <div class="keyline c-amber" style="margin-top:8px;">× $40,000 = ₹ ?</div>
            </div>
          </div>`;
        } else {
          const p = t < 1090.50 ? 0 : t < 1095.50 ? 1 : 2;
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML(p === 0 ? '84.2000 × 0.999' : p === 1 ? 'RATE × 40000' : '₹ PAYOUT = ?', '=')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box ${p === 0 ? 'hi-amber' : ''}" style="text-align:center;opacity:${p === 0 ? 1 : 0.45};">
                <div class="keyline c-ivory">1) 84.2000 × 0.999</div>
              </div>
              <div class="card-box ${p === 1 ? 'hi-amber' : ''}" style="text-align:center;opacity:${p === 1 ? 1 : 0.45};">
                <div class="keyline c-ivory">2) Rate × 40,000</div>
              </div>
              <div class="card-box ${p === 2 ? 'hi-amber' : ''}" style="text-align:center;opacity:${p === 2 ? 1 : 0.45};">
                <div class="keyline c-amber">3) Final ₹ Payout = ?</div>
              </div>
            </div>
          </div>`;
        }
      } else {
        A.setNote('Step 2', 1, '#62C79B');
        A.setDock([]);
        if (t < 1105.50) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('0.0842', '=')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box hi-amber" style="text-align:center;">
                <div class="label c-amber">MARGIN</div>
                <div class="hero c-ivory" style="margin-top:6px;">0.0842</div>
              </div>
            </div>
          </div>`;
        } else if (t < 1110.50) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:860px;text-align:center;">
              <div class="keyline c-ivory">84.2000 − 0.0842</div>
              <div class="label c-slate" style="margin-top:8px;">Subtract buying margin</div>
            </div>
          </div>`;
        } else if (t < 1115.10) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('84.2000 − 0.0842', '−')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box" style="text-align:center;opacity:0.55;">
                <div class="label c-slate">Margin: 0.0842</div>
              </div>
              <div class="card-box hi-sage" style="text-align:center;">
                <div class="keyline c-sage">Bank Buys Lower</div>
              </div>
            </div>
          </div>`;
        } else if (t < 1120.50) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('84.1158', '=')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box hi-sage" style="text-align:center;">
                <div class="label c-sage">TT BUYING RATE</div>
                <div class="hero c-sage" style="margin-top:6px;">84.1158</div>
              </div>
            </div>
          </div>`;
        } else if (t < 1125.28) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:880px;text-align:center;">
              <div class="hero c-ivory">84.1158 × $40,000</div>
              <div class="label c-amber" style="margin-top:8px;">Multiply by remittance</div>
            </div>
          </div>`;
        } else if (t < 1130.50) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
            ${A.calcHTML('3364632', '=')}
            <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
              <div class="card-box" style="text-align:center;opacity:0.55;">
                <div class="label c-sage">TT Buy = 84.1158</div>
              </div>
              <div class="card-box hi-sage" style="text-align:center;">
                <div class="hero c-sage">₹33,64,632</div>
              </div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-sage" style="width:900px;text-align:center;">
              <div class="hero c-sage">₹33,64,632</div>
              <div class="label c-ivory" style="margin-top:8px;">$40,000 × 84.1158 · Step 2 Done</div>
            </div>
          </div>`;
        }
      }
      return;
    }

    // 5) N059f - N059g - N055b (1135.14 - 1231.58): Step 3 RTGS Delay Comp (₹2,212.36) + Jun 2025 Exam Mention
    const sc = A.camScale(t, 1135.14, 1231.58, 1.025);
    if (t < 1189.64) {
      A.setNote('Step 3 · RTGS Delay', 1, '#E8B05C');
      A.setDock([]);
      if (t < 1140.50) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:880px;text-align:center;">
            <div class="label c-amber">RTGS PAYOUT</div>
            <div class="hero c-ivory" style="margin-top:8px;">₹33,64,632</div>
          </div>
        </div>`;
      } else if (t < 1145.50) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box" style="width:430px;text-align:center;opacity:0.55;">
            <div class="label c-slate">PAYOUT</div>
            <div class="keyline c-ivory" style="margin-top:8px;">₹33,64,632</div>
          </div>
          <div class="card-box hi-coral" style="width:430px;text-align:center;">
            <div class="label c-coral">DELAYED</div>
            <div class="hero c-coral" style="margin-top:8px;">3 Days</div>
          </div>
        </div>`;
      } else if (t < 1150.70) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:430px;text-align:center;">
            <div class="label c-amber">REPO RATE</div>
            <div class="hero c-ivory" style="margin-top:8px;">6%</div>
          </div>
          <div class="card-box" style="width:430px;text-align:center;">
            <div class="label c-slate">DELAY</div>
            <div class="hero c-ivory" style="margin-top:8px;">3 Days</div>
          </div>
        </div>`;
      } else if (t < 1156.00) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box" style="width:900px;display:flex;justify-content:space-between;opacity:0.6;">
            <span class="keyline c-ivory">RTGS Payout</span><span class="keyline c-amber">₹33,64,632</span>
          </div>
          <div class="card-box hi-amber" style="width:900px;display:flex;justify-content:space-between;">
            <span class="keyline c-ivory">Delay · Repo · Year</span><span class="keyline c-amber">3d · 6% · 365</span>
          </div>
        </div>`;
      } else if (t < 1163.62) {
        const hiRule = t >= 1160.00;
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${hiRule ? 'hi-amber' : ''}" style="width:880px;text-align:center;">
            <div class="label c-amber">RBI RTGS RULE</div>
            <div class="hero c-ivory" style="margin-top:8px;">Repo + 2% · Automatic</div>
          </div>
        </div>`;
      } else if (t < 1169.00) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box" style="width:900px;display:flex;justify-content:space-between;opacity:0.55;">
            <span class="keyline c-ivory">₹33,64,632</span><span class="keyline c-ivory">3d · 6% · 365</span>
          </div>
          <div class="card-box hi-amber" style="width:900px;text-align:center;">
            <div class="keyline c-amber">Automatic Compensation = ?</div>
          </div>
        </div>`;
      } else if (t < 1174.50) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box" style="width:880px;text-align:center;">
            <div class="label c-slate">YOUR CALL</div>
            <div class="keyline c-ivory" style="margin-top:8px;">Amount × Rate × Days ÷ 365</div>
          </div>
        </div>`;
      } else if (t < 1179.50) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:440px;text-align:center;">
            <div class="label c-amber">AMOUNT</div>
            <div class="keyline c-ivory" style="margin-top:8px;">₹33,64,632</div>
          </div>
          <div class="card-box" style="width:440px;text-align:center;opacity:0.5;">
            <div class="label c-slate">RATE · DAYS</div>
            <div class="keyline c-ivory" style="margin-top:8px;">(Repo + 2%) · 3 / 365</div>
          </div>
        </div>`;
      } else if (t < 1184.50) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box" style="width:440px;text-align:center;opacity:0.5;">
            <div class="label c-slate">AMOUNT</div>
            <div class="keyline c-ivory" style="margin-top:8px;">₹33,64,632</div>
          </div>
          <div class="card-box hi-amber" style="width:440px;text-align:center;">
            <div class="label c-amber">RATE · DAYS</div>
            <div class="keyline c-ivory" style="margin-top:8px;">(Repo + 2%) · 3 / 365</div>
          </div>
        </div>`;
      } else {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:880px;text-align:center;">
            <div class="keyline c-amber">Compensation in ₹ = ?</div>
          </div>
        </div>`;
      }
    } else if (t < 1219.34) {
      A.setNote('Step 3', 1, '#62C79B');
      A.setDock([]);
      if (t < 1194.00) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:860px;text-align:center;">
            <div class="label c-amber">PENALTY RATE</div>
            <div class="hero c-amber" style="margin-top:8px;">Repo 6% + 2% = 8%</div>
          </div>
        </div>`;
      } else if (t < 1198.50) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML('6 + 2 = 8%', '=')}
          <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
            <div class="card-box hi-amber" style="text-align:center;">
              <div class="keyline c-amber">Rate = 8% p.a.</div>
            </div>
          </div>
        </div>`;
      } else if (t < 1204.00) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML('× 0.08 × 3 ÷ 365', '×')}
          <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
            <div class="card-box" style="text-align:center;opacity:0.55;">
              <div class="label c-amber">Rate = 8% p.a.</div>
            </div>
            <div class="card-box hi-amber" style="text-align:center;">
              <div class="keyline c-ivory">₹33,64,632 × 0.08 × 3 ÷ 365</div>
            </div>
          </div>
        </div>`;
      } else if (t < 1209.50) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">33,64,632 × 0.08 × 3 ÷ 365</div>
            <div class="label c-sage" style="margin-top:8px;">Press = on the calculator</div>
          </div>
        </div>`;
      } else if (t < 1214.50) {
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
          ${A.calcHTML('2212.36', '=')}
          <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
            <div class="card-box hi-sage" style="text-align:center;">
              <div class="hero c-sage">₹2,212.36</div>
              <div class="label c-slate" style="margin-top:6px;">Automatic credit</div>
            </div>
          </div>
        </div>`;
      } else {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:880px;text-align:center;">
            <div class="hero c-sage">₹2,212.36</div>
            <div class="label c-ivory" style="margin-top:8px;">Credited Automatically · No Claim</div>
          </div>
        </div>`;
      }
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
