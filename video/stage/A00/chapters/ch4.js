// CH 4 (1392.49 – 1784.95s): Exchange-Rate Seesaw, BOP, 3 Cause Groups, PPP Trap & Interest Rate Parity
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, strikeSVG, setNote, setDock } = A;

  A.renderers[4] = function(t, stage) {
    // Scene 4A (1392.49 – 1459.84s): Story SVG — Animated Exchange-Rate Seesaw + 3 Cause Groups
    if (t < 1459.84) {
      const sc = camScale(t, 1392.49, 1459.84, 1.03);
      // Tilt left when buyers outweigh (1422.72–1432.20), right when sellers pour in (1432.20–1446.56)
      let deg = 0;
      if (t >= 1432.20) deg = 11 * tw(t, 1432.20, 1.2) - 11 * tw(t, 1446.56, 1.0);
      else if (t >= 1422.72) deg = -11 * tw(t, 1422.72, 1.2);

      if (t >= 1446.56) {
        const pT = tw(t, 1451.0, 0.4);
        const pS = tw(t, 1453.0, 0.4);
        setNote('3 Cause Groups', 1, '#E8B05C');
        setDock([{ text: 'Economy · Plumbing · Mood', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;">
          <div class="keyline">What tips the see-saw?</div>
          <div style="display:flex;gap:24px;width:1060px;">
            <div class="card-box hi-sage" style="flex:1;text-align:center;">
              <div class="label c-sage">Fundamental</div>
              <div class="tag32 c-slate" style="margin-top:6px;">Economy</div>
            </div>
            <div class="card-box hi-amber" style="flex:1;text-align:center;opacity:${Math.max(0.35, pT).toFixed(3)}">
              <div class="label c-amber">Technical</div>
              <div class="tag32 c-slate" style="margin-top:6px;">Plumbing</div>
            </div>
            <div class="card-box hi-coral" style="flex:1;text-align:center;opacity:${Math.max(0.35, pS).toFixed(3)}">
              <div class="label c-coral">Speculative</div>
              <div class="tag32 c-slate" style="margin-top:6px;">Mood</div>
            </div>
          </div>
        </div>`;
        return;
      }

      setNote(t >= 1432.20 ? 'Sellers ↑ → Stronger ₹' : t >= 1422.72 ? 'Buyers ↑ → Weaker ₹' : 'The Dollar See-Saw', 1, '#E8B05C');
      setDock([{ text: t >= 1432.20 ? 'More $ in → ₹ strengthens' : 'More $ demand → ₹ weakens', tone: t >= 1432.20 ? 'sage' : 'coral', op: 1 }]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <svg width="980" height="310" viewBox="0 0 980 310">
          <!-- Fulcrum -->
          <polygon points="490,200 440,285 540,285" fill="#232F3B" stroke="#E8B05C" stroke-width="3.5"/>
          <!-- Rotating Beam -->
          <g transform="rotate(${deg.toFixed(2)} 490 198)">
            <rect x="90" y="186" width="800" height="18" rx="9" fill="#E8B05C"/>
            <!-- Left Box: Dollar Buyers -->
            <rect x="100" y="76" width="290" height="106" rx="16" fill="#1C252E" stroke="#E67A68" stroke-width="3.5"/>
            <text x="245" y="122" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="34" font-weight="800">WANT DOLLARS</text>
            <text x="245" y="164" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">Importers · Fees</text>
            <!-- Right Box: Dollar Sellers -->
            <rect x="590" y="76" width="290" height="106" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="735" y="122" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="34" font-weight="800">SELL DOLLARS</text>
            <text x="735" y="164" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">Exporters · FDI</text>
          </g>
        </svg>
        <div class="keyline">${t >= 1432.20 ? 'Dollars pour in → <span class="c-sage">₹ Strengthens</span>' : 'Buyers outweigh → <span class="c-coral">₹ Weakens</span>'}</div>
      </div>`;
      return;
    }

    // Scene 4B (1459.84 – 1540.56s): BOP (Current vs Capital) + Economy / Technical / Speculative
    if (t < 1540.56) {
      const sc = camScale(t, 1459.84, 1540.56, 1.03);
      if (t < 1483.42) {
        const pStrike = tw(t, 1479.0, 0.45);
        setNote('Balance of Payments', 1, '#E8B05C');
        setDock([{ text: 'Not a branch current a/c', tone: 'coral', op: tw(t, 1478.0, 0.4) }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
          <div style="display:flex;gap:28px;width:1040px;">
            <div class="card-box hi-amber" style="flex:1;">
              <div class="label c-amber">Current Account</div>
              <div class="tag32 c-ivory" style="margin-top:8px;">Trade · Services · Remittances</div>
            </div>
            <div class="card-box hi-sage" style="flex:1;opacity:${Math.max(0.3, tw(t, 1473.88, 0.4)).toFixed(3)}">
              <div class="label c-sage">Capital Account</div>
              <div class="tag32 c-ivory" style="margin-top:8px;">Investments & Loans</div>
            </div>
          </div>
          ${t >= 1478.0 ? `<div class="label c-coral"><span class="strike-wrap">Branch Current A/c Cheque Book${strikeSVG(pStrike)}</span></div>` : ''}
        </div>`;
      } else if (t < 1507.04) {
        const pStrong = tw(t, 1494.00, 0.45);
        setNote('Fundamental Factors', 1, '#62C79B');
        setDock([{ text: 'CAD ↓ ₹ · Rates & FDI ↑ ₹', tone: 'sage', op: pStrong }]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          <div class="card-box hi-coral" style="flex:1;">
            <div class="label c-coral">Weakens ₹</div>
            <div class="keyline c-ivory" style="text-align:left;margin-top:10px;">Big Current A/c Deficit</div>
          </div>
          <div class="card-box hi-sage" style="flex:1;opacity:${Math.max(0.3, pStrong).toFixed(3)}">
            <div class="label c-sage">Strengthens ₹</div>
            <div class="keyline c-ivory" style="text-align:left;margin-top:10px;">Higher Rates · Growth · FDI</div>
          </div>
        </div>`;
      } else if (t < 1530.84) {
        setNote('Technical = Plumbing', 1, '#E8B05C');
        setDock([{ text: 'Controls · Capital Limits · Liquidity', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="hero c-amber">Technical Factors</div>
          <div class="card-box hi-amber" style="width:940px;">
            <div class="keyline c-ivory">Govt Controls · Flow Limits · Thin Market</div>
          </div>
        </div>`;
      } else {
        setNote('Speculative = Mood', 1, '#E67A68');
        setDock([{ text: 'Expectations move rates now', tone: 'coral', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="hero c-coral">Speculative Factors</div>
          <div class="card-box hi-coral" style="width:940px;">
            <div class="keyline c-ivory">Traders expect $ ↑ → Buy now → $ rises</div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 4C (1540.56 – 1633.56s): Story SVG — PPP Price Baskets (H29 1550.71-1553.71) + Drills H30, H31, H32
    if (t < 1633.56) {
      const sc = camScale(t, 1540.56, 1633.56, 1.03);
      if (t < 1571.34) {
        const ans = t >= 1553.96; // after H29 (1550.71–1553.71)
        setNote(t >= 1564.68 ? 'Purchasing Power Parity' : 'Inflation Trap', 1, ans ? '#E67A68' : '#E8B05C');
        setDock(ans ? [{ text: 'Higher Inflation → Weaker ₹ (PPP)', tone: 'coral', op: tw(t, 1553.96, 0.35) }] : []);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          <svg width="520" height="330" viewBox="0 0 520 330" style="flex-shrink:0;">
            <!-- India Basket -->
            <rect x="24" y="60" width="215" height="210" rx="18" fill="#1C252E" stroke="#E67A68" stroke-width="3.5"/>
            <text x="132" y="130" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="36" font-weight="800">INDIA</text>
            <text x="132" y="196" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="40" font-weight="800">Prices ↑↑</text>
            <!-- US Basket -->
            <rect x="280" y="60" width="215" height="210" rx="18" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="388" y="130" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="36" font-weight="800">US</text>
            <text x="388" y="196" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="40" font-weight="800">Prices ↑</text>
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
            <div class="keyline" style="text-align:left;">India inflation higher than US</div>
            ${ans ? `<div class="card-box hi-coral">
              <div class="hero c-coral" style="text-align:left;">WEAKER ₹</div>
              <div class="label c-ivory">Each rupee buys less</div>
            </div>` : `<div class="label c-amber">Rupee stronger or weaker?</div>`}
          </div>
        </div>`;
      } else if (t < 1596.20) {
        const ans = t >= 1587.06; // after H30 (1582.87–1586.87)
        setNote('Seesaw Drill 1', 1, '#E8B05C');
        setDock(ans ? [{ text: 'Foreign Investment ↑ ₹', tone: 'sage', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:980px;">
            <div class="keyline">Which strengthens ₹: CAD · Inflation · Foreign Investment?</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:980px;"><div class="hero c-sage">FOREIGN INVESTMENT</div></div>` : `<div class="label c-amber">Pick the one that brings $ in</div>`}
        </div>`;
      } else if (t < 1616.14) {
        const ans = t >= 1608.38; // after H31 (1605.07–1608.07)
        setNote('Curveball Check', 1, '#E8B05C');
        setDock(ans ? [{ text: 'Only India & US factors', tone: 'sage', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:980px;">
            <div class="keyline">Does NOT move ₹/$: India inflation · US rates · Japan rainfall?</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:980px;"><div class="hero c-sage">JAPAN'S RAINFALL</div></div>` : `<div class="label c-amber">Spot the irrelevant factor</div>`}
        </div>`;
      } else {
        const ans = t >= 1628.04; // after H32 (1624.75–1627.75)
        setNote('Classify the Factor', 1, '#E8B05C');
        setDock(ans ? [{ text: 'TECHNICAL · Plumbing', tone: 'sage', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:960px;">
            <div class="keyline">Govt limit on money flowing out</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:960px;"><div class="hero c-sage">TECHNICAL</div></div>` : `<div class="label c-amber">Fundamental · Technical · Speculative?</div>`}
        </div>`;
      }
      return;
    }

    // Scene 4D (1633.56 – 1784.95s): Interest Rate Parity Loop SVG + H33 (1724.73-1728.73) + Direct Discount Rule + H34
    const sc = camScale(t, 1633.56, 1784.95, 1.03);
    if (t < 1718.86) {
      const pFwd = tw(t, 1687.68, 0.45);
      const pDisc = tw(t, 1706.68, 0.45);
      setNote('Interest Rate Parity', 1, '#E8B05C');
      setDock(t >= 1706.68 ? [{ text: 'Higher-rate currency = Forward Discount', tone: 'coral', op: pDisc }] : [{ text: 'INR 7% vs USD 4% = 3% gap', tone: 'amber', op: tw(t, 1654.60, 0.4) }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
        <div style="display:flex;gap:28px;width:1040px;">
          <div class="card-box hi-amber" style="flex:1;text-align:center;">
            <div class="tag32 c-slate">TODAY (SPOT)</div>
            <div class="hero c-amber">₹85 / $1</div>
            <div class="label c-ivory">INR 7% · USD 4%</div>
          </div>
          <div class="card-box hi-coral" style="flex:1;text-align:center;opacity:${Math.max(0.3, pFwd).toFixed(3)}">
            <div class="tag32 c-coral">1-YEAR FORWARD</div>
            <div class="hero c-coral">~₹87.50 / $1</div>
            <div class="label c-ivory">₹ at Discount · $ at Premium</div>
          </div>
        </div>
        <div class="keyline c-sage">No free 3% — forward rate cancels the interest gap</div>
      </div>`;
    } else if (t < 1741.92) {
      const ans = t >= 1728.94; // strictly after H33 (1724.73–1728.73)
      setNote('The Dual Trap', 1, '#E67A68');
      setDock(ans ? [{ text: 'Today: Strong · Forward: Discount', tone: 'sage', op: 1 }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
        <div class="card-box hi-amber" style="width:960px;">
          <div class="keyline">Higher ₹ interest rate → Stronger or Weaker ₹?</div>
        </div>
        ${ans ? `<div style="display:flex;gap:24px;width:960px;">
          <div class="card-box hi-sage" style="flex:1;text-align:center;">
            <div class="tag32 c-sage">TODAY</div>
            <div class="keyline c-sage">STRONGER ₹</div>
          </div>
          <div class="card-box hi-coral" style="flex:1;text-align:center;">
            <div class="tag32 c-coral">FORWARD</div>
            <div class="keyline c-coral">DISCOUNT</div>
          </div>
        </div>` : `<div class="label c-amber">Think: two different questions!</div>`}
      </div>`;
    } else if (t < 1757.30) {
      setNote('3 Differential Drivers', 1, '#E8B05C');
      setDock([{ text: 'ASKED IN EXAM · All 3', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;">
        <div class="card-box hi-amber" style="width:920px;"><div class="label c-amber">1. RBI Policy Rates</div></div>
        <div class="card-box hi-amber" style="width:920px;"><div class="label c-ivory">2. Domestic Money Market Demand & Supply</div></div>
        <div class="card-box hi-amber" style="width:920px;"><div class="label c-sage">3. Global Interest Rates</div></div>
      </div>`;
    } else if (t < 1772.36) {
      setNote('Direct Quote Discount', 1, '#E67A68');
      setDock([{ text: 'Deduct from BOTH Buy & Sell', tone: 'coral', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="card-box hi-coral" style="width:960px;">
          <div class="hero c-coral">Deduct from BOTH</div>
          <div class="keyline c-ivory" style="margin-top:10px;">Buying Rate AND Selling Rate</div>
        </div>
      </div>`;
    } else {
      setNote('Chapter 4 Anchor', 1, '#62C79B');
      setDock([{ text: 'Higher Rate: Today ↑ · Forward Discount', tone: 'sage', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="hero c-amber">Hold the See-Saw</div>
        <div class="keyline c-ivory">More ₹/$ = Weaker ₹ · Higher Rate = Forward Discount</div>
      </div>`;
    }
  };
})();
