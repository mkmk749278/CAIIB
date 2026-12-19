// CH 5 (1784.95 – 2133.50s): Rate Systems, India's Reform Road (1947–1994), RBI Managed Float, FBIL Clock & Counter Answer
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, strikeSVG, setNote, setDock } = A;

  A.renderers[5] = function(t, stage) {
    // Scene 5A (1784.95 – 1827.68s): 3 Rate Systems + Devaluation vs Depreciation
    if (t < 1827.68) {
      const sc = camScale(t, 1784.95, 1827.68, 1.03);
      if (t < 1814.34) {
        const pFloat = tw(t, 1800.82, 0.4);
        const pMan = tw(t, 1803.94, 0.4);
        setNote('3 Rate Systems', 1, '#E8B05C');
        setDock([{ text: 'India = Managed Float', tone: 'sage', op: pMan }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;">
          <div class="keyline">Who sets the exchange rate?</div>
          <div style="display:flex;gap:24px;width:1060px;">
            <div class="card-box" style="flex:1;text-align:center;">
              <div class="label c-slate">Fixed</div>
              <div class="tag32 c-slate" style="margin-top:8px;">Official</div>
            </div>
            <div class="card-box" style="flex:1;text-align:center;opacity:${Math.max(0.3, pFloat).toFixed(3)}">
              <div class="label c-ivory">Floating</div>
              <div class="tag32 c-slate" style="margin-top:8px;">Market only</div>
            </div>
            <div class="card-box hi-sage" style="flex:1;text-align:center;opacity:${Math.max(0.3, pMan).toFixed(3)}">
              <div class="label c-sage">Managed Float</div>
              <div class="tag32 c-sage" style="margin-top:8px;">Market + RBI smooths</div>
            </div>
          </div>
        </div>`;
      } else {
        setNote('Official vs Market Fall', 1, '#E8B05C');
        setDock([{ text: 'Market rise = Appreciation', tone: 'sage', op: tw(t, 1824.5, 0.35) }]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          <div class="card-box hi-coral" style="flex:1;">
            <div class="tag32 c-coral">FIXED RATE CUT</div>
            <div class="hero c-coral" style="text-align:left;margin-top:8px;">Devaluation</div>
            <div class="label c-ivory">Official action</div>
          </div>
          <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.3, tw(t, 1821.5, 0.4)).toFixed(3)}">
            <div class="tag32 c-amber">MARKET FALL</div>
            <div class="hero c-amber" style="text-align:left;margin-top:8px;">Depreciation</div>
            <div class="label c-ivory">Floating market</div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 5B (1827.68 – 2009.62s): Story SVG — India's Reform Road (Controlled Years + 1991–1994, H35, H36, H37)
    if (t < 2009.62) {
      const sc = camScale(t, 1827.68, 2009.62, 1.03);
      // H35: 1882.04 – 1885.04 (1991 cut: devaluation or depreciation?)
      if (t >= 1878.02 && t < 1891.62) {
        const ans = t >= 1885.04;
        setNote('1991 Cut', 1, '#E8B05C');
        setDock(ans ? [{ text: 'DEVALUATION · Official', tone: 'sage', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:920px;"><div class="keyline">July 1991 (~18% cut): Devaluation or Depreciation?</div></div>
          ${ans ? `<div class="card-box hi-sage" style="width:920px;"><div class="hero c-sage">DEVALUATION</div></div>` : `<div class="label c-amber">Official cut vs market fall</div>`}
        </div>`;
        return;
      }
      // H37: 1998.57 – 2001.57 (Since when market determined?)
      if (t >= 1993.08) {
        const ans = t >= 2001.84;
        setNote('Exam Favourite Date', 1, '#E8B05C');
        setDock([{ text: 'ASKED IN EXAM', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:940px;"><div class="keyline">Since when is the rupee market-determined?</div></div>
          ${ans ? `<div class="card-box hi-sage" style="width:940px;">
            <div class="hero c-sage">MARCH 1993</div>
            <div class="label c-ivory" style="text-align:center;">Not 1991 (Deval) · Not 1992 (LERMS)</div>
          </div>` : `<div class="label c-amber">1991 · 1992 · 1993 · 1994?</div>`}
        </div>`;
        return;
      }

      if (t < 1865.70) {
        // Controlled years SVG road
        const s71 = t >= 1850.66;
        const s75 = t >= 1855.66;
        setNote('Controlled Years (to 1991)', 1, '#8D99A6');
        setDock([{ text: 'Par Value → 1971 £ → 1975 Basket', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <svg width="1020" height="270" viewBox="0 0 1020 270">
            <line x1="90" y1="135" x2="930" y2="135" stroke="#2F3E4D" stroke-width="10" stroke-linecap="round"/>
            <rect x="40" y="65" width="260" height="140" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="170" y="122" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="34" font-weight="800">Par Value</text>
            <text x="170" y="172" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">Bretton Woods</text>

            <rect x="380" y="65" width="260" height="140" rx="16" fill="#1C252E" stroke="${s71 ? '#E8B05C' : '#2F3E4D'}" stroke-width="3.5" opacity="${s71 ? 1 : 0.35}"/>
            <text x="510" y="122" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="36" font-weight="800" opacity="${s71 ? 1 : 0.35}">1971</text>
            <text x="510" y="172" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="700" opacity="${s71 ? 1 : 0.35}">Pound £</text>

            <rect x="720" y="65" width="260" height="140" rx="16" fill="#1C252E" stroke="${s75 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5" opacity="${s75 ? 1 : 0.35}"/>
            <text x="850" y="122" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="36" font-weight="800" opacity="${s75 ? 1 : 0.35}">Sep 1975</text>
            <text x="850" y="172" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="700" opacity="${s75 ? 1 : 0.35}">Basket Peg</text>
          </svg>
        </div>`;
      } else {
        // 4 Reform Milestones (1991, 1992, 1993, 1994) + Notebook Pause H36 (1989.08-1993.08)
        const s92 = t >= 1891.62;
        const s93 = t >= 1916.32;
        const s94 = t >= 1925.84;
        setNote(t >= 1968.60 ? 'Jot the 4 steps' : '4 Reform Steps', 1, '#62C79B');
        setDock(s94 ? [{ text: '1994: IMF Art VIII · Current A/c', tone: 'sage', op: 1 }] : s92 ? [{ text: 'LERMS 1992: 40% Official · 60% Market', tone: 'amber', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;">
          <svg width="1060" height="270" viewBox="0 0 1060 270">
            <line x1="80" y1="135" x2="980" y2="135" stroke="#62C79B" stroke-width="8" stroke-linecap="round"/>
            <rect x="20" y="58" width="235" height="154" rx="16" fill="#1C252E" stroke="#E67A68" stroke-width="3.5"/>
            <text x="137" y="114" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="38" font-weight="800">1991</text>
            <text x="137" y="168" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">Deval ~18%</text>

            <rect x="280" y="58" width="235" height="154" rx="16" fill="#1C252E" stroke="${s92 ? '#E8B05C' : '#2F3E4D'}" stroke-width="3.5" opacity="${s92 ? 1 : 0.3}"/>
            <text x="397" y="114" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="38" font-weight="800" opacity="${s92 ? 1 : 0.3}">1992</text>
            <text x="397" y="168" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${s92 ? 1 : 0.3}">LERMS 40/60</text>

            <rect x="540" y="58" width="235" height="154" rx="16" fill="#232F3B" stroke="${s93 ? '#62C79B' : '#2F3E4D'}" stroke-width="4" opacity="${s93 ? 1 : 0.3}"/>
            <text x="657" y="114" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="38" font-weight="800" opacity="${s93 ? 1 : 0.3}">1993</text>
            <text x="657" y="168" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${s93 ? 1 : 0.3}">Unified</text>

            <rect x="800" y="58" width="235" height="154" rx="16" fill="#1C252E" stroke="${s94 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5" opacity="${s94 ? 1 : 0.3}"/>
            <text x="917" y="114" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="38" font-weight="800" opacity="${s94 ? 1 : 0.3}">1994</text>
            <text x="917" y="168" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${s94 ? 1 : 0.3}">Curr. A/c</text>
          </svg>
          <div class="label c-ivory">${s94 ? 'Current A/c Convertible (Capital A/c has own limits)' : s93 ? 'March 1993 · Market-Determined Rate' : 'Reform Road · 1991 to 1994'}</div>
        </div>`;
      }
      return;
    }

    // Scene 5C (2009.62 – 2075.61s): Story SVG — RBI Calming Waves + FBIL Noon Clock
    if (t < 2075.61) {
      const sc = camScale(t, 2009.62, 2075.61, 1.03);
      if (t < 2038.63) {
        setNote('RBI Calms Wild Swings', 1, '#62C79B');
        setDock([{ text: 'Managed Float · Not Fixed', tone: 'sage', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;">
          <svg width="960" height="260" viewBox="0 0 960 260">
            <!-- Wild spiky wave on left, smoothed wave on right -->
            <path d="M40 140 L120 45 L200 225 L280 55 L360 215 L440 135 Q560 110 680 140 Q800 165 920 135"
              fill="none" stroke="#E8B05C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="460" y1="26" x2="460" y2="236" stroke="#62C79B" stroke-width="4" stroke-dasharray="10 8"/>
            <text x="230" y="250" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="32" font-weight="700">Wild Swings</text>
            <text x="700" y="250" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="700">RBI Reserves Smooth</text>
          </svg>
          <div class="keyline c-ivory">RBI buys / sells $ from reserves — never fixes rate</div>
        </div>`;
      } else {
        setNote('FBIL Reference Rate', 1, '#E8B05C');
        setDock([{ text: 'Since July 2018 · Benchmark Only', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          <svg width="360" height="340" viewBox="0 0 360 340" style="flex-shrink:0;">
            <circle cx="180" cy="170" r="136" fill="#1C252E" stroke="#E8B05C" stroke-width="4"/>
            <!-- 11:30 to 12:30 arc highlight -->
            <path d="M112 52 A136 136 0 0 1 248 52" fill="none" stroke="#62C79B" stroke-width="14" stroke-linecap="round"/>
            <line x1="180" y1="170" x2="180" y2="76" stroke="#F5F0E6" stroke-width="6" stroke-linecap="round"/>
            <line x1="180" y1="170" x2="236" y2="210" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"/>
            <circle cx="180" cy="170" r="10" fill="#E8B05C"/>
            <text x="180" y="330" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="800">11:30 – 12:30</text>
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
            <div class="hero c-amber" style="text-align:left;">FBIL</div>
            <div class="label c-ivory">Random 15-min slice around noon</div>
            <div class="label c-sage">Published ~1:30 PM · Reports only</div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 5D (2075.61 – 2133.50s): Return to 11:00 AM Counter (H38 2083.29-2087.29, H39 2108.87-2113.87, H40 2132.43-2133.43)
    const sc = camScale(t, 2075.61, 2133.50, 1.03);
    if (t < 2101.81) {
      const ans = t >= 2087.59; // after H38 (2083.29–2087.29)
      setNote('Back to 11:00 AM', 1, '#E8B05C');
      setDock(ans ? [{ text: 'NEITHER · Market + Margin', tone: 'sage', op: 1 }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
        <div class="card-box hi-amber" style="width:960px;">
          <div class="keyline">RBI fixes it — OR — Bank picks any rate?</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:960px;">
          <div class="hero c-sage">NEITHER</div>
          <div class="label c-ivory" style="text-align:center;">Board = Interbank Market Rate + Margin</div>
        </div>` : `<div class="label c-amber">Which officer was right?</div>`}
      </div>`;
    } else if (t < 2123.95) {
      const ans = t >= 2114.05; // after H39 (2108.87–2113.87)
      setNote('You Take the Counter', 1, '#62C79B');
      setDock(ans ? [{ text: 'Calm · Accurate · 1 Line', tone: 'sage', op: 1 }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
        <div class="card-box hi-amber" style="width:980px;">
          <div class="keyline">Customer: "Who changed it — RBI?"</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:980px;">
          <div class="label c-sage">"Market moved; RBI only calms wild swings; board = interbank + margin."</div>
        </div>` : `<div class="label c-amber">Answer him out loud in one line</div>`}
      </div>`;
    } else {
      setNote('Chapter 5 Anchor', 1, '#62C79B');
      setDock([{ text: 'Market since 1993 · RBI steadies', tone: 'sage', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="hero c-sage">Market Since 1993</div>
        <div class="keyline c-ivory">RBI steadies · Never fixes</div>
      </div>`;
    }
  };
})();
