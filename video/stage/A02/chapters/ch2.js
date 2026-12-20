// CH 2 · SWIFT & PAYMENT PIPES (423.40 – 871.82)
(function() {
  const A = window.A02;

  function swiftEnvSVG(showCashStrike) {
    return `<svg width="340" height="170" viewBox="0 0 340 170" style="flex-shrink:0;">
      <rect x="20" y="26" width="136" height="114" rx="14" fill="#18222C" stroke="#E8B05C" stroke-width="3"/>
      <polyline points="28,36 88,88 148,36" fill="none" stroke="#E8B05C" stroke-width="3.5"/>
      <rect x="192" y="26" width="128" height="114" rx="14" fill="#18222C" stroke="${showCashStrike ? '#E67A68' : '#324150'}" stroke-width="3"/>
      <circle cx="256" cy="83" r="28" fill="none" stroke="${showCashStrike ? '#E67A68' : '#62C79B'}" stroke-width="3.5"/>
      ${showCashStrike ? `<line x1="216" y1="44" x2="296" y2="122" stroke="#E67A68" stroke-width="5" stroke-linecap="round"/>` : ''}
    </svg>`;
  }

  function grossNetSVG(hiNet) {
    return `<svg width="340" height="165" viewBox="0 0 340 165" style="flex-shrink:0;">
      <rect x="14" y="20" width="142" height="126" rx="14" fill="#18222C" stroke="${!hiNet ? '#62C79B' : '#324150'}" stroke-width="3"/>
      <line x1="36" y1="54" x2="134" y2="54" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
      <line x1="36" y1="83" x2="134" y2="83" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
      <line x1="36" y1="112" x2="134" y2="112" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
      <rect x="184" y="20" width="142" height="126" rx="14" fill="#18222C" stroke="${hiNet ? '#E8B05C' : '#324150'}" stroke-width="3"/>
      <line x1="206" y1="83" x2="304" y2="83" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }

  A.renderers[2] = function(t, stage) {
    // 1) N027 (423.40 - 435.24): How to tell NY -> SWIFT (HOLD 432.11-435.11)
    if (t < 435.24) {
      const sc = A.camScale(t, 423.40, 435.24, 1.025);
      const sw = t >= 429.50;
      A.setNote('Send the Instruction', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${swiftEnvSVG(false)}
        <div class="card-box ${sw ? 'hi-amber' : ''}" style="width:520px;text-align:center;">
          <div class="hero c-ivory">${sw ? 'SWIFT Message' : 'Tell New York'}</div>
          <div class="label c-slate" style="margin-top:8px;">Instruction across banks</div>
        </div>
      </div>`;
      return;
    }

    // 2) N029 - N030 (435.24 - 478.74): SWIFT Belgium 1973, Not Money, Not Basel, Debit Nostro
    if (t < 478.74) {
      const sc = A.camScale(t, 435.24, 478.74, 1.025);
      if (t < 456.62) {
        const belg = t >= 443.00;
        const msg = t >= 451.24;
        A.setNote(msg ? 'Messages · Not Money' : 'SWIFT · 1973', 1, msg ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          ${swiftEnvSVG(msg)}
          <div class="scene-col" style="gap:16px;width:540px;align-items:stretch;">
            <div class="card-box ${belg && !msg ? 'hi-sage' : ''}" style="text-align:center;">
              <div class="keyline c-ivory">Belgium · 1973</div>
              <div class="label c-slate" style="margin-top:6px;">Member Cooperative</div>
            </div>
            <div class="card-box ${msg ? 'hi-coral' : ''}" style="text-align:center;">
              <div class="keyline ${msg ? 'c-coral' : 'c-slate'}">Letter · Not Cash</div>
            </div>
          </div>
        </div>`;
      } else if (t < 471.70) {
        const strike = t >= 467.44;
        A.setNote('Origin Trap', 1, '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box" style="width:760px;text-align:center;">
            <span class="strike-wrap keyline c-slate">Basel, Switzerland (BIS)${A.strikeSVG(strike ? A.tw(t, 467.44, 0.45) : 0)}</span>
          </div>
          <div class="card-box ${strike ? 'hi-sage' : ''}" style="width:760px;text-align:center;opacity:${strike ? 1 : 0.45};">
            <div class="hero c-sage">SWIFT = Belgium</div>
          </div>
        </div>`;
      } else {
        const instr = t >= 476.68;
        A.setNote('How Money Moves', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${instr ? 'hi-amber' : 'hi-sage'}" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">NY Bank Debits Nostro</div>
            <div class="label c-amber" style="margin-top:10px;">SWIFT = Instruction Only</div>
          </div>
        </div>`;
      }
      return;
    }

    // 3) N031 - N032b (478.74 - 539.18): MT codes + ISO 20022 Nov 2025 + Trade MT 700/707
    if (t < 539.18) {
      const sc = A.camScale(t, 478.74, 539.18, 1.025);
      if (t < 493.88) {
        const c1 = t >= 481.10;
        const c2 = t >= 484.74;
        const c3 = t >= 488.02;
        const c4 = t >= 491.34;
        A.setNote('SWIFT Codes', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box ${c1 && !c2 ? 'hi-amber' : ''}" style="width:820px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${c1 ? 1 : 0.45};">
            <span class="label c-amber">MT 103</span><span class="label c-ivory">Customer</span>
          </div>
          <div class="card-box ${c2 && !c3 ? 'hi-amber' : ''}" style="width:820px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${c2 ? 1 : 0.45};">
            <span class="label c-amber">MT 202</span><span class="label c-ivory">Bank-to-Bank</span>
          </div>
          <div class="card-box ${c3 && !c4 ? 'hi-sage' : c4 ? 'hi-amber' : ''}" style="width:820px;padding:12px 24px;display:flex;justify-content:space-between;opacity:${c3 ? 1 : 0.45};">
            <span class="label c-sage">${c4 ? 'MT 700/707' : 'MT 700'}</span><span class="label c-ivory">${c4 ? 'LC Issue/Amend' : 'LC Issued'}</span>
          </div>
        </div>`;
      } else if (t < 516.44) {
        const iso = t >= 499.50;
        const p8 = t >= 505.34;
        const p9 = t >= 509.50;
        A.setNote('ISO 20022 · Nov 2025', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${p8 && !p9 ? 'hi-sage' : ''}" style="width:860px;text-align:center;">
            <div class="keyline c-ivory">MT 103 → <span class="c-sage">pacs.008</span></div>
          </div>
          <div class="card-box ${p9 ? 'hi-amber' : ''}" style="width:860px;text-align:center;opacity:${iso ? 1 : 0.45};">
            <div class="keyline c-ivory">MT 202 → <span class="c-amber">pacs.009</span></div>
          </div>
        </div>`;
      } else {
        const exm = t >= 525.74;
        const stmt = t >= 532.00;
        A.setNote('Trade Messages', 1, '#E8B05C');
        A.setDock(exm ? [{ text: 'ASKED · 2023 & JUN 2026', tone: 'amber', op: A.tw(t, 525.74, 0.4) }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${!stmt ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-sage">MT 700 · Issuing → Advising</div>
          </div>
          <div class="card-box ${stmt ? 'hi-amber' : ''}" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">MT 707 · LC Amendment</div>
          </div>
        </div>`;
      }
      return;
    }

    // 4) N032a (539.18 - 566.32): Father's $18,000 trace!
    if (t < 566.32) {
      const sc = A.camScale(t, 539.18, 566.32, 1.025);
      const s2 = t >= 547.50;
      const s3 = t >= 555.20;
      const s4 = t >= 561.12;
      A.setNote('Father’s $18,000', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box ${!s3 ? (s2 ? 'hi-amber' : '') : ''}" style="width:880px;text-align:center;">
          <div class="keyline c-ivory">1. MT 103 → NY</div>
        </div>
        <div class="card-box ${s3 && !s4 ? 'hi-sage' : ''}" style="width:880px;text-align:center;opacity:${s3 ? 1 : 0.45};">
          <div class="keyline c-sage">2. Debit Nostro</div>
        </div>
        <div class="card-box ${s4 ? 'hi-amber' : ''}" style="width:880px;text-align:center;opacity:${s4 ? 1 : 0.45};">
          <div class="keyline c-amber">Dollars Stay in NY</div>
        </div>
      </div>`;
      return;
    }

    // 5) N033 - N034 (566.32 - 579.74): Quick check on MT 700 (HOLD 573.85-577.85)
    if (t < 579.74) {
      const sc = A.camScale(t, 566.32, 579.74, 1.025);
      A.qaCard(stage, sc, 'Code Check', 'Bank issues an LC abroad', 'MT 700', t >= 578.02, 'sage');
      return;
    }

    // 6) N034a - N036 (579.74 - 620.46): Payment systems: Who runs it? Gross or Net? (HOLD 598.03-601.03)
    if (t < 620.46) {
      const sc = A.camScale(t, 579.74, 620.46, 1.025);
      if (t < 601.42) {
        const q2 = t >= 590.34;
        const q3 = t >= 594.50;
        A.setNote('Payment Systems', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${q2 && !q3 ? 'hi-amber' : ''}" style="width:820px;text-align:center;">
            <div class="keyline c-ivory">1. Who Runs It?</div>
          </div>
          <div class="card-box ${q3 ? 'hi-amber' : ''}" style="width:820px;text-align:center;">
            <div class="keyline c-ivory">2. Gross or Net?</div>
          </div>
        </div>`;
      } else {
        const net = t >= 606.44;
        const liq = t >= 612.22;
        const usa = t >= 617.46;
        A.setNote(usa ? 'Start · America' : net ? 'Net = Offset' : 'Gross = Full', 1, net ? '#E8B05C' : '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          ${grossNetSVG(net)}
          <div class="scene-col" style="gap:16px;width:540px;align-items:stretch;">
            <div class="card-box ${!net || (liq && !usa) ? 'hi-sage' : ''}" style="text-align:center;">
              <div class="keyline c-sage">Gross · Full</div>
            </div>
            <div class="card-box ${net ? 'hi-amber' : ''}" style="text-align:center;">
              <div class="keyline c-amber">Net · Offset</div>
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // 7) N037 - N040b (620.46 - 716.54): 4 Foreign systems (Fedwire, CHIPS, CHAPS, T2, RTGSplus) + Check (HOLD 707.63-711.63)
    if (t < 716.54) {
      const sc = A.camScale(t, 620.46, 716.54, 1.025);
      if (t < 649.94) {
        const chips = t >= 627.52;
        const trap = t >= 639.78;
        const strike = t >= 642.84;
        A.setNote(trap ? 'CHIPS Trap' : chips ? 'CHIPS · Private Net' : 'Fedwire · Fed Gross', 1, trap ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        if (!trap) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box ${!chips ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
              <div class="hero c-sage">Fedwire</div>
              <div class="label c-ivory" style="margin-top:8px;">Federal Reserve · Gross</div>
            </div>
            <div class="card-box ${chips ? 'hi-amber' : ''}" style="width:460px;text-align:center;opacity:${chips ? 1 : 0.4};">
              <div class="hero c-amber">CHIPS</div>
              <div class="label c-ivory" style="margin-top:8px;">Private · Net</div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box" style="width:760px;text-align:center;">
              <span class="strike-wrap keyline c-slate">Fed runs CHIPS${A.strikeSVG(strike ? A.tw(t, 642.84, 0.4) : 0)}</span>
            </div>
            <div class="card-box ${strike ? 'hi-sage' : ''}" style="width:860px;text-align:center;">
              <div class="keyline c-ivory">Fed → Fedwire · CHIPS → Private Net</div>
            </div>
          </div>`;
        }
      } else if (t < 672.96) {
        const t2 = t >= 657.86;
        const mar = t >= 666.88;
        A.setNote(t2 ? 'Europe · T2' : 'Britain · CHAPS', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box ${!t2 ? 'hi-sage' : ''}" style="width:460px;text-align:center;">
            <div class="hero c-ivory">CHAPS · £</div>
            <div class="label c-sage" style="margin-top:8px;">Bank of England · Gross</div>
          </div>
          <div class="card-box ${t2 ? (mar ? 'hi-amber' : 'hi-sage') : ''}" style="width:460px;text-align:center;opacity:${t2 ? 1 : 0.4};">
            <div class="hero c-ivory">T2 · €</div>
            <div class="label c-amber" style="margin-top:8px;">${mar ? 'Replaced TARGET2 · Mar 2023' : 'Eurosystem · Gross'}</div>
          </div>
        </div>`;
      } else if (t < 690.84) {
        const live = t >= 683.00;
        A.setNote('Legacy Name', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${!live ? 'hi-amber' : ''}" style="width:860px;text-align:center;">
            <div class="keyline c-slate">RTGSplus (Old · Bundesbank)</div>
          </div>
          <div class="card-box ${live ? 'hi-sage' : ''}" style="width:860px;text-align:center;">
            <div class="hero c-sage">Today → T2 (Mar 2023)</div>
          </div>
        </div>`;
      } else {
        // N040a - N040b: Recap 4 systems -> Ask which is private & net -> Reveal CHIPS at 711.90
        const ans = t >= 711.90;
        const hi = t < 696.78 ? 0 : t < 699.20 ? 1 : t < 701.80 ? 2 : t < 704.34 ? 3 : -1;
        A.setNote(ans ? 'CHIPS · Private Net' : '4 Foreign Pipes', 1, ans ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        const rows = [
          ['Fedwire', 'Fed'],
          ['CHIPS', 'Private'],
          ['CHAPS', 'BoE'],
          ['T2', 'Euro'],
        ];
        // During question & hold (704.34 - 711.90), show ONLY neutral names (no "Private · Net" answer leak!)
        const hideType = t >= 704.34 && !ans;
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:16px;flex-wrap:wrap;width:900px;justify-content:center;position:relative;z-index:1;">
          ${rows.map((r, i) => {
            const cls = ans ? (i === 1 ? 'hi-sage' : '') : (!hideType && hi === i ? 'hi-amber' : '');
            const op = ans && i !== 1 ? 0.45 : 1;
            return `<div class="card-box ${cls}" style="width:420px;padding:14px 22px;display:flex;justify-content:space-between;opacity:${op};">
              <span class="keyline c-ivory">${r[0]}</span>
              <span class="label ${ans && i === 1 ? 'c-sage' : 'c-slate'}">${hideType ? '?' : r[1]}</span>
            </div>`;
          }).join('')}
        </div>`;
      }
      return;
    }

    // 8) N041 - N045 (716.54 - 816.10): India Systems (RTGS, NEFT, SFMS, IDRBT, INFINET, Traps, 30m/1h/Repo+2%)
    if (t < 816.10) {
      const sc = A.camScale(t, 716.54, 816.10, 1.025);
      if (t < 740.82) {
        const neft = t >= 730.88;
        const r2 = t >= 724.38 && !neft;
        A.setNote(neft ? 'India · NEFT' : 'India · RTGS', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          <div class="card-box ${!neft ? (r2 ? 'hi-amber' : 'hi-sage') : ''}" style="width:460px;text-align:center;">
            <div class="hero c-sage">RTGS · RBI</div>
            <div class="label c-ivory" style="margin-top:8px;">24×7 · Min ₹2 Lakh</div>
          </div>
          <div class="card-box ${neft ? 'hi-amber' : ''}" style="width:460px;text-align:center;opacity:${neft ? 1 : 0.4};">
            <div class="hero c-amber">NEFT · RBI</div>
            <div class="label c-ivory" style="margin-top:8px;">Half-Hourly · No Min</div>
          </div>
        </div>`;
      } else if (t < 750.36) {
        const s2 = t >= 745.00;
        A.setNote('India Messaging', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${s2 ? 'hi-amber' : 'hi-sage'}" style="width:860px;text-align:center;">
            <div class="hero c-amber">SFMS</div>
            <div class="label c-ivory" style="margin-top:8px;">India’s Home-Grown SWIFT</div>
          </div>
        </div>`;
      } else if (t < 786.86) {
        A.setNote(t >= 769.08 ? 'RBI Runs It' : 'Built vs Runs', 1, t >= 769.08 ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        if (t < 755.36) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:860px;text-align:center;">
              <div class="label c-amber">BUILT IN HYDERABAD</div>
              <div class="hero c-ivory" style="margin-top:8px;">IDRBT</div>
              <div class="label c-slate" style="margin-top:8px;">RBI Research Institute</div>
            </div>
          </div>`;
        } else if (t < 760.50) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:460px;text-align:center;">
              <div class="label c-amber">BUILT</div>
              <div class="hero c-ivory" style="margin-top:8px;">IDRBT</div>
              <div class="label c-slate" style="margin-top:8px;">RTGS · SFMS</div>
            </div>
            <div class="card-box" style="width:460px;text-align:center;">
              <div class="label c-sage">NETWORK</div>
              <div class="hero c-ivory" style="margin-top:8px;">INFINET</div>
              <div class="label c-slate" style="margin-top:8px;">Closed Bank Network</div>
            </div>
          </div>`;
        } else if (t < 765.50) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box hi-sage" style="width:880px;text-align:center;">
              <div class="label c-sage">LAUNCHED · MARCH 2004</div>
              <div class="hero c-sage" style="margin-top:8px;">RTGS Goes Live</div>
            </div>
          </div>`;
        } else if (t < 770.50) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box" style="width:460px;text-align:center;opacity:0.4;">
              <div class="label c-amber">BUILT</div>
              <div class="hero c-ivory" style="margin-top:8px;">IDRBT</div>
            </div>
            <div class="card-box hi-sage" style="width:460px;text-align:center;">
              <div class="label c-sage">RUNS IT DAILY</div>
              <div class="hero c-sage" style="margin-top:8px;">RBI</div>
              <div class="label c-ivory" style="margin-top:8px;">Mar 2004 Onwards</div>
            </div>
          </div>`;
        } else if (t < 774.74) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:880px;text-align:center;">
              <div class="hero c-amber">Exam Split</div>
              <div class="keyline c-ivory" style="margin-top:8px;">Built ≠ Runs</div>
            </div>
          </div>`;
        } else {
          const rbiFocus = t >= 780.80;
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box ${!rbiFocus ? 'hi-amber' : ''}" style="width:460px;text-align:center;opacity:${rbiFocus ? 0.45 : 1};">
              <div class="label c-amber">BUILT</div>
              <div class="hero c-ivory" style="margin-top:8px;">IDRBT</div>
              <div class="label c-slate" style="margin-top:8px;">Built Only</div>
            </div>
            <div class="card-box ${rbiFocus ? 'hi-sage' : ''}" style="width:460px;text-align:center;opacity:${rbiFocus ? 1 : 0.45};">
              <div class="label c-sage">RUNS IT</div>
              <div class="hero c-sage" style="margin-top:8px;">RBI</div>
              <div class="label c-slate" style="margin-top:8px;">RTGS · NEFT</div>
            </div>
          </div>`;
        }
      } else if (t < 799.08) {
        const t2 = t >= 792.50;
        A.setNote('One-Word Swap Traps', 1, '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${!t2 ? 'hi-coral' : ''}" style="width:860px;text-align:center;">
            <div class="keyline c-coral">CHAPS ≠ Net · CHIPS ≠ Fed</div>
          </div>
          <div class="card-box ${t2 ? 'hi-coral' : ''}" style="width:860px;text-align:center;">
            <div class="keyline c-coral">RTGS ≠ Day-End Net</div>
          </div>
        </div>`;
      } else {
        const ret = t >= 805.30;
        const comp = t >= 808.40;
        const auto = t >= 813.78;
        A.setNote('RTGS Delay Rule', 1, comp ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div class="card-box ${!ret ? 'hi-sage' : ''}" style="width:290px;text-align:center;">
            <div class="hero c-sage">30 min</div>
            <div class="label c-slate">Credit</div>
          </div>
          <div class="card-box ${ret && !comp ? 'hi-amber' : ''}" style="width:290px;text-align:center;">
            <div class="hero c-amber">1 hour</div>
            <div class="label c-slate">Return</div>
          </div>
          <div class="card-box ${comp ? (auto ? 'hi-coral' : 'hi-amber') : ''}" style="width:320px;text-align:center;opacity:${comp ? 1 : 0.4};">
            <div class="hero c-coral">Repo + 2%</div>
            <div class="label c-ivory">${auto ? 'No Claim Needed' : 'Auto Penalty'}</div>
          </div>
        </div>`;
      }
      return;
    }

    // 9) N046 - N050 (816.10 - 871.82): 4-Pipe Test + Chapter 2 Anchor
    const sc = A.camScale(t, 816.10, 871.82, 1.025);
    if (t < 827.46) {
      A.qaCard(stage, sc, 'Pipe 1 / 4', 'US system run by Fed?', 'FEDWIRE', t >= 826.34, 'sage');
    } else if (t < 840.98) {
      A.qaCard(stage, sc, 'Pipe 2 / 4', 'Send ₹1 lakh via RTGS?', 'NO · Min ₹2 Lakh', t >= 836.20, 'coral');
    } else if (t < 854.06) {
      A.qaCard(stage, sc, 'Pipe 3 / 4', 'Who developed RTGS?', 'IDRBT (RBI runs it)', t >= 850.26, 'sage');
    } else if (t < 862.96) {
      A.qaCard(stage, sc, 'Pipe 4 / 4', 'Does SWIFT settle payment?', 'NO · Message Only', t >= 860.60, 'coral');
    } else {
      const a2 = t >= 866.00;
      A.setNote('Chapter 2 Anchor', 1, '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${a2 ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
          <div class="hero c-ivory">SWIFT = Letter</div>
          <div class="label c-sage" style="margin-top:10px;">Accounts & Pipes = Cash</div>
        </div>
      </div>`;
    }
  };
})();
