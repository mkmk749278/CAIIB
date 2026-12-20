// CH 5 · EXAM DRILL & CLOSE (1252.68 – 1589.591)
(function() {
  const A = window.A03;

  function officerLogoSVG() {
    return `<svg width="56" height="56" viewBox="0 0 64 64" style="flex-shrink:0;">
      <polygon points="32,4 58,19 58,45 32,60 6,45 6,19" fill="none" stroke="#E8B05C" stroke-width="4"/>
      <polygon points="32,16 47,44 17,44" fill="none" stroke="#62C79B" stroke-width="3.5"/>
      <circle cx="32" cy="36" r="4" fill="#F5F0E6"/>
    </svg>`;
  }

  A.renderers[5] = function(t, stage) {
    // 1) N053l (1252.68 - 1261.64): Exam Drill Intro
    if (t < 1261.64) {
      const sc = A.camScale(t, 1252.68, 1261.64, 1.024);
      const s2 = t >= 1256.8;
      A.setNote('Final Round', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:860px;text-align:center;">
          <div class="hero c-amber">6 Past-Exam Qs</div>
          <div class="label c-ivory">${s2 ? 'Pause If Needed' : 'Mixed Formats'}</div>
        </div>
      </div>`;
      return;
    }

    // 2) Q1: N053m - N053n (1261.64 - 1295.30, HOLD 1275.91-1285.91)
    if (t < 1295.30) {
      const sc = A.camScale(t, 1261.64, 1295.30, 1.024);
      const rev = t >= 1286.20;
      A.setNote('Q1 · Flat Paise', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-amber">79.5025 / 79.5075</div>
          <div class="keyline c-ivory">TT Sell (+30p)</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '79.8075' : '?'}</div>
        </div>
        ${A.calcHTML(rev ? '79.8075' : '0.30', rev ? '=' : '+')}
      </div>`;
      return;
    }

    // 3) Q2: N053o - N053p (1295.30 - 1323.26, HOLD 1307.06-1317.06)
    if (t < 1323.26) {
      const sc = A.camScale(t, 1295.30, 1323.26, 1.024);
      const rev = t >= 1317.34;
      A.setNote('Q2 · Inward', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-sage">Inward · $25,000</div>
          <div class="keyline c-ivory">83.1200</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '₹ 20,78,000' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(rev ? '2078000' : '83.1200', rev ? '=' : '×')}
      </div>`;
      return;
    }

    // 4) Q3: N053q - N053r (1323.26 - 1360.06, HOLD 1348.08-1354.08)
    if (t < 1360.06) {
      const sc = A.camScale(t, 1323.26, 1360.06, 1.024);
      const rev = t >= 1354.34;
      const hi  = t < 1331.0 ? 1 : t < 1338.0 ? 2 : t < 1345.0 ? 3 : 0;
      A.setNote(rev ? 'Only 1 & 2' : 'Q3', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box row ${rev ? 'hi-sage' : hi === 1 ? 'hi-amber' : ''}" style="width:860px;padding:14px 26px;">
          <div class="label ${rev ? 'c-sage' : 'c-ivory'}">1: Buy ← Bid</div>
          ${rev ? '<div class="label c-sage">✓</div>' : ''}
        </div>
        <div class="card-box row ${rev ? 'hi-sage' : hi === 2 ? 'hi-amber' : ''}" style="width:860px;padding:14px 26px;">
          <div class="label ${rev ? 'c-sage' : 'c-ivory'}">2: Bill Sell 2-Step</div>
          ${rev ? '<div class="label c-sage">✓</div>' : ''}
        </div>
        <div class="card-box row ${rev ? 'hi-coral' : hi === 3 ? 'hi-amber' : ''}" style="width:860px;padding:14px 26px;">
          <div class="label ${rev ? 'c-coral' : 'c-ivory'}">3: Unpaid = Bill Buy</div>
          ${rev ? '<div class="label c-coral">✗</div>' : ''}
        </div>
      </div>`;
      return;
    }

    // 5) Q4: N053s - N053t (1360.06 - 1393.34, HOLD 1376.30-1382.30)
    if (t < 1393.34) {
      const sc = A.camScale(t, 1360.06, 1393.34, 1.024);
      const rev = t >= 1382.30;
      A.setNote(rev ? 'Bill Buying' : 'NOT TT Buy?', 1, rev ? '#E67A68' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
        <div class="card-box row" style="width:820px;padding:11px 26px;"><div class="label c-ivory">A · Inward</div></div>
        <div class="card-box row" style="width:820px;padding:11px 26px;"><div class="label c-ivory">B · FCNR(B)</div></div>
        <div class="card-box row" style="width:820px;padding:11px 26px;"><div class="label c-ivory">C · Collection</div></div>
        <div class="card-box row ${rev ? 'hi-coral' : ''}" style="width:820px;padding:11px 26px;">
          <div class="label ${rev ? 'c-coral' : 'c-ivory'}">D · Bought Today</div>
          ${rev ? '<div class="label c-coral">✗</div>' : ''}
        </div>
      </div>`;
      return;
    }

    // 6) Q5: N053u - N053v (1393.34 - 1430.96, HOLD 1412.68-1418.68)
    if (t < 1430.96) {
      const sc = A.camScale(t, 1393.34, 1430.96, 1.024);
      const rev = t >= 1418.98;
      A.setNote(rev ? 'Outward Cheaper' : 'Q5 · Outward', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:480px;text-align:center;">
          <div class="label ${rev ? 'c-sage' : 'c-amber'}">Bank A</div>
          <div class="hero c-ivory">85.40 / 85.48</div>
          ${rev ? '<div class="keyline c-sage">Winner · 85.48</div>' : ''}
        </div>
        <div class="card-box" style="width:480px;text-align:center;">
          <div class="label c-slate">Bank B</div>
          <div class="hero c-ivory">85.38 / 85.52</div>
        </div>
      </div>`;
      return;
    }

    // 7) Q6: N053w - N053x (1430.96 - 1486.54, HOLD 1448.43-1463.43)
    if (t < 1486.54) {
      const sc = A.camScale(t, 1430.96, 1486.54, 1.024);
      const rev = t >= 1463.68;
      const step2 = t >= 1473.5;
      A.setNote(rev ? 'Q6 Answer' : 'Q6 · Bill Sell', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-amber">GBP 110.20 / 110.25</div>
          <div class="keyline c-ivory">${rev ? (step2 ? '× 1.0015' : '110.36025') : '+0.10% · +0.15%'}</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}">${rev ? '110.5258' : '?'}</div>
        </div>
        ${A.calcHTML(rev ? (step2 ? '110.5258' : '110.36025') : '110.25', rev ? '=' : '×')}
      </div>`;
      return;
    }

    // 8) N054 - N058 (1486.54 - 1566.52): Board Readback + Checklist + Homework
    if (t < 1566.52) {
      const sc = A.camScale(t, 1486.54, 1566.52, 1.024);
      if (t < 1520.20) {
        const p2  = t >= 1492.00;
        const p3  = t >= 1497.20;
        const rev = t >= 1507.48;
        const s2  = t >= 1515.00;
        A.setNote(rev ? 'Readback 1' : p2 ? 'Check Both Rules' : 'Read Board', 1, rev ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${rev ? 'hi-sage' : !p2 ? 'hi-amber' : ''}" style="width:920px;text-align:center;">
            <div class="keyline ${rev ? 'c-sage' : 'c-ivory'}">${rev ? 'Buy ← Bid · Sell ← Ask' : 'Buy / Sell Base?'}</div>
          </div>
          <div class="card-box ${s2 ? 'hi-amber' : (p2 && !rev) ? 'hi-amber' : ''}" style="width:920px;text-align:center;">
            <div class="keyline ${rev ? 'c-amber' : p3 ? 'c-ivory' : 'c-slate'}">${rev ? '% → × · Paise → ±' : 'Percent vs Paise?'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 1541.60) {
        const rev = t >= 1534.44;
        A.qaCard(stage, sc, 'Readback 2', 'Returned bill & Yen quote?', 'Flip TT Sell · Yen ÷ 100', rev, 'sage');
        return;
      }
      if (t < 1560.18) {
        const step = t < 1547.5 ? 1 : t < 1553.5 ? 2 : 3;
        A.setNote('Exam Ready', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <div class="card-box row ${step === 1 ? 'hi-sage' : ''}"  style="width:820px;padding:14px 28px;"><div class="label c-sage">✓</div><div class="label c-ivory">4 Rates · % / Paise</div></div>
          <div class="card-box row ${step === 2 ? 'hi-amber' : ''}" style="width:820px;padding:14px 28px;"><div class="label c-amber">✓</div><div class="label c-ivory">8 Deals · 2 Banks</div></div>
          <div class="card-box row ${step === 3 ? 'hi-sage' : ''}"  style="width:820px;padding:14px 28px;"><div class="label c-sage">✓</div><div class="label c-ivory">Case · 4 Decimals</div></div>
        </div>`;
        return;
      }
      A.setNote('Homework', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:860px;text-align:center;">
          <div class="hero c-amber">Any Quote → 4 Rates</div>
          <div class="label c-ivory">Two Minutes Practice</div>
        </div>
      </div>`;
      return;
    }

    // 9) N059 - N060a (1566.52 - 1589.591): Final ~23s ALL inside .endscreen-safe!
    const scEnd = A.camScale(t, 1566.52, 1589.591, 1.02);
    A.setDock([]);
    if (t < 1571.50) {
      A.setNote('Next Class', 1, '#E8B05C');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box" style="width:600px;padding:18px 24px;text-align:center;">
          <div class="label c-amber">NEXT CLASS</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Cross Rates</div>
        </div>
      </div>`;
    } else if (t < 1576.91) {
      A.setNote('Next Class', 1, '#E8B05C');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-amber" style="width:600px;padding:18px 24px;text-align:center;">
          <div class="label c-amber">NO DIRECT QUOTE</div>
          <div class="keyline c-amber" style="margin-top:8px;">How To Build One?</div>
        </div>
      </div>`;
    } else if (t < 1580.50) {
      A.setNote('Steady Work', 1, '#62C79B');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:600px;padding:18px 24px;text-align:center;">
          <div class="label c-sage">STEADY WORK TODAY</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Fingers Learn Fast</div>
        </div>
      </div>`;
    } else if (t < 1583.79) {
      A.setNote('Well Done', 1, '#62C79B');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-amber" style="width:600px;padding:18px 24px;text-align:center;">
          <div class="label c-amber">KEEP PRACTISING</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Four Decimals Sharp</div>
        </div>
      </div>`;
    } else {
      A.setNote('', 0);
      stage.innerHTML = `<div class="endscreen-safe glow" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:580px;padding:20px 24px;text-align:center;">
          <div style="display:flex;align-items:center;justify-content:center;gap:14px;">
            ${officerLogoSVG()}
            <div class="hero c-ivory" style="font-size:52px;">OfficerOS</div>
          </div>
          <div class="label c-sage" style="margin-top:10px;">See you in the next class</div>
        </div>
      </div>`;
    }
  };
})();
