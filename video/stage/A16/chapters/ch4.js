/* A16 Chapter 4: The Counter Rules (542.44 – 664.33s) */
(function () {
  const UI = window.A16_UI;
  const scenes = window.A16_SCENES;

  // Scene 4.1: PAN, Form A2, Designated Branch (542.44 – 591.98s) [N036–N040, HOLDs 547.47 & 557.74]
  scenes.push({
    chapter: '3 · Counter Rules',
    kicker: 'Paperwork',
    start: 542.44,
    end: 591.98,
    beats: [550.76, 553.5, 561.00, 566.02, 573.70, 583.14],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 551.0)) {
        return {
          kicker: 'Warm Check',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Partnership', 'Firm', { hi: 'sky' }) +
            UI.card('Use LRS?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2 || (inHold && t >= 556.0)) {
        return {
          kicker: 'At Counter',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Firm LRS?', 'No · Indiv. ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Asked First?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'PAN Always',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('First Ask', 'PAN ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Threshold', 'Any Amount', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Mandatory Since Jun 2018',
          stripHi: 'sage'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Old Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('right', 'Old ✗', '≤$25k', 'Pre-2018', 'Now ✓', 'PAN Always', 'All LRS', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 5) {
        return {
          kicker: 'Form A2',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('Form', 'Form A2', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Declares', 'Own · Lawful', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Paper or Online · Any Value',
          stripHi: 'sky'
        };
      }
      return {
        kicker: 'Branch',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Branch', '1 Branch', 'All LRS', 'Capital', '1-Yr A/c', 'Or KYC', '#78bce8', '#e8b05c'),
        strip: '',
        stripHi: 'amber'
      };
    }
  });

  // Scene 4.2: Bank Credit & Family Clubbing (591.98 – 634.24s) [N041–N043a, HOLD 594.15..598.15]
  scenes.push({
    chapter: '3 · Counter Rules',
    kicker: 'Bank Credit',
    start: 591.98,
    end: 634.24,
    beats: [598.36, 607.90, 618.92, 627.02],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Your Call',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Option A', 'Yes?', 'Bank Lends', 'Option B', 'No?', 'No Credit', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'By Lane',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Capital', 'No Loan ✗', 'Shares', 'Current', 'Loan OK ✓', 'Edu Loan', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Exam Note',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('Capital Bar', 'No Credit ✗', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Fees Loan', 'Allowed ✓', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Clubbing',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Mother', '$250k', 'Jar 1', 'Father', '$250k', 'Club ✓', '#78bce8', '#62c79b'),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Capital Club',
        kickerColor: 'amber',
        html: `<div class="row-2">` +
          UI.card('Capital Use', 'Joint A/c', { hi: 'amber' }) +
          UI.card('Rule', 'Co-Owners Only', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: '',
        stripHi: 'amber'
      };
    }
  });

  // Scene 4.3: Chapter 3 Quick Checks (634.24 – 664.33s) [N044–N045, HOLDs 638.26 & 651.04]
  scenes.push({
    chapter: '3 · Counter Rules',
    kicker: 'Check',
    start: 634.24,
    end: 664.33,
    beats: [641.52, 644.8, 654.24, 658.5],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 642.0)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Remittance', '$500', { big: true, hi: 'sky' }) +
            UI.card('PAN Needed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Remittance', '$500', { hi: 'sky' }) +
            UI.card('PAN', 'Always ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 649.0)) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Bank Loan', 'US Shares', { hi: 'coral' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Check 2 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('US Shares', 'Capital', { hi: 'coral' }) +
            UI.card('Bank Loan', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Takeaway',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1', mid: 'PAN', bot: 'Always', color: '#62c79b', bg: '#173a2c' },
          { top: '2', mid: 'Form A2', bot: 'Every Deal', color: '#78bce8', bg: '#173347' },
          { top: '3', mid: 'No Loan', bot: 'For Capital', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: '',
        stripHi: 'sage'
      };
    }
  });
})();
