// CH 5 (1784.95 – 2133.50s): Rate Systems, India's Reform Road (1947–1994), RBI Managed Float, FBIL Clock & Counter Answer
(function() {
  const A = window.A00;
  const { tw, camScale, setNote, setDock } = A;

  A.renderers[5] = function(t, stage) {
    // Scene 5A (1784.95 – 1827.68s): 3 Rate Systems + Devaluation vs Depreciation
    if (t < 1827.68) {
      const sc = camScale(t, 1784.95, 1827.68, 1.03);
      if (t < 1814.34) {
        const pFloat = tw(t, 1800.82, 0.4);
        const pMan = tw(t, 1803.94, 0.4);
        const sysCap = t >= 1809.00 ? 'India Today: Managed Float'
                     : t >= 1803.94 ? 'Market Sets · RBI Smooths'
                     : t >= 1800.82 ? 'Market Alone Sets Rate'
                     : t >= 1795.00 ? 'Central Bank Holds Fixed Rate'
                     : t >= 1790.00 ? '3 Exchange-Rate Systems'
                     : 'Who Sets India\'s Rate?';
        setNote('3 Systems', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div style="display:flex;gap:24px;width:1060px;">
            <div class="card-box ${t >= 1795.00 && t < 1800.82 ? 'hi-amber' : ''}" style="flex:1;text-align:center;">
              <div class="label ${t >= 1795.00 && t < 1800.82 ? 'c-amber' : 'c-slate'}">Fixed</div>
              <div class="tag32 c-slate">Official</div>
            </div>
            <div class="card-box ${t >= 1800.82 && t < 1803.94 ? 'hi-amber' : ''}" style="flex:1;text-align:center;opacity:${Math.max(0.3, pFloat).toFixed(3)}">
              <div class="label c-ivory">Floating</div>
              <div class="tag32 c-slate">Market</div>
            </div>
            <div class="card-box hi-sage" style="flex:1;text-align:center;opacity:${Math.max(0.3, pMan).toFixed(3)}">
              <div class="label c-sage">Managed</div>
              <div class="tag32 c-sage">India</div>
            </div>
          </div>
          <div class="card-box ${t >= 1803.94 ? 'hi-sage' : 'hi-amber'}" style="width:1060px;">
            <div class="keyline ${t >= 1803.94 ? 'c-sage' : 'c-amber'}">${sysCap}</div>
          </div>
        </div>`;
      } else {
        setNote('Fall Terms', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-coral" style="flex:1;">
            <div class="tag32 c-coral">FIXED CUT</div>
            <div class="hero c-coral" style="text-align:left;">Devaluation</div>
          </div>
          <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.3, tw(t, 1821.5, 0.4)).toFixed(3)}">
            <div class="tag32 c-amber">MARKET FALL</div>
            <div class="hero c-amber" style="text-align:left;">Depreciation</div>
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
        setNote('1991', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;"><div class="keyline">July 1991 (~18% cut)</div></div>
          ${ans ? `<div class="card-box hi-sage" style="width:900px;"><div class="hero c-sage">DEVALUATION</div></div>` : `<div class="label c-amber">Deval or Deprec?</div>`}
        </div>`;
        return;
      }
      // H37: 1998.57 – 2001.57 (Since when market determined?)
      if (t >= 1993.08) {
        const ans = t >= 2001.84;
        setNote('Exam Date', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;"><div class="keyline">Market-determined since?</div></div>
          ${ans ? `<div class="card-box hi-sage" style="width:900px;">
            <div class="hero c-sage">MARCH 1993</div>
          </div>` : `<div class="label c-amber">1991 · 92 · 93 · 94?</div>`}
        </div>`;
        return;
      }

      if (t < 1837.45) {
        // Intro to India's Rate Road (1827.68 – 1837.45s) — breaks up 13.8s stretch & tees up 1837.52s!
        const pSplit = t >= 1832.50;
        setNote('Rate Road', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div class="hero c-amber">India's Road to Market Rate</div>
          ${pSplit ? `<div style="display:flex;gap:28px;width:980px;">
            <div class="card-box hi-amber" style="flex:1;text-align:center;"><div class="label c-amber">1. Controlled (≤1991)</div></div>
            <div class="card-box hi-sage" style="flex:1;text-align:center;"><div class="label c-sage">2. 4 Reform Steps</div></div>
          </div>` : `<div class="card-box" style="width:760px;"><div class="keyline c-ivory">Two Stretches</div></div>`}
        </div>`;
      } else if (t < 1865.70) {
        // Controlled years SVG road — enters right at 1837.45s (hits 1837.52s sentence!)
        const sPar = t >= 1841.60;
        const s71 = t >= 1850.66;
        const s75 = t >= 1855.66;
        const ctrlCap = s75 ? 'Sep 1975: Pegged to Currency Basket'
                      : s71 ? '1971: Linked to Pound Sterling'
                      : sPar ? 'Post-WW2: Bretton Woods Par Value'
                      : 'The Controlled Years First';
        setNote('Pre-1991', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <svg width="1020" height="225" viewBox="0 0 1020 225">
            <line x1="90" y1="112" x2="930" y2="112" stroke="#2F3E4D" stroke-width="10" stroke-linecap="round"/>
            <rect x="40" y="42" width="260" height="140" rx="16" fill="${sPar ? 'rgba(232,176,92,0.28)' : '#1C252E'}" stroke="#E8B05C" stroke-width="${sPar ? 4.5 : 3}" opacity="${sPar ? 1 : 0.45}"/>
            <text x="170" y="125" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="36" font-weight="800" opacity="${sPar ? 1 : 0.45}">Par Value</text>

            <rect x="380" y="42" width="260" height="140" rx="16" fill="${s71 ? 'rgba(232,176,92,0.20)' : '#1C252E'}" stroke="${s71 ? '#E8B05C' : '#2F3E4D'}" stroke-width="3.5" opacity="${s71 ? 1 : 0.35}"/>
            <text x="510" y="99" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="36" font-weight="800" opacity="${s71 ? 1 : 0.35}">1971</text>
            <text x="510" y="149" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="700" opacity="${s71 ? 1 : 0.35}">£ Peg</text>

            <rect x="720" y="42" width="260" height="140" rx="16" fill="${s75 ? 'rgba(98,199,155,0.22)' : '#1C252E'}" stroke="${s75 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5" opacity="${s75 ? 1 : 0.35}"/>
            <text x="850" y="99" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="36" font-weight="800" opacity="${s75 ? 1 : 0.35}">1975</text>
            <text x="850" y="149" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="700" opacity="${s75 ? 1 : 0.35}">Basket</text>
          </svg>
          <div class="card-box ${s75 ? 'hi-sage' : 'hi-amber'}" style="width:980px;">
            <div class="label ${s75 ? 'c-sage' : 'c-amber'}">${ctrlCap}</div>
          </div>
        </div>`;
      } else {
        // 4 Reform Milestones with active live narration beat every ~5s!
        const s92 = t >= 1894.20;
        const s93 = t >= 1916.32;
        const s94 = t >= 1925.84;
        const refBeats = [
          { t0: 1986.50, cls: 'hi-sage',  c: 'c-sage',  txt: '93 Unified · 94 Convertible' },
          { t0: 1981.00, cls: 'hi-amber', c: 'c-amber', txt: 'Reform: 91 Deval · 92 Dual' },
          { t0: 1975.50, cls: 'hi-amber', c: 'c-ivory', txt: 'Controlled: Par · 71 £ · 75 Basket' },
          { t0: 1970.00, cls: 'hi-sage',  c: 'c-sage',  txt: 'Notebook: Jot Down the Road' },
          { t0: 1964.00, cls: 'hi-coral', c: 'c-coral', txt: 'Capital A/c: Separate Limits' },
          { t0: 1958.00, cls: 'hi-amber', c: 'c-amber', txt: 'Few Banned · Approved · Capped' },
          { t0: 1952.00, cls: 'hi-sage',  c: 'c-sage',  txt: 'Trade · Services · Travel Free' },
          { t0: 1946.00, cls: 'hi-sage',  c: 'c-ivory', txt: 'Everyday Payments Flow Freely' },
          { t0: 1940.00, cls: 'hi-amber', c: 'c-amber', txt: 'IMF Article VIII Accepted' },
          { t0: 1933.00, cls: 'hi-sage',  c: 'c-sage',  txt: 'Aug 1994: Current A/c Convertible' },
          { t0: 1925.84, cls: 'hi-sage',  c: 'c-sage',  txt: 'Step 4: August 1994 Freedom' },
          { t0: 1921.00, cls: 'hi-sage',  c: 'c-ivory', txt: 'Market-Determined From Mar 1993' },
          { t0: 1916.32, cls: 'hi-sage',  c: 'c-sage',  txt: 'Step 3: Mar 1993 Unified Rate' },
          { t0: 1910.50, cls: 'hi-coral', c: 'c-coral', txt: 'Today: No Official RBI Rate' },
          { t0: 1905.00, cls: 'hi-amber', c: 'c-ivory', txt: '40% Official · 60% Market' },
          { t0: 1899.50, cls: 'hi-amber', c: 'c-amber', txt: 'Dual Rate: Exporters Split' },
          { t0: 1894.20, cls: 'hi-amber', c: 'c-amber', txt: 'Step 2: Mar 1992 LERMS' },
          { t0: 1872.00, cls: 'hi-coral', c: 'c-coral', txt: 'July 1991: ~18% Devaluation' },
          { t0: 0,       cls: 'hi-coral', c: 'c-ivory', txt: 'Step 1: 1991 Dollar Crisis' },
        ];
        const rb = refBeats.find(b => t >= b.t0);
        setNote('1991–1994', 1, '#62C79B');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
          <svg width="1060" height="220" viewBox="0 0 1060 220">
            <line x1="80" y1="110" x2="980" y2="110" stroke="#62C79B" stroke-width="8" stroke-linecap="round"/>
            <rect x="20" y="34" width="235" height="150" rx="16" fill="#1C252E" stroke="#E67A68" stroke-width="3.5"/>
            <text x="137" y="92" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="38" font-weight="800">1991</text>
            <text x="137" y="144" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">~18%</text>

            <rect x="280" y="34" width="235" height="150" rx="16" fill="${s92 ? 'rgba(232,176,92,0.28)' : '#1C252E'}" stroke="${s92 ? '#E8B05C' : '#2F3E4D'}" stroke-width="4" opacity="${s92 ? 1 : 0.3}"/>
            <text x="397" y="92" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="38" font-weight="800" opacity="${s92 ? 1 : 0.3}">1992</text>
            <text x="397" y="144" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${s92 ? 1 : 0.3}">40/60</text>

            <rect x="540" y="34" width="235" height="150" rx="16" fill="${s93 ? 'rgba(98,199,155,0.22)' : '#232F3B'}" stroke="${s93 ? '#62C79B' : '#2F3E4D'}" stroke-width="4" opacity="${s93 ? 1 : 0.3}"/>
            <text x="657" y="92" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="38" font-weight="800" opacity="${s93 ? 1 : 0.3}">1993</text>
            <text x="657" y="144" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${s93 ? 1 : 0.3}">Unified</text>

            <rect x="800" y="34" width="235" height="150" rx="16" fill="${s94 ? 'rgba(98,199,155,0.22)' : '#1C252E'}" stroke="${s94 ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5" opacity="${s94 ? 1 : 0.3}"/>
            <text x="917" y="92" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="38" font-weight="800" opacity="${s94 ? 1 : 0.3}">1994</text>
            <text x="917" y="144" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${s94 ? 1 : 0.3}">Art VIII</text>
          </svg>
          <div class="card-box ${rb.cls}" style="width:1020px;">
            <div class="keyline ${rb.c}">${rb.txt}</div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 5C (2009.62 – 2075.61s): Story SVG — RBI Calming Waves + FBIL Noon Clock
    if (t < 2075.61) {
      const sc = camScale(t, 2009.62, 2075.61, 1.03);
      if (t < 2038.63) {
        setNote('RBI Role', 1, '#62C79B');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <svg width="960" height="250" viewBox="0 0 960 250">
            <path d="M40 135 L120 40 L200 220 L280 50 L360 210 L440 130 Q560 105 680 135 Q800 160 920 130"
              fill="none" stroke="#E8B05C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="460" y1="22" x2="460" y2="230" stroke="#62C79B" stroke-width="4" stroke-dasharray="10 8"/>
            <text x="230" y="242" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="32" font-weight="700">Swings</text>
            <text x="700" y="242" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="700">Smoothed</text>
          </svg>
          <div class="keyline c-ivory">RBI smooths · Never fixes</div>
        </div>`;
      } else {
        setNote('FBIL', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <svg width="360" height="340" viewBox="0 0 360 340" style="flex-shrink:0;">
            <circle cx="180" cy="165" r="130" fill="#1C252E" stroke="#E8B05C" stroke-width="4"/>
            <path d="M115 52 A130 130 0 0 1 245 52" fill="none" stroke="#62C79B" stroke-width="14" stroke-linecap="round"/>
            <line x1="180" y1="165" x2="180" y2="74" stroke="#F5F0E6" stroke-width="6" stroke-linecap="round"/>
            <line x1="180" y1="165" x2="234" y2="205" stroke="#E8B05C" stroke-width="6" stroke-linecap="round"/>
            <circle cx="180" cy="165" r="10" fill="#E8B05C"/>
            <text x="180" y="328" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="32" font-weight="800">11:30–12:30</text>
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
            <div class="hero c-amber" style="text-align:left;">FBIL (2018)</div>
            <div class="label c-ivory">15-min slice · ~1:30 PM</div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 5D (2075.61 – 2133.50s): Return to 11:00 AM Counter (H38, H39, H40)
    const sc = camScale(t, 2075.61, 2133.50, 1.03);
    if (t < 2101.81) {
      const ans = t >= 2087.59;
      setNote('11 AM', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:920px;">
          <div class="keyline">Officer A or Officer B?</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:920px;">
          <div class="hero c-sage">NEITHER</div>
        </div>` : `<div class="label c-amber">Who was right?</div>`}
      </div>`;
    } else if (t < 2123.95) {
      const ans = t >= 2114.05;
      setNote('Counter', 1, '#62C79B');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;">
          <div class="keyline">"Who changed it — RBI?"</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:940px;">
          <div class="keyline c-sage">Market + Margin · RBI smooths</div>
        </div>` : `<div class="label c-amber">Answer in 1 line</div>`}
      </div>`;
    } else {
      setNote('Anchor', 1, '#62C79B');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-sage">Market Since 1993</div>
        <div class="keyline c-ivory">RBI steadies · Never fixes</div>
      </div>`;
    }
  };
})();
