/* A20 Chapter 3: IFSCA & Regulatory Framework (263.68 – 489.10s) */
(function () {
  const UI = window.A20_UI;
  const scenes = window.A20_SCENES;

  // 3.1 Recall & Unified Regulator (263.68 – 306.12s) [N033–N037, HOLD 270.42..273.42, HOLD 284.17..287.17]
  scenes.push({
    chapter: 'IFSCA',
    kicker: 'Recall',
    start: 263.68,
    end: 306.12,
    beats: [273.42, 279.58, 287.38, 298.32],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 273.42)) {
        if (t < 264.60) {
          return {
            kicker: 'Chapter 2',
            kickerColor: 'sky',
            html: `<div class="grid-2">` +
              UI.card('Island', 'Regulator', { hi: 'sky', valColor: 'sky' }) +
              UI.card('Who?', 'IFSCA', { hi: 'amber', valColor: 'amber' }) +
              `</div>`,
            strip: ''
          };
        }
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('GIFT City', 'Started?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Year', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '2015 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Actual', '2015 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Trap', 'Not 2019', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || (inHold && t < 287.38)) {
        return {
          kicker: 'Regulator?',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('GIFT Unit', 'Still RBI?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Answer', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Unified',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'RBI', 'Ended 2020', 'Old Rule', 'IFSCA', 'Unified ✓', 'Regulator', '#e67a68', '#62c79b'),
          strip: 'IFSCA'
        };
      }
      return {
        kicker: '27 Apr 2020',
        kickerColor: 'sky',
        html: `<div class="grid-2">` +
          UI.card('IFSCA Act', '2019', { hi: 'sky', valColor: 'sky' }) +
          UI.card('HQ', 'GIFT City', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 3.2 Two Acts & 9-Member Authority (306.12 – 339.85s) [N037a–N037b]
  scenes.push({
    chapter: 'IFSCA',
    kicker: 'Two Acts',
    start: 306.12,
    end: 339.85,
    beats: [321.92, 333.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Keep Apart',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'IFSC Zone', 'SEZ 2005', 'Sec 18', 'IFSCA', 'Act 2019', 'Regulator', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '9 Members',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['1 Chair', '4 Regs', '2 FinMin', '2 Others'], ['Head', 'RBI·SEBI·I·P', 'Govt', 'Full/Part']),
          strip: '9 Members'
        };
      }
      return {
        kicker: 'Tenure',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Authority', '9 Members', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Term', '3 Years', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '3 Years'
      };
    }
  });

  // 3.3 Four Badges Merge & Banking Regs (339.85 – 395.65s) [N038–N041]
  scenes.push({
    chapter: 'IFSCA',
    kicker: '4 into 1',
    start: 339.85,
    end: 395.65,
    beats: [352.36, 359.62, 370.24, 386.40],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Oct 2020',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['RBI', 'SEBI', 'IRDAI', 'PFRDA'], ['→ IFSCA', '→ IFSCA', '→ IFSCA', '→ IFSCA']),
          strip: 'Oct 2020'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Nov 2020',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('right', '2015', 'RBI Circ', 'Superseded', 'Nov 2020', 'IFSCA Regs', 'Active ✓', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'One Desk',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('IBU Licence', 'IFSCA ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Derivatives', 'IFSCA ✓', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Exam Trap',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', 'Trap', 'RBI Permit', 'False ✗', 'Fact', 'IFSCA', 'Licenses ✓', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Dual Norms',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('both', 'Primary', 'IFSCA', 'Handbook', 'Parent', 'Home Reg', 'Unless Set', '#62c79b', '#78bce8'),
        strip: ''
      };
    }
  });

  // 3.4 AML & Safety-Net Traps (395.65 – 444.40s) [N042–N046, HOLD 422.85..425.85]
  scenes.push({
    chapter: 'IFSCA',
    kicker: 'Safety Traps',
    start: 395.65,
    end: 444.40,
    beats: [405.28, 411.88, 426.04, 436.44],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'AML / KYC',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('IFSCA 2022', 'AML / KYC', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Under', 'PMLA ✓', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'No LOLR',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('RBI LOLR', 'None ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Backstop', 'Parent', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'No LOLR'
        };
      }
      if (s === 2 || (inHold && t < 426.04)) {
        return {
          kicker: 'DICGC?',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('IBU Cover', '₹5 Lakh?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('DICGC', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'DICGC',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Old', 'Excluded', 'No Cover', 'Now', 'Act Only', 'Check', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Excluded',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('Ombudsman', 'Excluded ✗', { hi: 'coral', valColor: 'coral' }) +
          UI.card('PSL', 'Excluded ✗', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 3.5 Chapter 2 Checks & Anchor (444.40 – 489.10s) [N047–N051, HOLD 453.19..457.19, HOLD 470.67..473.67]
  scenes.push({
    chapter: 'IFSCA',
    kicker: 'Check 2',
    start: 444.40,
    end: 489.10,
    beats: [457.38, 463.22, 473.92, 479.32],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 457.38)) {
        return {
          kicker: 'Check Q1',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(-1, ['?', '?', '?', '?'], ['Reg 1', 'Reg 2', 'Reg 3', 'Reg 4']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '4 Merged ✓',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['RBI ✓', 'SEBI ✓', 'IRDAI ✓', 'PFRDA ✓'], ['Oct 2020', 'Oct 2020', 'Oct 2020', 'Oct 2020']),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t < 473.92)) {
        return {
          kicker: 'Check Q2',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('$ Crunch', 'Call RBI?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('LOLR', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'No · Parent',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('RBI LOLR', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Support', 'Parent ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1', mid: '4 → 1', bot: 'IFSCA', color: '#78bce8', bg: '#173347' },
          { top: '2', mid: 'AML', bot: 'Applies', color: '#62c79b', bg: '#173a2c' },
          { top: '3', mid: 'No LOLR', bot: 'Parent', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });
})();
