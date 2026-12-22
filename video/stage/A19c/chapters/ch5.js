/* A19c Chapter 5: Tray 3 — Documents & Refunds (795.5 – 1005.7s) */
(function () {
  const UI = window.A19c_UI;
  const scenes = window.A19c_SCENES;

  // 5.1 Recall SMF 5d & Jan 2025 Channels (795.5 – 819.6s) [N072–N074, HOLD 802.07..805.57]
  scenes.push({
    chapter: 'Tray 3 · Docs',
    kicker: 'Recall',
    start: 795.5,
    end: 819.6,
    beats: [805.57, 813.17],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('SMF', 'AD Verify', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Days?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('AD Verify', '5 Days ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Jan 2025', 'Modes', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Jan 2025',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Account', 'Repatriable', 'FX / INR', 'Vostro', 'SRVA ✓', 'Allowed', '#62c79b', '#78bce8'),
        strip: ''
      };
    }
  });

  // 5.2 FC-GPR & FC-TRS Document Checklist (819.6 – 904.3s) [N075–N081, HOLD 900.82..904.29]
  scenes.push({
    chapter: 'Tray 3 · Docs',
    kicker: 'Checklist',
    start: 819.6,
    end: 904.3,
    beats: [825.05, 832.31, 843.91, 854.81, 864.03, 872.67, 890.31],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '4 Sets',
          html: UI.svgFourDrawers(4, ['1 · Portal', '2 · Payment', '3 · Valuation', '4 · Certs'], ['PAN', 'FIRC', '90d', 'CS']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Set 1',
          html: UI.svgFourDrawers(0, ['1 · Portal', '2 · Payment', '3 · Valuation', '4 · Certs'], ['Letter+PAN', 'FIRC', '90d', 'CS']),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Set 2',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Remit', 'FIRC', '+ KYC', 'Account', 'Debit', 'Stmt', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Counter',
          html: UI.svgTwoPanel('both', 'Decl.', '60 Days', 'Allot', 'Charter', 'MOA', 'Copy', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Set 3',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Valuer', 'CA / MB / CMA', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Max Age', '≤ 90 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Set 4',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Decl.', bot: 'Signed', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'CS Cert', bot: 'FEMA', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Govt', bot: 'Approval', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'WOS',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Cap', '5% / $5L', 'Lower', 'Report', '30d / 1Yr', 'Auditor', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'FC-TRS',
        html: UI.svgTwoPanel('both', 'Adds', 'Extracts', '+ Consent', 'Excess', 'Note', 'Use/Refund', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });

  // 5.3 Allotment & Refund Clock + Contravention Trap (904.3 – 962.6s) [N082–N087]
  scenes.push({
    chapter: 'Tray 3 · Docs',
    kicker: 'Clock',
    start: 904.3,
    end: 962.6,
    beats: [909.75, 919.97, 928.71, 938.59, 946.35, 954.63],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Allotment',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Allot', '60 Days', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Missed?', 'Refund', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Day 75',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Allot', mid: '60d', bot: 'Each Call', color: '#62c79b', bg: '#173a2c' },
            { top: 'Refund', mid: '+ 15d', bot: 'After 60', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Cutoff', mid: 'Day 75', bot: 'Hard', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'AD Checks',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Bonafides', bot: 'Clean', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'Mode', bot: 'Allowed', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Interest', bot: 'Co. Act', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Refund Pack',
          html: UI.svgFourDrawers(4, ['Letter', 'Board Res', 'FIRC', 'Interest'], ['Reason', 'Approved', 'Original', 'Note']),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-1">` + UI.card('Myth', 'Interest Cures Late FEMA Refund?', { hi: 'coral', valColor: 'coral' }) + `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'False',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Breach ✗', 'FEMA', 'Contravention', 'Rule', 'Day 75', 'No Cure', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Exit',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Remit', 'Net Tax', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Rule', 'Pricing', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 5.4 Documents Tested & One-Liner (962.6 – 1005.7s) [N088–N091, HOLDs 967.61, 978.85, 991.07]
  scenes.push({
    chapter: 'Tray 3 · Docs',
    kicker: 'Check',
    start: 962.6,
    end: 1005.7,
    beats: [971.05, 974.5, 982.21, 985.5, 994.47, 997.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Check 1',
          html: `<div class="grid-2">` +
            UI.card('Allot + Refund', 'Days?', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Window', '?', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Clock', '60d + 15d ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', 'SRVA?', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Check 2',
          html: `<div class="grid-2">` +
            UI.card('SRVA', 'Vostro', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('SRVA', 'YES ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', 'Day 90?', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Check 3',
          html: `<div class="grid-2">` +
            UI.card('Day 90', '+ Interest', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Clean?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Solved',
          kickerColor: 'coral',
          html: `<div class="grid-1">` + UI.card('Day 90', 'NO — FEMA Contravention ✗', { big: true, hi: 'coral', valColor: 'coral' }) + `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Recap',
        kickerColor: 'amber',
        html: UI.svgFourDrawers(4, ['FIRC', '90d', '60d', '+15d'], ['KYC', 'Valuation certificate', 'Allot', 'Refund']),
        strip: ''
      };
    }
  });
})();
