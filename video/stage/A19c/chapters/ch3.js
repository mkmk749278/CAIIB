/* A19c Chapter 3: Tray 2 — Reporting on FIRMS & FLAIR (282.5 – 556.3s) */
(function () {
  const UI = window.A19c_UI;
  const scenes = window.A19c_SCENES;

  // 3.1 Recall s.19(2) & 3 Examiner Flips (282.5 – 318.7s) [N032–N033a, HOLD 289.56..293.94]
  scenes.push({
    chapter: 'Tray 2 · Reporting',
    kicker: 'Recall',
    start: 282.5,
    end: 318.7,
    beats: [293.94, 300.28, 307.0, 313.0],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('s. 19(2)', 'Cap?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Rule', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Co.', '30%', 'Capital', 'Bank', '30%', 'Lower ✓', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Flips',
        kickerColor: 'coral',
        html: UI.svgThreeParty([
          { top: '1', mid: 'Abroad', bot: '≠ India', color: '#e67a68', bg: '#3f201b' },
          { top: '2', mid: 's. 19(2)', bot: 'Less', color: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: 'Date', bot: 'Creation', color: '#78bce8', bg: '#173347' }
        ], s === 2 ? 0 : (s === 3 ? 1 : 2)),
        strip: ''
      };
    }
  });

  // 3.2 FIRMS Portal & SMF Workflow (318.7 – 352.4s) [N034–N037]
  scenes.push({
    chapter: 'Tray 2 · Reporting',
    kicker: 'FIRMS',
    start: 318.7,
    end: 352.4,
    beats: [330.72, 336.34, 343.82, 348.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'FIRMS',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Portal', 'FIRMS', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('SMF', '9 Forms', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Step 1',
          html: UI.svgCounterFlow(0, 'eKYC', 'SMF', { lTop: '1', lMid: 'Entity', lBot: '1 EU', mTop: '2', mBot: '3d', rMid: '3', rBot: 'Ack' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Step 2',
          kickerColor: 'amber',
          html: UI.svgCounterFlow(1, '3 Days', 'SMF', { lTop: '1', lMid: 'Entity', lBot: '1 EU', mTop: 'eKYC', mBot: 'AD', rMid: 'Verify', rBot: '5d' }),
          strip: ''
        };
      }
      return {
        kicker: '4 Jan 2023',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Submit', 'Auto-Ack', 'Instant', 'AD Bank', '5 Days', 'Verify', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 3.3 30-Day Issue Bucket (352.4 – 410.0s) [N038–N043]
  scenes.push({
    chapter: 'Tray 2 · Reporting',
    kicker: '30 Days',
    start: 352.4,
    end: 410.0,
    beats: [357.60, 372.24, 381.42, 392.44, 400.04],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Buckets',
          html: UI.svgTwoPanel('both', 'Issue', '30 Days', 'Bucket 1', 'Transfer', '60 Days', 'Bucket 2', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '30 Days',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FC-GPR', '30 Days', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Equity', 'Issue', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Merged ARF'
        };
      }
      if (s === 2) {
        return {
          kicker: '30 Days',
          html: UI.svgTwoPanel('both', 'ESOP', '30d', 'Grant', 'DRR', '30d', 'Custodian', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '30 Days',
          html: UI.svgTwoPanel('both', 'LLP-I', '30d', 'Receipt', 'InVI', '30d', 'Units', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Form CN',
          html: UI.svgTwoPanel('both', 'Issue', '30d', 'Startup', 'Transfer', '30d', 'Resident', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: 'Form DI',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'DPIIT', '30d', 'Invest', 'Form DI', '30d', 'Allot', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 3.4 60-Day Transfer Bucket (410.0 – 451.4s) [N044–N047, HOLD 448.02..451.42]
  scenes.push({
    chapter: 'Tray 2 · Reporting',
    kicker: '60 Days',
    start: 410.0,
    end: 451.4,
    beats: [422.46, 430.16, 439.46],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'FC-TRS',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('FC-TRS', '60 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Transfer', 'NR ↔ Res', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FC-TRS',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Clock', 'Earlier', 'Trans / Pay', 'Onus', 'Resident', 'Files', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Traps',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Exempt', 'Non-repatriable shares', 'Sold to a resident', 'Deferred', 'Every', 'Tranche', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: 'LLP-II',
        html: `<div class="grid-2">` +
          UI.card('LLP-II', '60 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
          UI.card('Onus', 'Resident', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 3.5 Stock Exchange LEC & FLA Return (451.4 – 504.4s) [N048–N051]
  scenes.push({
    chapter: 'Tray 2 · Reporting',
    kicker: 'LEC & FLA',
    start: 451.4,
    end: 504.4,
    beats: [465.60, 482.62, 491.22],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'AD Bank',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'FPI', 'LEC (FII)', 'Exchange', 'Indiv.', 'LEC (IFI)', 'Jun 2026', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FLA',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('FLAIR', '15 July', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Who', 'Co · LLP · AIF', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Unaudited',
          html: UI.svgThreeParty([
            { top: '15 Jul', mid: 'Provisional', bot: 'File', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Audit', mid: 'Revise', bot: 'RBI', color: '#62c79b', bg: '#173a2c' },
            { top: 'Attach', mid: 'None', bot: 'No BS', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Exempt',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Skip FLA', 'App Money', 'Non-repatriable shares', 'IFSC', 'IFSCA', 'Filing', '#62c79b', '#78bce8'),
        strip: ''
      };
    }
  });

  // 3.6 Reporting Flips & Forms Tested (504.4 – 556.3s) [N050a–N051d, HOLDs 529.50, 549.06]
  scenes.push({
    chapter: 'Tray 2 · Reporting',
    kicker: 'Flips',
    start: 504.4,
    end: 556.3,
    beats: [511.0, 521.76, 534.72, 544.58, 552.46],
    render: (t, s) => {
      if (s === 0 || s === 1) {
        return {
          kicker: '3 Flips',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: '1', mid: 'FC-TRS', bot: 'Resident', color: '#e67a68', bg: '#3f201b' },
            { top: '2', mid: 'Non-repatriable shares', bot: 'Exempt', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'App Money', bot: 'Skip FLA', color: '#78bce8', bg: '#173347' }
          ], s === 0 ? 0 : 3),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Check',
          html: `<div class="grid-2">` +
            UI.card('GPR / TRS', 'Days?', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('DRR', 'Who?', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Windows', '30d / 60d', 'Issue/Trans', 'DRR', 'Custodian', 'Domestic', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'FLA Due?',
          html: `<div class="grid-2">` +
            UI.card('FLA', 'Annual', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Date?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: '15 July',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('FLA Due', '15 July ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Late?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: ''
      };
    }
  });
})();
