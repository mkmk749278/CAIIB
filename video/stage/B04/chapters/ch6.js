(function (root) {
  const { C, step, heading, card, pauseRing, pauseQuestion, answerCard } = root.B04;

  function render(t) {
    if (t < 1165.97) {
      return pauseQuestion({
        t, holdStart: 1161.79, holdDur: 4.0,
        title: 'Failure → Rule',
        lines: ['Which crisis pushed Basel III?'],
        lineTimes: [1158.75],
      });
    }

    if (t < 1203.63) {
      const t86 = 1165.97, t86b = 1169.69, t86c = 1173.73, t87 = 1178.67, t87a = 1195.83;
      let out = heading('Basel III — 2010 / 2017', '', 1);
      out += card({
        x: 100, y: 165, w: 510, h: 215,
        head: '2007–09 Crisis',
        big: 'Failure',
        body: t >= t86c ? 'Weak capital & cash' : (t >= t86b ? 'Met rules yet failed' : 'Global crisis'),
        tone: 'coral', p: step(t, t86), dim: t >= t87,
      });
      out += card({ x: 670, y: 165, w: 510, h: 215, head: 'Basel III Fix', big: 'Stronger', body: 'Capital + Leverage', tone: 'gold', p: step(t, t87) });
      if (t >= t87 + 8.5 && t < t87a) {
        out += card({ x: 180, y: 405, w: 920, h: 120, head: 'Leverage Ratio', body: 'Simple cap on borrowing', tone: 'teal', p: step(t, t87 + 8.5) });
      }
      if (t >= t87a) {
        out += card({ x: 180, y: 425, w: 920, h: 135, head: 'BCBS Aim', body: 'Regulation, supervision & risk', tone: 'teal', p: step(t, t87a) });
      }
      return out;
    }

    if (t < 1244.71) {
      const t88 = 1203.63, t89 = 1229.69, t89b = 1234.21;
      let out = heading('Basel III Additions', '', 1);
      out += card({ x: 90, y: 155, w: 520, h: 165, head: 'Buffers & Limits', body: 'D-SIB · Large exposures', tone: 'gold', p: step(t, t88), dim: t >= t89b });
      out += card({ x: 670, y: 155, w: 520, h: 165, head: 'LCR (30d)', body: 'Liquid buffer', tone: 'teal', p: step(t, t88 + 10.0), dim: t >= t89b });
      out += card({ x: 90, y: 365, w: 520, h: 165, head: 'NSFR', body: 'Stable funding', tone: 'teal', p: step(t, t88 + 18.0), dim: t >= t89b });
      if (t >= t89) {
        out += card({ x: 670, y: 365, w: 520, h: 165, head: t >= t89b ? 'Built on 3 Pillars' : 'Pillars Kept', body: 'Capital + liquidity', tone: 'gold', p: step(t, t89) });
      }
      return out;
    }

    if (t < 1295.59) {
      const t90 = 1244.71, t90b = 1251.03, t91 = 1261.95, t91b = 1270.71, t92 = 1277.07, t92b = 1279.35, t92c = 1292.45;
      if (t >= t92) {
        let out = heading('Final Basel III Reforms', '', step(t, t92));
        out += card({
          x: 200, y: 185, w: 880, h: 255,
          head: 'Reaches India',
          big: 'April 2027',
          body: t >= t92b ? 'New SA Credit · Market · Op' : 'Final milestone',
          tone: 'gold', p: step(t, t92),
        });
        if (t >= t92c) {
          out += card({ x: 260, y: 485, w: 760, h: 105, head: 'Each gets its own class', tone: 'teal', p: step(t, t92c) });
        }
        return out;
      }
      let out = heading('Basel III in India', '', 1);
      out += card({ x: 100, y: 165, w: 510, h: 195, head: '1 April 2013', body: t >= t90b ? 'LAB/RRB out · SFB/PB own' : 'Phased in', tone: 'gold', p: step(t, t90), dim: t >= t91 });
      out += card({ x: 670, y: 165, w: 510, h: 195, head: 'Solo + Consolidated', body: 'Two levels', tone: 'teal', p: step(t, t91) });
      if (t >= t91b) {
        out += card({ x: 200, y: 395, w: 880, h: 125, head: 'Excluded from Consolidated', body: 'Insurance & non-financial', tone: 'coral', p: step(t, t91b) });
      }
      return out;
    }

    if (t < 1305.55) {
      return pauseQuestion({
        t, holdStart: 1301.35, holdDur: 4.0,
        title: 'Quick Check — India',
        lines: ['Are Regional Rural Banks covered under Basel III?'],
        options: ['Yes, covered', 'No, excluded'],
      });
    }
    return answerCard({
      title: 'India Scope Locked',
      answer: 'No — Excluded',
      detail: 'LABs & RRBs out · SFB/PB own rules',
      tone: 'gold', t, t0: 1305.55,
    });
  }

  root.B04_CH6 = render;
})(window);
