/* A17 Chapter 3: Tax, Exchange Risk & FCNR(B) Math (580.8 – 911.2s) */
(function () {
  const UI = window.A17_UI;
  const scenes = window.A17_SCENES;

  // 3.1 Warm-up & Exchange Risk (580.8 – 633.2s) [N049-N052a, HOLD 592.0]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Warm-up',
    start: 580.8,
    end: 633.2,
    beats: [595.17, 602.04, 611.96, 622.94],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Warm-up',
          html: `<div class="grid-2">` +
            UI.card('Non-Relative', 'Joint F/S', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Account?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'NRO ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Answer', 'NRO ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', 'FX Risk', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'NRE Risk',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'NRE', 'Depositor', 'Rupees', 'FCNR(B)', 'Bank', 'Dollars', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'FCNR(B) Risk',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'NRE', 'Depositor', 'Rupees', 'FCNR(B)', 'Bank', 'Dollars', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Trap',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('USD FCNR(B)', 'No Conv.', { hi: 'sky', valColor: 'sky' }) +
          UI.card('₹ Rates', 'Ignore ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // 3.2 Rate Ceilings, ARR/Swap & Date Trap (633.2 – 685.4s) [N053-N056]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Ceilings',
    start: 633.2,
    end: 685.4,
    beats: [641.1, 654.0, 664.68, 675.7],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'NRE · NRO',
          html: `<div class="grid-2">` +
            UI.card('Ceiling', '≤ Domestic', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Basis', 'Comparable', { hi: 'active' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FCNR(B)',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('1–<3 Yrs', '+250 bps', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('3–5 Yrs', '+350 bps', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'ARR / Swap',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'LIBOR',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Old', 'LIBOR', { big: true, hi: 'coral', strike: true }) +
            UI.card('Today', 'ARR ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '+250 / +350'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Jun 2026',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Window', '3-Yr Relief', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Status', 'Temporary', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Date Trap'
        };
      }
      return {
        kicker: 'Closed',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('Ended', '31 Aug 2026', { big: true, hi: 'coral', valColor: 'coral' }) +
          UI.card('Today', 'Normal', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // 3.3 Tax Rules & ₹1L NRO TDS Sum (685.4 – 740.92s) [N057-N061, HOLD 725.6]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Tax',
    start: 685.4,
    end: 740.92,
    beats: [693.14, 707.82, 716.38, 730.92],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'NRE Tax',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('NRE', 'Exempt ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Status', 'FEMA NRI', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'IT Act 2025'
        };
      }
      if (s === 1) {
        return {
          kicker: 'FCNR vs NRO',
          html: `<div class="grid-2">` +
            UI.card('FCNR(B)', 'Exempt ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('NRO', 'Taxable ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'NRI + RNOR'
        };
      }
      if (s === 2) {
        return {
          kicker: 'NRO TDS',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Base', mid: '30%', bot: 'TDS', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Plus', mid: 'Surcharge', bot: 'If Any', color: '#78bce8', bg: '#173347' },
            { top: 'Cess', mid: '+4%', bot: 'DTAA?', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3 || inHold) {
        return {
          kicker: 'Sum',
          html: UI.calcScene('TDS?', [
            ['30% × ₹1L', '₹30,000'],
            ['4% Cess', '₹1,200']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved ✓',
        kickerColor: 'sage',
        html: UI.calcScene('TDS', [
          ['30% + 4%', '₹31,200'],
          ['Net', '₹68,800']
        ], 1, '₹31,200', 'sage'),
        strip: '31.2% TDS',
        stripHi: 'sage'
      };
    }
  });

  // 3.4 FCNR(B) Interest Rules (740.92 – 775.2s) [N062-N063a, HOLD 761.1]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Rules',
    start: 740.92,
    end: 775.2,
    beats: [751.02, 764.34],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Basis',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: 'Year', mid: '360d', bot: 'Basis', color: '#78bce8', bg: '#173347' },
            { top: 'Comp.', mid: '180d', bot: '+Rem.', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Reset', mid: '6 Mo', bot: 'Float', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1 || inHold) {
        return {
          kicker: 'Break',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('< 1 Yr', '0% Int.', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('≤ 14d', 'Lower', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Exam',
        kickerColor: 'amber',
        html: `<div class="hero-panel hi-amber">` +
          `<div class="chalk">1–5 Yrs · &lt;1 Yr = 0%</div>` +
          `<div class="c-val">2024 · 2025 · 2026</div>` +
          `</div>`,
        strip: 'ASKED IN EXAM',
        stripHi: 'amber'
      };
    }
  });

  // 3.5 Worked Sum — $20,000 FCNR(B) @ 5% 365d (775.2 – 827.84s) [N064-N068]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Worked Sum',
    start: 775.2,
    end: 827.84,
    beats: [783.0, 795.56, 806.22, 818.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Meera',
          html: UI.calcScene('Setup', [
            ['Principal', '$20,000'],
            ['Rate', '5% · 365d']
          ], 0, '$20,000', 'sky'),
          strip: '360d · 180d'
        };
      }
      if (s === 1) {
        return {
          kicker: '1st 180d',
          html: UI.calcScene('Principal', [
            ['20k × 5% × 180/360', '$500'],
            ['New', '$20,500']
          ], 1, '$20,500', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '2nd 180d',
          html: UI.calcScene('Principal', [
            ['20.5k × 5% × 180/360', '$512.50'],
            ['New', '$21,012.50']
          ], 1, '$21,012.50', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Last 5d',
          html: UI.calcScene('5d Int', [
            ['21012.5 × 5% × 5/360', '$14.59'],
            ['Final', '$21,027.09']
          ], 0, '$14.59', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Maturity ✓',
        kickerColor: 'sage',
        html: UI.calcScene('Maturity', [
          ['Interest', '$1,027.09'],
          ['Total', '$21,027.09']
        ], 1, '$21,027.09', 'sage'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 3.6 Your Turn — $10,000 FCNR(B) @ 4% 365d (827.84 – 866.8s) [N069-N071, HOLD 839.4..849.4]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Your Turn',
    start: 827.84,
    end: 866.8,
    beats: [833.36, 849.48, 853.8, 858.62],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Simple 5%', '$1,000', { hi: 'coral', strike: true }) +
            UI.card('Actual', '$1,027.09 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '$27.09 Short',
          stripHi: 'coral'
        };
      }
      if (s === 1 || inHold) {
        return {
          kicker: 'Solve',
          html: UI.calcScene('Maturity?', [
            ['Principal', '$10,000'],
            ['Rate', '4% · 365d']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '360d',
          html: UI.calcScene('360d', [
            ['1st 180d', '+ $200'],
            ['2nd 180d', '+ $204']
          ], 1, '$10,404', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Last 5d',
          html: UI.calcScene('5d Int', [
            ['On $10,404', '+ $5.78'],
            ['Interest', '$409.78']
          ], 1, '$5.78', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved ✓',
        kickerColor: 'sage',
        html: UI.calcScene('Maturity', [
          ['Interest', '$409.78'],
          ['Total', '$10,409.78']
        ], 1, '$10,409.78', 'sage'),
        strip: 'Not $400',
        stripHi: 'sage'
      };
    }
  });

  // 3.7 Chapter 3 Quick Checks (866.8 – 911.2s) [N072-N075, HOLDS 872.2, 881.8, 893.9]
  scenes.push({
    chapter: 'Tax & FCNR(B) Math',
    kicker: 'Check',
    start: 866.8,
    end: 911.2,
    beats: [875.38, 876.38, 885.1, 885.52, 897.14, 900.2],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 875.3)) {
        return {
          kicker: '1 / 3',
          html: `<div class="grid-2">` +
            UI.card('NRE', 'FX Risk', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Who?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('NRE', 'Depositor ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Currency', 'Rupees', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 885.0)) {
        return {
          kicker: '2 / 3',
          html: `<div class="grid-2">` +
            UI.card('FCNR(B)', '9 Months', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Interest?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '2 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('< 1 Yr', 'Zero ✓', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Min', '1 Year', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 4 || inHold) {
        return {
          kicker: '3 / 3',
          html: `<div class="grid-2">` +
            UI.card('A', '+500 bps?', { hi: 'active' }) +
            UI.card('B', '+350 bps?', { hi: 'active' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '3 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('3–5 Yrs', '+350 bps ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Ceiling', 'Normal', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'NRE', 'Depositor', '₹', 'FCNR(B)', 'Bank', '360d · 180d', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });
})();
