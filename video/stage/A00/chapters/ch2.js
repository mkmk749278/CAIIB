// CH 2 (365.25 – 840.95s): Price, Direct/Indirect Quotes, Calculators, OTC Market, Arbitrage & Risks
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, strikeSVG, calcHTML, setNote, setDock } = A;

  A.renderers[2] = function(t, stage) {
    // Scene 2A (365.25 – 404.00s): Direct vs Indirect Quotes
    if (t < 404.00) {
      const p0 = tw(t, 365.36, 0.45);
      const pDir = tw(t, 385.48, 0.45);
      const pInd = tw(t, 390.30, 0.45);
      const sc = camScale(t, 365.25, 404.00, 1.03);
      setNote('India = Direct Quote', pDir, '#E8B05C');
      setDock(t >= 394.0 ? [{ text: 'ASKED IN EXAM · Dec 24 & Dec 26', tone: 'amber', op: tw(t, 394.0, 0.4) }] : []);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;">
        <div class="hero" style="opacity:${p0.toFixed(3)}">Direct vs Indirect Quote</div>
        <div style="display:flex;gap:30px;width:1040px;">
          <div class="card-box hi-sage" style="flex:1;opacity:${Math.max(0.35, pDir).toFixed(3)}">
            <div class="tag32 c-sage">DIRECT (INDIA)</div>
            <div class="hero c-ivory" style="text-align:left;margin-top:8px;">₹85 = $1</div>
            <div class="tag32 c-slate">Home per 1 Foreign</div>
          </div>
          <div class="card-box" style="flex:1;opacity:${Math.max(0.25, pInd).toFixed(3)}">
            <div class="tag32 c-amber">INDIRECT / INVERSE</div>
            <div class="hero c-ivory" style="text-align:left;margin-top:8px;">$ / ₹1</div>
            <div class="tag32 c-slate">Foreign per 1 Home</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // Scene 2B (404.00 – 441.10s): Calculator Beat 1 — 1 ÷ 85 = 0.0117647 → 0.0118
    if (t < 441.10) {
      const sc = camScale(t, 404.00, 441.10, 1.028);
      let lcd = '0';
      let key = '';
      if (t >= 418.36) { lcd = '0.0117647'; key = '='; }
      else if (t >= 411.86) { lcd = '85'; key = '5'; }
      else if (t >= 409.60) { lcd = '1'; key = '÷'; }
      else if (t >= 408.00) { lcd = '1'; key = '1'; }

      const rounded = t >= 422.74;
      setNote('Inverse = 1 ÷ Rate', 1, '#E8B05C');
      setDock(t >= 427.94 ? [{ text: 'No-options typed · 4 decimals', tone: 'amber', op: tw(t, 427.94, 0.4) }] : []);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="keyline" style="text-align:left;">Direct: <span class="c-amber">₹85 / $1</span></div>
          <div class="label c-slate">1 ÷ 85 = 0.0117647</div>
          ${rounded ? `<div class="card-box hi-sage" style="opacity:${tw(t, 422.74, 0.35).toFixed(3)}">
            <div class="hero c-sage" style="text-align:left;">0.0118 USD/₹</div>
            <div class="tag32 c-ivory">Rounded to 4 decimal places</div>
          </div>` : `<div class="card-box hi-amber"><div class="label c-amber">Press: 1 ÷ 85 =</div></div>`}
        </div>
      </div>`;
      return;
    }

    // Scene 2C (441.10 – 481.26s): 4 Indirect Currencies (GBP, EUR, AUD, NZD) + Cross Rate Triangle
    if (t < 481.26) {
      const sc = camScale(t, 441.10, 481.26, 1.03);
      if (t < 466.24) {
        const list = [
          { t: 447.24, c: 'GBP', n: 'British Pound' },
          { t: 448.20, c: 'EUR', n: 'Euro' },
          { t: 449.04, c: 'AUD', n: 'Australian Dollar' },
          { t: 450.64, c: 'NZD', n: 'New Zealand Dollar' },
        ];
        setNote('Quoted as USD / 1 unit', 1, '#E8B05C');
        setDock([{ text: 'EXAM FAVOURITE · 4 Indirect', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;">
          <div class="keyline">4 Indirect Currencies vs USD</div>
          <div style="display:flex;gap:22px;width:1060px;justify-content:center;">
            ${list.map(x => `<div class="card-box hi-amber" style="flex:1;text-align:center;opacity:${Math.max(0.22, tw(t, x.t, 0.35)).toFixed(3)}">
              <div class="hero c-amber">${x.c}</div>
            </div>`).join('')}
          </div>
          <div class="label c-slate">USD per 1 GBP · EUR · AUD · NZD</div>
        </div>`;
      } else {
        setNote('Cross Rate via USD', 1, '#62C79B');
        setDock([{ text: 'Common currency: USD', tone: 'sage', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <svg width="860" height="300" viewBox="0 0 860 300">
            <line x1="170" y1="220" x2="430" y2="70" stroke="#E8B05C" stroke-width="5"/>
            <line x1="430" y1="70" x2="690" y2="220" stroke="#E8B05C" stroke-width="5"/>
            <line x1="210" y1="220" x2="650" y2="220" stroke="#62C79B" stroke-width="5" stroke-dasharray="14 10"/>
            <rect x="330" y="20" width="200" height="82" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="430" y="74" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="38" font-weight="800">USD</text>
            <rect x="60" y="180" width="220" height="84" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="170" y="234" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="36" font-weight="800">Currency A</text>
            <rect x="580" y="180" width="220" height="84" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="690" y="234" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="36" font-weight="800">Currency B</text>
          </svg>
          <div class="keyline c-sage">Cross Rate = Built through USD</div>
        </div>`;
      }
      return;
    }

    // Scene 2D (481.26 – 525.30s): Direction Checks (H10 488.28-491.28, H11 508.53-511.53)
    if (t < 525.30) {
      const sc = camScale(t, 481.26, 525.30, 1.03);
      if (t < 501.38) {
        const ans = t >= 491.62;
        setNote('Direction Check', 1, '#E8B05C');
        setDock(ans ? [{ text: '₹85.20 → ₹85.65 = Weaker ₹', tone: 'coral', op: tw(t, 494.76, 0.35) }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:920px;">
            <div class="keyline">More ₹ needed for $1 → Stronger or Weaker ₹?</div>
          </div>
          ${ans ? `<div class="card-box hi-coral" style="width:920px;opacity:${tw(t, 491.62, 0.35).toFixed(3)}">
            <div class="hero c-coral">WEAKER RUPEE</div>
            <div class="label c-ivory" style="text-align:center;">Each ₹ buys less of a dollar</div>
          </div>` : `<div class="label c-amber">Think: ₹85.20 → ₹85.65</div>`}
        </div>`;
      } else {
        const ans = t >= 511.88;
        setNote('Importer vs Exporter', 1, '#E8B05C');
        setDock(ans ? [{ text: 'Importer: Strong ₹ · Exporter: Weak ₹', tone: 'sage', op: tw(t, 516.0, 0.35) }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:920px;">
            <div class="keyline">Importer pays $ → Wants Strong or Weak ₹?</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:920px;opacity:${tw(t, 511.88, 0.35).toFixed(3)}">
            <div class="hero c-sage">STRONG RUPEE</div>
            <div class="label c-ivory" style="text-align:center;">Fewer ₹ paid per dollar</div>
          </div>` : `<div class="label c-amber">Pays dollars out</div>`}
        </div>`;
      }
      return;
    }

    // Scene 2E (525.30 – 577.86s): Story SVG — OTC Global Sun Market (No Building)
    if (t < 577.86) {
      const p0 = tw(t, 525.30, 0.45);
      const pOtc = tw(t, 537.74, 0.45);
      const pSun = tw(t, 553.42, 0.45);
      const pHrs = tw(t, 565.90, 0.45);
      const sc = camScale(t, 525.30, 577.86, 1.03);
      const sunX = 110 + 740 * clamp((t - 553.42) / 14.0, 0, 1);

      setNote(t >= 565.90 ? 'India: 9 AM – 5 PM' : 'OTC · No Building', p0, '#E8B05C');
      setDock(t >= 565.90 ? [{ text: 'Onshore FCY/INR · Mon–Fri 9–5', tone: 'sage', op: pHrs }] : [{ text: 'Over-the-Counter (OTC)', tone: 'amber', op: pOtc }]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;">
        <svg width="980" height="295" viewBox="0 0 980 295" style="opacity:${p0.toFixed(3)}">
          <!-- Sun arc across global dealing desks -->
          <path d="M90 220 Q490 20 890 220" fill="none" stroke="#E8B05C" stroke-width="4" stroke-dasharray="10 10" opacity="${Math.max(0.25, pSun).toFixed(3)}"/>
          <circle cx="${sunX.toFixed(1)}" cy="${(220 - 155 * Math.sin(Math.PI * clamp((t - 553.42) / 14.0, 0, 1))).toFixed(1)}" r="20" fill="#E8B05C" opacity="${Math.max(0.3, pSun).toFixed(3)}"/>
          <!-- 4 Dealer Screens -->
          <rect x="40" y="186" width="200" height="84" rx="14" fill="#1C252E" stroke="#62C79B" stroke-width="3"/>
          <text x="140" y="238" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">Sydney</text>
          <rect x="275" y="186" width="200" height="84" rx="14" fill="#1C252E" stroke="#62C79B" stroke-width="3"/>
          <text x="375" y="238" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">Tokyo</text>
          <rect x="510" y="186" width="200" height="84" rx="14" fill="#232F3B" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="610" y="238" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="800">Mumbai</text>
          <rect x="745" y="186" width="200" height="84" rx="14" fill="#1C252E" stroke="#62C79B" stroke-width="3"/>
          <text x="845" y="238" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">New York</text>
        </svg>
        <div class="keyline">${t >= 565.90 ? 'India Onshore: <span class="c-amber">9 AM – 5 PM · Mon–Fri</span>' : 'Dealer-to-Dealer on Screens · 24h Weekdays'}</div>
      </div>`;
      return;
    }

    // Scene 2F (577.86 – 646.86s): 6 Players, 5 Motives, Hedging vs Speculation (H12 638.60-641.60)
    if (t < 646.86) {
      const sc = camScale(t, 577.86, 646.86, 1.03);
      if (t < 598.26) {
        const players = ['RBI (Central Bank)', 'Banks', 'Companies', 'Investors & Funds', 'Brokers', 'Individuals'];
        const idx = clamp(Math.floor((t - 582.5) / 2.4), 0, 5);
        setNote('6 Market Players', 1, '#E8B05C');
        setDock([{ text: `Player ${idx + 1} of 6`, tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
          <div class="tag32 c-slate">WHO TRADES IN FOREX</div>
          <div class="card-box hi-amber" style="width:780px;">
            <div class="hero c-amber">${players[idx]}</div>
          </div>
          <div class="label c-slate">${idx > 0 ? players.slice(0, idx).slice(-2).join(' · ') : 'Central bank sets the frame'}</div>
        </div>`;
      } else if (t < 619.14) {
        const motives = ['Trade', 'Investment', 'Hedging', 'Speculation', 'Arbitrage'];
        const idx = clamp(Math.floor((t - 600.5) / 3.4), 0, 4);
        setNote('5 Motives', 1, '#62C79B');
        setDock([{ text: `Motive ${idx + 1} of 5`, tone: 'sage', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
          <div class="tag32 c-slate">WHY THEY COME TO FOREX</div>
          <div class="card-box hi-sage" style="width:760px;">
            <div class="hero c-sage">${motives[idx]}</div>
          </div>
          <div class="label c-slate">${idx > 0 ? motives.slice(0, idx).slice(-2).join(' · ') : 'Five exam keywords'}</div>
        </div>`;
      } else {
        const isQ = t >= 629.90;
        const ans = t >= 642.04; // strictly after H12 (638.60–641.60)
        setNote(isQ ? 'Hedge or Speculate?' : 'Protect vs Bet', 1, '#E8B05C');
        setDock(ans ? [{ text: 'HEDGING · Protects', tone: 'sage', op: tw(t, 642.04, 0.35) }] : []);
        if (!isQ) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
            <div class="card-box hi-sage" style="flex:1;">
              <div class="hero c-sage">Hedging</div>
              <div class="label c-ivory" style="text-align:center;margin-top:10px;">Protect from rate change</div>
            </div>
            <div class="card-box hi-coral" style="flex:1;">
              <div class="hero c-coral">Speculation</div>
              <div class="label c-ivory" style="text-align:center;margin-top:10px;">Bet on rate direction</div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
            <div class="card-box hi-amber" style="width:940px;">
              <div class="keyline">Fixes dollar rate today for 3-month payment</div>
            </div>
            ${ans ? `<div class="card-box hi-sage" style="width:940px;opacity:${tw(t, 642.04, 0.35).toFixed(3)}">
              <div class="hero c-sage">HEDGING</div>
            </div>` : `<div class="label c-amber">Hedging or Speculation?</div>`}
          </div>`;
        }
      }
      return;
    }

    // Scene 2G (646.86 – 716.32s): Simple vs Compound Arbitrage + Calculator Beat 2 (₹1,500 profit)
    if (t < 716.32) {
      const sc = camScale(t, 646.86, 716.32, 1.03);
      if (t < 681.94) {
        const pComp = tw(t, 667.0, 0.45);
        setNote('Buy Low · Sell High', 1, '#62C79B');
        setDock([{ text: 'Simultaneous sure gain', tone: 'sage', op: 1 }]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          <div class="card-box hi-sage" style="flex:1;">
            <div class="tag32 c-sage">2 CENTRES</div>
            <div class="hero c-ivory" style="text-align:left;margin-top:8px;">Simple</div>
            <div class="label c-slate">City A → City B</div>
          </div>
          <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.3, pComp).toFixed(3)}">
            <div class="tag32 c-amber">3+ CURRENCIES</div>
            <div class="hero c-ivory" style="text-align:left;margin-top:8px;">Compound</div>
            <div class="label c-slate">₹ → $ → € → ₹</div>
          </div>
        </div>`;
      } else {
        let lcd = '0';
        let key = '';
        if (t >= 711.98) { lcd = '1500'; key = '='; }
        else if (t >= 709.40) { lcd = '10000'; key = '×'; }
        else if (t >= 704.28) { lcd = '0.15'; key = '='; }
        else if (t >= 701.72) { lcd = '84.20'; key = '-'; }
        else if (t >= 699.84) { lcd = '84.35'; key = '5'; }

        setNote('Arbitrage Calculator', 1, '#62C79B');
        setDock(t >= 711.98 ? [{ text: 'Locked-in profit: ₹1,500', tone: 'sage', op: tw(t, 711.98, 0.35) }] : []);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          ${calcHTML(lcd, key)}
          <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
            <div class="label c-slate">Buy USD 10,000 @ ₹84.20</div>
            <div class="label c-amber">Sell USD 10,000 @ ₹84.35</div>
            ${t >= 704.28 ? `<div class="label c-sage">Gain: ₹0.15 × 10,000</div>` : ''}
            ${t >= 711.98 ? `<div class="card-box hi-sage" style="opacity:${tw(t, 711.98, 0.35).toFixed(3)}">
              <div class="hero c-sage" style="text-align:left;">₹1,500 Profit</div>
            </div>` : ''}
          </div>
        </div>`;
      }
      return;
    }

    // Scene 2H (716.32 – 764.12s): 3 Types of Forex Risk
    if (t < 764.12) {
      const sc = camScale(t, 716.32, 764.12, 1.03);
      const cur = t >= 755.70 ? 2 : t >= 746.20 ? 1 : 0;
      const risks = [
        { k: 'Transaction Risk', d: 'Cash-flow loss on contracted bill / loan' },
        { k: 'Translation Risk', d: 'Accounting restatement of balance sheet' },
        { k: 'Economic Risk', d: 'Long-term hit to future earning power' },
      ];
      setNote('3 Forex Risks', 1, '#E67A68');
      setDock([{ text: 'ASKED IN EXAM', tone: 'coral', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;">
        ${risks.map((r, i) => {
          const op = i === cur ? 1 : i < cur ? 0.5 : 0.25;
          return `<div class="card-box ${i === cur ? 'hi-coral' : ''}" style="width:940px;opacity:${op};">
            <div class="label ${i === cur ? 'c-coral' : 'c-ivory'}">${r.k}</div>
            <div class="tag32 c-slate" style="margin-top:4px;">${r.d}</div>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    // Scene 2I (764.12 – 840.95s): Story SVG — Two Floors (Interbank + Merchant) + Checks H13, H14, H15
    const sc = camScale(t, 764.12, 840.95, 1.03);
    if (t < 784.54) {
      const pMerch = tw(t, 772.54, 0.45);
      setNote('Two Floors of Forex', 1, '#E8B05C');
      setDock([{ text: 'Counter = Interbank + Margin', tone: 'amber', op: pMerch }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <svg width="960" height="330" viewBox="0 0 960 330">
          <!-- Upper Floor: Interbank -->
          <rect x="60" y="20" width="840" height="126" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="480" y="76" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="40" font-weight="800">INTERBANK MARKET</text>
          <text x="480" y="122" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">Bank ↔ Bank · Wholesale</text>
          <!-- Arrow down -->
          <path d="M480 148 L480 184" stroke="#62C79B" stroke-width="5"/>
          <!-- Lower Floor: Merchant -->
          <rect x="60" y="186" width="840" height="126" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5" opacity="${Math.max(0.3, pMerch).toFixed(3)}"/>
          <text x="480" y="242" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="40" font-weight="800" opacity="${Math.max(0.3, pMerch).toFixed(3)}">MERCHANT MARKET</text>
          <text x="480" y="288" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${Math.max(0.3, pMerch).toFixed(3)}">Bank ↔ Any Customer</text>
        </svg>
      </div>`;
    } else if (t < 799.0) {
      const ans = t >= 795.22; // after H13 (791.97–794.97)
      setNote('Quick Check', 1, '#E8B05C');
      setDock(ans ? [{ text: 'COMPOUND · 3 Currencies', tone: 'sage', op: tw(t, 795.22, 0.3) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="card-box hi-amber" style="width:900px;"><div class="keyline">₹ → $ → € → ₹ for a profit</div></div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;"><div class="hero c-sage">COMPOUND ARBITRAGE</div></div>` : `<div class="label c-amber">Simple or Compound?</div>`}
      </div>`;
    } else if (t < 809.72) {
      const ans = t >= 806.74; // after H14 (803.44–806.44)
      setNote('Quick Check', 1, '#E8B05C');
      setDock(ans ? [{ text: 'MERCHANT MARKET', tone: 'sage', op: tw(t, 806.74, 0.3) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="card-box hi-amber" style="width:900px;"><div class="keyline">Branch sells dollars to a student</div></div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;"><div class="hero c-sage">MERCHANT MARKET</div></div>` : `<div class="label c-amber">Interbank or Merchant?</div>`}
      </div>`;
    } else {
      const pLink = tw(t, 822.86, 0.45);
      setNote(t >= 822.86 ? 'Counter = Interbank + Margin' : 'Shorthand: USD mio', 1, '#E8B05C');
      setDock(t >= 830.0 ? [{ text: 'ASKED IN EXAM · Dec 25 & Jun 26', tone: 'amber', op: tw(t, 830.0, 0.4) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;">
        ${t < 822.86 ? `
          <div class="hero c-amber">USD mio</div>
          <div class="keyline c-ivory">= US Dollars in Millions</div>
        ` : `
          <div class="card-box hi-amber" style="width:960px;opacity:${pLink.toFixed(3)}">
            <div class="hero c-amber">Counter Rate</div>
            <div class="keyline c-ivory" style="margin-top:10px;">= Interbank Rate + Bank Margin</div>
          </div>
        `}
      </div>`;
    }
  };
})();
