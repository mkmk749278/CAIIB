/* A21 Chapter 3: Compounding & Pause Check 1 (327.5 – 437.8s) */
(function () {
  const UI = window.A21_UI;
  const scenes = window.A21_SCENES;

  // 3.1 Compounding Process & Ceilings (327.5 – 372.0s) [N036–N040]
  scenes.push({
    chapter: 'Compounding',
    kicker: 'Compounding',
    start: 327.5,
    end: 372.0,
    beats: [334.64, 343.62, 351.18, 357.5, 363.22, 367.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Framework',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Rules', '2024', 'Compounding', 'RBI', 'Oct 2026', 'MD', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Filing Fee',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Application Fee', '₹10,000', { big: true, hi: 'amber', valColor: 'amber', sub: '+ 18% GST' }) +
            UI.card('Channel', 'PRAVAAH', { hi: 'sky', valColor: 'sky', sub: 'or Physical' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Timelines',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Pass Order', '≤ 180 Days', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Pay Sum', '≤ 15 Days', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'RBI Scope',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('left', 'RBI', 'All Others', 'Compounds', 's. 3(a)', 'Unauthorised', 'Forex Dealing', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'RBI Slabs',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(1, ['AGM', 'DGM', 'GM', 'CGM'], ['Up to ₹60L', 'To ₹2.5 cr', 'To ₹5 cr', 'Above ₹5 cr']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'RBI Slabs',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(3, ['AGM', 'DGM', 'GM', 'CGM'], ['Up to ₹60L', 'To ₹2.5 cr', 'To ₹5 cr', 'Above ₹5 cr']),
          strip: ''
        };
      }
      return {
        kicker: 'ED',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('right', 'RBI', 'General', 'AGM → CGM', 'ED', 's. 3(a) Only', 'Unauthorised FX', '#78bce8', '#e67a68'),
        strip: ''
      };
    }
  });

  // 3.2 Compounding Trap & Exclusions (372.0 – 397.5s) [N041–N043]
  scenes.push({
    chapter: 'Compounding',
    kicker: 'Exam Trap',
    start: 372.0,
    end: 397.5,
    beats: [379.02, 383.5, 388.18, 392.8],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Trap Alert',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Old Notes Claim', '₹2L Cap?', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Every Case?', 'True / False?', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'False! 300%',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Real Ceiling', '300%', { big: true, hi: 'sage', valColor: 'sage', sub: 'of Sum Involved' }) +
            UI.card('Flat ₹2L Cap', 'FALSE ✗', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '₹2L Relief',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Ceiling', '300%', { hi: 'sage', valColor: 'sage' }) +
            UI.card('₹2L Cap', 'Optional', { hi: 'sky', valColor: 'sky', sub: 'Some Late-Reporting' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Not Compoundable',
        kickerColor: 'coral',
        html: UI.svgFourDrawers(s === 3 ? 1 : 4, ['Repeat', 'No Amount', 's. 37A', 'Laundering'], ['In 3 Years', 'Can’t Count', 'Seized Assets', 'Suspected']),
        strip: ''
      };
    }
  });

  // 3.3 Pause Check 1 & Chapter 1 Rule (397.5 – 437.8s) [N048–N051, HOLD 403.68..406.78, HOLD 414.38..418.50]
  scenes.push({
    chapter: 'Chapter 1 Check',
    kicker: 'Pause Check',
    start: 397.5,
    end: 437.8,
    beats: [407.08, 411.2, 418.80, 423.2, 427.68, 432.6],
    render: (t, s, inHold) => {
      if (inHold || s < 3) {
        return {
          kicker: inHold ? 'Your Call' : '3 Quick Qs',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Q1', mid: 'Start Year', bot: 'Year?' },
            { top: 'Q2', mid: 'Regulations', bot: 'Who?' },
            { top: 'Q3', mid: 's. 3(a)', bot: 'Compounds?' }
          ], s < 1 ? 0 : (s === 1 ? 1 : 2)),
          strip: ''
        };
      }
      if (s === 3 || s === 4) {
        return {
          kicker: 'Answers ✓',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Q1 ✓', mid: '1939', bot: 'War Rules', color: '#62c79b', bg: '#173a2c' },
            { top: 'Q2 ✓', mid: 'RBI', bot: 's. 47', color: '#62c79b', bg: '#173a2c' },
            { top: 'Q3 ✓', mid: 'ED', bot: 's. 3(a)', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Core Rule',
        kickerColor: 'sage',
        html: UI.svgTwoPanel(s === 5 ? 'left' : 'both', 'Timeline', '1939·73·99', 'War to Civil', 'Who Writes', 'Govt · RBI', 'Rules · Regulations', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });
})();
