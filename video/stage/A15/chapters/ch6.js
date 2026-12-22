/* A15 Chapter 6: Six Past-Exam Questions, Closing Map & Homework (1118.1 – 1404.2s) */
(function () {
  const UI = window.A15_UI;
  const scenes = window.A15_SCENES;

  // Scene 6.1: Past-Exam Q1 — 3-Statement Shipping Risk (1118.1 – 1159.9s) [N077a–N077c, HOLD 1145.03+6s]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Drill',
    start: 1118.1,
    end: 1159.9,
    beats: [1124.93, 1132.0, 1138.0, 1151.23],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Drill',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Past Exam', '6 Questions', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s < 4) {
        return {
          kicker: 'Q1',
          html: `<div class="row-3">` +
            UI.card('S1', 'Transit', { hi: s === 1 && !inHold ? 'sky' : '' }) +
            UI.card('S2', 'Marine', { hi: s === 2 && !inHold ? 'sky' : '' }) +
            UI.card('S3', 'Importer', { hi: s === 3 && !inHold ? 'sky' : '' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Q1',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('True ✓', 'S1 & S2', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('S3 ✗', 'Incoterm', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 6.2: Past-Exam Q2 — War Sea-Lane Diversion (1159.9 – 1184.1s) [N077d–N077e, HOLD 1171.47+5s]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Q2',
    start: 1159.9,
    end: 1184.1,
    beats: [1165.0, 1176.65],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Q2',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Diversion', 'Extra Freight?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Q2',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('left', 'Freight', 'ECGC ✓', 'Political', 'Cargo', 'Marine', 'Shipping', '#62c79b', '#78bce8'),
        strip: ''
      };
    }
  });

  // Scene 6.3: Past-Exam Q3 — Confirmed LC EXCEPT (1184.1 – 1214.9s) [N077f–N077g, HOLD 1201.03+5s]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Q3',
    start: 1184.1,
    end: 1214.9,
    beats: [1192.0, 1206.0],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: `<div class="grid-2x2">` +
            UI.card('A', 'Buyer', { size: 'compact' }) +
            UI.card('B', 'Bank', { size: 'compact' }) +
            UI.card('C', 'Country', { size: 'compact' }) +
            UI.card('D', 'Exchange', { size: 'compact' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Q3',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('EXCEPT', 'Exchange ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Covered', 'Others', { hi: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 6.4: Past-Exam Q4 — Numerical B1 (1214.9 – 1258.6s) [N077h–N077i, HOLD 1234.28+12s]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Q4',
    start: 1214.9,
    end: 1258.6,
    beats: [1222.0, 1246.47, 1252.5],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Q4',
          kickerColor: 'amber',
          html: UI.calcScene('Prov?', [
            ['Assets', '₹1.5L cr'],
            ['B1', '₹2,400 cr']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Q4',
        kickerColor: 'sage',
        html: UI.calcScene('B1 · 5%', [
          ['Ratio', '1.6% ✓'],
          ['5%', '₹120 cr']
        ], 1, '₹120 cr', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 6.5: Past-Exam Q5 — SCR NOT Covered (1258.6 – 1289.4s) [N077j–N077k, HOLD 1274.04+5s]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Q5',
    start: 1258.6,
    end: 1289.4,
    beats: [1266.0, 1279.23],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Q5',
          kickerColor: 'amber',
          html: `<div class="grid-2x2">` +
            UI.card('A', 'Insolvency', { size: 'compact' }) +
            UI.card('B', 'War', { size: 'compact' }) +
            UI.card('C', 'Dispute', { size: 'compact' }) +
            UI.card('D', '4m Default', { size: 'compact' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Q5',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Not Covered', 'Dispute ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Outside', 'FX · Bank', { hi: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 6.6: Past-Exam Q6 — SEP Calculation (1289.4 – 1329.3s) [N077l–N077m, HOLD 1305.88+10s]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Q6',
    start: 1289.4,
    end: 1329.3,
    beats: [1297.0, 1316.05, 1322.5],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Q6',
          kickerColor: 'amber',
          html: UI.calcScene('Pays?', [
            ['SEP', '₹3 cr'],
            ['Loss', '$60,000']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Q6',
        kickerColor: 'sage',
        html: UI.calcScene('SEP', [
          ['Cover', '95%'],
          ['× $60k', '$57,000']
        ], 1, '$57,000', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 6.7: Closing 4-Node Memory Board (1329.3 – 1399.0s) [N077n–N081, HOLDS 1334.27, 1350.04, 1366.35, 1379.27]
  scenes.push({
    chapter: 'Closing Map',
    kicker: 'Map',
    start: 1329.3,
    end: 1399.0,
    beats: [1338.53, 1354.23, 1370.69, 1383.57],
    render: (t, s, inHold) => ({
      kicker: s === 4 ? 'Full Set' : `Node ${Math.min(4, s + 1)}`,
      kickerColor: s === 4 ? 'sage' : 'amber',
      html: UI.svgFourNodes(s),
      strip: ''
    })
  });

  // Scene 6.8: Homework (1399.0 – 1404.2s) [N082] -> End Card starts at 1404.2s
  scenes.push({
    chapter: 'Homework',
    kicker: 'Homework',
    start: 1399.0,
    end: 1404.2,
    beats: [1401.5],
    render: () => ({
      kicker: 'Homework',
      kickerColor: 'amber',
      html: `<div class="row-1">` +
        UI.card('SSP Loss', '$50,000', { big: true, hi: 'amber', valColor: 'amber' }) +
        `</div>`,
      strip: 'ECGC Pays?',
      stripHi: 'amber'
    })
  });
})();
