/* A20 Chapter 2: IFSC Scope, GIFT City & Tax Reliefs (98.5 – 263.68s) */
(function () {
  const UI = window.A20_UI;
  const scenes = window.A20_SCENES;

  // 2.1 IFSC Definition & FEMA Status (98.5 – 137.9s) [N011–N015, HOLD 127.48..130.48]
  scenes.push({
    chapter: 'IFSC & GIFT',
    kicker: 'SEZ Act',
    start: 98.5,
    end: 137.9,
    beats: [107.28, 114.92, 123.92, 130.72],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'IFSC',
          html: UI.svgTwoPanel('right', 'Outer', 'SEZ', 'Zone', 'Inner', 'IFSC', 'Finance', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Sec 18',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('SEZ Act 2005', 'Sec 18', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Limit', '1 / SEZ', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'FEMA',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FEMA Rule', 'IFSC Regs', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Status', 'Non-Res', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 3) {
        return {
          kicker: 'Trap?',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('All Laws?', 'Outside?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Answer', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'FEMA Only',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'FEMA', 'Non-Res ✓', 'Foreign', 'Domestic', 'Apply ✓', 'Unless Exempt', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 2.2 GIFT City, 2015 Date Trap & 6 Shops (137.9 – 187.4s) [N016–N022, HOLD 149.13..152.13, HOLD 184.36..187.36]
  scenes.push({
    chapter: 'IFSC & GIFT',
    kicker: 'GIFT City',
    start: 137.9,
    end: 187.4,
    beats: [143.10, 152.40, 161.40, 169.14, 175.68],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'First IFSC',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Hub', 'GIFT City', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Location', 'Gujarat', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 152.4)) {
        return {
          kicker: 'Date Trap',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('left', 'Myth', '2019?', 'Wrong?', 'Actual', '?', 'Start Year', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '2015 ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'FEMA', 'Mar 2015', 'IFSC Regs', 'IBU', 'Apr 2015', 'First Rules', '#78bce8', '#62c79b'),
          strip: '2015'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Onshore',
          html: UI.svgCounterFlow(1, 'GIFT', 'India', { lTop: 'SG · Dubai', lMid: 'London', lBot: 'HK', mTop: 'Onshore', mBot: 'Flows', rMid: 'Global', rBot: 'Finance' }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Testbed',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'IFSC', 'Testbed', 'Global', 'Domestic', 'Rollout', 'Reforms', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: '6 Shops',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: '1 · 2', mid: 'Banks', bot: 'Markets', color: '#78bce8', bg: '#173347' },
          { top: '3 · 4', mid: 'Funds', bot: 'Insurance', color: '#62c79b', bg: '#173a2c' },
          { top: '5 · 6', mid: 'Leasing', bot: 'FinTech', color: '#e8b05c', bg: '#3b2d17' }
        ], 3),
        strip: '6 Shops'
      };
    }
  });

  // 2.3 Tax Reliefs & 2026 Update (187.4 – 225.35s) [N023–N027]
  scenes.push({
    chapter: 'IFSC & GIFT',
    kicker: 'Tax Reliefs',
    start: 187.4,
    end: 225.35,
    beats: [194.68, 203.22, 208.96, 218.94],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'ITA 2025',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Law', 'ITA 2025', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Effective', 'Apr 2026', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '100% Free',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Deduction', '100%', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Window', '20 / 25 Yrs', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'FA 2026',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', 'Old Books', '10 / 15', 'Outdated', 'FA 2026', '20 / 25 ✓', 'Doubled', '#e67a68', '#62c79b'),
          strip: '20 / 25'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Exemptions',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Non-Res', '0% CG', 'IFSC Exch', 'Funds', 'Exempt', 'Leasing', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: 'Zero Tax',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('STT', '0% ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('CTT', '0% ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '0% STT/CTT'
      };
    }
  });

  // 2.4 Chapter 1 Checks & Anchor (225.35 – 263.68s) [N028–N032, HOLD 232.60..235.60, HOLD 247.78..250.78]
  scenes.push({
    chapter: 'IFSC & GIFT',
    kicker: 'Check 1',
    start: 225.35,
    end: 263.68,
    beats: [235.84, 240.80, 251.08, 255.32],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 235.84)) {
        if (t < 226.10) {
          return {
            kicker: 'Check 1',
            kickerColor: 'sky',
            html: `<div class="grid-2">` +
              UI.card('Chapter 1', 'IFSC', { hi: 'sky', valColor: 'sky' }) +
              UI.card('Status', 'Tested', { hi: 'amber', valColor: 'amber' }) +
              `</div>`,
            strip: ''
          };
        }
        return {
          kicker: 'Check Q1',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Per SEZ', 'How Many?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('IFSCs', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Only 1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Answer', 'Only 1 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Law', 'SEZ s.18', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '1 / SEZ'
        };
      }
      if (s === 2 || (inHold && t < 251.08)) {
        return {
          kicker: 'Check Q2',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('FEMA Non-Res', 'Exempt All?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Answer', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'No ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Answer', 'No ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rule', 'Laws Apply', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1', mid: '1 / SEZ', bot: 'Sec 18', color: '#78bce8', bg: '#173347' },
          { top: '2', mid: 'FEMA', bot: 'Non-Res', color: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: '20 / 25', bot: 'Tax-Free', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });
})();
