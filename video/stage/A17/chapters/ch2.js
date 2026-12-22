/* A17 Chapter 2: The Four Drawers (232.0 – 580.8s) */
(function () {
  const UI = window.A17_UI;
  const scenes = window.A17_SCENES;

  // 2.1 OCB Date Warm-up & Meet the 4 Drawers (232.0 – 265.5s) [N024-N026, HOLD 238.9]
  scenes.push({
    chapter: 'The Four Drawers',
    kicker: 'Recall',
    start: 232.0,
    end: 265.5,
    beats: [242.02, 245.2, 256.18, 261.52],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('OCB', 'Closed', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Year?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '2003 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('OCB', '2003 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', 'Drawers', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Cabinet',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Cabinet',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(4, ['NRE', 'NRO', 'FCNR(B)', 'SNRR'], ['External', 'Ordinary', 'FX', 'Special']),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Who Opens',
          html: UI.svgTwoPanel('left', 'NRE · FCNR', 'NRI · OCI', 'Only', 'NRO · SNRR', 'Any NR', 'All', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Who Opens',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'NRE · FCNR', 'NRI · OCI', 'Only', 'NRO · SNRR', 'Any NR', 'All', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 2.2 Joint Holding, Former-or-Survivor Trap & Nomination (265.5 – 310.2s) [N027-N028a]
  scenes.push({
    chapter: 'The Four Drawers',
    kicker: 'Joint',
    start: 265.5,
    end: 310.2,
    beats: [276.26, 285.82, 292.54, 301.4],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Joint',
          html: `<div class="grid-2">` +
            UI.card('With NRI', 'Allowed', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Resident', 'Relative', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Former-or-Survivor'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Wrong', 'Either-or-Surv.', { hi: 'coral', strike: true }) +
            UI.card('Right', 'Former-or-Surv.', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Moves Abroad',
          kickerColor: 'sky',
          html: `<div class="hero-panel hi-sky">` +
            `<div class="chalk sky">Becomes NRI</div>` +
            `<div class="c-val">Joint as NRIs</div>` +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'POA & NRO',
          html: `<div class="grid-2">` +
            UI.card('Relative', 'POA Only', { hi: 'amber', valColor: 'amber' }) +
            UI.card('NRO', 'Any Resident', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Former-or-Survivor'
        };
      }
      return {
        kicker: 'Nomination',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Nominee', 'Allowed ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('NRI Nominee', 'Remit ✓', { big: true, hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: 'Deceased NRE',
        stripHi: 'sage'
      };
    }
  });

  // 2.3 Currency, Deposit Types & SNRR 2025/2026 Updates (310.2 – 358.0s) [N029-N033]
  scenes.push({
    chapter: 'The Four Drawers',
    kicker: 'Currency',
    start: 310.2,
    end: 358.0,
    beats: [320.92, 331.02, 341.08, 348.9],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'NRE · NRO',
          html: `<div class="grid-2">` +
            UI.card('Forms', 'SB · CA · RD · FD', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Min FD', '1y NRE · 7d NRO', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Rupees'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Wrong', 'Dollar SB', { hi: 'coral', strike: true }) +
            UI.card('FCNR(B)', 'FD · 1–5 Yrs', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'SNRR',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: 'Currency', mid: 'Rupees', bot: 'INR', color: '#78bce8', bg: '#173347' },
            { top: 'Exit', mid: 'Free', bot: 'Repatriable', color: '#62c79b', bg: '#173a2c' },
            { top: 'Interest', mid: '0%', bot: 'Nil', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Jan 2025',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Old', '7-Yr Cap', { hi: 'coral', strike: true }) +
            UI.card('Jan 2025', 'Ended ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Cap Gone',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Jun 2026',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Dropped', 'Tenure Rule', { hi: 'sky', valColor: 'sky' }) +
          UI.card('NRO → SNRR', '≤ $1M ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'RBI Jun 2026',
        stripHi: 'sage'
      };
    }
  });

  // 2.4 Meera's Salary vs Rent, Inherited Flat & ₹50k Shortfall (358.0 – 439.8s) [N034-N036a, HOLD 366.4]
  scenes.push({
    chapter: 'The Four Drawers',
    kicker: 'Meera',
    start: 358.0,
    end: 439.8,
    beats: [369.6, 376.0, 381.9, 393.54, 404.06, 415.4, 424.08],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Meera',
          html: `<div class="grid-2">` +
            UI.card('Salary', 'NRE ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rent', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Rent → NRO ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Salary', 'NRE ✓', 'FX', 'Rent', 'NRO ✓', 'Indian', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Visit',
          html: `<div class="grid-2">` +
            UI.card('Cash $', 'NRE ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Customs', 'CDF Form', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'NRO',
          html: `<div class="grid-2">` +
            UI.card('Indian', 'Rent · Pen', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Leave', 'SB → NRO', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Indian Income'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Flat Sale',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('NRE', 'Never ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('NRO', '$1M / FY', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Inherited Flat',
          stripHi: 'amber'
        };
      }
      if (s === 5) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">` +
            `<div class="chalk">NRE vs NRO</div>` +
            `<div class="c-val">2023 · 2026</div>` +
            `</div>`,
          strip: 'ASKED IN EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 6) {
        return {
          kicker: 'Exception',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Local', 'Rent · Div', { hi: 'sky', valColor: 'sky' }) +
            UI.card('NRE', 'Tax-Paid', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Verified'
        };
      }
      return {
        kicker: 'Jun 2026',
        kickerColor: 'amber',
        html: `<div class="grid-3">` +
          UI.card('Shortfall', '≤ ₹50k', { hi: 'amber', valColor: 'amber' }) +
          UI.card('Time', '2 Wks', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Clear', 'FX / NRE', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'ASKED IN EXAM',
        stripHi: 'amber'
      };
    }
  });

  // 2.5 NRO $1M Cap, Check, Forms 145/146 & POA Trap (439.8 – 536.0s) [N037-N044, HOLDS 458.7, 493.3]
  scenes.push({
    chapter: 'The Four Drawers',
    kicker: 'NRO Exit',
    start: 439.8,
    end: 536.0,
    beats: [450.24, 463.96, 473.14, 483.06, 496.48, 505.68, 515.84, 526.8],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'NRO Out',
          html: UI.svgTwoPanel('both', 'Current', 'Free', 'After Tax', 'Capital', '$1M / FY', 'Cap', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 463.9)) {
        return {
          kicker: 'Check',
          html: UI.calcScene('Left?', [
            ['Sale', '$600k'],
            ['Rent', '$200k']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Solved ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Left', [
            ['Sale Only', '$600k'],
            ['$1M − $600k', '$400k']
          ], 1, '$400,000', 'sage'),
          strip: 'Rent Outside',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: '2026 Rules',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Old', 'Rule 37BB', { hi: 'coral', strike: true }) +
            UI.card('New', 'Rule 220 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Tax Rules 2026',
          stripHi: 'amber'
        };
      }
      if (s === 4 || (inHold && t < 496.4)) {
        return {
          kicker: 'Forms',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('15CA →', 'Form 145', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('15CB →', 'Form 146', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'CA > ₹5 Lakh'
        };
      }
      if (s === 5) {
        return {
          kicker: 'POA',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Bills', 'Local ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Remit', 'Meera ✓', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Allowed'
        };
      }
      if (s === 6) {
        return {
          kicker: 'POA Barred',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: '✗', mid: 'No Gifts', bot: 'Barred', color: '#e67a68', bg: '#3f201b' },
            { top: '✗', mid: '3rd Party', bot: 'Abroad', color: '#e67a68', bg: '#3f201b' },
            { top: '✗', mid: 'NRE→NRE', bot: 'Barred', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">` +
            `<div class="chalk">Branch Cases</div>` +
            `<div class="c-val">Joint &amp; POA</div>` +
            `</div>`,
          strip: 'ASKED IN EXAM'
        };
      }
      return {
        kicker: 'Loan',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('₹ Loan', 'Against NRE', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Abroad', 'Barred ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: 'Next Class'
      };
    }
  });

  // 2.6 Chapter 2 Quick Checks (536.0 – 580.8s) [N045-N048, HOLDS 540.8, 551.1, 563.3]
  scenes.push({
    chapter: 'The Four Drawers',
    kicker: 'Check',
    start: 536.0,
    end: 580.8,
    beats: [544.0, 547.1, 554.26, 556.8, 566.58, 570.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 543.9)) {
        return {
          kicker: '1 / 3',
          html: `<div class="grid-2">` +
            UI.card('FCNR(B)', 'Tenure?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Band', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FCNR(B)', '1–5 Yrs ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Type', 'FD Only', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 554.2)) {
        return {
          kicker: '2 / 3',
          html: `<div class="grid-2">` +
            UI.card('POA', 'Gift?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '2 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('POA', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Rule', 'Barred', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Never Gifts',
          stripHi: 'sage'
        };
      }
      if (s === 4 || inHold) {
        return {
          kicker: '3 / 3',
          html: `<div class="grid-2">` +
            UI.card('Jun 2026', 'NRO→SNRR?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '3 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('NRO→SNRR', 'Yes ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Cap', '≤ $1M', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'FCNR(B)', mid: '1–5 Yrs', bot: 'FD', color: '#78bce8', bg: '#173347' },
          { top: 'NRO', mid: '$1M', bot: '145·146', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'POA', mid: 'No Gifts', bot: 'Barred', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });
})();
