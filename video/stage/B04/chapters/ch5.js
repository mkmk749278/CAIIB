(function (root) {
  const { C, step, heading, card, pauseRing, pauseQuestion, answerCard } = root.B04;

  function render(t) {
    if (t < 917.11) {
      return pauseQuestion({
        t, holdStart: 912.85, holdDur: 4.0,
        title: 'Bridge to Basel II',
        lines: ['In 1996, what could banks use for the first time?'],
      });
    }

    if (t < 958.31) {
      const t70 = 917.11, t70b = 919.49, t71 = 932.37, t71b = 935.27, t71c = 937.51, t71d = 944.07;
      const t72 = 948.57, t72b = 952.45;
      if (t < t71) {
        let out = heading('Basel II — Risk Sensitivity', '', step(t, t70));
        out += card({
          x: 200, y: 205, w: 880, h: 230,
          head: t >= t70b ? 'June 2004 · June 2006' : 'Internal Models',
          big: 'Basel II',
          body: t >= t70b ? 'Extended to credit risk' : 'Risk-sensitive weights',
          tone: 'teal', p: step(t, t70),
        });
        return out;
      }
      let out = heading('Basel II — Three Pillars', 'June 2004 · June 2006', 1);
      out += card({ x: 290, y: 145, w: 700, h: 85, head: 'Three Pillars Framework', tone: 'dark', p: step(t, t71) });
      out += card({ x: 90, y: 260, w: 340, h: 245, head: 'Pillar 1', big: 'Capital', body: 'Min capital', tone: 'gold', p: step(t, t71b) });
      out += card({ x: 470, y: 260, w: 340, h: 245, head: 'Pillar 2', big: 'Review', body: 'Supervisory', tone: 'teal', p: step(t, t71c) });
      out += card({ x: 850, y: 260, w: 340, h: 245, head: 'Pillar 3', big: 'Disclosure', body: 'Market check', tone: 'gold', p: step(t, t71d) });
      if (t >= t72) {
        out += card({ x: 240, y: 530, w: 800, h: 100, head: t >= t72b ? 'Asked Dec 2024 & Jun 2026' : 'Capital → Review → Disclosure', tone: 'dark', p: step(t, t72) });
      }
      return out;
    }

    if (t < 976.33) {
      const t73 = 958.31;
      let out = heading('Pillar 1 — Three Risks', '', 1);
      out += card({ x: 90, y: 165, w: 340, h: 170, head: '1. Credit', body: '1988', tone: 'teal', p: step(t, t73) });
      out += card({ x: 470, y: 165, w: 340, h: 170, head: '2. Market', body: '1996', tone: 'teal', p: step(t, t73 + 2.0) });
      out += card({ x: 850, y: 165, w: 340, h: 170, head: '3. Operational', body: 'New in Basel II', tone: 'gold', p: step(t, t73 + 4.5) });
      out += card({ x: 220, y: 395, w: 840, h: 155, head: 'Excluded from Op Risk', body: 'Strategic & Reputational', tone: 'coral', p: step(t, t73 + 11.5), strike: true, strikeP: step(t, t73 + 12.5) });
      return out;
    }

    if (t < 1033.73) {
      const t74 = 976.33, t75 = 992.55, t76 = 1014.51, t76b = 1021.49, t76c = 1028.97;
      if (t >= t76) {
        let out = heading('Foundation vs Advanced IRB', t >= t76c ? 'Tested Dec 2026' : '', 1);
        out += card({ x: 100, y: 175, w: 510, h: 270, head: 'Foundation IRB', big: 'PD Only', body: 'Supervisor gives rest', tone: 'teal', p: step(t, t76) });
        out += card({ x: 670, y: 175, w: 510, h: 270, head: 'Advanced IRB', big: 'All Four', body: 'PD, LGD, EAD, M', tone: 'gold', p: step(t, t76b) });
        return out;
      }
      if (t >= t75) {
        let out = heading('Four IRB Inputs', '', 1);
        out += card({ x: 100, y: 165, w: 510, h: 165, head: 'PD', body: 'Probability of default', tone: 'gold', p: step(t, t75 + 2.0) });
        out += card({ x: 670, y: 165, w: 510, h: 165, head: 'LGD', body: 'Loss given default', tone: 'teal', p: step(t, t75 + 7.0) });
        out += card({ x: 100, y: 375, w: 510, h: 165, head: 'EAD', body: 'Exposure at default', tone: 'teal', p: step(t, t75 + 12.0) });
        out += card({ x: 670, y: 375, w: 510, h: 165, head: 'M', body: 'Effective maturity', tone: 'gold', p: step(t, t75 + 17.0) });
        return out;
      }
      let out = heading('Credit Risk Menu', '', step(t, t74));
      out += card({ x: 120, y: 195, w: 480, h: 240, head: 'Standardised', body: 'External ratings', tone: 'teal', p: step(t, t74 + 2.5) });
      out += card({ x: 680, y: 195, w: 480, h: 240, head: 'IRB', body: 'Own rating system', tone: 'gold', p: step(t, t74 + 7.5) });
      return out;
    }

    if (t < 1050.33) {
      const t77 = 1033.73, t77b = 1036.15, t77c = 1039.17, t77d = 1041.09, t77e = 1045.41;
      let out = heading('Operational & Market Menus', '', 1);
      out += card({ x: 90, y: 165, w: 340, h: 165, head: 'Op Risk 1', body: 'BIA (Basic)', tone: 'gold', p: step(t, t77b) });
      out += card({ x: 470, y: 165, w: 340, h: 165, head: 'Op Risk 2', body: 'Standardised', tone: 'gold', p: step(t, t77c) });
      out += card({ x: 850, y: 165, w: 340, h: 165, head: 'Op Risk 3', body: 'AMA (Advanced)', tone: 'gold', p: step(t, t77d) });
      if (t >= t77e) {
        out += card({ x: 140, y: 390, w: 1000, h: 160, head: 'Market Risk (1996 Choice)', body: 'Standardised  or  Internal Models', tone: 'teal', p: step(t, t77e) });
      }
      return out;
    }

    if (t < 1089.15) {
      const t78 = 1050.33, t78a = 1062.47, t78a2 = 1065.81, t79 = 1071.27, t79b = 1084.17;
      let out = heading('Cooperation & Scope', '', 1);
      out += card({
        x: 120, y: 155, w: 1040, h: 165,
        head: t >= t78a ? 'Stay with Basel II (Not III)' : 'Home–Host Cooperation',
        body: t >= t78a2 ? 'Committee history: Basel II' : 'Home supervisor leads',
        tone: 'gold', p: step(t, t78), dim: t >= t79,
      });
      if (t >= t79) {
        out += card({ x: 120, y: 375, w: 490, h: 170, head: 'Consolidated + Solo', body: 'No double-counting', tone: 'teal', p: step(t, t79) });
      }
      if (t >= t79b) {
        out += card({ x: 670, y: 375, w: 490, h: 170, head: 'Insurance Units', body: 'Deducted from capital', tone: 'coral', p: step(t, t79b) });
      }
      return out;
    }

    if (t < 1126.47) {
      const t80 = 1089.15, t80b = 1092.01, t80c = 1098.11, t80d = 1102.47;
      const t81 = 1105.57, t81b = 1113.09, t81c = 1119.87;
      if (t >= t81) {
        let out = heading('RBI Basel II Norms', '', 1);
        out += card({ x: 120, y: 175, w: 490, h: 215, head: 'India Start', body: 'SA (Credit) · BIA (Op)', tone: 'teal', p: step(t, t81) });
        out += card({ x: 670, y: 175, w: 490, h: 215, head: 'RBI Min CRAR', big: '9%', body: 'Above Basel 8%', tone: 'gold', p: step(t, t81b) });
        if (t >= t81c) {
          out += card({ x: 240, y: 440, w: 800, h: 115, head: 'Multiplier settled in Market Risk class', tone: 'dark', p: step(t, t81c) });
        }
        return out;
      }
      let out = heading('Basel II in India', '', 1);
      out += card({ x: 100, y: 165, w: 510, h: 175, head: '31 March 2008', body: 'Foreign & intl banks', tone: 'teal', p: step(t, t80b) });
      out += card({ x: 670, y: 165, w: 510, h: 175, head: '31 March 2009', body: 'Other commercial banks', tone: 'gold', p: step(t, t80c) });
      if (t >= t80d) {
        out += card({ x: 260, y: 400, w: 760, h: 135, head: 'Excluded', body: 'LABs & RRBs left out', tone: 'coral', p: step(t, t80d) });
      }
      return out;
    }

    if (t < 1140.63) {
      return pauseQuestion({
        t, holdStart: 1135.35, holdDur: 5.0,
        title: 'Quick Check — Basel II',
        lines: ['1. Which pillar handles disclosure?', '2. Advanced IRB: which inputs?'],
      });
    }
    return answerCard({
      title: 'Basel II Locked',
      answer: 'Pillar 3 · PD, LGD, EAD, M',
      detail: '3 pillars · India 2008–09 · 9% CRAR',
      tone: 'gold', t, t0: 1140.63, detailT: 1148.65,
    });
  }

  root.B04_CH5 = render;
})(window);
