// CH 4 (1392.49 – 1784.95s): Exchange-Rate Seesaw, BOP, 3 Cause Groups, PPP Trap & Interest Rate Parity
(function() {
  const A = window.A00;
  const { tw, camScale, strikeSVG, setNote, setDock } = A;

  A.renderers[4] = function(t, stage) {
    // Scene 4A (1392.49 – 1459.84s): Story SVG — Animated Exchange-Rate Seesaw + 3 Cause Groups
    if (t < 1459.84) {
      const sc = camScale(t, 1392.49, 1459.84, 1.03);
      let deg = 0;
      if (t >= 1432.20) deg = 11 * tw(t, 1432.20, 1.2) - 11 * tw(t, 1446.56, 1.0);
      else if (t >= 1422.72) deg = -11 * tw(t, 1422.72, 1.2);

      if (t >= 1446.56) {
        const pT = tw(t, 1451.0, 0.4);
        const pS = tw(t, 1453.0, 0.4);
        setNote('3 Causes', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div style="display:flex;gap:24px;width:1060px;">
            <div class="card-box hi-sage" style="flex:1;text-align:center;">
              <div class="label c-sage">Fundamental</div>
              <div class="tag32 c-slate">Economy</div>
            </div>
            <div class="card-box hi-amber" style="flex:1;text-align:center;opacity:${Math.max(0.35, pT).toFixed(3)}">
              <div class="label c-amber">Technical</div>
              <div class="tag32 c-slate">Plumbing</div>
            </div>
            <div class="card-box hi-coral" style="flex:1;text-align:center;opacity:${Math.max(0.35, pS).toFixed(3)}">
              <div class="label c-coral">Speculative</div>
              <div class="tag32 c-slate">Mood</div>
            </div>
          </div>
        </div>`;
        return;
      }

      setNote('See-Saw', 1, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="980" height="300" viewBox="0 0 980 300">
          <polygon points="490,196 440,280 540,280" fill="#232F3B" stroke="#E8B05C" stroke-width="3.5"/>
          <g transform="rotate(${deg.toFixed(2)} 490 194)">
            <rect x="90" y="182" width="800" height="18" rx="9" fill="#E8B05C"/>
            <rect x="100" y="76" width="290" height="100" rx="16" fill="#1C252E" stroke="#E67A68" stroke-width="3.5"/>
            <text x="245" y="138" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="36" font-weight="800">BUY $</text>
            <rect x="590" y="76" width="290" height="100" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="735" y="138" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="36" font-weight="800">SELL $</text>
          </g>
        </svg>
        <div class="keyline">${t >= 1432.20 ? '<span class="c-sage">Sellers ↑ → Stronger ₹</span>' : '<span class="c-coral">Buyers ↑ → Weaker ₹</span>'}</div>
      </div>`;
      return;
    }

    // Scene 4B (1459.84 – 1540.56s): BOP (Current vs Capital) + Economy / Technical / Speculative
    if (t < 1540.56) {
      const sc = camScale(t, 1459.84, 1540.56, 1.03);
      if (t < 1483.42) {
        const pStrike = tw(t, 1479.0, 0.45);
        setNote('BOP', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
          <div style="display:flex;gap:28px;width:1040px;">
            <div class="card-box hi-amber" style="flex:1;">
              <div class="label c-amber">Current A/c</div>
              <div class="tag32 c-ivory">Trade · Services</div>
            </div>
            <div class="card-box hi-sage" style="flex:1;opacity:${Math.max(0.3, tw(t, 1473.88, 0.4)).toFixed(3)}">
              <div class="label c-sage">Capital A/c</div>
              <div class="tag32 c-ivory">FDI · Loans</div>
            </div>
          </div>
          ${t >= 1478.0 ? `<div class="label c-coral"><span class="strike-wrap">Branch A/c${strikeSVG(pStrike)}</span></div>` : ''}
        </div>`;
      } else if (t < 1508.40) {
        // Aligned right up to N108 @ 1508.483s!
        const pStrong = tw(t, 1494.00, 0.45);
        setNote('Fundamental', 1, '#62C79B');
        setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-coral" style="flex:1;">
            <div class="label c-coral">Weakens ₹</div>
            <div class="keyline c-ivory" style="text-align:left;">Big CAD</div>
          </div>
          <div class="card-box hi-sage" style="flex:1;opacity:${Math.max(0.3, pStrong).toFixed(3)}">
            <div class="label c-sage">Strengthens ₹</div>
            <div class="keyline c-ivory" style="text-align:left;">Rates · FDI</div>
          </div>
        </div>`;
      } else if (t < 1531.90) {
        // Aligned right on N108 @ 1508.483s and up to N109 @ 1531.963s!
        setNote('Plumbing', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="hero c-amber">Technical Factors</div>
          <div class="card-box hi-amber" style="width:920px;">
            <div class="keyline c-ivory">Controls · Limits · Liquidity</div>
          </div>
        </div>`;
      } else {
        // Aligned right on N109 @ 1531.963s!
        setNote('Mood', 1, '#E67A68');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="hero c-coral">Speculative Factors</div>
          <div class="card-box hi-coral" style="width:920px;">
            <div class="keyline c-ivory">Expectations move rates now</div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 4C (1540.56 – 1633.56s): Story SVG — PPP Price Baskets (H29) + Drills H30, H31, H32
    if (t < 1633.56) {
      const sc = camScale(t, 1540.56, 1633.56, 1.03);
      if (t < 1571.34) {
        const ans = t >= 1553.96;
        const hiInd = t >= 1545.00;
        const pppRight = ans
          ? (t >= 1564.68 ? { cls: 'hi-sage',  hd: 'PPP Rule',   sub: 'Higher inflation → Weaker' }
          : (t >= 1559.50 ? { cls: 'hi-coral', hd: 'Buys Less',  sub: 'Rupee loses value' }
                          : { cls: 'hi-coral', hd: 'WEAKER ₹',   sub: 'More ₹ per $' }))
          : (t >= 1549.50 ? { cls: 'hi-amber', hd: 'Your Call',  sub: 'Stronger or Weaker?' }
          : (hiInd        ? { cls: 'hi-coral', hd: 'India ↑↑',   sub: 'Prices rise faster' }
                          : { cls: 'hi-amber', hd: 'Inflation',  sub: 'India vs US' }));
        setNote(t >= 1564.68 ? 'PPP' : 'Inflation', 1, ans ? '#E67A68' : '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <svg width="500" height="320" viewBox="0 0 500 320" style="flex-shrink:0;">
            <rect x="20" y="56" width="210" height="206" rx="18" fill="${hiInd ? 'rgba(230,122,104,0.22)' : '#1C252E'}" stroke="#E67A68" stroke-width="3.5"/>
            <text x="125" y="130" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="36" font-weight="800">INDIA</text>
            <text x="125" y="196" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="40" font-weight="800">↑↑</text>
            <rect x="270" y="56" width="210" height="206" rx="18" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="375" y="130" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="36" font-weight="800">US</text>
            <text x="375" y="196" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="40" font-weight="800">↑</text>
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
            <div class="card-box ${pppRight.cls}">
              <div class="hero ${ans && t < 1564.68 ? 'c-coral' : (t >= 1564.68 ? 'c-sage' : 'c-amber')}" style="text-align:left;">${pppRight.hd}</div>
              <div class="label c-ivory" style="text-align:left;">${pppRight.sub}</div>
            </div>
          </div>
        </div>`;
      } else if (t < 1596.20) {
        const ans = t >= 1587.06;
        setNote('Drill 1', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:940px;">
            <div class="keyline">CAD · Inflation · FDI → Lifts ₹?</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:940px;"><div class="hero c-sage">FOREIGN INVESTMENT</div></div>` : `<div class="label c-amber">Pick one</div>`}
        </div>`;
      } else if (t < 1616.14) {
        const ans = t >= 1608.38;
        setNote('Curveball', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:940px;">
            <div class="keyline">Irrelevant to ₹/$?</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:940px;"><div class="hero c-sage">JAPAN RAINFALL</div></div>` : `<div class="label c-amber">India · US · Japan?</div>`}
        </div>`;
      } else {
        const ans = t >= 1628.04;
        setNote('Classify', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:920px;">
            <div class="keyline">Govt outflow limit</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:920px;"><div class="hero c-sage">TECHNICAL</div></div>` : `<div class="label c-amber">Which group?</div>`}
        </div>`;
      }
      return;
    }

    // Scene 4D (1633.56 – 1784.95s): Interest Rate Parity + H33 (1724.73-1728.73) + Direct Discount Rule + H34
    const sc = camScale(t, 1633.56, 1784.95, 1.03);
    if (t < 1718.86) {
      const pFwd = tw(t, 1687.68, 0.45);
      const irpBanner = t >= 1712.50 ? { cls: 'hi-sage',  c: 'c-sage',  txt: 'Interest Rate Parity (IRP)' }
                      : t >= 1706.62 ? { cls: 'hi-coral', c: 'c-coral', txt: '₹ Forward Discount · $ Premium' }
                      : t >= 1701.50 ? { cls: 'hi-amber', c: 'c-amber', txt: 'More ₹ / $ → Weaker Later' }
                      : t >= 1696.00 ? { cls: 'hi-amber', c: 'c-ivory', txt: '87.50 > 85 → Premium?' }
                      : t >= 1691.50 ? { cls: 'hi-coral', c: 'c-coral', txt: 'Wipes Out Extra 3%' }
                      : t >= 1687.68 ? { cls: 'hi-sage',  c: 'c-sage',  txt: 'Forward ≈ ₹87.50' }
                      : t >= 1684.90 ? { cls: 'hi-coral', c: 'c-coral', txt: '~3% Above ₹85' }
                      : t >= 1681.30 ? { cls: 'hi-amber', c: 'c-amber', txt: 'Forward Settles Higher' }
                      : t >= 1677.60 ? { cls: 'hi-coral', c: 'c-coral', txt: 'No Free Arbitrage' }
                      : t >= 1674.50 ? { cls: 'hi-sage',  c: 'c-sage',  txt: '+3% No Risk!' }
                      : t >= 1671.50 ? { cls: 'hi-amber', c: 'c-ivory', txt: 'If Fwd ₹85 → +3% Free' }
                      : t >= 1667.20 ? { cls: 'hi-coral', c: 'c-coral', txt: '3. Lock Forward Rate' }
                      : t >= 1662.90 ? { cls: 'hi-sage',  c: 'c-sage',  txt: '2. Earn 7% vs 4%' }
                      : t >= 1660.30 ? { cls: 'hi-coral', c: 'c-ivory', txt: '1. Convert $ → ₹ Today' }
                      : t >= 1657.70 ? { cls: 'hi-amber', c: 'c-amber', txt: 'Dealer: 3 Steps' }
                      : t >= 1653.60 ? { cls: 'hi-sage',  c: 'c-sage',  txt: '₹ 7% vs $ 4%' }
                      : t >= 1649.50 ? { cls: 'hi-amber', c: 'c-ivory', txt: 'Round Numbers: ₹85' }
                      : t >= 1644.90 ? { cls: 'hi-coral', c: 'c-coral', txt: 'Extra Interest Offset' }
                      : t >= 1640.80 ? { cls: 'hi-sage',  c: 'c-sage',  txt: 'Price For Later' }
                      : t >= 1637.50 ? { cls: 'hi-amber', c: 'c-amber', txt: 'Interest Sets Forward' }
                      : null;
      const fwdCard = t >= 1687.68 ? { cls: 'hi-coral', tc: 'c-coral', vc: 'c-coral', val: '~₹87.50', op: pFwd.toFixed(3) }
                    : t >= 1684.90 ? { cls: 'hi-coral', tc: 'c-coral', vc: 'c-coral', val: '₹85+3%',  op: '0.92' }
                    : t >= 1681.30 ? { cls: 'hi-amber', tc: 'c-amber', vc: 'c-amber', val: 'Higher',  op: '0.88' }
                    : t >= 1677.60 ? { cls: 'hi-coral', tc: 'c-coral', vc: 'c-coral', val: 'No!',     op: '0.85' }
                    : t >= 1674.50 ? { cls: 'hi-sage',  tc: 'c-sage',  vc: 'c-sage',  val: '+3%?',    op: '0.85' }
                    : t >= 1671.50 ? { cls: 'hi-amber', tc: 'c-amber', vc: 'c-ivory', val: '₹85?',    op: '0.85' }
                    : t >= 1640.80 && t < 1644.90 ? { cls: 'hi-amber', tc: 'c-amber', vc: 'c-amber', val: 'Later', op: '0.80' }
                    : { cls: '', tc: 'c-slate', vc: 'c-slate', val: '?', op: '0.35' };
      setNote('IRP', 1, t >= 1706.62 ? '#E67A68' : '#E8B05C');
      setDock(t >= 1706.62 ? [{ text: '₹ Forward Discount', tone: 'coral', op: tw(t, 1706.62, 0.4) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div style="display:flex;gap:28px;width:1040px;">
          <div class="card-box hi-amber" style="flex:1;text-align:center;">
            <div class="tag32 c-slate">SPOT · 7% vs 4%</div>
            <div class="hero c-amber">₹85</div>
          </div>
          <div class="card-box ${fwdCard.cls}" style="flex:1;text-align:center;opacity:${fwdCard.op}">
            <div class="tag32 ${fwdCard.tc}">1-YR FORWARD</div>
            <div class="hero ${fwdCard.vc}">${fwdCard.val}</div>
          </div>
        </div>
        ${irpBanner ? `<div class="card-box ${irpBanner.cls}" style="width:1040px;">
          <div class="keyline ${irpBanner.c}">${irpBanner.txt}</div>
        </div>` : ''}
      </div>`;
    } else if (t < 1741.92) {
      const ans = t >= 1728.94;
      setNote('Dual Trap', 1, '#E67A68');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:920px;">
          <div class="keyline">Higher ₹ rate?</div>
        </div>
        ${ans ? `<div style="display:flex;gap:24px;width:920px;">
          <div class="card-box hi-sage" style="flex:1;text-align:center;">
            <div class="tag32 c-sage">TODAY</div>
            <div class="keyline c-sage">STRONGER</div>
          </div>
          <div class="card-box hi-coral" style="flex:1;text-align:center;">
            <div class="tag32 c-coral">FORWARD</div>
            <div class="keyline c-coral">DISCOUNT</div>
          </div>
        </div>` : `<div class="label c-amber">Two questions!</div>`}
      </div>`;
    } else if (t < 1757.30) {
      setNote('3 Drivers', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:820px;"><div class="label c-amber">1. RBI Policy</div></div>
        <div class="card-box hi-amber" style="width:820px;"><div class="label c-ivory">2. Money Market</div></div>
        <div class="card-box hi-amber" style="width:820px;"><div class="label c-sage">3. Global Rates</div></div>
      </div>`;
    } else if (t < 1772.36) {
      setNote('Discount', 1, '#E67A68');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:920px;">
          <div class="hero c-coral">Deduct from BOTH</div>
          <div class="keyline c-ivory">Buying & Selling</div>
        </div>
      </div>`;
    } else {
      setNote('Anchor', 1, '#62C79B');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">See-Saw + IRP</div>
        <div class="keyline c-ivory">Higher Rate → Forward Discount</div>
      </div>`;
    }
  };
})();
